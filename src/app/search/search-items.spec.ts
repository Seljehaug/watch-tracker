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
  it('puts the own matches first as own items, and leaves TMDB’s copy of them out', () => {
    const see = ownShow('See', 80752);
    const byHand = ownShow('See You');
    const seeOnTmdb = tmdbShow('See', 80752);
    const seeDadRun = tmdbShow('See Dad Run', 44006);

    expect(toSearchItems([see, byHand], [seeDadRun, seeOnTmdb], [see, byHand])).toEqual([
      { source: 'own', ownShow: see },
      { source: 'own', ownShow: byHand },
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
});
