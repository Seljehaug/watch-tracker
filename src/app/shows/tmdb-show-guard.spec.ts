import { Location } from '@angular/common';
import { provideLocationMocks } from '@angular/common/testing';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { AuthStore } from '../auth/auth-store';
import { tmdbShowGuard } from './tmdb-show-guard';
import { ShowStore } from './show-store';
import type { TrackedShow } from './tracked-show';

const severance: TrackedShow = {
  id: 12,
  title: 'Severance',
  status: 'watching',
  tmdbId: 95396,
  addedAt: '2026-10-01T00:00:00+00:00',
  updatedAt: '2026-10-01T00:00:00+00:00',
};

// Stand-in pages, one per address, so the tests can tell where the guard sent them. Each has its
// own template, as Angular warns about components it can't tell apart.
@Component({ template: 'Home' })
class HomePage {}

@Component({ template: 'TMDB show' })
class TmdbShowPage {}

@Component({ template: 'Own show' })
class OwnShowPage {}

@Component({ template: 'Not found' })
class NotFoundPage {}

// Lets the router run the guard, which then waits for the list.
function letTheGuardRun(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve));
}

describe('tmdbShowGuard', () => {
  let harness: RouterTestingHarness;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: '', component: HomePage },
          { path: 'shows/tmdb/:tmdbId', canActivate: [tmdbShowGuard], component: TmdbShowPage },
          { path: 'shows/:showId', component: OwnShowPage },
          { path: '**', component: NotFoundPage },
        ]),
        provideHttpClientTesting(),
        provideLocationMocks(),
      ],
    });
    httpTesting = TestBed.inject(HttpTestingController);

    // The store asks for the list as soon as it is created and someone is logged in.
    TestBed.inject(AuthStore);
    httpTesting.expectOne('/api/auth/user').flush({ email: 'test@example.com' });
    TestBed.inject(ShowStore);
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

  describe('with the list loaded', () => {
    beforeEach(async () => {
      httpTesting.expectOne('/api/shows').flush([severance]);
      harness = await RouterTestingHarness.create();
    });

    // navigateByUrl throws when the page that opens is not of the given type.
    it('sends a show in your list on to its own address', async () => {
      await harness.navigateByUrl('/shows/tmdb/95396', OwnShowPage);

      expect(TestBed.inject(Location).path()).toBe('/shows/12');
    });

    // A replaceUrl in the guard would put the show's page in the place of the page before it,
    // and Back would have nowhere to go.
    it('keeps the page the link came from, so Back goes there', async () => {
      await harness.navigateByUrl('/', HomePage);
      await harness.navigateByUrl('/shows/tmdb/95396', OwnShowPage);

      const location = TestBed.inject(Location);
      location.back();

      expect(location.path()).toBe('/');
    });

    it('opens the TMDB page for a show not in your list', async () => {
      await harness.navigateByUrl('/shows/tmdb/1399', TmdbShowPage);
    });

    // The id comes from the URL as text. parseInt would read "95396abc" as Severance.
    it.each(['/shows/tmdb/95396abc', '/shows/tmdb/1.5'])(
      'opens the not-found page for an id that is not a TMDB id, with it in the address bar: %s',
      async (url) => {
        await harness.navigateByUrl(url, NotFoundPage);

        expect(TestBed.inject(Location).path()).toBe(url);
      },
    );
  });

  // A TMDB address opened directly, or reloaded: the guard runs before the list has arrived.
  describe('before the first load has answered', () => {
    beforeEach(async () => {
      harness = await RouterTestingHarness.create();
    });

    it('waits for the list, then sends a show in it on to its own address', async () => {
      const navigation = harness.navigateByUrl('/shows/tmdb/95396', OwnShowPage);
      await letTheGuardRun();
      expect(harness.routeDebugElement).toBeNull();

      httpTesting.expectOne('/api/shows').flush([severance]);

      await navigation;
    });

    // Not the TMDB page: the show may be in your list, and adding it would make a second one.
    it('opens Home when the load fails, with the asked-for URL in the address bar', async () => {
      vi.spyOn(console, 'error').mockImplementation(() => undefined);

      const navigation = harness.navigateByUrl('/shows/tmdb/95396', HomePage);
      await letTheGuardRun();
      httpTesting
        .expectOne('/api/shows')
        .flush(null, { status: 500, statusText: 'Internal Server Error' });

      await navigation;
      expect(TestBed.inject(Location).path()).toBe('/shows/tmdb/95396');
    });
  });
});
