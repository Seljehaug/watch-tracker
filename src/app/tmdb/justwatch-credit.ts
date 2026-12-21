import {Component} from '@angular/core';

@Component({
  selector: 'app-justwatch-credit',
  styles: `
    :host {
      display: block;
      margin-top: var(--spacing-1);
      text-align: center;
      font-size: var(--font-size-small);
      color: var(--color-text-muted);
    }
  `,
  template: `<p>Streaming info is provided by JustWatch.</p>`,
})
export class JustWatchCredit {}
