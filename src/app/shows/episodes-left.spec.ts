import { toEpisodesLeft, type EpisodesLeft } from './episodes-left';
import type { EpisodeRef } from './tracked-show';
import type { TmdbShowDetails } from '../tmdb/tmdb-show-details';

const details = (changes: Partial<TmdbShowDetails> = {}): TmdbShowDetails => ({
  tmdbId: 1,
  title: 'A show',
  type: 'Scripted',
  voteAverage: 0,
  voteCount: 0,
  genres: [],
  numberOfSeasons: 3,
  numberOfEpisodes: 28,
  status: 'Returning Series',
  seasons: [],
  streamingServices: [],
  ...changes,
});

const left = (text: string): EpisodesLeft => ({ kind: 'episodes-left', text });
const caughtUp: EpisodesLeft = { kind: 'caught-up' };

// TMDB's counts include episodes not aired yet (D218): season 2 has ten, and eight have aired. The
// text counts them all, but you are caught up once the aired ones are watched (D226).
describe('toEpisodesLeft', () => {
  const airing = details({
    seasons: [
      { number: 1, episodeCount: 10 },
      { number: 2, episodeCount: 10 },
      { number: 3, episodeCount: 8 },
    ],
    lastEpisodeToAir: { season: 2, episode: 8 },
  });

  it.each<[string, EpisodeRef | undefined, EpisodesLeft]>([
    ['counts season 1 before you start', undefined, left('10 episodes left in season 1')],
    [
      "goes on to the next season after a season's last episode",
      { season: 1, episode: 10 },
      left('10 episodes left in season 2'),
    ],
    ['says episode for one', { season: 1, episode: 9 }, left('1 episode left in season 1')],
    [
      'counts the episodes not aired yet',
      { season: 2, episode: 7 },
      left('3 episodes left in season 2'),
    ],
    ['is caught up at the last aired episode', { season: 2, episode: 8 }, caughtUp],
    ['is caught up when you are ahead of TMDB', { season: 2, episode: 9 }, caughtUp],
  ])('%s', (_, lastWatched, expected) => {
    expect(toEpisodesLeft(airing, lastWatched)).toEqual(expected);
  });

  it('counts the aired episodes when TMDB has fewer in the season', () => {
    const lagging = details({
      seasons: [{ number: 1, episodeCount: 8 }],
      lastEpisodeToAir: { season: 1, episode: 9 },
    });

    expect(toEpisodesLeft(lagging, { season: 1, episode: 7 })).toEqual(
      left('2 episodes left in season 1'),
    );
  });

  it('is caught up in a season that has not started airing', () => {
    const between = details({
      seasons: [
        { number: 1, episodeCount: 10 },
        { number: 2, episodeCount: 8 },
      ],
      lastEpisodeToAir: { season: 1, episode: 10 },
    });

    expect(toEpisodesLeft(between, { season: 1, episode: 10 })).toEqual(caughtUp);
  });
});
