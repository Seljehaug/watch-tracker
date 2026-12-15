// The first letter or digit of the title's first two words, in upper case (D199). A word is as in
// matchShows: apostrophes don't split it, anything else but letters and digits does.
export function toInitials(title: string): string {
  const words = title.replace(/['’]/g, '').match(/[\p{L}\p{N}]+/gu) ?? [];
  return words
    .slice(0, 2)
    .map(word => word[0])
    .join('')
    .toUpperCase();
}
