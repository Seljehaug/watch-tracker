import { Component, input, output } from '@angular/core';
import { EpisodeStepRequest, TrackedShow } from '../tracked-show';
import { ShowCard } from '../show-card/show-card';
import { JustWatchCredit } from '../../tmdb/justwatch-credit';

@Component({
  imports: [ShowCard, JustWatchCredit],
  selector: 'app-show-list',
  styles: `
    :host {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: var(--spacing-1);
    }

    .show-list {
      margin-top: var(--spacing-1);
      list-style: none;
    }

    app-justwatch-credit {
      margin-top: auto;
    }
  `,
  template: `
    <!-- role="list": Safari and VoiceOver drop list semantics when list-style is none. -->
    <ul class="show-list card-grid" role="list">
      @for (show of shows(); track show.id) {
        <li>
          <!-- The first poster loads at once: it is likely the page's LCP (D199). -->
          <app-show-card
            [show]="show"
            [priority]="$first"
            (stepped)="episodeStepped.emit({ showId: show.id, step: $event })"
          />
        </li>
      }
    </ul>

    <!-- The cards show TMDB's streaming services, which come from JustWatch. -->
    <app-justwatch-credit/>
  `,
})
export class ShowList {
  readonly shows = input.required<TrackedShow[]>();

  readonly episodeStepped = output<EpisodeStepRequest>();
}
