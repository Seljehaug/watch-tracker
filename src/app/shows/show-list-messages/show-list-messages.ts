import { Component, computed, DOCUMENT, inject } from '@angular/core';
import { ShowStore } from '../show-store';
import { AlertError } from '../../shared/alert-error/alert-error';
import { AlertFloating } from '../../shared/alert-floating/alert-floating';
import { toSpokenSeasonAndEpisode } from '../progress-pipe';

// The store's news about a list: failed fetches and steps in a floating alert, and the answer to
// a step for screen readers (D157).
@Component({
  imports: [AlertError, AlertFloating],
  selector: 'app-show-list-messages',
  template: `
    @if (refreshFailedMessage() || stepEpisodeFailedMessage()) {
      <app-alert-error appAlertFloating dismissible (dismissed)="dismissFailedMessages()">
        @if (refreshFailedMessage(); as message) {
          <p>{{ message }}</p>
        }
        @if (stepEpisodeFailedMessage(); as message) {
          <p>{{ message }}</p>
        }
      </app-alert-error>
    }

    <!-- Outside the @if, so it is in the DOM before its text changes. -->
    <p class="visually-hidden" aria-live="polite">{{ episodeStepAnnouncement() }}</p>
  `,
})
export class ShowListMessages {
  private readonly showStore = inject(ShowStore);
  private readonly document = inject(DOCUMENT);

  protected readonly refreshFailedMessage = computed(() =>
    this.showStore.refreshHasFailed() ? "Couldn't refresh your shows." : null,
  );

  protected readonly stepEpisodeFailedMessage = computed(() => {
    const failedEpisodeStep = this.showStore.failedEpisodeStep();
    if (failedEpisodeStep === null) return null;

    const failedShow = this.showStore.getShowById(failedEpisodeStep.showId);

    if (failedEpisodeStep.step === 'next') {
      return failedShow
        ? `Couldn't mark the next episode of ${failedShow.title} as watched.`
        : "Couldn't mark the next episode as watched.";
    }

    return failedShow
      ? `Couldn't mark the last episode of ${failedShow.title} as not watched.`
      : "Couldn't mark the last episode as not watched.";
  });

  // From the step's answer, not the list, so fetching the list again is never read out.
  protected readonly episodeStepAnnouncement = computed(() => {
    const show = this.showStore.lastSteppedShow();
    if (show === null) return '';
    if (!show.lastWatched) return `${show.title}: not started`;
    return `${show.title}: last watched ${toSpokenSeasonAndEpisode(show.lastWatched)}`;
  });

  // The close button goes with the message, and focus would go with it. The page stays where it
  // was scrolled.
  protected dismissFailedMessages(): void {
    this.showStore.clearRefreshFailed();
    this.showStore.clearFailedEpisodeStep();
    this.document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true });
  }
}
