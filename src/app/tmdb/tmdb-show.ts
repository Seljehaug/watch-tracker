export interface TmdbShow {
  readonly tmdbId: number;
  readonly title: string;
  readonly firstAirDate?: string;
  readonly originCountries: string[];
  readonly genres: string[];
  readonly posterPath?: string;
  readonly backdropPath?: string;
}
