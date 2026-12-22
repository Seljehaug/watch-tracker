import { ComponentFixture, DeferBlockBehavior, DeferBlockState, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { ShowCard } from './show-card';
import type { TrackedShow } from '../tracked-show';
import type { TmdbShowDetails } from '../../tmdb/tmdb-show-details';

const succession: TrackedShow = {
  id: 1,
  title: 'Succession',
  status: 'finished',
  lastWatched: { season: 4, episode: 10 },
  addedAt: '2026-11-01T12:00:00.000Z',
  updatedAt: '2026-11-01T12:00:00.000Z',
};

// Succession as TMDB's details have it, with its services in Norway.
const successionDetails: TmdbShowDetails = {
  tmdbId: 76331,
  title: 'Succession',
  type: 'Scripted',
  voteAverage: 8.3,
  voteCount: 2500,
  genres: ['Drama'],
  numberOfSeasons: 4,
  numberOfEpisodes: 39,
  status: 'Ended',
  seasons: [
    { number: 1, episodeCount: 10 },
    { number: 2, episodeCount: 10 },
    { number: 3, episodeCount: 9 },
    { number: 4, episodeCount: 10 },
  ],
  streamingServices: [
    { name: 'Strim', type: 'subscription' },
    { name: 'HBO Max', type: 'subscription' },
  ],
};

describe('ShowCard', () => {
  let fixture: ComponentFixture<ShowCard>;
  let httpTesting: HttpTestingController;

  // The services wait until the card comes into view; the tests bring them in by hand.
  function render(show: TrackedShow): HTMLElement {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
      deferBlockBehavior: DeferBlockBehavior.Manual,
    });
    httpTesting = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ShowCard);
    fixture.componentRef.setInput('show', show);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  async function comeIntoView() {
    for (const deferBlock of await fixture.getDeferBlocks()) {
      await deferBlock.render(DeferBlockState.Complete);
    }
  }

  const servicesLine = (card: HTMLElement) => card.querySelector('.show-details')?.textContent?.trim();

  const spokenProgress = (card: HTMLElement) =>
    card.querySelector('.visually-hidden')?.textContent?.trim();

  // The store and the server leave these shows alone, so the card must offer no steps.
  it.each([
    ['finished', 'Ended at season 4, episode 10'],
    ['dropped', 'Stopped at season 4, episode 10'],
  ] as const)('shows the progress as text, with no stepper, on %s', (status, spoken) => {
    const card = render({ ...succession, status });

    expect(card.querySelectorAll('button')).toHaveLength(0);
    expect(spokenProgress(card)).toBe(spoken);
  });

  it('says only "Not started" on a finished show with no progress', () => {
    const card = render({ ...succession, lastWatched: undefined });

    expect(spokenProgress(card)).toBe('Not started');
  });

  // A stored poster TMDB no longer has would otherwise leave an empty place, and it only shows
  // when it happens (D199).
  it('shows the initials when the poster fails to load', async () => {
    const card = render({ ...succession, posterPath: '/gone.jpg' });
    const poster = card.querySelector('img');
    expect(poster).not.toBeNull();

    poster?.dispatchEvent(new Event('error'));
    await fixture.whenStable();

    expect(card.querySelector('img')).toBeNull();
    expect(card.querySelector('.show-thumbnail')?.textContent?.trim()).toBe('S');
  });

  // The second card becomes first when a show is started on Want to watch, and NgOptimizedImage
  // throws in development when its priority changes.
  it('keeps its poster when it becomes the first card', async () => {
    const card = render({ ...succession, posterPath: '/succession.jpg' });

    fixture.componentRef.setInput('priority', true);
    await fixture.whenStable();

    expect(card.querySelector('img')).not.toBeNull();
  });

  // By TMDB's id, not ours: another show's services would look just as right.
  it("shows the services of the card's TMDB show once it comes into view", async () => {
    const card = render({ ...succession, tmdbId: 76331 });

    await comeIntoView();
    httpTesting.expectOne('/api/tmdb/shows/76331').flush(successionDetails);
    await fixture.whenStable();

    expect(servicesLine(card)).toBe('Strim, HBO Max');
  });

  // A manual show has no TMDB id, so a request could only ask for /api/tmdb/shows/undefined.
  it('asks for no services for a manual show', async () => {
    render(succession);

    await comeIntoView();

    httpTesting.verify();
  });

  // Only happens when TMDB or the API fails, so a card broken by it would go unseen until then.
  it('leaves the line empty when the services fail to load', async () => {
    const card = render({ ...succession, tmdbId: 76331 });

    await comeIntoView();
    httpTesting
      .expectOne('/api/tmdb/shows/76331')
      .flush(null, { status: 500, statusText: 'Internal Server Error' });
    await fixture.whenStable();

    expect(servicesLine(card)).toBe('');
  });
});
