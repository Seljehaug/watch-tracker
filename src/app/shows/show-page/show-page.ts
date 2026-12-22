import {Component, computed, inject, input} from '@angular/core';
import {ShowStore} from '../show-store';
import {toOptionalNumber} from '../../shared/to-optional-number';

@Component({
  selector: 'app-show-page',
  template: `<h1 tabindex="-1">{{ show()?.title ?? 'Show' }}</h1>`,
})
export class ShowPage {
  private readonly store = inject(ShowStore);

  // One of the two, from the address.
  readonly showId = input(undefined, {transform: toOptionalNumber});
  readonly tmdbId = input(undefined, {transform: toOptionalNumber});

  protected readonly show = computed(() => {
    const showId = this.showId();
    return showId ? this.store.getShowById(showId) : null;
  });
}
