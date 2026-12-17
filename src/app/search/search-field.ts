import {Component, inject, linkedSignal} from '@angular/core';
import {SvgIcon} from '../shared/svg-icon/svg-icon';
import {ActivatedRoute, isActive, NavigationStart, Router} from '@angular/router';
import {takeUntilDestroyed, toSignal} from '@angular/core/rxjs-interop';
import {debounceTime, filter, map, merge, Subject} from 'rxjs';

// The router's `info` when this field updates the address (a pause in typing, Enter, clear), so
// App doesn't move focus, which stays in the field.
export const SEARCH_FIELD_TYPING = 'search-field-typing';

export function getVisibleSearchInput(document: Document): HTMLInputElement | null {
  return Array.from(document.querySelectorAll<HTMLInputElement>('input[type="search"]')).find((input) => input.checkVisibility()) ?? null;
}

@Component({
  imports: [
    SvgIcon
  ],
  selector: 'app-search-field',
  styles: `
    :host {
      --input-padding-sides: var(--spacing-1);
      --search-field-height: calc(var(--touch-target) + 2px);
    }

    .search-box {
      height: var(--search-field-height);
      display: flex;
      align-items: center;
      padding-inline-start: var(--input-padding-sides);
      border: 1px solid var(--color-border);
      border-radius: var(--border-radius);
      background: var(--color-surface);
      color: var(--color-text-muted);

      &:has(input:focus-visible) {
        outline: 2px solid var(--color-accent);
        outline-offset: 2px;
      }
    }

    .search-label {
      flex: 1;
      align-self: stretch;
      min-width: 0;
      display: flex;
      align-items: center;
      gap: var(--spacing-half);
    }

    input {
      flex: 1;
      align-self: stretch;
      min-width: 0;
      min-height: 0;
      padding: 0;
      border: none;
      background: transparent;
      outline: none; // the box has the ring

      &::placeholder {
        color: var(--color-text-muted);
        opacity: 1; // Firefox dims it
      }

      &::-webkit-search-cancel-button {
        appearance: none;
      }
    }

    .button-close {
      align-self: stretch;
      min-height: 0;
      background: transparent;

      @media (hover: hover) {
        &:hover {
          background: transparent;
          color: var(--color-text);
        }
      }

      &:active {
        background: transparent;
        color: var(--color-text);
      }
    }
  `,
  template: `
    <search>
      <form (submit)="onSubmit($event)">
        <div class="search-box">
          <label class="search-label">
            <app-svg-icon name="search" />
            <span class="visually-hidden">Search shows</span>
            <input type="search" #searchInput placeholder="Search shows" spellcheck="false" [value]="query()" (input)="onInput(searchInput.value)"/>
          </label>

          @if (query()) {
            <button type="button" class="button-close" aria-label="Clear search" (click)="clear(searchInput)">
              <app-svg-icon name="close" />
            </button>
          }
        </div>
      </form>
    </search>
  `,
})
export class SearchField {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  private readonly onSearchPage = isActive('/search', this.router, {
    paths: 'exact',
    queryParams: 'ignored'
  });

  private readonly queryInUrl = toSignal(
    this.route.queryParamMap.pipe(map((paramMap) => paramMap.get('q') ?? '')),
    { requireSync: true}
  );

  protected readonly query = linkedSignal(() => this.queryInUrl());

  private readonly queryQueue = new Subject<string>();

  constructor() {
    // A navigation that the search field did not initiate (like a click on a link) drops  a query that is still waiting
    const otherNavigations = this.router.events.pipe(
      filter((event) => event instanceof NavigationStart),
      filter(() => this.router.currentNavigation()?.extras.info !== SEARCH_FIELD_TYPING),
      map(() => null)
    );

    merge(this.queryQueue, otherNavigations)
      .pipe(
        debounceTime(300), // waits until typing has paused for 300ms
        filter((query) => query !== null),
        filter((query) => query !== this.queryInUrl()),
        takeUntilDestroyed()
      )
    .subscribe((query) => this.navigateTo(query));
  }

  protected onInput(value: string): void {
    this.query.set(value);
    this.queryQueue.next(value);
  }

  protected onSubmit(event: Event): void {
    event.preventDefault();
    this.navigateTo(this.query());
  }

  protected clear(input: HTMLInputElement): void {
    // Also into the queue, so a query still waiting there can't fill the field again.
    this.onInput('');
    this.navigateTo('');
    input.focus();
  }

  private navigateTo(query: string): void {
    // No await: nothing waits for the address to change.
    void this.router.navigate(['/search'], {
      queryParams: { q: query || null },
      replaceUrl: this.onSearchPage(), // a new entry from a different page, so Back returns there
      info: SEARCH_FIELD_TYPING
    });
  }
}
