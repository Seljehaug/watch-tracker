import {Component, computed, effect, input, output, signal} from '@angular/core';
import {RouterLink} from '@angular/router';
import {TrackedShow} from '../shows/tracked-show';
import {toStatusLabel} from '../shows/show-status';
import {AlertFloating} from '../shared/alert-floating/alert-floating';

const SHOWN_FOR_MS = 10_000;

@Component({
  imports: [RouterLink],
  selector: 'app-added-show-message',
  hostDirectives: [AlertFloating],
  host: {
    '(mouseenter)': 'hovered.set(true)',
    '(mouseleave)': 'hovered.set(false)',
    '(focusin)': 'focused.set(true)',
    '(focusout)': 'focused.set(false)',
  },
  styles: `
    :host {
      // Out of the gutter's line, so its edges don't meet the cards' under it.
      inset-inline: var(--spacing-half);
      // As wide as the text, from 28rem, so a short title doesn't leave a small box, up to the
      // results' width and the same 8px past them. Not fit-content, which can't be narrower than
      // the whole title, so on a phone it would push the button out.
      width: max-content;
      min-width: min(28rem, 100% - 2 * var(--spacing-half));
      max-width: min(
        var(--container-inner-centered-max-width) + 2 * var(--spacing-half),
        100% - 2 * var(--spacing-half)
      );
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
  readonly expired = output();

  protected readonly statusLabel = computed(() => toStatusLabel(this.show().status));

  protected readonly spokenText = computed(
    () => `Added ${this.show().title} to ${this.statusLabel()}.`
  );

  protected readonly hovered = signal(false);
  protected readonly focused = signal(false);
  private readonly paused = computed(() => this.hovered() || this.focused());

  constructor() {
    effect((onCleanup) => {
      if (this.paused()) return;

      const timeoutId = setTimeout(() => this.expired.emit(), SHOWN_FOR_MS);
      onCleanup(() => clearTimeout(timeoutId));
    });
  }
}
