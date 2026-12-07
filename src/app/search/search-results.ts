import {Component, input} from '@angular/core';
import {TmdbShow} from '../tmdb/tmdb-show';
import {SearchResult} from './search-result';

@Component({
  imports: [SearchResult],
  selector: 'app-search-results',
  styles: `
    @use 'search-result-layout' as result;

    @include result.list;
  `,
  template: `
    <ul class="search-results" role="list">
      @for (result of results(); track result.tmdbId) {
        <li>
          <!-- The first poster loads at once: it is the LCP when the page opens with a query. -->
          <app-search-result [result]="result" [priority]="$first" />
        </li>
      }
    </ul>
  `,
})
export class SearchResults {
  readonly results = input.required<TmdbShow[]>();
}
