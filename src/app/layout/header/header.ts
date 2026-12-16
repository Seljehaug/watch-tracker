import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SvgIcon } from '../../shared/svg-icon/svg-icon';
import { navigationVisible } from '../navigation-visible';
import { SearchField } from '../../search/search-field';

@Component({
  imports: [RouterLink, RouterLinkActive, SvgIcon, SearchField],
  selector: 'app-header',
  template: `
    <header class="app-header container">
      <a routerLink="/" class="app-header-link">
        <app-svg-icon name="logo" size="logo" class="app-header-logo-icon spacing-right-half"/>
        <span class="app-header-text">Watch Tracker</span>
      </a>

      @if (linksVisible()) {
        <nav aria-label="Main" class="main-nav">
          <a routerLink="/" class="app-header-link main-nav-link" routerLinkActive ariaCurrentWhenActive="page" [routerLinkActiveOptions]="{ exact: true }">
            Watching
          </a>

          <a routerLink="/library" class="app-header-link main-nav-link" routerLinkActive ariaCurrentWhenActive="page">
            Library
          </a>
        </nav>

        <div class="content-right">
          <app-search-field class="header-search-field"/>

          <a routerLink="/account" routerLinkActive ariaCurrentWhenActive="page" aria-label="Account"
             class="app-header-link account-link">
            <app-svg-icon name="account"/>
          </a>
        </div>
      }
    </header>
  `,
  styles: `
    @use '../../../styles/sizes';

    :host {
      display: block;
      border-bottom: 1px solid var(--color-divider);
    }

    // A variable, since the current page's bar needs the padding too.
    .app-header {
      --header-padding-block: var(--spacing-half);

      padding-block: var(--header-padding-block);
      display: flex;
      align-items: center;
    }

    // On a phone the bottom navigation has these links. display: none also hides them from screen
    // readers, which then find only one Main navigation.
    .main-nav {
      display: none;
    }

    @media (min-width: sizes.$breakpoint-wide) {
      .main-nav {
        display: flex;
        gap: var(--spacing-1);
        margin-left: var(--spacing-2);
      }
    }

    .app-header-logo-icon {
      color: var(--color-accent);
      position: relative;
      top: -1px;
      margin-left: auto;
    }

    .app-header-text {
      font-size: var(--font-size-medium);
      font-weight: 700;
    }

    .app-header-link {
      height: var(--touch-target);
      min-width: var(--touch-target);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }

    // The same weight when current, so the links don't change width.
    .main-nav-link {
      position: relative;
      padding-inline: var(--spacing-half);
      color: var(--color-text-muted);
      font-weight: 600;

      @media (hover: hover) {
        &:hover {
          color: var(--color-text);
        }
      }

      &[aria-current='page'] {
        color: var(--color-text);
      }
    }

    // The current page's bar, so it isn't shown by colour alone (WCAG 1.4.1). It is moved down past
    // the header's padding and 1px border, onto the bottom line.
    .main-nav-link[aria-current='page']::after,
    .account-link[aria-current='page']::after {
      content: '';
      position: absolute;
      inset-inline: 0;
      bottom: calc(-1 * (var(--header-padding-block) + 1px));
      height: 3px;
      background-color: var(--color-accent);
    }

    // The name makes the bar slide from link to link when the page changes (the router's view
    // transitions). The account icon's bar has none: it is too far off, so it fades with the page.
    @media (prefers-reduced-motion: no-preference) {
      .main-nav-link[aria-current='page']::after {
        view-transition-name: main-nav-current;
      }
    }

    // Takes the room the brand and the links leave, so only the field shrinks.
    .content-right {
      flex: 1;
      min-width: 0;
      padding-left: var(--spacing-2);
      display: flex;
      justify-content: flex-end;
      align-items: center;
      gap: var(--spacing-1);
    }

    // On a phone the search page has its own.
    .header-search-field {
      display: none;
    }

    // Lower than the touch target, so the focus ring fits (D204).
    @media (min-width: sizes.$breakpoint-wide) {
      .header-search-field {
        --search-field-height: 2.5rem;

        display: block;
        width: 30rem;
      }
    }

    .account-link {
      position: relative;
      right: calc(4px - var(--spacing-1)); // into the page's edge, but 4px short, so the focus ring shows
      border-radius: var(--border-radius);

      // Not on the account page itself: the hover is lost while the page changes and comes back
      // after, so it blinked.
      @media (hover: hover) {
        &:hover:not([aria-current='page']) {
          background-color: var(--color-text-soft);
        }
      }

      &:active {
        background-color: var(--color-text-soft);
      }
    }
  `
})
export class Header {
  protected readonly linksVisible = navigationVisible();
}
