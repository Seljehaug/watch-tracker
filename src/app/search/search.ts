import {Component, input, linkedSignal} from '@angular/core';

import {PageHeader} from '../shared/page-header/page-header';
import {SearchField} from './search-field';

@Component({
  imports: [
    PageHeader,
    SearchField
  ],
  selector: 'app-search',
  styles: ``,
  template: `
    <app-page-header heading="Search" class="visually-hidden"></app-page-header>

    <app-search-field />
  `,
})
export class Search {
  // readonly query = input<string>(undefined, { alias: 'q'});
  readonly q = input<string>();
}
