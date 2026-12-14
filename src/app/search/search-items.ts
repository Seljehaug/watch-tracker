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
  const tmdbShowsById = new Map(tmdbShows.map((tmdbShow) => [tmdbShow.tmdbId, tmdbShow]));
  const ownShowsByTmdbId = new Map(ownShows.map((ownShow) => [ownShow.tmdbId, ownShow]));
  const mergedTmdbIds = new Set<number>();

  // Own matches first, each merged with its TMDB show when TMDB has it, but a TMDB show only once.
  const ownItems = ownMatches.map((ownShow): SearchItem => {
    const tmdbShow = ownShow.tmdbId === undefined ? undefined : tmdbShowsById.get(ownShow.tmdbId);
    if (!tmdbShow || mergedTmdbIds.has(tmdbShow.tmdbId)) {
      return { source: 'own', ownShow };
    }

    mergedTmdbIds.add(tmdbShow.tmdbId);
    return { source: 'tmdb', tmdbShow, ownShow };
  });

  // Then TMDB's other shows, each with the own show that has its id, such as one just added.
  const tmdbItems = tmdbShows
    .filter((tmdbShow) => !mergedTmdbIds.has(tmdbShow.tmdbId))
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
