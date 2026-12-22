import { Location } from '@angular/common';
import type { Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { AuthStore } from './auth/auth-store';
import { Home } from './home/home';
import { Library } from './library/library';
import { PageNotFound } from './page-not-found/page-not-found';
import { ShowEditor } from './shows/show-editor/show-editor';
import { ShowPage } from './shows/show-page/show-page';
import type { LibraryStatus } from './shows/show-status';
import { ShowStore } from './shows/show-store';
import type { TrackedShow } from './shows/tracked-show';

const severance: TrackedShow = {
  id: 12,
  title: 'Severance',
  status: 'watching',
  addedAt: '2026-10-01T00:00:00+00:00',
  updatedAt: '2026-10-01T00:00:00+00:00',
};

// The router takes the first route that matches, so these also catch a `**` that has moved up
// the list and swallows the real pages.
describe('routes', () => {
  let harness: RouterTestingHarness;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding()), provideHttpClientTesting()],
    });
    httpTesting = TestBed.inject(HttpTestingController);

    // Every page but the login page waits for AuthStore's check, so it is answered first.
    TestBed.inject(AuthStore);
    httpTesting.expectOne('/api/auth/user').flush({ email: 'test@example.com' });

    // The edit route's guard reads the list as it is, so it is loaded before the first navigation.
    TestBed.inject(ShowStore);
    httpTesting.expectOne('/api/shows').flush([severance]);

    harness = await RouterTestingHarness.create();
  });

  // Reset also when verify() throws, or every later test fails with "already instantiated".
  afterEach(() => {
    try {
      httpTesting.verify();
    } finally {
      TestBed.resetTestingModule();
    }
  });

  // navigateByUrl throws when the page that opens is not of the given type. The last three URLs
  // match a show's routes, so they only reach the not-found page through the routes' guard (D53).
  it.each([
    '/unknown',
    '/shows',
    '/shows/add/more',
    '/library/watching',
    '/shows/99',
    '/shows/tmdb',
    '/shows/99/edit',
  ])(
    'shows the not-found page at %s and keeps the URL in the address bar',
    async (url) => {
      await harness.navigateByUrl(url, PageNotFound);

      expect(TestBed.inject(Location).path()).toBe(url);
    },
  );

  it.each<[string, Type<unknown>]>([
    ['/', Home],
    ['/shows/add', ShowEditor],
    ['/shows/12', ShowPage],
    ['/shows/tmdb/1399', ShowPage],
    ['/shows/12/edit', ShowEditor],
  ])('still opens the real page at %s', async (url, page) => {
    await harness.navigateByUrl(url, page);

    // The show page asks TMDB for its show, which its own spec answers.
    httpTesting.match((request) => request.url.startsWith('/api/tmdb/'));
  });

  it('opens Library on Want to watch at /library', async () => {
    await harness.navigateByUrl('/library', Library);

    expect(TestBed.inject(Location).path()).toBe('/library/want-to-watch');
  });

  // The compiler checks that each route's status is a LibraryStatus, not that it is the right one.
  it.each<[string, LibraryStatus]>([
    ['/library/want-to-watch', 'want-to-watch'],
    ['/library/finished', 'finished'],
    ['/library/dropped', 'dropped'],
  ])('gives Library at %s the status %s', async (url, status) => {
    const library = await harness.navigateByUrl(url, Library);

    expect(library.status()).toBe(status);
  });
});
