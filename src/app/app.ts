import {afterNextRender, Component, DOCUMENT, inject, Injector} from '@angular/core';
import {isActive, NavigationEnd, Router, RouterOutlet} from '@angular/router';
import {Header} from './layout/header/header';
import {filter, skip} from 'rxjs';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {STATUS_TAB_SWITCH} from './shows/status-tabs/status-tabs';
import {BottomNav} from './layout/bottom-nav/bottom-nav';
import {navigationVisible} from './layout/navigation-visible';
import {getVisibleSearchInput, SEARCH_FIELD_TYPING} from './search/search-field';

@Component({
  imports: [RouterOutlet, Header, BottomNav],
  selector: 'app-root',
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      min-height: 100dvh;
    }

    main {
      flex: 1;
      display: flex;
      flex-direction: column;
    }
  `,
  template: `
    <app-header />

    <main class="container">
      <router-outlet />
    </main>

    @if (navigationVisible()) {
      <app-bottom-nav />
    }
  `
})
export class App {
  private readonly router = inject(Router);
  private readonly injector = inject(Injector);
  private readonly document = inject(DOCUMENT);

  protected readonly navigationVisible = navigationVisible();

  private readonly onSearchPage = isActive('/search', this.router, {
    paths: 'exact',
    queryParams: 'ignored'
  });

  constructor() {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        skip(1),
        takeUntilDestroyed()
      )
      .subscribe((event) => {
        const info = this.router.lastSuccessfulNavigation()?.extras.info;

        // Typing in the search field changes the address, focus should stay in the field
        if (info === SEARCH_FIELD_TYPING) return;

        afterNextRender(() => {
          // A tab switch makes a new page, so focus goes to its current tab. Found by its href,
          // not aria-current: routerLinkActive sets aria-current only after this render.
          const target = info === STATUS_TAB_SWITCH
            ? this.document.querySelector<HTMLElement>(`app-status-tabs a[href="${event.urlAfterRedirects}"]`)
            : this.pageFocusTarget()

          target?.focus({ preventScroll: true});
        }, { injector: this.injector });
      });
  }

  private pageFocusTarget(): HTMLElement | null {
    if (this.onSearchPage()) {
      return getVisibleSearchInput(this.document);
    }

    return this.document.querySelector<HTMLElement>('main h1');
  }
}
