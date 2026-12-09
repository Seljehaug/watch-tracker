import {TmdbShowDetails, TmdbShowStatus} from './tmdb-show-details';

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
