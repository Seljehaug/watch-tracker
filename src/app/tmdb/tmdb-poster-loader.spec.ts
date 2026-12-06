import {tmdbPosterLoader} from './tmdb-poster-loader';

// TMDB has posters in a few widths only; the loader asks for the smallest that is wide enough.
describe('tmdbPosterLoader', () => {
  it.each([
    ['keeps a width TMDB has', 92, 'w92'],
    ['goes up to the next width', 100, 'w154'],
    ['stops at the widest, never the original', 1080, 'w780'],
    ['asks for w185 without a width', undefined, 'w185'],
  ])('%s', (_, width, size) => {
    expect(tmdbPosterLoader({ src: '/abc.jpg', width })).toBe(
      `https://image.tmdb.org/t/p/${size}/abc.jpg`,
    );
  });
});
