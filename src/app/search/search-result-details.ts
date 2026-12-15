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
          <time [dateTime]="shownFirstAirDate()">{{ years }}</time>
          @if (seasons(); as seasons) {
            <span>{{ seasons }}</span>
          }
        </p>
      } @else if (waitingForDetails()) {
        <p class="result-meta result-empty"></p>
      }

      @if (genreLine(); as genres) {
        <p class="result-meta">{{ genres }}</p>
      } @else if (waitingForDetails()) {
        <p class="result-meta result-empty"></p>
      }

      <p class="result-meta result-services">{{ streamingServices() }}</p>
    </div>
  `,
})
export class SearchResultDetails {
  private readonly tmdbApi = inject(TmdbApi);

  readonly tmdbId = input.required<number>();
  // From the search on a TMDB result, so they show at once. An own show gets them with the details.
  readonly firstAirDate = input<string>();
  readonly genres = input<string[]>();

  protected readonly detailsResource = this.tmdbApi.details(this.tmdbId);

  protected readonly details = computed(() =>
    this.detailsResource.hasValue() ? this.detailsResource.value() : undefined,
  );

  // An own show's year and genres keep their lines until the details come, or if they fail.
  protected readonly waitingForDetails = computed(() => this.genres() === undefined && !this.details());

  protected readonly shownFirstAirDate = computed(() => this.firstAirDate() ?? this.details()?.firstAirDate);
  protected readonly years = computed(() => toYears(this.shownFirstAirDate(), this.details()));
  protected readonly seasons = computed(() => toSeasons(this.details()));
  protected readonly genreLine = computed(() => (this.genres() ?? this.details()?.genres ?? []).join(', '));
  protected readonly streamingServices = computed(() => toServices(this.details()));
}
