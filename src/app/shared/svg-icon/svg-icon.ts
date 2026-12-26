import { Component, input } from '@angular/core';

export type IconSize = 'small' | 'medium' | 'big' | 'logo';

export type IconName =
  'account' | 'alert-circle' | 'bookmark' | 'check' | 'chevron-down' | 'chevron-left' | 'close' | 'delete' | 'external' | 'library' | 'logo' | 'minus' | 'page-not-found' | 'plus' | 'search' | 'tv';

@Component({
  selector: 'app-svg-icon',
  host: {
    'aria-hidden': 'true',
    '[class]': 'size()',
  },
  template: `
    @let icon = name();
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2.2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      @switch (icon) {
        @case ('account') {
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="10" r="3" />
          <path d="M6.6 18.3c1.3-1.7 3.2-2.6 5.4-2.6s4.1.9 5.4 2.6" />
        }
        @case ('alert-circle') {
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7.5v5.5M12 16.5v.01" />
        }
        @case ('bookmark') {
          <path d="M6.5 5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v15l-5.5-3.5L6.5 20z" />
        }
        @case ('check') {
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        }
        @case ('chevron-down') {
          <path d="M6 9l6 6 6-6" />
        }
        @case ('chevron-left') {
          <path d="M15 5l-7 7 7 7" />
        }
        @case ('minus') {
          <path d="M5 12h14" />
        }
        @case ('plus') {
          <path d="M12 5v14M5 12h14" />
        }
        @case ('delete') {
          <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3" />
        }
        @case ('external') {
          <path d="M14 4h6v6M20 4l-9 9" />
          <path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" />
        }
        @case ('tv') {
          <rect x="3" y="5" width="18" height="12" rx="2" />
          <path d="M8 21h8" />
          <path d="M10.5 9v4l3-2z" />
        }
        @case ('library') {
          <path d="M5 4v16M9.5 4v16M14 7v13M17 6.5l3 13" />
        }
        @case ('search') {
          <circle cx="11" cy="11" r="6" />
          <path d="M19.5 19.5l-4.25-4.25" />
        }
        @case ('logo') {
          <path d="M8.5 2.75l3.5 3.5 3.5-3.5" />
          <rect x="2.5" y="6.25" width="19" height="15" rx="2.5" />
          <path d="M11 9.9v3.5l3-1.75z" fill="currentColor" />
          <path d="M6.5 17.25h11" stroke-opacity=".35" />
          <path d="M6.5 17.25h7.5" />
        }
        @case ('page-not-found') {
          <rect x="3" y="5" width="18" height="12" rx="2"/>
          <path d="M8 21h8"/>
          <path d="M9.75 8.75l4.5 4.5M14.25 8.75l-4.5 4.5"/>
        }
        @case ('close') {
          <path d="M6 6l12 12M18 6L6 18" />
        }
        @default never;
      }
    </svg>
  `,
  styles: `
    :host {
      --size: var(--icon-size-medium);

      display: inline-flex;
      flex-shrink: 0;
      width: var(--size);
      height: var(--size);
    }

    :host(.small) {
      --size: var(--icon-size-small);
    }
    :host(.big) {
      --size: var(--icon-size-big);
    }
    :host(.logo) {
      --size: var(--logo-size);
    }

    svg {
      width: 100%;
      height: 100%;
    }
  `,
})
export class SvgIcon {
  readonly name = input.required<IconName>();
  readonly size = input<IconSize>('medium');
}
