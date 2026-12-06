import {IMAGE_CONFIG, IMAGE_LOADER, ImageLoaderConfig} from '@angular/common';
import {Provider} from '@angular/core';

const posterWidths = [ 92, 154, 185, 342, 500, 780 ];

export function tmdbPosterLoader(config: ImageLoaderConfig): string {
  const wanted = config.width ?? 185;
  const size = posterWidths.find(s => s >= wanted) ?? 780;
  return `https://image.tmdb.org/t/p/w${size}${config.src}`;
}

export function provideTmdbPosterLoader(): Provider[] {
  return [
    { provide: IMAGE_LOADER, useValue: tmdbPosterLoader },
    { provide: IMAGE_CONFIG, useValue: { breakpoints: posterWidths } },
  ];
}
