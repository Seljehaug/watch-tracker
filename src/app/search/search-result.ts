import {afterRenderEffect, Component, computed, ElementRef, input, output, viewChild} from '@angular/core';
import {TmdbShow} from '../tmdb/tmdb-show';
import {toYears} from '../tmdb/tmdb-show-format';
import {provideTmdbPosterLoader} from '../tmdb/tmdb-poster-loader';
import {NgOptimizedImage} from '@angular/common';
import {SearchResultDetails} from './search-result-details';
import {SvgIcon} from '../shared/svg-icon/svg-icon';
import {ShowStatus, toStatusLabel} from '../shows/show-status';
import {RouterLink} from '@angular/router';
import {TrackedShow} from '../shows/tracked-show';
import {SearchResultStatus} from './search-result-status';

@Component({
  imports: [
    NgOptimizedImage,
    SearchResultDetails,
    SvgIcon,
    RouterLink,
    SearchResultStatus
  ],
  selector: 'app-search-result',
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

    // An own show's title links over the whole result, as on the card.
    .search-result {
      @include card.link-over-card;
    }

    .result-actions button {
      padding: 0;
    }

    .add-want-to-watch {
      border-color: var(--color-border);
      background: transparent;
      color: var(--color-text);
    }

    // The accent icon identifies it (7.9:1), so the tint and border need no contrast.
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
          <!-- At most about 6.5rem wide. -->
          <img [ngSrc]="path" fill sizes="7rem" [priority]="priority()" alt="" />
        }
      </div>

      <div class="result-info">
        <div class="result-text">
          <h2 class="result-title">
            @if (ownShow(); as ownShow) {
              <a #titleLink [routerLink]="['/shows', ownShow.id, 'edit']">{{ result().title }}</a>
            } @else {
              {{ result().title }}
            }
          </h2>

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

        @if (ownShow(); as ownShow) {
          <app-search-result-status [show]="ownShow" />
        } @else {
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
        }
      </div>
    </article>
  `,
})
export class SearchResult {
  readonly result = input.required<TmdbShow>();
  readonly ownShow = input<TrackedShow>();
  readonly priority = input(false);
  readonly saving = input(false);
  readonly add = output<ShowStatus>();

  private readonly titleLink = viewChild<ElementRef<HTMLAnchorElement>>('titleLink');

  // Only a press moves focus, not a status from a refresh.
  private focusTitleWhenAdded = false;

  constructor() {
    // The pressed button is gone once the show is added, so focus goes to the title. Both
    // signals are read before the return, so a change to either runs this again.
    afterRenderEffect(() => {
      const titleLink = this.titleLink();
      const saving = this.saving();
      if (!this.focusTitleWhenAdded || saving) return;

      titleLink?.nativeElement.focus();
      this.focusTitleWhenAdded = false;
    });
  }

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
    this.focusTitleWhenAdded = true;
    this.add.emit(status);
  }
}
