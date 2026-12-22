import { TmdbShowDetails, TmdbShowStatus, TmdbStreamingService } from './tmdb-show-details';
import { toSeasons, toServices, toYears } from './tmdb-show-format';

const details = (changes: Partial<TmdbShowDetails> = {}): TmdbShowDetails => ({
  tmdbId: 1,
  title: 'A show',
  type: 'Scripted',
  voteAverage: 0,
  voteCount: 0,
  genres: [],
  numberOfSeasons: 1,
  numberOfEpisodes: 10,
  status: 'Ended',
  seasons: [{ number: 1, episodeCount: 10 }],
  streamingServices: [],
  ...changes,
});

// The first year comes with the search and stays put; the details add the rest after it (D188).
describe('toYears', () => {
  it.each<[string, string | undefined, TmdbShowDetails | undefined, string]>([
    ['the first year only before the details come', '2022-02-17', undefined, '2022'],
    ['nothing without a first air date', undefined, details({ status: 'Planned' }), ''],
    [
      'one year when it ended the same year',
      '2022-12-01',
      details({ lastAirDate: '2022-12-01' }),
      '2022',
    ],
    ['one year when the last air date is missing', '2019-03-01', details(), '2019'],
  ])('%s', (_, firstAirDate, showDetails, years) => {
    expect(toYears(firstAirDate, showDetails)).toBe(years);
  });

  it.each<TmdbShowStatus>(['Ended', 'Canceled'])('closes the range once %s', (status) => {
    expect(toYears('2008-01-20', details({ status, lastAirDate: '2013-09-29' }))).toBe('2008–2013');
  });

  // A running show's last air date is its latest episode's, not an end.
  it.each<TmdbShowStatus>(['Returning Series', 'In Production'])(
    'leaves the range open while %s',
    (status) => {
      expect(toYears('2022-02-17', details({ status, lastAirDate: '2025-03-20' }))).toBe('2022–');
    },
  );
});

describe('toSeasons', () => {
  it.each<[string, TmdbShowDetails | undefined, string]>([
    ['nothing before the details come', undefined, ''],
    ['nothing for a show without seasons', details({ numberOfSeasons: 0 }), ''],
    ['one season', details({ numberOfSeasons: 1 }), '1 season'],
    ['several seasons', details({ numberOfSeasons: 3 }), '3 seasons'],
  ])('%s', (_, showDetails, count) => {
    expect(toSeasons(showDetails)).toBe(count);
  });
});

describe('toServices', () => {
  it('is empty before the details come, so the line keeps its place', () => {
    expect(toServices(undefined)).toBe('');
  });

  it('says so when no service has the show', () => {
    expect(toServices(details({ streamingServices: [] }))).toBe('Not streaming in Norway');
  });

  // Free with ads needs no subscription either.
  it("names the services in the API's order, the free ones and those with ads as free", () => {
    const streamingServices: TmdbStreamingService[] = [
      { name: 'Netflix', type: 'subscription' },
      { name: 'NRK TV', type: 'free' },
      { name: 'Pluto TV', type: 'ads' },
      { name: 'Max', type: 'subscription' },
    ];

    expect(toServices(details({ streamingServices }))).toBe(
      'Netflix, NRK TV (free), Pluto TV (free), Max',
    );
  });
});
