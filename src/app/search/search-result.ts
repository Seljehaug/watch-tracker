import {Component, computed, input} from '@angular/core';
import {TmdbShow} from '../tmdb/tmdb-show';
import {toYears} from '../tmdb/tmdb-show-format';
import {provideTmdbPosterLoader} from '../tmdb/tmdb-poster-loader';
import {NgOptimizedImage} from '@angular/common';
import {SearchResultDetails} from './search-result-details';

@Component({
  imports: [
    NgOptimizedImage,
    SearchResultDetails
  ],
  selector: 'app-search-result',
  providers: [provideTmdbPosterLoader()],
  styles: `
    @use '../shows/show-card-sizes' as card;
    @use 'search-result-layout' as result;

    @include result.layout;
    @include result.details;

    :host {
      display: block;
    }

    .poster {
      position: relative;
      overflow: hidden;

      img {
        object-fit: cover;
      }
    }

    .result-title {
      font-size: var(--font-size-medium);
      font-weight: 600;
      line-height: card.$title-line-height;
    }
  `,
  template: `
    <article class="search-result card">
      <div class="poster">
        @if (result().posterPath; as path) {
          <img [ngSrc]="path" fill sizes="5rem" [priority]="priority()" alt="" />
        }
      </div>

      <div class="result-info">
        <h2 class="result-title">{{ result().title }}</h2>

        @defer (on viewport) {
          <app-search-result-details
            [tmdbId]="result().tmdbId"
            [firstAirDate]="result().firstAirDate"
            [genres]="result().genres"
          />
        } @placeholder {
          <div class="result-details">
            @if (firstYear(); as year) {
              <p class="result-meta result-years">
                <time [dateTime]="result().firstAirDate">{{ year }}</time>
              </p>
            }

            @if (genreLine(); as genres) {
              <p class="result-meta">{{ genres }}</p>
            }

            <p class="result-meta result-services"></p>
          </div>
        }
      </div>
    </article>
  `,
})
export class SearchResult {
  readonly result = input.required<TmdbShow>();
  readonly priority = input(false);

  protected readonly firstYear = computed(() => toYears(this.result().firstAirDate));
  protected readonly genreLine = computed(() => this.result().genres.join(', '));
}
