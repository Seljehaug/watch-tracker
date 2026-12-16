import {Component, output} from '@angular/core';
import {RouterLink} from '@angular/router';
import {SvgIcon} from '../shared/svg-icon/svg-icon';

@Component({
  imports: [
    SvgIcon,
    RouterLink
  ],
  selector: 'app-search-tip',
  styles: `
    @use 'add-buttons';

    :host {
      display: flex;
      flex-direction: column;
      gap: var(--spacing-1);
      margin-top: var(--spacing-1);
      padding: var(--spacing-1);
      background: var(--color-surface);
      border: 1px solid var(--color-divider);
      border-radius: var(--border-radius);
    }

    h2 {
      font-size: var(--font-size-medium);
    }

    .tip-list {
      display: flex;
      flex-direction: column;
      gap: var(--spacing-half);
      list-style: none;

      li {
        display: flex;
        align-items: center;
        gap: var(--spacing-half);
      }
    }

    // As big as the buttons it shows, so they are known when the results come. Not a button itself.
    .tip-icon {
      flex: none;
      display: grid;
      place-items: center;
      width: var(--touch-target);
      height: var(--touch-target);
      border-radius: var(--border-radius);
    }

    .want-to-watch {
      @include add-buttons.want-to-watch;
    }

    .watching {
      @include add-buttons.watching;
    }

    .cant-find {
      color: var(--color-text-muted);

      // Bold, since the accent is only 1.4:1 against the muted text around it (WCAG 1.4.1).
      a {
        color: var(--color-accent);
        font-weight: 700;
      }
    }

    // On the card's colour, not the page's.
    .got-it {
      background: transparent;
    }
  `,
  template: `
    <h2>Find a show</h2>
    <p>Search for a show, then:</p>

    <!-- The icons are hidden from screen readers, so each has a name. -->
    <ul class="tip-list" role="list">
      <li>
        <span class="tip-icon want-to-watch">
          <span class="visually-hidden">The bookmark</span>
          <app-svg-icon name="bookmark" />
        </span>
        adds it to Want to watch
      </li>
      <li>
        <span class="tip-icon watching">
          <span class="visually-hidden">The plus</span>
          <app-svg-icon name="plus" />
        </span>
        adds it to Watching
      </li>
    </ul>

    <p class="cant-find">Can't find it? <a routerLink="/shows/add">Add it manually</a></p>

    <button type="button" class="button button-secondary got-it" (click)="dismissed.emit()">
      Got it
    </button>
  `
})
export class SearchTip {
  readonly dismissed = output();
}
