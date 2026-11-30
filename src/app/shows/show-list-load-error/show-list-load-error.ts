import { Component, DOCUMENT, inject } from '@angular/core';
import { ShowStore } from '../show-store';
import { ShowListEmpty } from '../show-list-empty/show-list-empty';

@Component({
  imports: [ShowListEmpty],
  selector: 'app-show-list-load-error',
  styles: `
    :host {
      display: block;
    }
  `,
  template: `
    <app-show-list-empty
      role="alert"
      iconName="alert-circle"
      heading="Couldn't load your shows"
      description="Check your connection and try again."
    >
      <button type="button" class="button button-secondary" (click)="tryAgain()">
        Try again
      </button>
    </app-show-list-empty>
  `,
})
export class ShowListLoadError {
  private readonly showStore = inject(ShowStore);
  private readonly document = inject(DOCUMENT);

  // The button goes away while the list loads, and focus would go with it.
  protected tryAgain(): void {
    this.showStore.load();
    this.document.querySelector<HTMLElement>('main h1')?.focus();
  }
}
