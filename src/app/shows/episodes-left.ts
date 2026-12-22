import {EpisodeRef} from './tracked-show';
import {TmdbShowDetails} from '../tmdb/tmdb-show-details';

export type EpisodesLeft =
  | {readonly kind: 'episodes-left'; readonly text: string}
  | {readonly kind: 'caught-up'};

// Episodes left in the season you're on, aired or not; caught up once all aired are watched.
export function toEpisodesLeft(details: TmdbShowDetails, lastWatched?: EpisodeRef): EpisodesLeft {
  const seasonOfNextEpisode = seasonOfNextEpisodeToWatch(details, lastWatched);
  const watched = lastWatched?.season === seasonOfNextEpisode ? lastWatched.episode : 0;
  const aired = airedEpisodes(details, seasonOfNextEpisode);
  if (aired <= watched) return {kind: 'caught-up'};

  // Never fewer than the aired ones: a gap in TMDB's numbering can make its count too low.
  const episodesInSeason = Math.max(seasonLength(details, seasonOfNextEpisode) ?? 0, aired);
  const count = episodesInSeason - watched;
  return {
    kind: 'episodes-left',
    text: `${count} ${count === 1 ? 'episode' : 'episodes'} left in season ${seasonOfNextEpisode}`,
  };
}

function seasonOfNextEpisodeToWatch(details: TmdbShowDetails, lastWatched?: EpisodeRef): number {
  if (!lastWatched) return 1;
  const length = seasonLength(details, lastWatched.season);
  return length && lastWatched.episode >= length ? lastWatched.season + 1 : lastWatched.season;
}

// How many of a season's episodes have aired. TMDB's count includes those not aired yet.
function airedEpisodes(details: TmdbShowDetails, season: number): number {
  const lastAired = details.lastEpisodeToAir;
  // Nothing has aired yet, in the show or in this season.
  if (!lastAired || season > lastAired.season) return 0;
  // The season that is airing: up to the last aired episode.
  if (season === lastAired.season) return lastAired.episode;
  // An earlier season has aired in full.
  return seasonLength(details, season) ?? 0;
}

function seasonLength(details: TmdbShowDetails, season: number): number | undefined {
  return details.seasons.find((s) => s.number === season)?.episodeCount;
}
