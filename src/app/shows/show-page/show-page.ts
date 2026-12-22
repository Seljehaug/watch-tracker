import {Component, computed, ElementRef, inject, input, viewChild} from '@angular/core';
import {HttpErrorResponse} from '@angular/common/http';
import {RouterLink} from '@angular/router';
import {ShowStore} from '../show-store';
import {ShowListEmpty} from '../show-list-empty/show-list-empty';
import {TmdbApi} from '../../tmdb/tmdb-api';
import {toOptionalNumber} from '../../shared/to-optional-number';

@Component({
  imports: [RouterLink, ShowListEmpty],
  selector: 'app-show-page',
  styles: `
    .title-placeholder {
      display: inline-block;
      vertical-align: middle;
      width: min(16rem, 70%);
      height: var(--font-size-big);
      border-radius: 999px;
      background: var(--color-placeholder);
    }

    .original-title {
      font-size: var(--font-size-small);
      color: var(--color-text-muted);
    }

    .page-message {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: var(--spacing-1);
      margin-top: var(--spacing-1);
    }
  `,
  template: `
    <!-- One heading for every state: App focuses it after the navigation, before TMDB answers. -->
    <h1 #pageHeading tabindex="-1">
      @if (title(); as title) {
        {{ title }}
      } @else {
        <span class="title-placeholder" aria-hidden="true"></span>
        <span class="visually-hidden">Loading…</span>
      }
    </h1>

    @if (originalTitle(); as originalTitle) {
      <p class="original-title">{{ originalTitle }}</p>
    }

    @if (show()) {
      @if (detailsResource.error()) {
        <app-show-list-empty
          role="alert"
          iconName="alert-circle"
          heading="Couldn't load the show's details"
          description="Check your connection and try again."
        >
          <button type="button" class="button button-secondary" (click)="tryAgain()">
            Try again
          </button>
        </app-show-list-empty>
      }
    } @else if (notFound()) {
      <div class="page-message" role="alert">
        <p class="text-muted">
          <span class="visually-hidden">Show not found. </span>
          This show never made it past the pilot – or the link is broken.
        </p>
        <a routerLink="/search" class="button button-primary">Search for a show</a>
      </div>
    } @else if (detailsResource.error()) {
      <div class="page-message" role="alert">
        <p class="text-muted">
          <span class="visually-hidden">Couldn't load the show. </span>
          Check your connection and try again.
        </p>
        <button type="button" class="button button-secondary" (click)="tryAgain()">
          Try again
        </button>
      </div>
    }
  `,
})
export class ShowPage {
  private readonly showStore = inject(ShowStore);
  private readonly tmdbApi = inject(TmdbApi);
  private readonly pageHeading = viewChild.required<ElementRef<HTMLElement>>('pageHeading');

  // One of the two, from the address.
  readonly showId = input(undefined, {transform: toOptionalNumber});
  readonly tmdbId = input(undefined, {transform: toOptionalNumber});

  protected readonly show = computed(() => {
    const showId = this.showId();
    return showId ? this.showStore.getShowById(showId) : null;
  });

  // Either the show's own TMDB id, or the address's. A show added by hand has none.
  private readonly detailsTmdbId = computed(() => this.show()?.tmdbId ?? this.tmdbId());

  protected readonly detailsResource = this.tmdbApi.details(this.detailsTmdbId);

  protected readonly notFound = computed(() => {
    const error = this.detailsResource.error();
    return error instanceof HttpErrorResponse && error.status === 404;
  });

  // Title of own show is immediately available, for TMDB show we must wait for the details
  protected readonly title = computed(() => {
    const show = this.show();
    if (show) return show.title;
    if (this.detailsResource.hasValue()) return this.detailsResource.value().title;
    if (this.notFound()) return 'Show not found';
    if (this.detailsResource.error()) return "Couldn't load the show";
    return undefined;
  });

  protected readonly originalTitle = computed(() =>
    this.detailsResource.hasValue() ? this.detailsResource.value().originalTitle : undefined,
  );

  protected tryAgain(): void {
    this.detailsResource.reload();
    this.pageHeading().nativeElement.focus();
  }
}
