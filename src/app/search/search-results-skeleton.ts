import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-search-results-skeleton',
  styles: `
    @use '../shows/show-card-sizes' as card;
    @use 'search-result-layout' as result;

    @include result.list;
    @include result.layout;
    @include result.buttons-or-status;

    :host {
      display: block;
    }

    .skeleton-line {
      border-radius: 999px;
      background: var(--color-placeholder);
    }

    // As tall as the text and centred in its line, so the bars sit where the text does.
    .skeleton-title {
      width: 60%;
      height: var(--font-size-medium);
      margin-block: calc((card.$title-line-height - 1) * var(--font-size-medium) / 2);
    }

    .skeleton-year,
    .skeleton-genres {
      height: var(--font-size-small);
      margin-block: calc((card.$details-line-height - 1) * var(--font-size-small) / 2);
    }

    .skeleton-year {
      width: 2.5rem;
    }

    .skeleton-genres {
      width: 7rem;
    }

    // Room for the buttons, so the list doesn't move when the results come.
    .result-actions {
      min-height: var(--touch-target);
    }
  `,
  template: `
    <div class="search-results" aria-hidden="true">
      @for (_ of skeletonItems; track $index) {
        <div class="search-result card">
          <div class="poster"></div>
          <div class="result-info">
            <div class="result-text">
              <div class="skeleton-line skeleton-title"></div>
              <div class="skeleton-line skeleton-year"></div>
              <div class="skeleton-line skeleton-genres"></div>
            </div>
            <div class="result-actions"></div>
          </div>
        </div>
      }
    </div>
  `,
})
export class SearchResultsSkeleton {
  protected readonly numberOfItems = 4;
  protected readonly skeletonItems = Array.from({ length: this.numberOfItems });
}
