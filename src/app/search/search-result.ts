import {Component, computed, input, output} from '@angular/core';
import {TmdbShow} from '../tmdb/tmdb-show';
import {toYears} from '../tmdb/tmdb-show-format';
import {provideTmdbPosterLoader} from '../tmdb/tmdb-poster-loader';
import {NgOptimizedImage} from '@angular/common';
import {SearchResultDetails} from './search-result-details';
import {SvgIcon} from '../shared/svg-icon/svg-icon';
import {ShowStatus, toStatusLabel} from '../shows/show-status';

@Component({
  imports: [
    NgOptimizedImage,
    SearchResultDetails,
    SvgIcon
  ],
  selector: 'app-search-result',
  providers: [provideTmdbPosterLoader()],
  styles: `
    @use 'search-result-layout' as result;

    @include result.layout;
    @include result.actions;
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

    .result-actions button {
      padding: 0;
    }

    // Outlined, as the app's secondary buttons.
    .add-want-to-watch {
      border-color: var(--color-border);
      background: transparent;
      color: var(--color-text);
    }

    // Quiet accent: the icon identifies it (7.9:1), so its tint and border need no contrast.
    .add-watching {
      border-color: var(--color-accent-border);
      background: var(--color-accent-soft);
      color: var(--color-accent);
    }
  `,
  template: `
    <article class="search-result card">
      <div class="poster">
        @if (result().posterPath; as path) {
          <!-- The poster is at most about 6.5rem wide, as on the show card, so the browser picks a file that size. -->
          <img [ngSrc]="path" fill sizes="7rem" [priority]="priority()" alt="" />
        }
      </div>

      <div class="result-info">
        <div class="result-text">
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

        <div class="result-actions">
          <button
            type="button"
            class="add-want-to-watch"
            (click)="addTo('want-to-watch')"
            [attr.aria-label]="addToWantToWatchLabel()"
            [attr.aria-disabled]="saving() || null"
          >
            <app-svg-icon name="bookmark" />
          </button>
          <button
            type="button"
            class="add-watching"
            (click)="addTo('watching')"
            [attr.aria-label]="addToWatchingLabel()"
            [attr.aria-disabled]="saving() || null"
          >
            <app-svg-icon name="plus" />
          </button>
        </div>
      </div>
    </article>
  `,
})
export class SearchResult {
  readonly result = input.required<TmdbShow>();
  readonly priority = input(false);
  readonly saving = input(false);
  readonly add = output<ShowStatus>();

  protected readonly firstYear = computed(() => toYears(this.result().firstAirDate));
  protected readonly genreLine = computed(() => this.result().genres.join(', '));

  protected readonly addToWantToWatchLabel = computed(() => this.toAddLabel('want-to-watch'));
  protected readonly addToWatchingLabel = computed(() => this.toAddLabel('watching'));

  private toAddLabel(status: ShowStatus): string {
    const year = this.firstYear();
    const show = year ? `${this.result().title} (${year})` : this.result().title;
    return `Add ${show} to ${toStatusLabel(status)}`;
  }

  protected addTo(status: ShowStatus): void {
    if (this.saving()) return;
    this.add.emit(status);
  }
}
