import { type EpisodeRef } from '../shows/tracked-show';

export interface TmdbShowDetails {
  readonly tmdbId: number;
  readonly title: string;
  readonly originalTitle?: string;
  readonly overview?: string;
  readonly posterPath?: string;
  readonly backdropPath?: string;
  readonly type: TmdbShowType;
  readonly voteAverage: number;
  readonly voteCount: number;
  readonly firstAirDate?: string;
  readonly genres: string[];
  readonly numberOfSeasons: number;
  readonly numberOfEpisodes: number;
  readonly lastAirDate?: string;
  readonly status: TmdbShowStatus;
  readonly seasons: TmdbSeason[];
  readonly lastEpisodeToAir?: TmdbEpisode;
  readonly nextEpisodeToAir?: TmdbEpisode;
  // The country code of the show's first channel ("US"), as its air dates are that country's.
  // Left out when the channel is the same everywhere, as Netflix.
  readonly networkCountry?: string;
  readonly streamingServices: TmdbStreamingService[];
}

// TMDB's types for a TV show, as it sends them.
export type TmdbShowType =
  | 'Documentary'
  | 'News'
  | 'Miniseries'
  | 'Reality'
  | 'Scripted'
  | 'Talk Show'
  | 'Video';

// TMDB's statuses for a TV show, as it sends them.
export type TmdbShowStatus =
  | 'Returning Series'
  | 'In Production'
  | 'Planned'
  | 'Pilot'
  | 'Ended'
  | 'Canceled';

export interface TmdbSeason {
  readonly number: number;
  readonly episodeCount: number;
  readonly airDate?: string;
}

export interface TmdbEpisode extends EpisodeRef {
  readonly airDate?: string;
}

export interface TmdbStreamingService {
  readonly name: string;
  readonly type: 'subscription' | 'free' | 'ads';
  // TMDB's image of the service, shown on the show page only.
  readonly logoPath?: string;
}
