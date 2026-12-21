import {Component, computed, inject, input, linkedSignal} from '@angular/core';
import {LibraryStatus} from '../shows/show-status';
import {InitialLoadState, ShowStore} from '../shows/show-store';
import {PageHeader} from '../shared/page-header/page-header';
import {ShowList} from '../shows/show-list/show-list';
import {ShowListSkeleton} from '../shows/show-list-skeleton/show-list-skeleton';
import {ShowListLoadError} from '../shows/show-list-load-error/show-list-load-error';
import {ShowListMessages} from '../shows/show-list-messages/show-list-messages';
import {EpisodeStepRequest, ShowId} from '../shows/tracked-show';
import {StatusTabs} from '../shows/status-tabs/status-tabs';

@Component({
  imports: [
    PageHeader,
    ShowList,
    ShowListSkeleton,
    ShowListLoadError,
    ShowListMessages,
    StatusTabs
  ],
  selector: 'app-library',
  styles: `
    :host {
      flex: 1;
      display: flex;
      flex-direction: column;
    }
  `,
  template: `
    <app-page-header heading="Library" [description]="description()">
      <app-status-tabs />
    </app-page-header>

    @if (displayLoading()) {
      <app-show-list-skeleton />
    } @else if (displayLoadingError()) {
      <app-show-list-load-error />
    } @else if (shows().length === 0) {
      <p class="text-muted spacing-top-1">Nothing here yet.</p>
    }
    @else {
      <app-show-list [shows]="shows()" (episodeStepped)="episodeStepped($event)"></app-show-list>
    }

    <!-- Outside the @ifs, so its live region is in the DOM before its text changes. -->
    <app-show-list-messages />
  `,
})
export class Library {
  private readonly showStore = inject(ShowStore);

  readonly status = input.required<LibraryStatus>();

  protected readonly displayLoading = computed(() => this.showStore.initialLoad() === 'loading');
  protected readonly displayLoadingError = computed(() => this.showStore.initialLoad() === 'failed');

  protected readonly showsWithStatus = computed(() => this.showStore.showsByStatus()[this.status()]);

  protected readonly description = computed(() => {
    if (this.displayLoading()) return 'Loading…';
    if (this.showStore.initialLoad() !== 'succeeded') return undefined;

    const count = this.showsWithStatus().length;
    const shows = `${count} ${count === 1 ? 'show' : 'shows'}`;

    switch (this.status()) {
      case 'want-to-watch':
        return `${shows} to watch`;
      case 'finished':
        return `${shows} finished`;
      case 'dropped':
        return `${shows} dropped`;
    }
  });

  // The tab's order the first time the list is loaded, null until then, and kept after that.
  private readonly openedOrder = linkedSignal<InitialLoadState, ShowId[] | null>({
    source: this.showStore.initialLoad,
    computation: (initialLoadState, previous) => {
      if (previous?.value) return previous.value;
      if (initialLoadState === 'succeeded') return this.showsWithStatus().map(show => show.id);
      return null;
    }
  });

  // Looked up among all the shows, so a card whose status changes stays until the tab opens again.
  // A deleted show leaves.
  protected readonly shows = computed(() => {
    const openedOrder = this.openedOrder();

    if (openedOrder === null) return [];

    const known = new Set(openedOrder);

    const allShowsById = new Map(this.showStore.shows().map((show) => [show.id, show]));

    // Given the tab's status after it opened, so they are the newest
    const added = this.showsWithStatus().filter(show => !known.has(show.id));
    const kept = openedOrder.map((id) => allShowsById.get(id)).filter((show) => show !== undefined);

    return [...added, ...kept];
  });

  protected episodeStepped(stepRequest: EpisodeStepRequest): void {
    this.showStore.stepEpisode(stepRequest);
  }
}
