import { Location } from '@angular/common';
import { provideLocationMocks } from '@angular/common/testing';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { SearchField } from './search-field';

// Stand-in pages, so the tests are about the field and not about the search page.
@Component({ imports: [SearchField], template: '<app-search-field />' })
class SearchPage {}

@Component({ template: '<h1>Other page</h1>' })
class OtherPage {}

describe('SearchField', () => {
  let harness: RouterTestingHarness;

  // Only RxJS's clock is fake – debounceTime waits with setInterval and reads Date – so Angular
  // and the router keep their own timers. The mock Location goes Back at once, where jsdom's
  // history does it later.
  beforeEach(async () => {
    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval', 'Date'] });
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'search', component: SearchPage },
          { path: 'other', component: OtherPage },
        ]),
        provideLocationMocks(),
      ],
    });
    harness = await RouterTestingHarness.create();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  const root = () => harness.routeNativeElement as HTMLElement;
  const field = () => root().querySelector<HTMLInputElement>('input[type="search"]')!;
  const clearButton = () => root().querySelector<HTMLButtonElement>('button[aria-label="Clear search"]')!;
  const url = () => TestBed.inject(Router).url;

  function type(text: string): void {
    field().value = text;
    field().dispatchEvent(new Event('input'));
    harness.detectChanges();
  }

  // Lets time pass, then waits for a navigation it started.
  async function wait(ms: number): Promise<void> {
    vi.advanceTimersByTime(ms);
    await harness.fixture.whenStable();
  }

  it('starts with the query in the address, and puts what is typed there after a pause', async () => {
    await harness.navigateByUrl('/search?q=severance');
    expect(field().value).toBe('severance');

    type('b');
    type('breaking ');
    await wait(299);
    expect(url()).toBe('/search?q=severance');

    await wait(1);
    expect(url()).toBe('/search?q=breaking%20');
    // As typed: the address comes back into the field, so a change there would eat the space
    // before the next word.
    expect(field().value).toBe('breaking ');
  });

  it('leaves the search in one step on Back', async () => {
    // The app's start does this; without it Back never reaches the router.
    TestBed.inject(Router).setUpLocationChangeListener();
    await harness.navigateByUrl('/other');
    await harness.navigateByUrl('/search');
    type('bre');
    await wait(300);
    type('breaking');
    await wait(300);

    // The router answers Back in a setTimeout.
    TestBed.inject(Location).back();
    await new Promise((resolve) => setTimeout(resolve));
    await harness.fixture.whenStable();

    expect(url()).toBe('/other');
  });

  it('clears the field and the address at once, and a query still waiting stays cleared', async () => {
    await harness.navigateByUrl('/search?q=severance');
    type('bre');

    clearButton().click();
    await harness.fixture.whenStable();
    expect(url()).toBe('/search');
    expect(field().value).toBe('');
    // The button goes with the text, and focus would go with it.
    expect(document.activeElement).toBe(field());

    await wait(300);
    expect(url()).toBe('/search');
    expect(field().value).toBe('');
  });

  // toObservable would send it: it completes when the field goes, and debounceTime then sends
  // the query it holds.
  it('drops a query still waiting when the page is left', async () => {
    await harness.navigateByUrl('/search');
    type('bre');

    await harness.navigateByUrl('/other');
    await wait(300);

    expect(url()).toBe('/other');
  });
});
