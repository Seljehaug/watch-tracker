import { CanActivateFn, RedirectCommand, Router } from '@angular/router';
import { inject } from '@angular/core';
import { ShowStore } from './show-store';
import { filter, map } from 'rxjs';

export const showExistsGuard: CanActivateFn = (route, state) => {
  const showStore = inject(ShowStore);
  const router = inject(Router);

  const showId = Number(route.paramMap.get('showId'));

  return showStore.initialLoad$.pipe(
    filter((initialLoadState) => initialLoadState !== 'loading'),
    map((initialLoadState) => {
      if (initialLoadState === 'failed') {
        return new RedirectCommand(router.parseUrl('/'), {
          browserUrl: state.url,
        });
      }

      if (!showId || !showStore.showExists(showId)) {
        const pageNotFound = router.parseUrl('/page-not-found');
        return new RedirectCommand(pageNotFound, {
          browserUrl: state.url,
        });
      }

      return true;
    }),
  );
};
