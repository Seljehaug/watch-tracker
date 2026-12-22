import { Component, signal } from '@angular/core';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { AuthStore } from '../auth/auth-store';
import type { ShowStatus } from '../shows/show-status';
import { ShowStore } from '../shows/show-store';
import type { TrackedShow } from '../shows/tracked-show';
import type { TmdbShow } from '../tmdb/tmdb-show';
import { AddedShowMessage } from './added-show-message';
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

  // Logged in, so the store asks for the list. Each test answers it.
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
  // Own shows link to their own page, TMDB's other shows to /shows/tmdb/.
  const yourMatches = () =>
    Array.from(
      root().querySelectorAll('[role="list"] a:not([href^="/shows/tmdb/"])'),
      (link) => link.textContent?.trim(),
    );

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

    // So its details aren't fetched again, and its lines don't go and come back.
    it('keeps the own matches’ results when TMDB answers', async () => {
      search('jul');
      const whileSearching = root().querySelector('app-search-result-own-show');

      await answer('jul', [aShow(1)]);

      expect(whileSearching).not.toBeNull();
      expect(root().querySelector('app-search-result-own-show')).toBe(whileSearching);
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

    // Once dismissed, it is never seen again, so a change that breaks it would go unnoticed.
    describe('the first-visit tip', () => {
      // jsdom has no checkVisibility. It reads display from the styles, but has no media queries.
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
      });

      afterEach(() => {
        localStorage.clear();
        Reflect.deleteProperty(Element.prototype, 'checkVisibility');
      });

      const gotItButton = () =>
        Array.from(root().querySelectorAll('button')).find(
          (button) => button.textContent?.trim() === 'Got it',
        );
      const addManuallyButton = () =>
        Array.from(root().querySelectorAll('a')).find(
          (link) => link.textContent?.trim() === 'Add a show manually',
        );

      it('stands in place of the empty state until "Got it", which moves focus to the field', () => {
        expect(gotItButton()).toBeDefined();
        expect(addManuallyButton()).toBeUndefined();

        gotItButton()?.click();
        TestBed.tick();

        expect(gotItButton()).toBeUndefined();
        expect(addManuallyButton()).toBeDefined();
        expect(document.activeElement).toBe(root().querySelector('input[type="search"]'));
      });

      it('moves focus to the header\'s field on "Got it" on a wide screen', () => {
        // A wide screen's rules, and a stand-in for the header's field.
        const style = document.head.appendChild(document.createElement('style'));
        style.textContent = 'main input[type="search"] { display: none; }';
        const headerField = document.body.appendChild(document.createElement('input'));
        headerField.type = 'search';
        onTestFinished(() => {
          style.remove();
          headerField.remove();
        });

        gotItButton()?.click();
        TestBed.tick();

        expect(document.activeElement).toBe(headerField);
      });
    });

    describe('adding a show', () => {
      const see: TmdbShow = {
        tmdbId: 80752,
        title: 'See',
        firstAirDate: '2019-11-01',
        originCountries: ['US'],
        genres: ['Drama'],
        posterPath: '/see-poster.jpg',
        backdropPath: '/see-backdrop.jpg',
      };
      const seeDadRun: TmdbShow = { ...aShow(44006), title: 'See Dad Run' };

      // What the API answers.
      const added = (status: ShowStatus): TrackedShow => ({
        id: 3,
        title: 'See',
        status,
        tmdbId: 80752,
        posterPath: '/see-poster.jpg',
        backdropPath: '/see-backdrop.jpg',
        addedAt: '2026-12-14T12:00:00.000Z',
        updatedAt: '2026-12-14T12:00:00.000Z',
      });

      // By name, so a wrong name finds nothing.
      const button = (name: string) =>
        root().querySelector<HTMLButtonElement>(`button[aria-label="${name}"]`);
      const alert = () => root().querySelector('[role="alert"]');
      // The page's second live region, after the count's.
      const messageRegion = () => root().querySelectorAll('[role="status"]')[1];
      // What a screen reader gets: all but what is aria-hidden.
      const readOut = (element: Element) => {
        const copy = element.cloneNode(true) as Element;
        copy.querySelectorAll('[aria-hidden="true"]').forEach((hidden) => hidden.remove());
        return copy.textContent?.replace(/\s+/g, ' ').trim();
      };
      const titles = () =>
        Array.from(root().querySelectorAll('[role="list"] h2'), (title) =>
          title.textContent?.trim(),
        );

      function press(name: string): void {
        button(name)?.click();
        TestBed.tick();
      }

      const expectAdd = () => httpTesting.expectOne({ method: 'POST', url: '/api/shows' });

      // The add ends after an await, so the page is drawn once more.
      async function settle(): Promise<void> {
        await fixture.whenStable();
        TestBed.tick();
      }

      async function addSee(): Promise<void> {
        press('Add See (2019) to Watching');
        expectAdd().flush(added('watching'));
        await settle();
      }

      // jsdom has no ResizeObserver, which the floating alert needs when an add fails.
      beforeEach(async () => {
        vi.stubGlobal(
          'ResizeObserver',
          class {
            observe = (): void => undefined;
            unobserve = (): void => undefined;
            disconnect = (): void => undefined;
          },
        );
        search('see');
        await answer('see', [seeDadRun, see]);
      });

      it.each<[string, ShowStatus]>([
        ['Add See (2019) to Watching', 'watching'],
        ['Add See (2019) to Want to watch', 'want-to-watch'],
      ])('adds the show with TMDB\'s id and images from "%s"', async (name, status) => {
        press(name);

        const request = expectAdd();
        expect(request.request.body).toEqual({
          title: 'See',
          status,
          tmdbId: 80752,
          posterPath: '/see-poster.jpg',
          backdropPath: '/see-backdrop.jpg',
        });
        request.flush(added(status));
        await fixture.whenStable();
      });

      // Both buttons wait, so the plus and the bookmark can't add the show twice.
      it('sends nothing on a second press while it saves', async () => {
        press('Add See (2019) to Watching');
        const request = expectAdd();

        press('Add See (2019) to Want to watch');

        expect(button('Add See (2019) to Want to watch')?.getAttribute('aria-disabled')).toBe(
          'true',
        );
        httpTesting.expectNone({ method: 'POST', url: '/api/shows' });
        request.flush(added('watching'));
        await fixture.whenStable();
      });

      it('says in an alert that it failed, and lets you try again', async () => {
        vi.spyOn(console, 'error').mockImplementation(() => undefined);
        press('Add See (2019) to Watching');
        expectAdd().flush(null, { status: 500, statusText: 'Internal Server Error' });
        await settle();

        expect(alert()?.textContent?.trim()).toBe("Couldn't add See to Watching.");

        press('Add See (2019) to Watching');
        expect(alert()).toBeNull();
        expectAdd().flush(added('watching'));
        await fixture.whenStable();
      });

      // Moved first, the list would jump (D198).
      it('shows the status where the result is once it is added', async () => {
        await addSee();

        expect(titles()).toEqual(['See Dad Run', 'See']);
        expect(button('Add See (2019) to Watching')).toBeNull();
        expect(statusText()).toBe('2 shows');
      });

      // The pressed button is gone.
      it("moves focus to the result's title once it is added", async () => {
        await addSee();

        expect(document.activeElement?.textContent?.trim()).toBe('See');
        expect(document.activeElement?.tagName).toBe('A');
      });

      // A live region added together with its text is often not read.
      it('says what was added in a live region that was there before it', async () => {
        const region = messageRegion();
        expect(region?.textContent?.trim()).toBe('');

        await addSee();

        expect(messageRegion()).toBe(region);
        expect(readOut(region.querySelector('p') as Element)).toBe('Added See to Watching.');
      });

      it('takes the message away when its time is up', async () => {
        await addSee();

        fixture.debugElement.query(By.directive(AddedShowMessage)).componentInstance.expired.emit();
        TestBed.tick();

        expect(messageRegion()?.textContent?.trim()).toBe('');
      });

      // One at a time: the alert alone, not under the last message.
      it('shows only the alert when a later add fails', async () => {
        vi.spyOn(console, 'error').mockImplementation(() => undefined);
        await addSee();

        press('Add See Dad Run to Watching');
        expectAdd().flush(null, { status: 500, statusText: 'Internal Server Error' });
        await settle();

        expect(alert()?.textContent?.trim()).toBe("Couldn't add See Dad Run to Watching.");
        expect(messageRegion()?.textContent?.trim()).toBe('');
      });

      it('puts a show added from this search first at the next query', async () => {
        await addSee();

        search('se');
        await answer('se', [seeDadRun, see]);

        expect(titles()).toEqual(['See', 'See Dad Run']);
      });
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
