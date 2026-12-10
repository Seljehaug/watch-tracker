import type { TrackedShow } from '../shows/tracked-show';
import { matchShows } from './match-shows';

let nextId = 1;
const aShow = (title: string): TrackedShow => ({
  id: nextId++,
  title,
  status: 'watching',
  addedAt: '2026-12-01T00:00:00+00:00',
  updatedAt: '2026-12-01T00:00:00+00:00',
});

const titlesMatching = (titles: string[], query: string) =>
  matchShows(titles.map(aShow), query).map((show) => show.title);

describe('matchShows', () => {
  it('matches whatever the case', () => {
    expect(titlesMatching(['Severance'], 'SEV')).toEqual(['Severance']);
  });

  it('matches the start of a later word, but not inside a word', () => {
    expect(titlesMatching(['Breaking Bad'], 'bad')).toEqual(['Breaking Bad']);
    expect(titlesMatching(['Breaking Bad'], 'king')).toEqual([]);
  });

  it.each(['spider man', 'spider-man', 'spider  man', 'man'])(
    'reads anything but letters and digits as one space: "%s" finds Spider-Man',
    (query) => {
      expect(titlesMatching(['Spider-Man'], query)).toEqual(['Spider-Man']);
    },
  );

  // A phone may type ’ where the title has '.
  it.each(['greys', "grey's", 'grey’s'])(
    'leaves apostrophes out: "%s" finds Grey\'s Anatomy',
    (query) => {
      expect(titlesMatching(["Grey's Anatomy"], query)).toEqual(["Grey's Anatomy"]);
    },
  );

  // "fjell" isn't a word of its own unless "å" is taken for a sign.
  it('keeps letters beyond a–z, and "å" apart from "a"', () => {
    expect(titlesMatching(['Jul i Blåfjell'], 'blå')).toEqual(['Jul i Blåfjell']);
    expect(titlesMatching(['Jul i Blåfjell'], 'bla')).toEqual([]);
    expect(titlesMatching(['Jul i Blåfjell'], 'fjell')).toEqual([]);
  });

  it('counts "the" as a word', () => {
    expect(titlesMatching(['The Office'], 'the')).toEqual(['The Office']);
  });

  // Search trims only spaces, so "-" still comes here.
  it('matches nothing for a query of only signs', () => {
    expect(titlesMatching(['Severance'], '-')).toEqual([]);
  });

  it('puts the titles that start with the query first, then the rest, each in the order given', () => {
    const titles = ['The Office', 'Office Space', 'Our Office', 'Office Hours'];

    expect(titlesMatching(titles, 'office')).toEqual([
      'Office Space',
      'Office Hours',
      'The Office',
      'Our Office',
    ]);
  });
});
