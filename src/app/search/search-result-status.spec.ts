import { TestBed } from '@angular/core/testing';
import type { TrackedShow } from '../shows/tracked-show';
import { SearchResultStatus } from './search-result-status';

const severance: TrackedShow = {
  id: 1,
  title: 'Severance',
  status: 'watching',
  addedAt: '2026-11-01T12:00:00.000Z',
  updatedAt: '2026-11-01T12:00:00.000Z',
};

describe('SearchResultStatus', () => {
  // What a screen reader gets: all but what is aria-hidden.
  function readOut(show: TrackedShow): string {
    const fixture = TestBed.createComponent(SearchResultStatus);
    fixture.componentRef.setInput('show', show);
    fixture.detectChanges();

    const label = (fixture.nativeElement as HTMLElement).cloneNode(true) as HTMLElement;
    label.querySelectorAll('[aria-hidden="true"]').forEach((hidden) => hidden.remove());
    return label.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  }

  it.each<[string, Partial<TrackedShow>, string]>([
    [
      'Watching with its episode',
      { status: 'watching', lastWatched: { season: 4, episode: 12 } },
      'In your list: Watching, season 4, episode 12',
    ],
    ['Watching not started', { status: 'watching' }, 'In your list: Watching, not started'],
    [
      'Dropped with its episode',
      { status: 'dropped', lastWatched: { season: 2, episode: 4 } },
      'In your list: Dropped, season 2, episode 4',
    ],
    [
      'Want to watch without the episode it has',
      { status: 'want-to-watch', lastWatched: { season: 1, episode: 3 } },
      'In your list: Want to watch',
    ],
  ])('reads out the label once: %s', (_, changes, spoken) => {
    expect(readOut({ ...severance, ...changes })).toBe(spoken);
  });
});
