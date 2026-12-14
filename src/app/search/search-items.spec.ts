import type { TrackedShow } from '../shows/tracked-show';
import type { TmdbShow } from '../tmdb/tmdb-show';
import { toSearchItems } from './search-items';

let nextId = 1;
const ownShow = (title: string, tmdbId?: number): TrackedShow => ({
  id: nextId++,
  title,
  status: 'watching',
  tmdbId,
  addedAt: '2026-12-01T00:00:00+00:00',
  updatedAt: '2026-12-01T00:00:00+00:00',
});

const tmdbShow = (title: string, tmdbId: number): TmdbShow => ({
  tmdbId,
  title,
  originCountries: ['US'],
  genres: [],
});

describe('toSearchItems', () => {
  it('puts an own match first as its TMDB show, and TMDB’s others after it', () => {
    const see = ownShow('See', 80752);
    const seeOnTmdb = tmdbShow('See', 80752);
    const seeDadRun = tmdbShow('See Dad Run', 44006);

    expect(toSearchItems([see], [seeDadRun, seeOnTmdb], [see])).toEqual([
      { source: 'tmdb', tmdbShow: seeOnTmdb, ownShow: see },
      { source: 'tmdb', tmdbShow: seeDadRun, ownShow: undefined },
    ]);
  });

  // Added by hand, or not on TMDB's first page.
  it('keeps an own match alone, first, when TMDB doesn’t have it', () => {
    const byHand = ownShow('See You');
    const notOnTheFirstPage = ownShow('See No Evil', 61852);
    const seeDadRun = tmdbShow('See Dad Run', 44006);

    expect(
      toSearchItems([byHand, notOnTheFirstPage], [seeDadRun], [byHand, notOnTheFirstPage]),
    ).toEqual([
      { source: 'own', ownShow: byHand },
      { source: 'own', ownShow: notOnTheFirstPage },
      { source: 'tmdb', tmdbShow: seeDadRun, ownShow: undefined },
    ]);
  });

  // Just added from this search, or found by TMDB under another title.
  it('gives a TMDB show the own show with its id where TMDB puts it, when that isn’t an own match', () => {
    const see = ownShow('See', 80752);
    const seeDadRun = tmdbShow('See Dad Run', 44006);
    const seeOnTmdb = tmdbShow('See', 80752);

    expect(toSearchItems([], [seeDadRun, seeOnTmdb], [see])).toEqual([
      { source: 'tmdb', tmdbShow: seeDadRun, ownShow: undefined },
      { source: 'tmdb', tmdbShow: seeOnTmdb, ownShow: see },
    ]);
  });

  // Two devices with old lists can add a show twice (D196).
  it('has a TMDB show once when two own shows have its id', () => {
    const see = ownShow('See', 80752);
    const seeAgain = ownShow('See', 80752);
    const seeOnTmdb = tmdbShow('See', 80752);

    expect(toSearchItems([see, seeAgain], [seeOnTmdb], [see, seeAgain])).toEqual([
      { source: 'tmdb', tmdbShow: seeOnTmdb, ownShow: see },
      { source: 'own', ownShow: seeAgain },
    ]);
  });
});
