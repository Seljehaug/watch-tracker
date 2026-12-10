import {Component, computed, input} from '@angular/core';
import {RouterLink} from '@angular/router';
import {TrackedShow} from '../shows/tracked-show';
import {ShowStatus, toStatusLabel} from '../shows/show-status';
import {ProgressPipe, toSpokenSeasonAndEpisode} from '../shows/progress-pipe';

// The statuses whose episode shows beside the label (D193).
const STATUSES_WITH_PROGRESS: readonly ShowStatus[] = ['watching', 'dropped'];

@Component({
  imports: [RouterLink, ProgressPipe],
  selector: 'app-search-result-own-show',
  styles: `
    @use '../shows/show-card-sizes' as card;
    @use 'search-result-layout' as result;

    @include result.layout;

    :host {
      display: block;
    }

    .search-result {
      @include card.link-over-card;
    }

    // At the bottom, as tall as the row the buttons get (D187).
    .in-your-list {
      margin-top: auto;
      min-height: var(--touch-target);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--spacing-half);
      font-size: var(--font-size-small);
      font-variant-numeric: tabular-nums;
    }

    // As padded as Library's tabs.
    .status-label {
      padding: 0.25rem 0.75rem;
      border-radius: 999px;
      background: var(--color-accent-soft);
      color: var(--color-accent);
      font-weight: 600;
    }
  `,
  template: `
    <article class="search-result card">
      <div class="poster"></div>

      <div class="result-info">
        <h2 class="result-title">
          <a [routerLink]="['/shows', show().id, 'edit']">{{ show().title }}</a>
        </h2>

        <p class="in-your-list">
          <span class="visually-hidden">{{ spokenText() }}</span>
          <span class="status-label" aria-hidden="true">{{ statusLabel() }}</span>
          @if (showsProgress()) {
            <span aria-hidden="true">{{ show().lastWatched | progress }}</span>
          }
        </p>
      </div>
    </article>
  `,
})
export class SearchResultOwnShow {
  readonly show = input.required<TrackedShow>();

  protected readonly statusLabel = computed(() => toStatusLabel(this.show().status));

  protected readonly showsProgress = computed(() =>
    STATUSES_WITH_PROGRESS.includes(this.show().status)
  );

  protected readonly spokenText = computed(() => {
    const inYourList = `In your list: ${this.statusLabel()}`;
    if (!this.showsProgress()) return inYourList;

    const lastWatched = this.show().lastWatched;
    return `${inYourList}, ${lastWatched ? toSpokenSeasonAndEpisode(lastWatched) : 'not started'}`;
  });
}
