import {afterNextRender, Component, DOCUMENT, inject, Injector} from '@angular/core';
import {NavigationEnd, Router, RouterOutlet} from '@angular/router';
import {Header} from './layout/header/header';
import {filter, skip} from 'rxjs';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {STATUS_TAB_SWITCH} from './shows/status-tabs/status-tabs';
import {BottomNav} from './layout/bottom-nav/bottom-nav';
import {navigationVisible} from './layout/navigation-visible';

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

  constructor() {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        skip(1),
        takeUntilDestroyed()
      )
      .subscribe((event) => {
        // A tab switch makes a new page, so focus goes to its current tab (D166): the one that
        // links here. Its aria-current is set a moment after the render, its href before.
        const target = this.router.lastSuccessfulNavigation()?.extras.info === STATUS_TAB_SWITCH
          ? `app-status-tabs a[href="${event.urlAfterRedirects}"]`
          : 'main h1';

        afterNextRender(() => {
          this.document.querySelector<HTMLElement>(target)?.focus({ preventScroll: true});
        }, { injector: this.injector });
      });
  }
}
