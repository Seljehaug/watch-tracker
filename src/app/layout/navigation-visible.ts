import { inject, Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';

// Hides the main navigation on a page whose route has data: { hideNavigation: true }. Call it in
// a field initializer, as it uses inject().
export function navigationVisible(): Signal<boolean> {
  const router = inject(Router);

  return toSignal(
    router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => {
        // The header and App sit outside <router-outlet>, so they look up the page's route
        // themselves: the deepest one.
        let route = router.routerState.snapshot.root;
        while (route.firstChild) {
          route = route.firstChild;
        }
        return route.data['hideNavigation'] !== true;
      }),
    ),
    // Hidden until the first page is shown, so it doesn't flash before the login page.
    { initialValue: false },
  );
}
