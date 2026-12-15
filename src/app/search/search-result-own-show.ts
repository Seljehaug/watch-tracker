import {Component, input} from '@angular/core';
import {RouterLink} from '@angular/router';
import {TrackedShow} from '../shows/tracked-show';
import {SearchResultStatus} from './search-result-status';
import {NgOptimizedImage} from '@angular/common';
import {provideTmdbPosterLoader} from '../tmdb/tmdb-poster-loader';
import {SearchResultDetails} from './search-result-details';

@Component({
  imports: [RouterLink, SearchResultStatus, NgOptimizedImage, SearchResultDetails],
  selector: 'app-search-result-own-show',
  providers: [provideTmdbPosterLoader()],
  styles: `
    @use '../shows/show-card-sizes' as card;
    @use 'search-result-layout' as result;

    @include result.layout;
    @include result.buttons-or-status;
    @include result.details;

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

          @if (show().tmdbId; as tmdbId) {
            @defer (on viewport) {
              <app-search-result-details [tmdbId]="tmdbId" />
            } @placeholder {
              <div class="result-details">
                <p class="result-meta result-empty"></p>
                <p class="result-meta result-empty"></p>
                <p class="result-meta result-services"></p>
              </div>
            }
          }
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
