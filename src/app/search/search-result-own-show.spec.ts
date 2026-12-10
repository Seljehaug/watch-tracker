import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { TrackedShow } from '../shows/tracked-show';
import { SearchResultOwnShow } from './search-result-own-show';

const severance: TrackedShow = {
  id: 1,
  title: 'Severance',
  status: 'watching',
  addedAt: '2026-11-01T12:00:00.000Z',
  updatedAt: '2026-11-01T12:00:00.000Z',
};

describe('SearchResultOwnShow', () => {
  // What a screen reader gets after the title: all but what is aria-hidden.
  function readOutAfterTitle(show: TrackedShow): string {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(SearchResultOwnShow);
    fixture.componentRef.setInput('show', show);
    fixture.detectChanges();

    const result = (fixture.nativeElement as HTMLElement).cloneNode(true) as HTMLElement;
    result.querySelectorAll('h2, [aria-hidden="true"]').forEach((hidden) => hidden.remove());
    return result.textContent?.replace(/\s+/g, ' ').trim() ?? '';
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
    expect(readOutAfterTitle({ ...severance, ...changes })).toBe(spoken);
  });
});
