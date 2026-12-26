import {Service, Signal} from '@angular/core';
import {httpResource} from '@angular/common/http';

import {TmdbShow} from './tmdb-show';
import {TmdbShowDetails} from './tmdb-show-details';

@Service()
export class TmdbApi {
  search(query: Signal<string>) {
    return httpResource<TmdbShow[]>(() => {
      const searchTerm = query();
      if (!searchTerm) return undefined; // No query, no request
      return { url: '/api/tmdb/shows', params: { query: searchTerm } };
    });
  }

  details(tmdbId: Signal<number | undefined>) {
    return httpResource<TmdbShowDetails>(() => {
      const id = tmdbId();
      if (!id) return undefined; // A show added manually has none
      return { url: `/api/tmdb/shows/${id}` };
    });
  }
}
