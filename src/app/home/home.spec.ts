import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { Home } from './home';
import { AuthStore } from '../auth/auth-store';
import { ShowStore } from '../shows/show-store';
import type { TrackedShow } from '../shows/tracked-show';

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
  function configureLoggedIn(): void {
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideHttpClientTesting()] });
    httpTesting = TestBed.inject(HttpTestingController);
    TestBed.inject(AuthStore);
    httpTesting.expectOne('/api/auth/user').flush({ email: 'test@example.com' });
  }

  // The list is loaded before the page opens, as when coming back to Home from the editor.
  function render(shows: TrackedShow[]): void {
    configureLoggedIn();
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

  function failNextEpisodeOfOlder(): void {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    plusOf('Older')?.click();
    httpTesting
      .expectOne({ method: 'POST', url: '/api/shows/1/next-episode' })
      .flush(null, { status: 500, statusText: 'Internal Server Error' });
    fixture.detectChanges();
  }

  function failPreviousEpisodeOfOlder(): void {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    minusOf('Older')?.click();
    httpTesting
      .expectOne({ method: 'POST', url: '/api/shows/1/previous-episode' })
      .flush(null, { status: 500, statusText: 'Internal Server Error' });
    fixture.detectChanges();
  }

  const failureAlert = () =>
    (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('app-alert-error');

  const dismissButton = () =>
    (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>(
      'app-alert-error button[aria-label="Dismiss"]',
    );

  // jsdom has no ResizeObserver, which the floating alert needs. This one records what it observes.
  const observed: Element[] = [];
  beforeEach(() => {
    observed.length = 0;
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe(element: Element): void {
          observed.push(element);
        }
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

  // Focus stays on the button, so the new progress is heard only from the live region.
  it.each([
    ['+', markNextEpisodeOfOlder, 'Older: last watched season 1, episode 2'],
    ['− back to the start', markPreviousEpisodeOfOlder, 'Older: not started'],
  ])('reads out the progress the server answers to %s', (_, step, announcement) => {
    render([older, newer]);

    step();

    expect(stepAnnouncement()).toBe(announcement);
  });

  // The list is fetched again each time the app comes back (D123), and nobody tapped.
  it('reads nothing new when the list is fetched again, though the progress changed elsewhere', () => {
    render([older, newer]);
    markNextEpisodeOfOlder();

    TestBed.inject(ShowStore).load();
    httpTesting
      .expectOne('/api/shows')
      .flush([{ ...olderAfterNextEpisode, lastWatched: { season: 1, episode: 5 } }, newer]);
    fixture.detectChanges();

    expect(plusOf('Older')?.getAttribute('aria-label')).toBe(
      'Mark season 1, episode 6 of Older as watched',
    );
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

  it('names the show in an alert when its next episode cannot be marked, and keeps the list', () => {
    render([older, newer]);

    failNextEpisodeOfOlder();

    expect(failureAlert()?.textContent?.trim()).toBe(
      "Couldn't mark the next episode of Older as watched.",
    );
    expect(titles()).toEqual(['Newer', 'Older']);
  });

  it('says which way failed when − cannot be saved', () => {
    render([older, newer]);

    failPreviousEpisodeOfOlder();

    expect(failureAlert()?.textContent?.trim()).toBe(
      "Couldn't mark the last episode of Older as not watched.",
    );
  });

  it('still says what failed when the show is gone from the list', () => {
    render([older, newer]);
    failNextEpisodeOfOlder();

    TestBed.inject(ShowStore).delete(1).subscribe();
    httpTesting
      .expectOne({ method: 'DELETE', url: '/api/shows/1' })
      .flush(null, { status: 204, statusText: 'No Content' });
    fixture.detectChanges();

    expect(failureAlert()?.textContent?.trim()).toBe("Couldn't mark the next episode as watched.");
  });

  // The button goes with the alert. The page mustn't jump to the top, wherever it was scrolled.
  it('removes the alert on "Dismiss" and moves focus to the heading without scrolling', () => {
    render([older, newer]);
    failNextEpisodeOfOlder();
    const heading = (fixture.nativeElement as HTMLElement).querySelector('h1');
    const focus = vi.spyOn(heading as HTMLElement, 'focus');

    dismissButton()?.click();
    fixture.detectChanges();

    expect(failureAlert()).toBeNull();
    expect(focus).toHaveBeenCalledWith({ preventScroll: true });
    expect(document.activeElement).toBe(heading);
  });

  it('keeps the list, and says so in an alert, when it cannot be fetched again', () => {
    render([older, newer]);

    TestBed.inject(ShowStore).load();
    failToLoad();

    expect(titles()).toEqual(['Newer', 'Older']);
    expect(failureAlert()?.textContent?.trim()).toBe("Couldn't refresh your shows.");
  });

  // Two alerts would put a second close button where the first was, under a quick second tap.
  it('puts both failures in one alert, and "Dismiss" removes both', () => {
    render([older, newer]);
    TestBed.inject(ShowStore).load();
    failToLoad();
    failNextEpisodeOfOlder();

    const alerts = (fixture.nativeElement as HTMLElement).querySelectorAll('app-alert-error');
    expect(alerts).toHaveLength(1);
    expect(Array.from(alerts[0].querySelectorAll('p'), (line) => line.textContent?.trim())).toEqual(
      ["Couldn't refresh your shows.", "Couldn't mark the next episode of Older as watched."],
    );

    dismissButton()?.click();
    fixture.detectChanges();

    expect(failureAlert()).toBeNull();
  });

  // Measured, the alert gets as much room under the list, so the last card can scroll out from
  // under it (D127).
  it('measures the alert, so the page leaves room for it', () => {
    render([older, newer]);

    failNextEpisodeOfOlder();

    expect(observed).toEqual([failureAlert()]);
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
    expect(emptyState?.querySelector('a[href="/shows/add"]')).not.toBeNull();
  });
});
