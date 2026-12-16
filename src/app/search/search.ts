import {Component, computed, DOCUMENT, inject, input, linkedSignal, signal, untracked} from '@angular/core';

import {PageHeader} from '../shared/page-header/page-header';
import {SearchField} from './search-field';
import {TmdbApi} from '../tmdb/tmdb-api';
import {ShowListEmpty} from '../shows/show-list-empty/show-list-empty';
import {AddShowRequest, SearchResults} from './search-results';
import {SearchResultsSkeleton} from './search-results-skeleton';
import {ShowStore} from '../shows/show-store';
import {matchShows} from './match-shows';
import {SearchItem, toSearchItems} from './search-items';
import {RouterLink} from '@angular/router';
import {SvgIcon} from '../shared/svg-icon/svg-icon';
import {firstValueFrom} from 'rxjs';
import {toStatusLabel} from '../shows/show-status';
import {AlertError} from '../shared/alert-error/alert-error';
import {AlertFloating} from '../shared/alert-floating/alert-floating';
import {TrackedShow} from '../shows/tracked-show';
import {AddedShowMessage} from './added-show-message';
import {SearchTip} from './search-tip';
import {SearchTipStore} from './search-tip-store';

type SearchState = 'idle' | 'searching' | 'failed' | 'no-results' | 'results';

// The states with "Add manually" on the status line
const STATES_WITH_ADD_MANUALLY: readonly SearchState[] = ['searching', 'results', 'failed'];

@Component({
  imports: [
    PageHeader,
    SearchField,
    ShowListEmpty,
    SearchResults,
    SearchResultsSkeleton,
    RouterLink,
    SvgIcon,
    AlertError,
    AlertFloating,
    AddedShowMessage,
    SearchTip
  ],
  selector: 'app-search',
  styles: `
    @use '../../styles/sizes';

    :host {
      width: 100%;
      max-width: var(--container-inner-centered-max-width);
      margin-inline: auto;
    }

    // On wide screens the header has the field.
    @media (min-width: sizes.$breakpoint-wide) {
      app-search-field {
        display: none;
      }
    }

    // As tall as the link, so the row doesn't change height when it comes.
    .search-status-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: var(--spacing-1);
      min-height: var(--touch-target);
      margin-top: var(--spacing-half);
    }

    // Nothing to say before typing, so no room; the live region stays in the page.
    .search-status-row.before-typing {
      min-height: 0;
      margin-top: 0;
    }

    .search-status {
      font-size: var(--font-size-small);
      color: var(--color-text-muted);
      font-variant-numeric: tabular-nums;
    }

    .add-manually {
      display: inline-flex;
      align-items: center;
      gap: var(--spacing-half);
      min-height: var(--touch-target);
      font-size: var(--font-size-small);
      font-weight: 600;
      color: var(--color-accent);
    }

    .cant-find,
    .credit {
      text-align: center;
      font-size: var(--font-size-small);
      color: var(--color-text-muted);
    }

    .cant-find {
      margin-top: var(--spacing-2);
      overflow-wrap: anywhere;

      // Bold, since the accent is only 1.4:1 against the muted text around it (WCAG 1.4.1).
      a {
        color: var(--color-accent);
        font-weight: 700;
      }
    }

    .credit {
      margin-top: var(--spacing-1);
    }

    // One line, as wide as the page: a long query is cut short here, as the heading shows it whole.
    .add-query-manually {
      max-width: 100%;
      gap: 0;
      white-space: nowrap;
    }

    .query {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  `,
  template: `
    <app-page-header heading="Search" class="visually-hidden"></app-page-header>

    <app-search-field/>

    <div class="search-status-row" [class.before-typing]="state() === 'idle'">
      <!-- Outside the @switch, so its live region is in the DOM before its text changes. -->
      <p class="search-status" role="status" [class.visually-hidden]="state() === 'no-results'">
        {{ statusText() }}
      </p>

      @if (showsAddManually()) {
        <a class="add-manually" routerLink="/shows/add" [queryParams]="{ title: query() }">
          <app-svg-icon name="plus" size="small"/>
          Add manually
        </a>
      }
    </div>

    <!-- Outside the @switch, so a result and its details stay when TMDB's answer comes. -->
    <app-search-results
      [items]="listedItems()"
      [tmdbIdsBeingAdded]="tmdbIdsBeingAdded()"
      (add)="addShow($event)"
    />

    @switch (state()) {
      @case ('idle') {
        @if (showSearchTip()) {
          <app-search-tip (dismissed)="dismissSearchTip()"/>
        } @else {
          <app-show-list-empty
            iconName="search"
            heading="Find a show"
            description="Search to add a show to your list, or to check if it's already there."
          >
            <a routerLink="/shows/add" class="button button-secondary">Add a show manually</a>
          </app-show-list-empty>
        }
      }
      @case ('searching') {
        <app-search-results-skeleton/>
      }
      @case ('failed') {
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
        >
          <a
            routerLink="/shows/add"
            [queryParams]="{ title: query() }"
            class="button button-primary add-query-manually"
          >
            Add “<span class="query">{{ query() }}</span>” manually
          </a>
        </app-show-list-empty>
      }
      @case ('results') {
        <p class="cant-find">
          Can't find it?
          <a routerLink="/shows/add" [queryParams]="{ title: query() }">Add “{{ query() }}” manually</a>
        </p>

        @if (results().length > 0) {
          <p class="credit">Streaming info is provided by JustWatch.</p>
        }
      }
    }

    <!-- Outside the @switch, so it stays while the state changes. -->
    @if (failedAddMessage(); as message) {
      <app-alert-error appAlertFloating dismissible (dismissed)="failedAddRequest.set(null)">
        <p>{{ message }}</p>
      </app-alert-error>
    }

    <!-- Always here, so its live region is in the DOM before the message comes. -->
    <div role="status">
      @if (addedShow(); as show) {
        <app-added-show-message [show]="show" (expired)="addedShow.set(null)"/>
      }
    </div>
  `,
})
export class Search {
  private readonly searchTipStore = inject(SearchTipStore);
  private readonly showStore = inject(ShowStore);
  private readonly tmdbApi = inject(TmdbApi);
  private readonly document = inject(DOCUMENT);

