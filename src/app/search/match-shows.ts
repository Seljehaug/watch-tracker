import {TrackedShow} from '../shows/tracked-show';

// Shows where the query starts a word of the title. Titles that begin with it come first (D193).
export function matchShows(shows: readonly TrackedShow[], query: string): TrackedShow[] {
  const words = toWords(query);
  if (!words) return [];

  const startingWithQuery: TrackedShow[] = [];
  const withQueryLater: TrackedShow[] = [];

  for (const show of shows) {
    const title = toWords(show.title);
    if (title.startsWith(words)) {
      startingWithQuery.push(show);
    } else if (title.includes(` ${words}`)) {
      withQueryLater.push(show);
    }
  }

  return [...startingWithQuery, ...withQueryLater];
}

// Lower case, without apostrophes, and anything else but letters and digits as one space:
// "Grey's" is "greys", "Spider-Man" is "spider man".
function toWords(text: string): string {
  return text
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}
