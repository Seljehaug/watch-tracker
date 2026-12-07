import {Component, computed, input} from '@angular/core';
import {TmdbShow} from '../tmdb/tmdb-show';
import {provideTmdbPosterLoader} from '../tmdb/tmdb-poster-loader';
import {NgOptimizedImage} from '@angular/common';

@Component({
  imports: [
    NgOptimizedImage
  ],
  selector: 'app-search-result',
  providers: [provideTmdbPosterLoader()],
  styles: `
    @use '../shows/show-card-sizes' as card;
    @use 'search-result-layout' as result;

    @include result.layout;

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

    .result-meta {
      font-size: var(--font-size-small);
      color: var(--color-text-muted);
      font-variant-numeric: tabular-nums;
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

        @if (firstYear(); as year) {
          <p class="result-meta">
            <time [dateTime]="result().firstAirDate">{{ year }}</time>
          </p>
        }

        @if (genres(); as genres) {
          <p class="result-meta">
            {{ genres }}
          </p>
        }
      </div>
    </article>
  `,
})
export class SearchResult {
  readonly result = input.required<TmdbShow>();
  readonly priority = input(false);

  // The date is in the format of "2008-01-20", and missing when TMDB has none.
  protected readonly firstYear = computed(() => this.result().firstAirDate?.slice(0, 4));

  protected readonly genres = computed(() => this.result().genres.join(', '));
}
