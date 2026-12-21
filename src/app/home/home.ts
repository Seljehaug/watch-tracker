import {Component, computed, DOCUMENT, inject, linkedSignal} from '@angular/core';
import { ShowStore, InitialLoadState } from '../shows/show-store';
import { ShowList } from '../shows/show-list/show-list';
import { ShowListEmpty } from '../shows/show-list-empty/show-list-empty';
import { RouterLink } from '@angular/router';
import { SvgIcon } from '../shared/svg-icon/svg-icon';
import { PageHeader } from '../shared/page-header/page-header';
import {EpisodeStepRequest, ShowId} from '../shows/tracked-show';
import { ShowListSkeleton } from '../shows/show-list-skeleton/show-list-skeleton';
import { ShowListLoadError } from '../shows/show-list-load-error/show-list-load-error';
import { ShowListMessages } from '../shows/show-list-messages/show-list-messages';
import {DemoTipStore} from './demo-tip-store';
import {AuthStore} from '../auth/auth-store';
import {DemoTip} from './demo-tip';

@Component({
  selector: 'app-home',
  styles: `
    :host {
      flex: 1;
      display: flex;
      flex-direction: column;
    }
  `,
  template: `
    <app-page-header heading="Continue watching" [description]="watchingText()"></app-page-header>

    @if (demoTipExpiresAt(); as expiresAt) {
      <app-demo-tip [expiresAt]="expiresAt" (dismissed)="dismissDemoTip()"></app-demo-tip>
    }

    @if (displayLoading()) {
      <app-show-list-skeleton/>
    } @else if (displayLoadingError()) {
      <app-show-list-load-error/>
    } @else {
      @if (watching().length > 0) {
        <app-show-list [shows]="watching()" (episodeStepped)="episodeStepped($event)"/>
      } @else {
        <app-show-list-empty
          iconName="tv"
          heading="Nothing on the go yet"
          description="Add the shows you're watching, and you'll always know where you stopped – and where to pick up."
        >
          <a routerLink="/search" class="button button-primary">
            <app-svg-icon name="plus"/>
            Add your first show
          </a>
        </app-show-list-empty>
      }
    }

    <!-- Outside the @ifs, so its live region is in the DOM before its text changes. -->
    <app-show-list-messages/>
  `,
  imports: [ShowList, ShowListEmpty, RouterLink, SvgIcon, PageHeader, ShowListSkeleton, ShowListLoadError, ShowListMessages, DemoTip],
})
export class Home {
  private readonly showStore = inject(ShowStore);
  private readonly demoTipStore = inject(DemoTipStore);
  private readonly authStore = inject(AuthStore);
  private readonly document = inject(DOCUMENT);

  private readonly loggedInUser = computed(() => this.authStore.getLoggedInUserOrNull());

  // null for a real user and once the tip is closed.
  protected readonly demoTipExpiresAt = computed(() => {
    const loggedInUser = this.loggedInUser();
    if (!loggedInUser?.demoExpiresAt) return null; // Not logged in, or a real user
    if (this.demoTipStore.isDismissedFor(loggedInUser.email)) return null;
    return loggedInUser.demoExpiresAt;
  });

  // The order the first time the list is loaded, null until then, and kept after that. A tapped
  // card stays where it is and moves to the top the next time the page opens.
  private readonly openedOrder = linkedSignal<InitialLoadState, ShowId[] | null>({
    source: this.showStore.initialLoad,
    computation: (initialLoadState, previous) => {
      if (previous?.value) return previous.value;
      if (initialLoadState === 'succeeded') return this.showStore.watching().map((show) => show.id);
      return null;
    },
  });

  protected readonly displayLoading = computed(() => this.showStore.initialLoad() === 'loading');
  protected readonly displayLoadingError = computed(() => this.showStore.initialLoad() === 'failed');

  protected readonly watching = computed(() => {
    const openedOrder = this.openedOrder();

    if (openedOrder === null) return [];

    const known = new Set(openedOrder);

    const current = this.showStore.watching();
    const showsById = new Map(this.showStore.shows().map((show) => [show.id, show]));

    // Started after the page opened, so they are the newest
    const added = current.filter((show) => !known.has(show.id));
    const kept = openedOrder.map((id) => showsById.get(id)).filter((show) => show !== undefined);

    return [...added, ...kept];
  });

  protected readonly watchingText = computed(() => {
    if (this.displayLoading()) return 'Loading…';
    if (this.showStore.initialLoad() !== 'succeeded') return undefined;
    const count = this.showStore.watching().length;
    return `${count} ${count === 1 ? 'show' : 'shows'} in progress`;
  });

  protected dismissDemoTip(): void {
    const loggedInUser = this.loggedInUser();
    if (loggedInUser) {
      this.demoTipStore.dismissFor(loggedInUser.email);
    }

    this.document.querySelector<HTMLElement>('main h1')?.focus();
  }

  protected episodeStepped(stepRequest: EpisodeStepRequest) {
    this.showStore.stepEpisode(stepRequest);
  }
}
