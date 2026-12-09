import {Component, computed, inject, input} from '@angular/core';
import {TmdbApi} from '../tmdb/tmdb-api';
import {toSeasons, toServices, toYears} from '../tmdb/tmdb-show-format';

@Component({
  selector: 'app-search-result-details',
  styles: `
    @use 'search-result-layout' as result;

    @include result.details;

    :host {
      display: block;
    }
  `,
  template: `
    <div class="result-details">
      @if (years(); as years) {
        <p class="result-meta result-years">
          <time [dateTime]="firstAirDate()">{{ years }}</time>
          @if (seasons(); as seasons) {
            <span>{{ seasons }}</span>
          }
        </p>
      }

      @if (genreLine(); as genres) {
        <p class="result-meta">{{ genres }}</p>
      }

      <p class="result-meta result-services">{{ streamingServices() }}</p>
    </div>
  `,
})
export class SearchResultDetails {
  private readonly tmdbApi = inject(TmdbApi);

  readonly tmdbId = input.required<number>();
  readonly firstAirDate = input<string>();
  readonly genres = input.required<string[]>();

  protected readonly detailsResource = this.tmdbApi.details(this.tmdbId);

  protected readonly details = computed(() =>
    this.detailsResource.hasValue() ? this.detailsResource.value() : undefined,
  );

  protected readonly years = computed(() => toYears(this.firstAirDate(), this.details()));
  protected readonly seasons = computed(() => toSeasons(this.details()));
  protected readonly genreLine = computed(() => this.genres().join(', '));
  protected readonly streamingServices = computed(() => toServices(this.details()));
}
