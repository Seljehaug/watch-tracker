import {Component, input, output} from '@angular/core';
import {TmdbShow} from '../tmdb/tmdb-show';
import {SearchResult} from './search-result';
import {SearchResultOwnShow} from './search-result-own-show';
import {ShowStatus} from '../shows/show-status';
import {SearchItem, toSearchItemKey} from './search-items';

export interface AddShowRequest {
  result: TmdbShow;
  status: ShowStatus;
}

@Component({
  imports: [SearchResult, SearchResultOwnShow],
  selector: 'app-search-results',
  styles: `
    @use 'search-result-layout' as result;

    @include result.list;
  `,
  template: `
    @if (items().length > 0) {
      <ul class="search-results" role="list">
        @for (item of items(); track toSearchItemKey(item)) {
          <li>
            <!-- The first poster is the LCP when the page opens with a query. -->
            @if (item.source === 'tmdb') {
              <app-search-result
                [result]="item.tmdbShow"
                [ownShow]="item.ownShow"
                [priority]="$first"
                [saving]="tmdbIdsBeingAdded().has(item.tmdbShow.tmdbId)"
                (add)="add.emit({ result: item.tmdbShow, status: $event })"
              />
            } @else {
              <app-search-result-own-show [show]="item.ownShow" [priority]="$first" />
            }
          </li>
        }
      </ul>
    }
  `,
})
export class SearchResults {
  readonly items = input.required<SearchItem[]>();

  readonly tmdbIdsBeingAdded = input<ReadonlySet<number>>(new Set());
  readonly add = output<AddShowRequest>();

  protected readonly toSearchItemKey = toSearchItemKey;
}
