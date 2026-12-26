import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';
import { AuthStore } from '../../auth/auth-store';
import type { TmdbShowDetails } from '../../tmdb/tmdb-show-details';
import { ShowStore } from '../show-store';
import type { TrackedShow } from '../tracked-show';
import { ShowPage } from './show-page';

const squidGame: TrackedShow = {
  id: 12,
  title: 'Squid Game',
  status: 'watching',
  tmdbId: 93405,
  lastWatched: { season: 2, episode: 5 },
  posterPath: '/squid-game.jpg',
  addedAt: '2026-10-01T00:00:00+00:00',
  updatedAt: '2026-10-01T00:00:00+00:00',
};

const vikingane: TrackedShow = {
  id: 14,
  title: 'Vikingane',
  status: 'watching',
  tmdbId: 68126,
  addedAt: '2026-10-01T00:00:00+00:00',
  updatedAt: '2026-10-01T00:00:00+00:00',
};

const addedManually: TrackedShow = {
  id: 13,
  title: 'Hjemme hos oss',
  status: 'watching',
  addedAt: '2026-10-01T00:00:00+00:00',
  updatedAt: '2026-10-01T00:00:00+00:00',
};

const details = (changes: Partial<TmdbShowDetails> = {}): TmdbShowDetails => ({
  tmdbId: 1399,
  title: 'Game of Thrones',
  type: 'Scripted',
  voteAverage: 8.5,
  voteCount: 25000,
  genres: [],
  numberOfSeasons: 8,
  numberOfEpisodes: 73,
  status: 'Ended',
  seasons: [],
  streamingServices: [],
  ...changes,
});

