import { Component } from '@angular/core';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { AuthStore } from '../../auth/auth-store';
import { ShowStore } from '../show-store';
import { ShowListLoadError } from './show-list-load-error';

// A page as the app shows it: the error under the page's heading in <main>.
@Component({
  imports: [ShowListLoadError],
  template: `
    <main>
      <h1 tabindex="-1">Library</h1>
      <app-show-list-load-error />
    </main>
  `,
})
class TestPage {}

describe('ShowListLoadError', () => {
  let fixture: ComponentFixture<TestPage>;
  let httpTesting: HttpTestingController;

  const tryAgainButton = () =>
    (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>(
      '[role="alert"] button',
    );

  // The first load fails, as it has when the page shows the error.
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClientTesting()] });
    httpTesting = TestBed.inject(HttpTestingController);
    TestBed.inject(AuthStore);
    httpTesting.expectOne('/api/auth/user').flush({ email: 'test@example.com' });
    TestBed.inject(ShowStore);
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    httpTesting
      .expectOne('/api/shows')
      .flush(null, { status: 500, statusText: 'Internal Server Error' });

    fixture = TestBed.createComponent(TestPage);
    fixture.detectChanges();
  });

  // Reset also when verify() throws, or every later test fails with "already instantiated".
  afterEach(() => {
    vi.restoreAllMocks();
    try {
      httpTesting.verify();
    } finally {
      TestBed.resetTestingModule();
    }
  });

  it('fetches the list again on "Try again"', () => {
    tryAgainButton()?.click();

    httpTesting.expectOne('/api/shows').flush([]);
  });

  it("moves focus to the page's heading on \"Try again\", as the button goes away", () => {
    tryAgainButton()?.click();

    expect(document.activeElement).toBe((fixture.nativeElement as HTMLElement).querySelector('h1'));
    httpTesting.expectOne('/api/shows').flush([]);
  });
});