  readonly q = input<string>();

  protected readonly query = computed(() => this.q()?.trim() ?? '');

  protected readonly showSearchTip = computed(() => !this.searchTipStore.dismissed());

  // Settled when the query changes or the list comes, so an added show keeps its place (D198).
  // Untracked, so a change to the list doesn't match again.
  private readonly ownMatchIds = linkedSignal({
    source: () => ({ query: this.query(), initialLoad: this.showStore.initialLoad() }),
    computation: ({ query }) =>
      untracked(() => matchShows(this.showStore.sortedShows(), query).map((show) => show.id)),
  });

  // The shows as they are now, so a refresh's changes show.
  protected readonly ownShowsMatchingSearch = computed(() => {
    const showsById = new Map(this.showStore.shows().map((show) => [show.id, show]));
    return this.ownMatchIds().map((id) => showsById.get(id)).filter((show) => show !== undefined);
  });

  protected readonly searchResource = this.tmdbApi.search(this.query);

  protected readonly results = computed(() =>
    this.searchResource.hasValue() ? this.searchResource.value() : []
  );

  protected readonly items = computed(() =>
    toSearchItems(this.ownShowsMatchingSearch(), this.results(), this.showStore.shows())
  );

  // While TMDB searches or fails.
  protected readonly ownItems = computed(() =>
    this.ownShowsMatchingSearch().map((ownShow): SearchItem => ({ source: 'own', ownShow }))
  );

  protected readonly listedItems = computed(() =>
    this.state() === 'results' ? this.items() : this.ownItems()
  );

  protected readonly resultCount = computed(() => this.items().length);

  protected readonly state = computed<SearchState>(() => {
    if (this.searchResource.status() === 'idle') return 'idle';
    if (this.showStore.initialLoad() === 'loading' || this.searchResource.isLoading()) return 'searching';
    if (this.searchResource.error()) return 'failed';
    return this.resultCount() > 0 ? 'results' : 'no-results';
  });

  protected readonly showsAddManually = computed(() =>
    STATES_WITH_ADD_MANUALLY.includes(this.state())
  );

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

  protected dismissSearchTip(): void {
    this.searchTipStore.dismiss();
    this.document.querySelector<HTMLElement>('main input[type="search"]')?.focus();
  }

  protected tryAgain(): void {
    this.searchResource.reload();
    this.document.querySelector<HTMLElement>('main h1')?.focus();
  }

  protected readonly tmdbIdsBeingAdded = signal<ReadonlySet<number>>(new Set());
  protected readonly failedAddRequest = signal<AddShowRequest | null>(null);
  protected readonly addedShow = signal<TrackedShow | null>(null);

  protected readonly failedAddMessage = computed(() => {
    const failed = this.failedAddRequest();
    if (!failed) return null;
    return `Couldn't add ${failed.result.title} to ${toStatusLabel(failed.status)}.`;
  });

  protected async addShow(addShowRequest: AddShowRequest) {
    const { result, status } = addShowRequest;

    this.failedAddRequest.set(null);
    this.addedShow.set(null);
    this.tmdbIdsBeingAdded.update((ids) => new Set(ids).add(result.tmdbId));

    try {
      const show = await firstValueFrom(this.showStore.add({
        title: result.title,
        status,
        tmdbId: result.tmdbId,
        posterPath: result.posterPath,
        backdropPath: result.backdropPath
      }));
      this.addedShow.set(show);
    }
    catch (error: unknown) {
      console.error(`Could not add ${result.title}`, error);
      this.failedAddRequest.set(addShowRequest);
    }
    finally {
      this.tmdbIdsBeingAdded.update((ids) => {
        const nextIds = new Set(ids);
        nextIds.delete(result.tmdbId);
        return nextIds;
      });
    }
  }
}
