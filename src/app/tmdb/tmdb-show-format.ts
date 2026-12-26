import {TmdbEpisode, TmdbShowDetails, TmdbShowStatus, TmdbStreamingService} from './tmdb-show-details';

const RUNNING_STATUSES: readonly TmdbShowStatus[] = ['Returning Series', 'In Production'];

export function toYears(firstAirDate?: string, details?: TmdbShowDetails): string {
  if (!firstAirDate) return '';

  const firstYear = firstAirDate.slice(0, 4);
  if (!details) return firstYear;
  if (RUNNING_STATUSES.includes(details.status)) return `${firstYear}–`;

  const lastYear = details.lastAirDate?.slice(0, 4);
  return lastYear && lastYear !== firstYear ? `${firstYear}–${lastYear}` : firstYear;
}

export function toSeasons(details?: TmdbShowDetails): string {
  if (!details || details.numberOfSeasons === 0) return '';
  return `${details.numberOfSeasons} ${details.numberOfSeasons === 1 ? 'season' : 'seasons'}`;
}

export function toServices(details?: TmdbShowDetails): string {
  if (!details) return '';
  if (details.streamingServices.length === 0) return 'Not streaming in Norway';

  // "ads" is free with ads, so it needs no subscription either.
  return details.streamingServices
    .map((service) => (service.type === 'subscription' ? service.name : `${service.name} (free)`))
    .join(', ');
}

// The details are cached for hours, so an episode whose date has passed may have aired since.
// One without a date is still shown. Dates are compared as 'yyyy-MM-dd' strings.
export function toNextEpisode(details: TmdbShowDetails, today: string): TmdbEpisode | undefined {
  const next = details.nextEpisodeToAir;
  if (!next) return undefined;
  if (next.airDate && next.airDate < today) return undefined;
  return next;
}

export interface TmdbScore {
  readonly score: string;
  readonly votes: string;
}

// With fewer votes the average says little.
const MIN_VOTES_FOR_SCORE = 50;

export function toScore(details: TmdbShowDetails): TmdbScore | undefined {
  if (details.voteCount < MIN_VOTES_FOR_SCORE) return undefined;
  return {
    score: `TMDB ${details.voteAverage.toFixed(1)}`,
    // A space between thousands, as in Norway: a comma reads as a decimal there.
    votes: `${details.voteCount.toLocaleString('nb-NO')} votes`,
  };
}

export interface StreamingServiceItem {
  readonly name: string;
  readonly note?: string;
  readonly logoPath?: string;
}

// A subscription, the usual case, needs no note.
const SERVICE_NOTES: Record<TmdbStreamingService['type'], string | undefined> = {
  subscription: undefined,
  free: 'Free',
  ads: 'With ads',
};

export function toServiceItems(details: TmdbShowDetails): StreamingServiceItem[] {
  return details.streamingServices.map(({name, type, logoPath}) => ({
    name,
    note: SERVICE_NOTES[type],
    logoPath,
  }));
}

const COUNTRY_NAMES = new Intl.DisplayNames(['en'], {type: 'region', style: 'short'});

// The countries whose English name takes "the": in the plural, islands, republics and emirates.
// "in the US", "in the Netherlands", "in the Faroe Islands".
const NAMES_WITH_THE = new Set([
  'US', 'GB', 'NL', 'PH', 'AE', 'DO', 'CF', 'BS', 'GM', 'MV', 'SC', 'KM',
  'FO', 'AX', 'IM', 'KY', 'FK', 'VG', 'VI', 'TC', 'CK', 'MH', 'MP', 'SB',
]);

// Where the next episode's date is from: "in the US". Empty for Norway, as the date is then our
// own, and for a channel that is the same everywhere, as Netflix.
export function toAirCountry(details: TmdbShowDetails): string {
  const code = details.networkCountry;
  if (!code || code === 'NO') return '';
  const name = COUNTRY_NAMES.of(code) ?? code;
  return NAMES_WITH_THE.has(code) ? `in the ${name}` : `in ${name}`;
}
