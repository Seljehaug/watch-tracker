import {Component, computed, DOCUMENT, inject, input} from '@angular/core';

import {PageHeader} from '../shared/page-header/page-header';
import {SearchField} from './search-field';
import {TmdbApi} from '../tmdb/tmdb-api';
import {ShowListEmpty} from '../shows/show-list-empty/show-list-empty';
import {SearchResults} from './search-results';
import {SearchResultsSkeleton} from './search-results-skeleton';
import {ShowStore} from '../shows/show-store';
import {matchShows} from './match-shows';

type SearchState = 'idle' | 'searching' | 'failed' | 'no-results' | 'results';

@Component({
  imports: [
    PageHeader,
    SearchField,
    ShowListEmpty,
    SearchResults,
    SearchResultsSkeleton
  ],
  selector: 'app-search',
  styles: `
    :host {
      width: 100%;
      max-width: var(--container-inner-centered-max-width);
      margin-inline: auto;
    }

    .search-status {
      margin-top: var(--spacing-1);
      font-size: var(--font-size-small);
      color: var(--color-text-muted);
      font-variant-numeric: tabular-nums;
    }
  `,
  template: `
    <app-page-header heading="Search" class="visually-hidden"></app-page-header>

    <app-search-field />

    <!-- Outside the @switch, so its live region is in the DOM before its text changes. -->
    <p class="search-status" role="status" [class.visually-hidden]="state() === 'no-results'">
      {{ statusText() }}
    </p>

    @switch (state()) {
      @case ('idle') {
        <app-show-list-empty
          iconName="search"
          heading="Find a show"
          description="Search to add a show to your list, or to check if it's already there."
        />
      }
      @case ('searching') {
        <app-search-results [ownShows]="ownShowsMatchingSearch()" />
        <app-search-results-skeleton />
      }
      @case ('failed') {
        <app-search-results [ownShows]="ownShowsMatchingSearch()" />
        <app-show-list-empty
          role="alert"
          iconName="alert-circle"
          heading="Search isn't working right now"
          description="Check your connection and try again."
        >
          <button type="button" class="button button-secondary" (click)="tryAgain()">
            Try again
          </button>
        </app-show-list-empty>
      }
      @case ('no-results') {
        <app-show-list-empty
          iconName="search"
          [heading]="noResultsText()"
          description="Check the spelling, or add the show yourself."
        />
      }
      @case ('results') {
        <app-search-results [ownShows]="ownShowsMatchingSearch()" [results]="results()" />
      }
    }
  `,
})
export class Search {
  private readonly showStore = inject(ShowStore);
  private readonly tmdbApi = inject(TmdbApi);
  private readonly document = inject(DOCUMENT);

  readonly q = input<string>();

  protected readonly query = computed(() => this.q()?.trim() ?? '');

  protected readonly ownShowsMatchingSearch = computed(() =>
    matchShows(this.showStore.sortedShows(), this.query())
  );

  protected readonly searchResource = this.tmdbApi.search(this.query);

  protected readonly results = computed(() =>
    this.searchResource.hasValue() ? this.searchResource.value() : []
  );

  protected readonly resultCount = computed(() => this.ownShowsMatchingSearch().length + this.results().length);

  protected readonly state = computed<SearchState>(() => {
    if (this.searchResource.status() === 'idle') return 'idle';
    if (this.showStore.initialLoad() === 'loading' || this.searchResource.isLoading()) return 'searching';
    if (this.searchResource.error()) return 'failed';
    return this.resultCount() > 0 ? 'results' : 'no-results';
  });

  protected readonly noResultsText = computed(() => `No shows match “${this.query()}”`);

  // A failed search is read out by its alert, so the status is empty then.
  protected readonly statusText = computed(() => {
    switch (this.state()) {
      case 'searching':
        return 'Searching…';
      case 'no-results':
        return this.noResultsText();
      case 'results':
        return `${this.resultCount()} ${this.resultCount() === 1 ? 'show' : 'shows'}`;
      default:
        return '';
    }
  });

  protected tryAgain(): void {
    this.searchResource.reload();
    this.document.querySelector<HTMLElement>('main h1')?.focus();
  }
}
