import { Component } from '@angular/core';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { AuthStore } from '../../auth/auth-store';
import { ShowStore } from '../show-store';
import type { EpisodeStep, TrackedShow } from '../tracked-show';
import { ShowListMessages } from './show-list-messages';

const severance: TrackedShow = {
  id: 1,
  title: 'Severance',
  status: 'watching',
  lastWatched: { season: 1, episode: 1 },
  addedAt: '2026-10-01T00:00:00+00:00',
  updatedAt: '2026-11-01T20:00:00+00:00',
};

// A page as the app shows it: the messages after the page's heading in <main>.
@Component({
  imports: [ShowListMessages],
  template: `
    <main>
      <h1 tabindex="-1">Continue watching</h1>
      <app-show-list-messages />
    </main>
  `,
})
class TestPage {}

describe('ShowListMessages', () => {
  let fixture: ComponentFixture<TestPage>;
  let httpTesting: HttpTestingController;
  let store: ShowStore;

  const page = () => fixture.nativeElement as HTMLElement;
  const announcement = () => page().querySelector('[aria-live="polite"]')?.textContent?.trim();
  const alerts = () => page().querySelectorAll<HTMLElement>('app-alert-error');
  const alertLines = () =>
    Array.from(alerts()[0]?.querySelectorAll('p') ?? [], (line) => line.textContent?.trim());
  const dismissButton = () =>
    page().querySelector<HTMLButtonElement>('app-alert-error button[aria-label="Dismiss"]');

  // jsdom has no ResizeObserver, which the floating alert needs. This one records what it observes.
  const observed: Element[] = [];

  // The list is loaded, as it is before a card can be tapped.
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

    TestBed.configureTestingModule({ providers: [provideHttpClientTesting()] });
    httpTesting = TestBed.inject(HttpTestingController);
    TestBed.inject(AuthStore);
    httpTesting.expectOne('/api/auth/user').flush({ email: 'test@example.com' });
    store = TestBed.inject(ShowStore);
    httpTesting.expectOne('/api/shows').flush([severance]);

    fixture = TestBed.createComponent(TestPage);
    fixture.detectChanges();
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

  function stepSeverance(step: EpisodeStep, answer: TrackedShow): void {
    store.stepEpisode({ showId: 1, step });
    httpTesting.expectOne({ method: 'POST', url: `/api/shows/1/${step}-episode` }).flush(answer);
    fixture.detectChanges();
  }

  function failToStepSeverance(step: EpisodeStep): void {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    store.stepEpisode({ showId: 1, step });
    httpTesting
      .expectOne({ method: 'POST', url: `/api/shows/1/${step}-episode` })
      .flush(null, { status: 500, statusText: 'Internal Server Error' });
    fixture.detectChanges();
  }

  function failToRefresh(): void {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    store.load();
    httpTesting
      .expectOne('/api/shows')
      .flush(null, { status: 500, statusText: 'Internal Server Error' });
    fixture.detectChanges();
  }

  // Focus stays on the button, so the new progress is heard only from the live region.
  it.each<[string, EpisodeStep, TrackedShow, string]>([
    [
      '+',
      'next',
      { ...severance, lastWatched: { season: 1, episode: 2 } },
      'Severance: last watched season 1, episode 2',
    ],
    [
      '− back to the start',
      'previous',
      { ...severance, status: 'want-to-watch', lastWatched: undefined },
      'Severance: not started',
    ],
  ])('reads out the progress the server answers to %s', (_, step, answer, expected) => {
    stepSeverance(step, answer);

    expect(announcement()).toBe(expected);
  });

  // The list is fetched again each time the app comes back (D123), and nobody tapped.
  it('reads nothing new when the list is fetched again, though the progress changed elsewhere', () => {
    stepSeverance('next', { ...severance, lastWatched: { season: 1, episode: 2 } });

    store.load();
    httpTesting
      .expectOne('/api/shows')
      .flush([{ ...severance, lastWatched: { season: 1, episode: 5 } }]);
    fixture.detectChanges();

    expect(announcement()).toBe('Severance: last watched season 1, episode 2');
  });

  it('says which way failed when − cannot be saved', () => {
    failToStepSeverance('previous');

    expect(alertLines()).toEqual(["Couldn't mark the last episode of Severance as not watched."]);
  });

  it('still says what failed when the show is gone from the list', () => {
    failToStepSeverance('next');

    store.delete(1).subscribe();
    httpTesting
      .expectOne({ method: 'DELETE', url: '/api/shows/1' })
      .flush(null, { status: 204, statusText: 'No Content' });
    fixture.detectChanges();

    expect(alertLines()).toEqual(["Couldn't mark the next episode as watched."]);
  });

  // Two alerts would put a second close button where the first was, under a quick second tap.
  it('puts a failed refresh and a failed step in one alert, and "Dismiss" removes both', () => {
    failToRefresh();
    failToStepSeverance('next');

    expect(alerts()).toHaveLength(1);
    expect(alertLines()).toEqual([
      "Couldn't refresh your shows.",
      "Couldn't mark the next episode of Severance as watched.",
    ]);

    dismissButton()?.click();
    fixture.detectChanges();

    expect(alerts()).toHaveLength(0);
  });

  // The button goes with the alert. The page mustn't jump to the top, wherever it was scrolled.
  it('moves focus to the page\'s heading on "Dismiss", without scrolling', () => {
    failToStepSeverance('next');
    const heading = page().querySelector('h1');
    const focus = vi.spyOn(heading as HTMLElement, 'focus');

    dismissButton()?.click();

    expect(focus).toHaveBeenCalledWith({ preventScroll: true });
    expect(document.activeElement).toBe(heading);
  });

  // Measured, the alert gets as much room under the list, so the last card can scroll out from
  // under it (D127).
  it('measures the alert, so the page leaves room for it', () => {
    failToStepSeverance('next');

    expect(observed).toEqual([alerts()[0]]);
  });
});
