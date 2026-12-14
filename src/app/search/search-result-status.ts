import {Component, computed, input} from '@angular/core';
import {TrackedShow} from '../shows/tracked-show';
import {ShowStatus, toStatusLabel} from '../shows/show-status';
import {ProgressPipe, toSpokenSeasonAndEpisode} from '../shows/progress-pipe';

// The statuses whose episode shows beside the label (D193).
const STATUSES_WITH_PROGRESS: readonly ShowStatus[] = ['watching', 'dropped'];

// "[Watching] S04 E12" at the bottom of a search result for an own show.
@Component({
  imports: [ProgressPipe],
  selector: 'app-search-result-status',
  styles: `
    :host {
      display: block;
    }

    // As tall as the row the buttons get (D187).
    .result-status {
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
    <p class="result-status">
      <span class="visually-hidden">{{ spokenText() }}</span>
      <span class="status-label" aria-hidden="true">{{ statusLabel() }}</span>
      @if (showsProgress()) {
        <span aria-hidden="true">{{ show().lastWatched | progress }}</span>
      }
    </p>
  `,
})
export class SearchResultStatus {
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
