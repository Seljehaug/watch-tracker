export interface TmdbShowDetails {
  readonly tmdbId: number;
  readonly firstAirDate?: string;
  readonly genres: string[];
  readonly numberOfSeasons: number;
  readonly numberOfEpisodes: number;
  readonly lastAirDate?: string;
  readonly status: TmdbShowStatus;
  readonly streamingServices: TmdbStreamingService[];
}

// TMDB's statuses for a TV show, as it sends them.
export type TmdbShowStatus =
  | 'Returning Series'
  | 'In Production'
  | 'Planned'
  | 'Pilot'
  | 'Ended'
  | 'Canceled';

export interface TmdbStreamingService {
  readonly name: string;
  readonly type: 'subscription' | 'free' | 'ads';
}
