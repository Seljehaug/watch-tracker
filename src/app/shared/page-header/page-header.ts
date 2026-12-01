import {Component, input} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-page-header',
  styles: `
    @use '../../../styles/sizes';

    :host {
      display: block;
    }

    // From the wider layout, what is projected – Library's tabs – sits beside the title, and goes
    // under it when there isn't room.
    @media (min-width: sizes.$breakpoint-wide) {
      :host {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-end;
        justify-content: space-between;
        column-gap: var(--spacing-2);
      }
    }
  `,
  template: `
    <div>
      <h1 tabindex="-1">
        {{ heading() }}
      </h1>
      @if (description()) {
        <p class="text-muted">
          {{ description() }}
        </p>
      }
    </div>
    <ng-content />
  `,
})
export class PageHeader {
  readonly heading = input.required<string>();
  readonly description = input<string>();
}
