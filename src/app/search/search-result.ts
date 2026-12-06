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

    :host {
      display: block;
    }

    .search-result {
      display: flex;
    }

    // Against the result's edge, as on the card. At least 2:3 tall, and taller when the title wraps.
    .poster {
      flex: none;
      width: card.$thumbnail-min-width;
      aspect-ratio: 2 / 3;
      // The result's radius less its border.
      border-start-start-radius: calc(var(--border-radius) - 1px);
      border-end-start-radius: calc(var(--border-radius) - 1px);
      background: var(--color-placeholder);
      position: relative;
      overflow: hidden;

      img {
        object-fit: cover;
      }
    }

    .result-info {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: var(--spacing-half);
      padding: var(--spacing-1);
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
      </div>
    </article>
  `,
})
export class SearchResult {
  readonly result = input.required<TmdbShow>();
  readonly priority = input(false);

  // The date is in the format of "2008-01-20", and missing when TMDB has none.
  protected readonly firstYear = computed(() => this.result().firstAirDate?.slice(0, 4));
}
