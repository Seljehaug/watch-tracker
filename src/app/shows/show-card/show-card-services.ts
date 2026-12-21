import {Component, computed, inject, input} from '@angular/core';
import {TmdbApi} from '../../tmdb/tmdb-api';
import {toServices} from '../../tmdb/tmdb-show-format';

@Component({
  selector: 'app-show-card-services',
  host: {
    '[class.not-streaming]': 'notStreaming()',
  },
  styles: `
    :host {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      color: var(--color-text);
    }

    :host(.not-streaming) {
      color: var(--color-text-muted);
    }
  `,
  template: `{{ services() }}`,
})
export class ShowCardServices {
  private readonly tmdbApi = inject(TmdbApi);

  readonly tmdbId = input.required<number>();

  private readonly detailsResource = this.tmdbApi.details(this.tmdbId);

  private readonly details = computed(() =>
    this.detailsResource.hasValue() ? this.detailsResource.value() : undefined,
  );

  protected readonly services = computed(() => toServices(this.details()));
  protected readonly notStreaming = computed(() => this.details()?.streamingServices.length === 0);
}
