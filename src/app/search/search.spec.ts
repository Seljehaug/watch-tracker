import { Component, signal } from '@angular/core';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { AuthStore } from '../auth/auth-store';
import { ShowStore } from '../shows/show-store';
import type { TrackedShow } from '../shows/tracked-show';
import type { TmdbShow } from '../tmdb/tmdb-show';
import { Search } from './search';

// The page as the app shows it, in <main>, with q set as the address would set it.
@Component({
  imports: [Search],
  template: '<main><app-search [q]="q()" /></main>',
})
class TestPage {
  readonly q = signal<string | undefined>(undefined);
}

const aShow = (tmdbId: number): TmdbShow => ({
  tmdbId,
  title: `Show ${tmdbId}`,
  originCountries: ['US'],
  genres: [],
});

// As the API sends them, latest added first. Jul i Blåfjell was changed last.
const yourShows: TrackedShow[] = [
  {
    id: 2,
    title: 'Julenatt i Blåfjell',
    status: 'want-to-watch',
    addedAt: '2026-11-02T12:00:00.000Z',
    updatedAt: '2026-11-02T12:00:00.000Z',
  },
  {
    id: 1,
    title: 'Jul i Blåfjell',
    status: 'watching',
    addedAt: '2026-11-01T12:00:00.000Z',
    updatedAt: '2026-11-05T12:00:00.000Z',
  },
];

describe('Search', () => {
  let fixture: ComponentFixture<TestPage>;
  let httpTesting: HttpTestingController;

  // Logged in, so the store asks for your list. Each test answers it.
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideHttpClientTesting()] });
    httpTesting = TestBed.inject(HttpTestingController);
    TestBed.inject(AuthStore);
    httpTesting.expectOne('/api/auth/user').flush({ email: 'test@example.com' });
    TestBed.inject(ShowStore);
    fixture = TestBed.createComponent(TestPage);
    TestBed.tick();
  });

  // Reset also when verify() throws, or every later test fails with "already instantiated".
  afterEach(() => {
    try {
      httpTesting.verify();
    } finally {
      TestBed.resetTestingModule();
    }
  });

  const root = () => fixture.nativeElement as HTMLElement;
  const status = () => root().querySelector('[role="status"]');
  const statusText = () => status()?.textContent?.trim();
  const tryAgainButton = () => root().querySelector<HTMLButtonElement>('[role="alert"] button');
  // Only your shows link somewhere.
  const yourMatches = () =>
    Array.from(root().querySelectorAll('[role="list"] a'), (link) => link.textContent?.trim());

  function answerYourList(shows: TrackedShow[]): void {
    httpTesting.expectOne('/api/shows').flush(shows);
    TestBed.tick();
  }

  // Not whenStable: the search is a pending task until its answer comes.
  function search(q: string): void {
    fixture.componentInstance.q.set(q);
    TestBed.tick();
  }

  async function answer(query: string, shows: TmdbShow[]): Promise<void> {
    httpTesting.expectOne(`/api/tmdb/shows?query=${query}`).flush(shows);
    await fixture.whenStable();
  }

  async function fail(query: string): Promise<void> {
    httpTesting
      .expectOne(`/api/tmdb/shows?query=${query}`)
      .flush(null, { status: 500, statusText: 'Internal Server Error' });
    await fixture.whenStable();
  }

  describe('with your list', () => {
    beforeEach(() => answerYourList(yourShows));

    it('searches for the query without the spaces around it', async () => {
      search(' breaking ');

      await answer('breaking', []);
    });

    it('sends nothing for a query of only spaces', () => {
      search('   ');

      httpTesting.expectNone((request) => request.url === '/api/tmdb/shows');
    });

    // A live region added together with its text isn't read out.
    it('has its status in the page before typing, and says there that it searches, then the count', async () => {
      const statusBeforeTyping = status();
      expect(statusBeforeTyping).not.toBeNull();

      search('breaking');
      expect(status()).toBe(statusBeforeTyping);
      expect(statusText()).toBe('Searching…');

      await answer('breaking', [aShow(1)]);
      expect(statusText()).toBe('1 show');
    });

    // The heading shows it, but only the status is read out.
    it('says in its status that nothing matches', async () => {
      search('xyz');
      await answer('xyz', []);

      expect(statusText()).toBe('No shows match “xyz”');
    });

    // A show added by hand may not be on TMDB.
    it('counts a show only in your list, rather than saying nothing matches', async () => {
      search('julenatt');
      await answer('julenatt', []);

      expect(statusText()).toBe('1 show');
    });

    it('shows your matches latest changed first', async () => {
      search('jul');
      await answer('jul', [aShow(1)]);

      expect(yourMatches()).toEqual(['Jul i Blåfjell', 'Julenatt i Blåfjell']);
    });

    it('shows your matches while TMDB searches', async () => {
      search('jul');

      expect(yourMatches()).toHaveLength(2);
      await answer('jul', []);
    });

    it('shows your matches when TMDB fails', async () => {
      search('jul');
      await fail('jul');

      expect(yourMatches()).toHaveLength(2);
    });

    // The error is still there while the resource reloads.
    it('searches again on "Try again", and says it is searching rather than that it failed', async () => {
      search('breaking');
      await fail('breaking');

      tryAgainButton()?.click();
      TestBed.tick();

      expect(root().querySelector('[role="alert"]')).toBeNull();
      expect(statusText()).toBe('Searching…');
      await answer('breaking', [aShow(1)]);
    });

    it('moves focus to the page\'s heading on "Try again", as the button goes away', async () => {
      search('breaking');
      await fail('breaking');

      tryAgainButton()?.click();
      TestBed.tick();

      expect(document.activeElement).toBe(root().querySelector('main h1'));
      await answer('breaking', [aShow(1)]);
    });
  });

  // The page opened with a query, and TMDB answered first. The count is read out once, with both.
  it('says it is searching until your list has come, then counts both', async () => {
    search('julenatt');
    await answer('julenatt', [aShow(1)]);
    expect(statusText()).toBe('Searching…');

    answerYourList(yourShows);
    expect(statusText()).toBe('2 shows');
  });
});
