import {Component, computed, inject} from '@angular/core';
import {RouterLink, RouterLinkActive} from '@angular/router';
import {SHOW_STATUSES} from '../show-status';
import {ShowStore} from '../show-store';

// The tabs' navigation info, so App keeps focus on the tabs after a switch (D166).
export const STATUS_TAB_SWITCH = 'status-tab-switch';

@Component({
  imports: [
    RouterLink,
    RouterLinkActive
  ],
  selector: 'app-status-tabs',
  styles: `
    :host {
      display: block;
      margin-top: var(--spacing-1);
    }
    // No row gap: the links' room above and below the pill already parts the rows.
    nav {
      display: flex;
      column-gap: var(--spacing-half);
      flex-wrap: wrap;
    }
    // The link is the touch area, at least --touch-target high; the pill inside it is what shows.
    .status-tab-link {
      min-height: var(--touch-target);
      display: inline-flex;
      align-items: center;
      font-weight: 700;
      font-size: var(--font-size-small);

      &:focus-visible {
        outline: none;
      }

      &:focus-visible .pill {
        outline: 2px solid var(--color-accent);
        outline-offset: 2px;
      }

      &[aria-current='page'] .pill {
        background-color: var(--color-accent);
        color: var(--color-background);
        border-color: transparent;
      }
    }
    .pill {
      min-height: 2.25rem;
      padding: 0 0.75rem;
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
      background-color: var(--color-background);
      color: var(--color-text);
      border: 1px solid var(--color-border);
      border-radius: 999px;
    }
    .count {
      font-variant-numeric: tabular-nums;
      opacity: 0.75;
    }
  `,
  template: `
    <nav aria-label="Library">
      @for (status of statuses; track status.id) {
        <a
          class="status-tab-link"
          [routerLink]="['/library', status.id]"
          [info]="tabSwitch"
          routerLinkActive
          ariaCurrentWhenActive="page"
        >
          <span class="pill">
            {{ status.label }}
            @if (showsByStatus(); as showsByStatus) {
              <span class="count">{{ showsByStatus[status.id].length }}</span>
            }
          </span>
        </a>
      }
    </nav>
  `,
})
export class StatusTabs {
  private readonly showStore = inject(ShowStore);

  protected readonly statuses = SHOW_STATUSES.filter((status) => status.id !== 'watching');
  protected readonly tabSwitch = STATUS_TAB_SWITCH;

  // Null until the first load has succeeded, so no tab says 0 while the list loads.
  protected readonly showsByStatus = computed(() =>
    this.showStore.initialLoad() === 'succeeded' ? this.showStore.showsByStatus() : null
  );
}
