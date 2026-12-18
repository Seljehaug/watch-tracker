import { Component } from '@angular/core';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { Home } from './home';
import { DemoTipStore } from './demo-tip-store';
import { AuthStore } from '../auth/auth-store';
import type { UserModel } from '../auth/user-model';
import { ShowStore } from '../shows/show-store';
import type { TrackedShow } from '../shows/tracked-show';

const demoUser: UserModel = {
  email: 'demo-1@demo.invalid',
  demoExpiresAt: '2026-12-24T15:35:06.822334+00:00',
};

// Home as the app shows it, in <main>, where the page's heading is looked for.
@Component({
  imports: [Home],
  template: `<main><app-home /></main>`,
})
class HomeInMain {}

const aShow = (id: number, title: string, updatedAt: string): TrackedShow => ({
  id,
  title,
  status: 'watching',
  lastWatched: { season: 1, episode: 1 },
  addedAt: '2026-10-01T00:00:00+00:00',
  updatedAt,
});

const older = aShow(1, 'Older', '2026-11-01T20:00:00+00:00');
const newer = aShow(2, 'Newer', '2026-11-02T20:00:00+00:00');
const olderAfterNextEpisode: TrackedShow = {
  ...older,
  lastWatched: { season: 1, episode: 2 },
  updatedAt: '2026-11-03T12:00:00+00:00',
};

