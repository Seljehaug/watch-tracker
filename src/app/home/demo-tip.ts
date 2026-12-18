import {Component, input, output} from '@angular/core';
import {DatePipe} from '@angular/common';

@Component({
  imports: [
    DatePipe
  ],
  selector: 'app-demo-tip',
  // The list's grid, so the tip lines up with the show cards under it.
  host: {
    class: 'card-grid',
  },
  styles: `
    @use '../../styles/sizes';

    :host {
      margin-top: var(--spacing-1);
    }

    .demo-tip {
      grid-column: 1 / -1;
      display: flex;
      flex-direction: column;
      gap: var(--spacing-1);
      padding: var(--spacing-1);
      background: var(--color-surface);
      border: 1px solid var(--color-divider);
      border-radius: var(--border-radius);
    }

    @media (min-width: sizes.$breakpoint-wide) {
      .demo-tip {
        grid-column: span 2;
      }
    }

    h2 {
      font-size: var(--font-size-medium);
    }

    .got-it {
      background: transparent;
    }
  `,
  template: `
    <div class="demo-tip">
      <h2>You're using a demo account</h2>
      <p>Feel free to look around and try things out. Nobody else can see your changes.</p>
      <p class="text-muted">
        The account will be deleted automatically on
        <time [dateTime]="expiresAt()">{{ expiresAt() | date: "EEEE d MMMM 'at' HH:mm" }}</time>.
      </p>

      <button type="button" class="button button-secondary got-it" (click)="dismissed.emit()">
        Got it
      </button>
    </div>
  `
})
export class DemoTip {
  readonly expiresAt = input.required<string>();
  readonly dismissed = output();
}
