import {Component, input} from '@angular/core';
import {TmdbShow} from '../tmdb/tmdb-show';
import {SearchResult} from './search-result';
import {TrackedShow} from '../shows/tracked-show';
import {SearchResultOwnShow} from './search-result-own-show';

@Component({
  imports: [SearchResult, SearchResultOwnShow],
  selector: 'app-search-results',
  styles: `
    @use 'search-result-layout' as result;

    @include result.list;
  `,
  template: `
    @if (ownShows().length > 0 || results().length > 0) {
      <ul class="search-results" role="list">
        @for (show of ownShows(); track show.id) {
          <li>
            <app-search-result-own-show [show]="show" />
          </li>
        }
        @for (result of results(); track result.tmdbId) {
          <li>
            <!-- The first poster loads at once: it is the LCP when the page opens with a query. -->
            <app-search-result [result]="result" [priority]="$first" />
          </li>
        }
      </ul>
    }
  `,
})
export class SearchResults {
  readonly ownShows = input.required<TrackedShow[]>();
  readonly results = input<TmdbShow[]>([]);
}
