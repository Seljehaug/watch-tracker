import {Component, computed, input} from '@angular/core';
import {RouterLink} from '@angular/router';
import {TrackedShow} from '../shows/tracked-show';
import {toStatusLabel} from '../shows/show-status';
import {AlertFloating} from '../shared/alert-floating/alert-floating';

@Component({
  imports: [RouterLink],
  selector: 'app-added-show-message',
  hostDirectives: [AlertFloating],
  styles: `
    :host {
      // Out of the gutter's line, so its edges don't meet the cards' under it.
      inset-inline: var(--spacing-half);
      // As wide as the text, so a long title fits on a wide screen. Not fit-content, which can't
      // be narrower than the whole title, so on a phone it would push the button out.
      width: max-content;
      max-width: min(40rem, 100% - 2 * var(--spacing-half));
      margin-inline: auto;
      display: flex;
      align-items: center;
      gap: var(--spacing-1);
      // The button as near the right edge as the top and bottom.
      padding-block: var(--spacing-half);
      padding-inline: var(--spacing-1) var(--spacing-half);
      border-radius: var(--border-radius);
      background: var(--color-surface-raised);
      box-shadow: 0 8px 24px #000000b0;
    }

    // min-width: 0 lets the text shrink, so a long title is cut instead of pushing the button out.
    .message-text {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
    }

    .message-title {
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .message-status {
      font-size: var(--font-size-small);
      color: var(--color-text-muted);
    }

    // On the message's own colour, not the page's.
    .set-progress {
      background: transparent;
    }
  `,
  template: `
    <p class="message-text">
      <span class="visually-hidden">{{ spokenText() }}</span>
      <span class="message-title" aria-hidden="true">{{ show().title }}</span>
      <span class="message-status" aria-hidden="true">Added to {{ statusLabel() }}</span>
    </p>
    <a class="button button-secondary set-progress" [routerLink]="['/shows', show().id, 'edit']">Set progress</a>
  `,
})
export class AddedShowMessage {
  readonly show = input.required<TrackedShow>();

  protected readonly statusLabel = computed(() => toStatusLabel(this.show().status));

  protected readonly spokenText = computed(
    () => `Added ${this.show().title} to ${this.statusLabel()}.`
  );
}