describe('Home', () => {
  let fixture: ComponentFixture<Home>;
  let httpTesting: HttpTestingController;

  const titles = () =>
    Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('h2'), (heading) =>
      heading.textContent?.trim(),
    );

  // A card's + and −, found by the show title at the end of their labels.
  const plusOf = (title: string) =>
    (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>(
      `button[aria-label$="of ${title} as watched"]`,
    );
  const minusOf = (title: string) =>
    (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>(
      `button[aria-label$="of ${title} as not watched"]`,
    );

  // The store fetches only once someone is logged in, so the login check is answered first.
  function configureLoggedIn(user: UserModel = { email: 'test@example.com' }): void {
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideHttpClientTesting()] });
    httpTesting = TestBed.inject(HttpTestingController);
    TestBed.inject(AuthStore);
    httpTesting.expectOne('/api/auth/user').flush(user);
  }

  // The list is loaded before the page opens, as when coming back to Home from the editor.
  function render(shows: TrackedShow[], user?: UserModel): void {
    configureLoggedIn(user);
    TestBed.inject(ShowStore);
    httpTesting.expectOne('/api/shows').flush(shows);

    fixture = TestBed.createComponent(Home);
    fixture.detectChanges();
  }

  // The page opens first and the list comes after, as when the app starts on Home.
  function openBeforeTheListArrives(): void {
    configureLoggedIn();

    fixture = TestBed.createComponent(Home);
    fixture.detectChanges();
  }

  function renderBeforeTheListArrives(shows: TrackedShow[]): void {
    openBeforeTheListArrives();
    httpTesting.expectOne('/api/shows').flush(shows);
    fixture.detectChanges();
  }

  function failToLoad(): void {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    httpTesting
      .expectOne('/api/shows')
      .flush(null, { status: 500, statusText: 'Internal Server Error' });
    fixture.detectChanges();
  }

  function markNextEpisodeOfOlder(): void {
    plusOf('Older')?.click();
    httpTesting
      .expectOne({ method: 'POST', url: '/api/shows/1/next-episode' })
      .flush(olderAfterNextEpisode);
    fixture.detectChanges();
  }

  // Older is at S01 E01, so − takes it back to Not started, and the server makes it Want to
  // watch (D160).
  function markPreviousEpisodeOfOlder(): void {
    minusOf('Older')?.click();
    httpTesting
      .expectOne({ method: 'POST', url: '/api/shows/1/previous-episode' })
      .flush({ ...older, status: 'want-to-watch', lastWatched: undefined });
    fixture.detectChanges();
  }

  const stepAnnouncement = () =>
    (fixture.nativeElement as HTMLElement)
      .querySelector('[aria-live="polite"]')
      ?.textContent?.trim();

  // jsdom has no ResizeObserver, which the floating alert needs when a refresh fails.
  beforeEach(() => {
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe = (): void => undefined;
        unobserve = (): void => undefined;
        disconnect = (): void => undefined;
      },
    );
  });

  // Reset also when verify() throws, or every later test fails with "already instantiated".
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    try {
      httpTesting.verify();
    } finally {
      TestBed.resetTestingModule();
    }
  });

  it('keeps a card in place when its next episode is marked', () => {
    render([older, newer]);

    markNextEpisodeOfOlder();

    expect(titles()).toEqual(['Newer', 'Older']);
    expect(plusOf('Older')?.getAttribute('aria-label')).toBe(
      'Mark season 1, episode 3 of Older as watched',
    );
  });

  // D160: the card stays until Home opens again, and the count follows the store.
  it('keeps a card that − made Want to watch, and leaves it out of the count', () => {
    render([older, newer]);

    markPreviousEpisodeOfOlder();

    expect(titles()).toEqual(['Newer', 'Older']);
    const description = (fixture.nativeElement as HTMLElement).querySelector('app-page-header p');
    expect(description?.textContent?.trim()).toBe('1 show in progress');
  });

  // The texts, the alert and "Dismiss" are tested in ShowListMessages' spec; this one tells that
  // Home places it.
  it('reads out the progress the server answers to a step', () => {
    render([older, newer]);

    markNextEpisodeOfOlder();

    expect(stepAnnouncement()).toBe('Older: last watched season 1, episode 2');
  });

  it('freezes the order when the list arrives after the page opened', () => {
    renderBeforeTheListArrives([older, newer]);

    markNextEpisodeOfOlder();

    expect(titles()).toEqual(['Newer', 'Older']);
  });

  it('keeps the order when the list is fetched again', () => {
    render([older, newer]);
    markNextEpisodeOfOlder();

    // Rendered while the request runs, as in the app, so the page sees the store loading.
    TestBed.inject(ShowStore).load();
    fixture.detectChanges();
    httpTesting.expectOne('/api/shows').flush([olderAfterNextEpisode, newer]);
    fixture.detectChanges();

    expect(titles()).toEqual(['Newer', 'Older']);
  });

  it('keeps the list on screen while it is fetched again', () => {
    render([older, newer]);

    TestBed.inject(ShowStore).load();
    fixture.detectChanges();

    expect(titles()).toEqual(['Newer', 'Older']);
    httpTesting.expectOne('/api/shows').flush([older, newer]);
  });

  it('shows "Loading…" where the count goes, and no empty state, while the list loads', () => {
    openBeforeTheListArrives();

    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('app-show-list-empty')).toBeNull();
    // The line under the title is there before the count, so the page doesn't move when it comes.
    expect(page.querySelector('app-page-header p')?.textContent?.trim()).toBe('Loading…');
    expect(page.textContent).not.toContain('in progress');
    httpTesting.expectOne('/api/shows').flush([]);
  });

  // "Try again" is tested in ShowListLoadError's spec.
  it('shows the load error, not the empty state, when the list cannot be loaded', () => {
    openBeforeTheListArrives();
    failToLoad();

    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('app-show-list-load-error')).not.toBeNull();
    expect(page.textContent).not.toContain('Nothing on the go yet');
  });

  it('keeps the list when it cannot be fetched again', () => {
    render([older, newer]);

    TestBed.inject(ShowStore).load();
    failToLoad();

    expect(titles()).toEqual(['Newer', 'Older']);
  });

  it('counts the shows in progress under the heading', () => {
    render([
      older,
      newer,
      { ...aShow(3, 'Done', '2026-11-03T20:00:00+00:00'), status: 'finished' },
    ]);

    const description = (fixture.nativeElement as HTMLElement).querySelector('app-page-header p');
    expect(description?.textContent?.trim()).toBe('2 shows in progress');
  });

  it('has no count when the list cannot be loaded', () => {
    openBeforeTheListArrives();
    failToLoad();

    expect((fixture.nativeElement as HTMLElement).textContent).not.toContain('in progress');
  });

  it('puts a show that starts after the page opened first', () => {
    render([older, newer]);

    TestBed.inject(ShowStore).add({ title: 'Brand new', status: 'watching' }).subscribe();
    httpTesting
      .expectOne({ method: 'POST', url: '/api/shows' })
      .flush(aShow(3, 'Brand new', '2026-11-03T12:00:00+00:00'));
    fixture.detectChanges();

    expect(titles()).toEqual(['Brand new', 'Newer', 'Older']);
  });

  it('shows the empty state instead of the list when no show is being watched', () => {
    render([{ ...older, status: 'finished' }]);

    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('app-show-list-empty')).not.toBeNull();
    expect(page.querySelector('app-show-list')).toBeNull();
  });

  it('projects the link to add a show into the empty state', () => {
    render([]);

    // Content that matches no <ng-content select> is dropped without a warning
    const emptyState = (fixture.nativeElement as HTMLElement).querySelector('app-show-list-empty');
    expect(emptyState?.querySelector('a[href="/search"]')).not.toBeNull();
  });

  describe('the demo tip', () => {
    afterEach(() => {
      localStorage.clear();
    });

    it('shows a demo user the tip, with when the demo is deleted', () => {
      render([older], demoUser);

      const tip = (fixture.nativeElement as HTMLElement).querySelector('app-demo-tip');
      expect(tip).not.toBeNull();
      expect(tip?.querySelector('time')?.getAttribute('datetime')).toBe(demoUser.demoExpiresAt);
    });

    it('hides the tip for good on "Got it", and moves focus to the page\'s heading', () => {
      configureLoggedIn(demoUser);
      TestBed.inject(ShowStore);
      httpTesting.expectOne('/api/shows').flush([older]);
      const page = TestBed.createComponent(HomeInMain);
      page.detectChanges();
      const root = page.nativeElement as HTMLElement;

      root.querySelector<HTMLButtonElement>('app-demo-tip button')?.click();
      page.detectChanges();

      expect(root.querySelector('app-demo-tip')).toBeNull();
      expect(new DemoTipStore().isDismissedFor(demoUser.email)).toBe(true);
      expect(document.activeElement).toBe(root.querySelector('main h1'));
    });
  });
});