// Uses the app's real routes, so the tests also catch a route parameter that no longer matches
// its input.
describe('ShowPage', () => {
  let harness: RouterTestingHarness;
  let httpTesting: HttpTestingController;

  // Reset also when verify() throws, or every later test fails with "already instantiated".
  afterEach(() => {
    try {
      httpTesting.verify();
    } finally {
      TestBed.resetTestingModule();
    }
  });

  const root = () => harness.routeNativeElement as HTMLElement;
  const heading = () => root().querySelector('h1') as HTMLElement;
  const headingText = () => heading().textContent?.trim();
  const alert = () => root().querySelector('[role="alert"]');

  // What a screen reader reads: the text without what is aria-hidden.
  function spokenText(element: Element | undefined): string | undefined {
    const copy = element?.cloneNode(true) as HTMLElement | undefined;
    copy?.querySelectorAll('[aria-hidden="true"]').forEach((hidden) => hidden.remove());
    return copy?.textContent?.replace(/\s+/g, ' ').trim();
  }

  async function open(url: string): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding()), provideHttpClientTesting()],
    });
    httpTesting = TestBed.inject(HttpTestingController);

    // Every page but the login page waits for AuthStore's check, so it is answered first.
    TestBed.inject(AuthStore);
    httpTesting.expectOne('/api/auth/user').flush({ email: 'test@example.com' });
    TestBed.inject(ShowStore);
    httpTesting.expectOne('/api/shows').flush([squidGame, addedManually, vikingane]);

    harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(url, ShowPage);
    harness.detectChanges();
  }

  async function answer(tmdbId: number, body: TmdbShowDetails): Promise<void> {
    httpTesting.expectOne(`/api/tmdb/shows/${tmdbId}`).flush(body);
    await harness.fixture.whenStable();
  }

  async function fail(tmdbId: number, status: number, statusText: string): Promise<void> {
    httpTesting.expectOne(`/api/tmdb/shows/${tmdbId}`).flush(null, { status, statusText });
    await harness.fixture.whenStable();
  }

  // verify() fails on any request, so this also checks that TMDB isn't asked.
  it('asks TMDB nothing for a show added manually', async () => {
    await open('/shows/13');

    expect(headingText()).toBe('Hjemme hos oss');
  });

  it("asks TMDB for your show's own TMDB id, and shows the original title", async () => {
    await open('/shows/12');
    await answer(93405, details({ title: 'Squid Game', originalTitle: '오징어 게임' }));

    expect(root().textContent).toContain('오징어 게임');
  });

  // On a phone the poster is the largest picture on the page, so it doesn't wait for TMDB.
  it("doesn't repeat your show's title when it is TMDB's original title", async () => {
    await open('/shows/14');
    await answer(68126, details({ title: 'Norsemen', originalTitle: 'Vikingane' }));

    expect(root().querySelector('.original-title')).toBeNull();
  });

  it("shows your show's stored poster before TMDB answers", async () => {
    await open('/shows/12');

    expect(root().querySelector('img')?.getAttribute('src')).toContain('/squid-game.jpg');
    await answer(93405, details());
  });

  it("keeps your show's title when TMDB fails, with the error under it", async () => {
    await open('/shows/12');
    await fail(93405, 500, 'Internal Server Error');

    expect(headingText()).toBe('Squid Game');
    expect(alert()?.textContent).toContain("Couldn't load the show's details");
  });

  // App focuses the heading right after the navigation, before TMDB answers. A new heading
  // element would take the focus with it.
  it("keeps focus on the heading when a TMDB show's title comes", async () => {
    await open('/shows/tmdb/1399');
    const loadingHeading = heading();
    loadingHeading.focus();

    await answer(1399, details());

    expect(heading()).toBe(loadingHeading);
    expect(headingText()).toBe('Game of Thrones');
    expect(document.activeElement).toBe(loadingHeading);
  });

  it('lists the services in Norway, with Free or With ads after the name', async () => {
    await open('/shows/tmdb/1399');
    await answer(
      1399,
      details({
        streamingServices: [
          { name: 'Netflix', type: 'subscription' },
          { name: 'NRK TV', type: 'free' },
          { name: 'Pluto TV', type: 'ads' },
        ],
      }),
    );

    const services = Array.from(root().querySelectorAll('.services li'), (item) => spokenText(item));
    expect(services).toEqual(['Netflix', 'NRK TV Free', 'Pluto TV With ads']);
  });

  // The heading would say the same as the sentence, so it is hidden but not gone.
  it('says so when no service in Norway has the show, keeping the heading for screen readers', async () => {
    await open('/shows/tmdb/1399');
    await answer(1399, details({ streamingServices: [] }));

    const heading = Array.from(root().querySelectorAll('h2')).find(
      (h2) => h2.textContent?.trim() === 'Streaming in Norway',
    );
    expect(heading).toBeDefined();
    expect(root().textContent).toContain('Not available to stream in Norway right now.');
  });

  it('marks the season you are on with how far you are', async () => {
    await open('/shows/12');
    await answer(
      93405,
      details({
        seasons: [
          { number: 1, episodeCount: 9, airDate: '2021-09-17' },
          { number: 2, episodeCount: 7, airDate: '2024-12-26' },
          { number: 3, episodeCount: 1 },
          { number: 4, episodeCount: 0 },
        ],
      }),
    );

    const rows = Array.from(root().querySelectorAll('.seasons li'), (row) => spokenText(row));
    expect(rows).toEqual([
      'Season 1 9 episodes 2021',
      "Season 2 You've watched 5 of 7",
      'Season 3 1 episode',
      'Season 4 No episodes yet',
    ]);
  });

  // The route's title stands while TMDB answers; then the show's name.
  it("names the tab after a TMDB show once its title comes", async () => {
    await open('/shows/tmdb/1399');
    expect(TestBed.inject(Title).getTitle()).toBe('Show - Watch Tracker');

    await answer(1399, details());

    expect(TestBed.inject(Title).getTitle()).toBe('Game of Thrones - Watch Tracker');
  });

  it('asks TMDB again on "Try again", with focus on the heading as the button goes', async () => {
    await open('/shows/tmdb/1399');
    await fail(1399, 500, 'Internal Server Error');
    expect(headingText()).toBe("Couldn't load the show");

    alert()?.querySelector('button')?.click();
    harness.detectChanges();

    expect(document.activeElement).toBe(heading());
    await answer(1399, details());
    expect(headingText()).toBe('Game of Thrones');
  });

  it("says a show TMDB doesn't have is not found, not that it couldn't load", async () => {
    await open('/shows/tmdb/1399');
    await fail(1399, 404, 'Not Found');

    expect(headingText()).toBe('Show not found');
  });

  describe('the next episode', () => {
    // Only Date, so the router's and the requests' timers still run.
    beforeEach(() => {
      vi.useFakeTimers({ toFake: ['Date'] });
      vi.setSystemTime(new Date('2026-12-22T12:00:00Z'));
    });

    afterEach(() => {
      vi.useRealTimers();
      vi.unstubAllEnvs();
    });

    const nextEpisodeLine = () =>
      Array.from(root().querySelectorAll('p')).find((line) =>
        line.textContent?.includes('Next episode'),
      );

    it('is read out in words, with its date and where it airs then', async () => {
      await open('/shows/tmdb/1399');
      await answer(
        1399,
        details({
          nextEpisodeToAir: { season: 2, episode: 9, airDate: '2026-12-27' },
          networkCountry: 'US',
        }),
      );

      expect(spokenText(nextEpisodeLine())).toBe(
        'Next episode (season 2, episode 9) airs Sun 27 Dec in the US',
      );
    });

    // The day turns at midnight where you are. In Norway UTC's date, from toISOString(), is
    // still yesterday until 01:00, or 02:00 in summer.
    it('is hidden once its day has passed where you are', async () => {
      vi.stubEnv('TZ', 'Europe/Oslo');
      vi.setSystemTime(new Date('2026-12-27T23:30:00Z'));

      await open('/shows/tmdb/1399');
      await answer(1399, details({ nextEpisodeToAir: { season: 2, episode: 9, airDate: '2026-12-27' } }));

      expect(nextEpisodeLine()).toBeUndefined();
    });
  });
});
