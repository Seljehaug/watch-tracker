import {Service, Signal} from '@angular/core';
import {httpResource} from '@angular/common/http';

import {TmdbShow} from './tmdb-show';

@Service()
export class TmdbApi {
  search(query: Signal<string>) {
    return httpResource<TmdbShow[]>(() => {
      const searchTerm = query();
      if (!searchTerm) return undefined; // No query, no request
      return { url: '/api/tmdb/shows', params: { query: searchTerm } };
    });
  }
}
