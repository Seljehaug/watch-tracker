import {Component, computed, input, linkedSignal, output, signal} from '@angular/core';
import {
  EpisodeStep, statusAllowsSteps,
  TrackedShow
} from '../tracked-show';
import { streamingServiceDisplayName } from '../streaming-service';
import { DatePipe, NgOptimizedImage } from '@angular/common';
import {RouterLink} from '@angular/router';
import {EpisodeStepper} from '../episode-stepper/episode-stepper';
import {ProgressPipe, toSpokenSeasonAndEpisode} from '../progress-pipe';
import {provideTmdbPosterLoader} from '../../tmdb/tmdb-poster-loader';
import {toInitials} from './show-initials';

@Component({
  imports: [DatePipe, NgOptimizedImage, RouterLink, EpisodeStepper, ProgressPipe],
  selector: 'app-show-card',
  providers: [provideTmdbPosterLoader()],
  styles: `
    @use '../show-card-sizes' as card;

    @include card.layout;

    :host {
      display: block;
      height: 100%;
    }

    .show-card {
      @include card.link-over-card;
      height: 100%;
    }

    // Above the card's link, so a tap that misses − or + does nothing (D161).
    .quiet-row {
      position: relative;
      z-index: 1;
      cursor: default;
    }

    // As tall as the stepper, so the value sits at the same height on every card.
    .progress {
      display: flex;
      align-items: center;
      min-height: var(--touch-target);
      font-variant-numeric: tabular-nums;
    }

    // The poster fills this box, inside its rounded corners; the initials stand in without one.
    .show-thumbnail {
      position: relative;
      overflow: hidden;
      color: var(--color-text-muted);
      font-size: var(--font-size-big);

      img {
        object-fit: cover;
      }
    }

    // Capitals side by side need a little air. The space after the last one is taken back, so
    // the initials stay centred.
    .initials {
      letter-spacing: 0.06em;
      margin-inline-end: -0.06em;
    }

    .show-title {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      overflow: hidden;
      font-size: var(--font-size-medium);
      font-weight: 600;
      line-height: card.$title-line-height;
    }

    .show-details {
      display: flex;
      align-items: center;
      gap: var(--spacing-half);
      white-space: nowrap;
      font-size: var(--font-size-small);
      line-height: card.$details-line-height;
      color: var(--color-text-muted);
    }

    // In the text colour beside the muted date: two tones, no sign between (D189). Truncate the
    // service, not the date – the date is the shorter, fixed-length part.
    .streaming-service {
      min-width: 0;
      color: var(--color-text);
      overflow: hidden;
      text-overflow: ellipsis;
    }
  `,
  template: `
    <article class="show-card card">
      <div class="show-thumbnail" [attr.aria-hidden]="true">
        @if (posterPath(); as path) {
          <!-- The poster is at most about 6.5rem wide, so the browser picks a file that size. -->
          <img
            [ngSrc]="path"
            fill
            sizes="7rem"
            [priority]="posterPriority()"
            alt=""
            (error)="failedPosterPath.set(path)"
          />
        } @else {
          <span class="initials">{{ initials() }}</span>
        }
      </div>

      <div class="show-info">
        <div class="show-heading">
          <h2 class="show-title">
            <a [routerLink]="['/shows', show().id, 'edit']">
              {{ show().title }}
            </a>
          </h2>

          <div class="show-details">
            @if (show().service; as service) {
              <span class="streaming-service">{{ serviceName(service) }}</span>
            }

            <time class="updated-at" [dateTime]="show().updatedAt">
              {{ show().updatedAt | date: 'd MMM' }}
            </time>
          </div>
        </div>

        @if (showEpisodeStepper()) {
          <div class="quiet-row">
            <app-episode-stepper [show]="show()" (stepped)="stepped.emit($event)"/>
          </div>
        } @else {
          <p class="progress">
            <span class="visually-hidden">{{ lastWatchedSpoken() }}</span>
            <span [attr.aria-hidden]="true">{{ show().lastWatched | progress }}</span>
          </p>
        }
      </div>
    </article>
  `,
})
export class ShowCard {
  readonly show = input.required<TrackedShow>();
  readonly priority = input(false);

  readonly stepped = output<EpisodeStep>();

  protected readonly serviceName = streamingServiceDisplayName;

  // The priority the poster got first. NgOptimizedImage throws in development when it changes, as
  // it does when the card above leaves the list – a show started on Want to watch – and it only
  // matters while the page opens.
  protected readonly posterPriority = linkedSignal<boolean, boolean>({
    source: this.priority,
    computation: (priority, previous) => previous?.value ?? priority,
  });

  protected readonly initials = computed(() => toInitials(this.show().title));

  // A poster that fails to load gives way to the initials, until the show gets another (D199).
  protected readonly failedPosterPath = signal<string | undefined>(undefined);
  protected readonly posterPath = computed(() => {
    const path = this.show().posterPath;
    return path === this.failedPosterPath() ? undefined : path;
  });

  protected readonly showEpisodeStepper = computed(() => statusAllowsSteps(this.show()));

  // Only shown on Finished and Dropped cards, which have text instead of the stepper.
  protected readonly lastWatchedSpoken = computed(() => {
    const { status, lastWatched } = this.show();
    if (!lastWatched) return 'Not started';
    const prefix = status === 'finished' ? 'Ended at' : 'Stopped at';
    return `${prefix} ${toSpokenSeasonAndEpisode(lastWatched)}`;
  });
}
