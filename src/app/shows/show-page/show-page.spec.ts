import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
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
  addedAt: '2026-10-01T00:00:00+00:00',
  updatedAt: '2026-10-01T00:00:00+00:00',
};

const addedByHand: TrackedShow = {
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

  async function open(url: string): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding()), provideHttpClientTesting()],
    });
    httpTesting = TestBed.inject(HttpTestingController);

    // Every page but the login page waits for AuthStore's check, so it is answered first.
    TestBed.inject(AuthStore);
    httpTesting.expectOne('/api/auth/user').flush({ email: 'test@example.com' });
    TestBed.inject(ShowStore);
    httpTesting.expectOne('/api/shows').flush([squidGame, addedByHand]);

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
  it('asks TMDB nothing for a show added by hand', async () => {
    await open('/shows/13');

    expect(headingText()).toBe('Hjemme hos oss');
  });

  it("asks TMDB for your show's own TMDB id, and shows the original title", async () => {
    await open('/shows/12');
    await answer(93405, details({ title: 'Squid Game', originalTitle: '오징어 게임' }));

    expect(root().textContent).toContain('오징어 게임');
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
});
