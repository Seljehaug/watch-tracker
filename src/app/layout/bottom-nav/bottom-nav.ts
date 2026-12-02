import { Component } from '@angular/core';
import {RouterLink, RouterLinkActive} from '@angular/router';
import {SvgIcon} from '../../shared/svg-icon/svg-icon';
import {trackHeight} from '../../shared/track-height';

@Component({
  imports: [
    RouterLink,
    RouterLinkActive,
    SvgIcon
  ],
  selector: 'app-bottom-nav',
  styles: `
    @use '../../../styles/sizes';

    // Sticky rather than fixed: it keeps its place after the page, so the page's end is never
    // under it.
    :host {
      position: sticky;
      bottom: 0;
      z-index: 2; // above the card's buttons
      display: block;
      background-color: var(--color-surface);
      border-top: 1px solid var(--color-divider);
      padding-bottom: env(safe-area-inset-bottom); // room for the gesture bar; 0 without viewport-fit=cover
    }

    // From here the header has these links. display: none also hides them from screen readers,
    // which then find only one Main navigation.
    @media (min-width: sizes.$breakpoint-wide) {
      :host {
        display: none;
      }
    }

    .main-nav {
      display: grid;
      grid-auto-flow: column;
      grid-auto-columns: 1fr;
    }

    .main-nav-link {
      position: relative;
      min-height: var(--touch-target);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding-block: var(--spacing-half);
      color: var(--color-text-muted);
      font-size: var(--font-size-small);
      font-weight: 600;

      @media (hover: hover) {
        &:hover:not([aria-current='page'], [aria-disabled='true']) {
          color: var(--color-text);
        }
      }

      &[aria-current='page'] {
        color: var(--color-accent);
      }

      &[aria-disabled='true'] {
        opacity: 0.4;
        cursor: not-allowed;
      }
    }

    .main-nav-icon {
      height: 2rem;
      display: grid;
      place-items: center;
    }

    // A cue besides the colour (WCAG 1.4.1), as the header's bar.
    .main-nav-link[aria-current='page']::after {
      content: '';
      position: absolute;
      top: -1px;
      left: 50%;
      width: 4rem;
      height: 3px;
      translate: -50% 0;
      background-color: var(--color-accent);
    }

    // Slides from item to item when the page changes (the router's view transitions).
    @media (prefers-reduced-motion: no-preference) {
      .main-nav-link[aria-current='page']::after {
        view-transition-name: bottom-nav-current;
      }
    }
  `,
  template: `
    <nav aria-label="Main" class="main-nav">
      <a routerLink="/" class="main-nav-link" routerLinkActive ariaCurrentWhenActive="page" [routerLinkActiveOptions]="{ exact: true }">
        <span class="main-nav-icon"><app-svg-icon name="tv"/></span>
        <span>Watching</span>
      </a>

      <a routerLink="/library" class="main-nav-link" routerLinkActive ariaCurrentWhenActive="page">
        <span class="main-nav-icon"><app-svg-icon name="library"/></span>
        <span>Library</span>
      </a>

      <!-- Disabled until Search comes (M3): with no href it can't be reached or followed. -->
      <a class="main-nav-link" role="link" aria-disabled="true">
        <span class="main-nav-icon"><app-svg-icon name="search"/></span>
        <span>Search</span>
      </a>
    </nav>
  `,
})
export class BottomNav {
  // _base.scss uses the height to put the floating alert above the bar and keep focus clear of it.
  constructor() {
    trackHeight('--bottom-nav-height');
  }
}
