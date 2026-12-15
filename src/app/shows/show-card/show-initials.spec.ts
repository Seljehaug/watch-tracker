import {toInitials} from './show-initials';

// The poster's stand-in on the card, from any title a user can type (D199).
describe('toInitials', () => {
  it.each([
    ['takes the first letters of two words, in upper case', 'the office', 'TO'],
    ['takes no more than two words', 'The Last of Us', 'TL'],
    ['takes one letter from a one-word title', 'Severance', 'S'],
    ["doesn't split a word at an apostrophe", "Grey's Anatomy", 'GA'],
    ["doesn't split a word at a phone's curly apostrophe", 'Grey’s Anatomy', 'GA'],
    ['skips signs between words', 'Law & Order', 'LO'],
    ['takes letters beyond English', 'Åsted Norge', 'ÅN'],
    ['takes a digit', 'The 100', 'T1'],
    ['gives nothing for a title without letters or digits', '???', ''],
  ])('%s', (_, title, initials) => {
    expect(toInitials(title)).toBe(initials);
  });
});
