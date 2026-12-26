import {Component, computed, effect, ElementRef, inject, input, LOCALE_ID, viewChild} from '@angular/core';
import {HttpErrorResponse} from '@angular/common/http';
import {DatePipe, formatDate, NgOptimizedImage} from '@angular/common';
import {RouterLink} from '@angular/router';
import {ShowStore} from '../show-store';
import {ShowListEmpty} from '../show-list-empty/show-list-empty';
import {SvgIcon} from '../../shared/svg-icon/svg-icon';
import {JustWatchCredit} from '../../tmdb/justwatch-credit';
import {TmdbApi} from '../../tmdb/tmdb-api';
import {provideTmdbPosterLoader} from '../../tmdb/tmdb-poster-loader';
import {
  toAirCountry,
  toNextEpisode,
  toScore,
  toSeasons,
  toServiceItems,
  toYears,
} from '../../tmdb/tmdb-show-format';
import {toSeasonAndEpisode, toSpokenSeasonAndEpisode} from '../progress-pipe';
import {toOptionalNumber} from '../../shared/to-optional-number';
import {Title} from '@angular/platform-browser';

@Component({
  imports: [DatePipe, JustWatchCredit, NgOptimizedImage, RouterLink, ShowListEmpty, SvgIcon],
  selector: 'app-show-page',
  providers: [provideTmdbPosterLoader()],
  styles: `
    .placeholder-bar {
      display: inline-block;
      vertical-align: middle;
      height: 1em;
      border-radius: 999px;
      background: var(--color-placeholder);
    }

    .title-placeholder {
      width: min(16rem, 70%);
    }

    .years-placeholder {
      width: 6rem;
    }

    .fact-placeholder {
      width: 9rem;
    }

    .original-title,
    .added-manually {
      font-size: var(--font-size-small);
      color: var(--color-text-muted);
    }

    .hero {
      display: flex;
      gap: var(--spacing-1);
      margin-top: var(--spacing-1);
    }

    .poster {
      position: relative;
      flex: none;
      width: 6rem;
      aspect-ratio: 2 / 3;
      overflow: hidden;
      border-radius: var(--border-radius);
      background: var(--color-placeholder);

      img {
        object-fit: cover;
      }
    }

    .summary {
      display: flex;
      flex-direction: column;
      gap: var(--spacing-half);
      min-width: 0;
      font-size: var(--font-size-small);
      font-variant-numeric: tabular-nums;
    }

    .meta {
      display: flex;
      flex-wrap: wrap;
      column-gap: var(--spacing-half);
    }

    .show-section {
      margin-top: var(--spacing-2);

      h2 {
        margin-bottom: var(--spacing-half);
        font-size: var(--font-size-medium);
      }
    }

    .services {
      display: flex;
      flex-direction: column;
      gap: var(--spacing-half);
      list-style: none;
    }

    .service {
      display: flex;
      align-items: center;
      gap: var(--spacing-half);
    }

    .service-logo {
      flex: none;
      width: var(--icon-size-big);
      height: var(--icon-size-big);
      overflow: hidden;
      border-radius: calc(var(--border-radius) * 0.75);
      background: var(--color-placeholder);

      img {
        width: 100%;
        height: 100%;
      }
    }

    app-justwatch-credit {
      margin-top: var(--spacing-half);
      text-align: start;
    }

    .tmdb-link {
      display: inline-flex;
      align-items: center;
      gap: var(--spacing-half);
      min-height: var(--touch-target);
      font-size: var(--font-size-small);
      font-weight: 600;
      color: var(--color-accent);
    }

    .seasons {
      list-style: none;
    }

    .season {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: var(--spacing-1);
      padding-block: var(--spacing-half);
    }

    .season + .season {
      border-top: 1px solid var(--color-divider);
    }

    .season-details {
      font-size: var(--font-size-small);
      font-variant-numeric: tabular-nums;
    }

    .season-progress {
      color: var(--color-accent);
      font-weight: 600;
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
        <span class="placeholder-bar title-placeholder" aria-hidden="true"></span>
        <span class="visually-hidden">Loading…</span>
      }
    </h1>

    @if (originalTitle(); as originalTitle) {
      <p class="original-title">{{ originalTitle }}</p>
    }

    @if (isAddedManually()) {
      <p class="added-manually">Added manually, not linked to TMDB</p>
    }

    @if (showsHero()) {
      <div class="hero">
        <div class="poster">
          @if (posterPath(); as path) {
            <img [ngSrc]="path" fill sizes="6rem" priority alt="" />
          }
        </div>

        <div class="summary">
          @if (details(); as details) {
            @if (years() || seasons()) {
              <p class="meta">
                <time [dateTime]="details.firstAirDate">{{ years() }}</time>
                @if (seasons(); as seasons) {
                  {{ ' ' }}<span class="text-muted">{{ seasons }}</span>
                }
                @if (isMiniseries()) {
                  {{ ' ' }}<span class="text-muted">Miniseries</span>
                }
              </p>
            }

            @if (nextEpisode(); as next) {
              <p class="meta">
                <span>Next episode (<span aria-hidden="true">{{ next.shown }}</span><span class="visually-hidden">{{ next.spoken }}</span>)</span>
                @if (next.airDate; as airDate) {
                  {{ ' ' }}<span class="text-muted">airs <time [dateTime]="airDate">{{ airDate | date: 'EEE d MMM' }}</time> {{ next.country }}</span>
                }
              </p>
            }

            @if (genreLine(); as genres) {
              <p>{{ genres }}</p>
            }

            @if (score(); as score) {
              <p class="meta">
                <span>{{ score.score }}</span>{{ ' ' }}<span class="text-muted">{{ score.votes }}</span>
              </p>
            }
          } @else {
            <p aria-hidden="true"><span class="placeholder-bar years-placeholder"></span></p>
            <p aria-hidden="true"><span class="placeholder-bar fact-placeholder"></span></p>
            <p aria-hidden="true"><span class="placeholder-bar fact-placeholder"></span></p>
          }
        </div>
      </div>
    }

    @if (details(); as details) {
      <section class="show-section">
        <h2 [class.visually-hidden]="serviceItems().length === 0">Streaming in Norway</h2>
        @if (serviceItems().length > 0) {
          <!-- role="list": Safari and VoiceOver drop list semantics when list-style is none. -->
          <ul class="services" role="list">
            @for (service of serviceItems(); track service.name) {
              <li class="service">
                <span class="service-logo">
                  @if (service.logoPath; as logoPath) {
                    <img [ngSrc]="logoPath" width="24" height="24" alt="" />
                  }
                </span>
                <span class="meta">
                  <span>{{ service.name }}</span>
                  @if (service.note; as note) {
                    {{ ' ' }}<span class="text-muted">{{ note }}</span>
                  }
                </span>
              </li>
            }
          </ul>
        } @else {
          <p>Not available to stream in Norway right now.</p>
        }
        <app-justwatch-credit />
      </section>

      <section class="show-section">
        <h2>About</h2>
        @if (details.overview; as overview) {
          <p>{{ overview }}</p>
        }
        <a class="tmdb-link" [href]="tmdbUrl()" target="_blank" rel="noopener">
          More on TMDB<span class="visually-hidden"> (opens in a new tab)</span>
          <app-svg-icon name="external" size="small" />
        </a>
      </section>

      @if (seasonRows().length > 0) {
        <section class="show-section">
          <h2>Seasons</h2>
          <!-- role="list": Safari and VoiceOver drop list semantics when list-style is none. -->
          <ul class="seasons" role="list">
            @for (row of seasonRows(); track row.number) {
              <li class="season">
                <span>Season {{ row.number }}</span>{{ ' ' }}
                @if (row.progress; as progress) {
                  <span class="season-details season-progress">{{ progress }}</span>
                } @else {
                  <span class="season-details meta text-muted">
                    <span>{{ row.episodes }}</span>
                    @if (row.year; as year) {
                      {{ ' ' }}<span>{{ year }}</span>
                    }
                  </span>
                }
              </li>
            }
          </ul>
        </section>
      }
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
  private readonly titleService = inject(Title);

  private readonly pageHeading = viewChild.required<ElementRef<HTMLElement>>('pageHeading');

  // One of the two, from the address.
  readonly showId = input(undefined, {transform: toOptionalNumber});
  readonly tmdbId = input(undefined, {transform: toOptionalNumber});

  protected readonly show = computed(() => {
    const showId = this.showId();
    return showId ? this.showStore.getShowById(showId) : null;
  });

  // Either the show's own TMDB id, or the address's. A show added manually has none.
  private readonly detailsTmdbId = computed(() => this.show()?.tmdbId ?? this.tmdbId());

  protected readonly detailsResource = this.tmdbApi.details(this.detailsTmdbId);

  protected readonly isAddedManually = computed(() => this.show() !== null && this.detailsTmdbId() === undefined);

  protected readonly details = computed(() =>
    this.detailsResource.hasValue() ? this.detailsResource.value() : undefined
  );

  protected readonly notFound = computed(() => {
    const error = this.detailsResource.error();
    return error instanceof HttpErrorResponse && error.status === 404;
  });

  // Title of own show is immediately available, for TMDB show we must wait for the details
  protected readonly title = computed(() => {
    const show = this.show();
    if (show) return show.title;
    const details = this.details();
    if (details) return details.title;
    if (this.notFound()) return 'Show not found';
    if (this.detailsResource.error()) return "Couldn't load the show";
    return undefined;
  });

  // Your show's title may be the original one already, as "Vikingane" for TMDB's "Norsemen".
  protected readonly originalTitle = computed(() => {
    const originalTitle = this.details()?.originalTitle;
    return originalTitle !== this.title() ? originalTitle : undefined;
  });

  // A show added manually has no images and no TMDB parts; after a failure the error stands there.
  protected readonly showsHero = computed(
    () => this.detailsTmdbId() !== undefined && !this.detailsResource.error(),
  );

  // Own show has the poster available immediately, for a TMDB show we must wait for the details
  protected readonly posterPath = computed(
    () => this.show()?.posterPath ?? this.details()?.posterPath
  );

  protected readonly years = computed(() => toYears(this.details()?.firstAirDate, this.details()));
  protected readonly seasons = computed(() => toSeasons(this.details()));
  protected readonly isMiniseries = computed(() => this.details()?.type === 'Miniseries');
  protected readonly genreLine = computed(() => this.details()?.genres.join(', ') ?? '');

  // Written in the same format as TMDB writes its dates.
  private readonly today = formatDate(new Date(), 'yyyy-MM-dd', inject(LOCALE_ID));

  protected readonly nextEpisode = computed(() => {
    const details = this.details();
    const next = details && toNextEpisode(details, this.today);
    if (!next) return undefined;
    return {
      shown: toSeasonAndEpisode(next),
      spoken: toSpokenSeasonAndEpisode(next),
      airDate: next.airDate,
      country: toAirCountry(details),
    };
  });

  protected readonly score = computed(() => {
    const details = this.details();
    return details && toScore(details);
  });

  protected readonly serviceItems = computed(() => {
    const details = this.details();
    return details ? toServiceItems(details) : [];
  });

  protected readonly tmdbUrl = computed(() => `https://www.themoviedb.org/tv/${this.details()?.tmdbId}`);

  protected readonly seasonRows = computed(() => {
    const lastWatched = this.show()?.lastWatched;
    return (this.details()?.seasons ?? []).map((season) => ({
      number: season.number,
      episodes: toEpisodeCount(season.episodeCount),
      year: season.airDate?.slice(0, 4),
      progress:
        lastWatched?.season === season.number
          ? `You've watched ${lastWatched.episode} of ${season.episodeCount}`
          : undefined,
    }));
  });

  constructor() {
    effect(() => {
      const title = this.title();
      if (title === undefined) return; // TMDB show is still loading
      this.titleService.setTitle(`${title} - Watch Tracker`);
    })
  }

  protected tryAgain(): void {
    this.detailsResource.reload();
    this.pageHeading().nativeElement.focus();
  }
}

// A season TMDB has announced has no episodes yet.
function toEpisodeCount(count: number): string {
  if (count === 0) return 'No episodes yet';
  return `${count} ${count === 1 ? 'episode' : 'episodes'}`;
}
