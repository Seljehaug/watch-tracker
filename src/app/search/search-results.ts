import {Component, input} from '@angular/core';
import {TmdbShow} from '../tmdb/tmdb-show';
import {SearchResult} from './search-result';

@Component({
  imports: [SearchResult],
  selector: 'app-search-results',
  styles: `
    .search-results {
      display: flex;
      flex-direction: column;
      gap: var(--spacing-1);
      margin-top: var(--spacing-1);
      list-style: none;
    }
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
