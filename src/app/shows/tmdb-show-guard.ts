import { CanActivateFn, RedirectCommand, Router } from '@angular/router';
import { inject } from '@angular/core';
import { ShowStore } from './show-store';
import { filter, map } from 'rxjs';

// A show in your list goes on to its own page; other shows get the TMDB page. No replaceUrl, so
// Back still goes to the page the link came from. A TMDB address opened directly is replaced by
// the router itself.
export const tmdbShowGuard: CanActivateFn = (route, state) => {
  const showStore = inject(ShowStore);
  const router = inject(Router);

  const tmdbId = Number(route.paramMap.get('tmdbId'));
  if (!Number.isInteger(tmdbId) || tmdbId < 1) {
    return new RedirectCommand(router.parseUrl('/page-not-found'), { browserUrl: state.url });
  }

  return showStore.initialLoad$.pipe(
    filter((initialLoadState) => initialLoadState !== 'loading'),
    map((initialLoadState) => {
      if (initialLoadState === 'failed') {
        return new RedirectCommand(router.parseUrl('/'), { browserUrl: state.url });
      }

      const ownShow = showStore.getShowByTmdbId(tmdbId);
      return ownShow ? router.createUrlTree(['/shows', ownShow.id]) : true;
    }),
  );
};
