import {Component, computed, inject, input} from '@angular/core';
import {LibraryStatus} from '../shows/show-status';
import {ShowStore} from '../shows/show-store';
import {PageHeader} from '../shared/page-header/page-header';
import {ShowList} from '../shows/show-list/show-list';
import {ShowListSkeleton} from '../shows/show-list-skeleton/show-list-skeleton';
import {ShowListLoadError} from '../shows/show-list-load-error/show-list-load-error';

@Component({
  imports: [
    PageHeader,
    ShowList,
    ShowListSkeleton,
    ShowListLoadError
  ],
  selector: 'app-library',
  styles: ``,
  template: `
    <app-page-header heading="Library" [description]="description()"></app-page-header>

    @if (displayLoading()) {
      <app-show-list-skeleton />
    } @else if (displayLoadingError()) {
      <app-show-list-load-error />
    } @else if (showsWithStatus().length === 0) {
      <p class="text-muted spacing-top-1">Nothing here yet.</p>
    }
    @else {
      <app-show-list [shows]="showsWithStatus()"></app-show-list>
    }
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
}
