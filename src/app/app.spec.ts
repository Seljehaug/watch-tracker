import { Location } from '@angular/common';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideLocationMocks } from '@angular/common/testing';
import { Component } from '@angular/core';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { StatusTabs } from './shows/status-tabs/status-tabs';

// Stand-in pages, so the tests are about App and not about what the real pages render.
@Component({ template: '<h1 tabindex="-1">First page</h1>' })
class FirstPage {}

@Component({ template: '<h1 tabindex="-1">Second page</h1>' })
class SecondPage {}

@Component({
  template: '<h1 tabindex="-1">Search</h1><input type="search" aria-label="Search shows" />',
})
class SearchPage {}

// A Library tab with the real tabs. One route per tab, so a switch makes a new page, as in the
// app (D156).
@Component({
  imports: [StatusTabs],
  template: '<h1 tabindex="-1">Library</h1><app-status-tabs />',
})
class LibraryPage {}

describe('App', () => {
  let fixture: ComponentFixture<App>;

  const focused = () => document.activeElement;

  async function navigate(url: string): Promise<void> {
    await TestBed.inject(Router).navigateByUrl(url);
    await fixture.whenStable();
  }

  async function switchTab(name: string): Promise<void> {
    const tabs = (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLAnchorElement>(
      'app-status-tabs a',
    );
    Array.from(tabs)
      .find((tab) => tab.textContent?.trim() === name)
      ?.click();
    await fixture.whenStable();
  }

  // jsdom reads display from the styles, but has no media queries, so a wide screen's rules are
  // added here: the header's search field shown, the page's hidden.
  function useWideScreen(): void {
    const style = document.head.appendChild(document.createElement('style'));
    style.textContent = `
      app-header app-search-field { display: block !important; }
      main input[type="search"] { display: none !important; }
    `;
    onTestFinished(() => style.remove());
  }

  // The tabs' counts come from ShowStore, which asks the server; nobody answers here. The mock
  // Location goes Back at once, where jsdom's history does it later. jsdom has no ResizeObserver,
  // which the bottom navigation needs, nor checkVisibility.
  beforeEach(() => {
    // Shown when neither it nor an ancestor has display: none.
    const shown = (element: Element): boolean =>
      getComputedStyle(element).display !== 'none' &&
      (element.parentElement === null || shown(element.parentElement));
    Object.defineProperty(Element.prototype, 'checkVisibility', {
      configurable: true,
      value(this: Element): boolean {
        return shown(this);
      },
    });
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe = (): void => undefined;
        unobserve = (): void => undefined;
        disconnect = (): void => undefined;
      },
    );
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'first', component: FirstPage },
          { path: 'second', component: SecondPage },
          { path: 'search', component: SearchPage },
          { path: 'no-navigation', component: SecondPage, data: { hideNavigation: true } },
          { path: 'library/want-to-watch', component: LibraryPage },
          { path: 'library/finished', component: LibraryPage },
        ]),
        provideHttpClientTesting(),
        provideLocationMocks(),
      ],
    });
    fixture = TestBed.createComponent(App);
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    Reflect.deleteProperty(Element.prototype, 'checkVisibility');
  });

  it('leaves focus alone on the first navigation, when the app loads', async () => {
    await navigate('/first');

    expect(focused()).toBe(document.body);
  });

  it("moves focus to the new page's heading after a navigation", async () => {
    await navigate('/first');

    await navigate('/second');

    expect(focused()?.tagName).toBe('H1');
    expect(focused()?.textContent).toBe('Second page');
  });

  // So the keyboard comes up on a phone. The heading comes first on the page, and the header's
  // hidden field first in the document.
  it("moves focus to the page's search field, not the heading, on the search page", async () => {
    await navigate('/first');

    await navigate('/search');

    expect(focused()?.getAttribute('type')).toBe('search');
    expect(focused()?.closest('main')).not.toBeNull();
  });

  it("moves focus to the header's search field on the search page on a wide screen", async () => {
    useWideScreen();
    await navigate('/first');

    await navigate('/search');

    expect(focused()?.getAttribute('type')).toBe('search');
    expect(focused()?.closest('app-header')).not.toBeNull();
  });

  it("moves focus to the heading, not the header's search field, on other pages on a wide screen", async () => {
    useWideScreen();
    await navigate('/first');

    await navigate('/second');

    expect(focused()?.textContent).toBe('Second page');
  });

  // The login route's own flag is checked in the header's spec, with the real routes.
  it('shows the bottom navigation, but not on a page whose route hides the navigation', async () => {
    const bottomNav = () =>
      (fixture.nativeElement as HTMLElement).querySelector('app-bottom-nav');

    await navigate('/first');
    expect(bottomNav()).not.toBeNull();

    await navigate('/no-navigation');
    expect(bottomNav()).toBeNull();
  });

  // D166: the tapped tab is gone with its page, so the new page's current tab takes its place.
  it("moves focus to the new page's current tab after a tab switch", async () => {
    await navigate('/first');
    await navigate('/library/want-to-watch');

    await switchTab('Finished');

    expect(focused()?.getAttribute('aria-current')).toBe('page');
    expect(focused()?.textContent?.trim()).toBe('Finished');
  });

  // Only the tap is a tab switch: a page reached from a tab and come back to is a page like any.
  it('moves focus to the heading on Back to a tab that a tab switch opened', async () => {
    // The app's start does this; without it Back never reaches the router.
    TestBed.inject(Router).setUpLocationChangeListener();
    await navigate('/first');
    await navigate('/library/want-to-watch');
    await switchTab('Finished');
    await navigate('/second');

    // The router answers Back in a setTimeout.
    TestBed.inject(Location).back();
    await new Promise((resolve) => setTimeout(resolve));
    await fixture.whenStable();

    expect(TestBed.inject(Router).url).toBe('/library/finished');
    expect(focused()?.tagName).toBe('H1');
    expect(focused()?.textContent).toBe('Library');
  });
});
