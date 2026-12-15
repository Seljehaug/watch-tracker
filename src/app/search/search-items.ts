import {TrackedShow} from '../shows/tracked-show';
import {TmdbShow} from '../tmdb/tmdb-show';

export type SearchItem =
  | { readonly source: 'own'; readonly ownShow: TrackedShow }
  | { readonly source: 'tmdb'; readonly tmdbShow: TmdbShow; readonly ownShow?: TrackedShow };

export function toSearchItems(
  ownMatches: readonly TrackedShow[],
  tmdbShows: readonly TmdbShow[],
  ownShows: readonly TrackedShow[],
): SearchItem[] {
  const ownMatchTmdbIds = new Set(ownMatches.map((ownShow) => ownShow.tmdbId));
  const ownShowsByTmdbId = new Map(ownShows.map((ownShow) => [ownShow.tmdbId, ownShow]));

  // The own matches first, always as own items, so one keeps its shape whether TMDB's page has it
  // or not, and while TMDB searches.
  const ownItems = ownMatches.map((ownShow): SearchItem => ({ source: 'own', ownShow }));

  // Then TMDB's other shows, each with the own show that has its id, such as one just added.
  const tmdbItems = tmdbShows
    .filter((tmdbShow) => !ownMatchTmdbIds.has(tmdbShow.tmdbId))
    .map((tmdbShow): SearchItem => ({
      source: 'tmdb',
      tmdbShow,
      ownShow: ownShowsByTmdbId.get(tmdbShow.tmdbId),
    }));

  return [...ownItems, ...tmdbItems];
}

// Unchanged when a TMDB show is added, so Angular keeps its result and its focus.
export function toSearchItemKey(item: SearchItem): string {
  return item.source === 'tmdb' ? `tmdb-${item.tmdbShow.tmdbId}` : `own-${item.ownShow.id}`;
}
