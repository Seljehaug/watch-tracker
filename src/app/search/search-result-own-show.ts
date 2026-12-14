import {Component, input} from '@angular/core';
import {RouterLink} from '@angular/router';
import {TrackedShow} from '../shows/tracked-show';
import {SearchResultStatus} from './search-result-status';
import {NgOptimizedImage} from '@angular/common';
import {provideTmdbPosterLoader} from '../tmdb/tmdb-poster-loader';

@Component({
  imports: [RouterLink, SearchResultStatus, NgOptimizedImage],
  selector: 'app-search-result-own-show',
  providers: [provideTmdbPosterLoader()],
  styles: `
    @use '../shows/show-card-sizes' as card;
    @use 'search-result-layout' as result;

    @include result.layout;
    @include result.buttons-or-status;

    :host {
      display: block;
    }

    .search-result {
      @include card.link-over-card;
    }
  `,
  template: `
    <article class="search-result card">
      <div class="poster">
        @if (show().posterPath; as path) {
          <img [ngSrc]="path" fill sizes="7rem" [priority]="priority()" alt="" />
        }
      </div>

      <div class="result-info">
        <div class="result-text">
          <h2 class="result-title">
            <a [routerLink]="['/shows', show().id, 'edit']">{{ show().title }}</a>
          </h2>
        </div>

        <app-search-result-status [show]="show()" />
      </div>
    </article>
  `,
})
export class SearchResultOwnShow {
  readonly show = input.required<TrackedShow>();
  readonly priority = input(false);
}
