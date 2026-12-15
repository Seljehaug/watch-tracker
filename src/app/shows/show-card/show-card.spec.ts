import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ShowCard } from './show-card';
import type { TrackedShow } from '../tracked-show';

const succession: TrackedShow = {
  id: 1,
  title: 'Succession',
  status: 'finished',
  lastWatched: { season: 4, episode: 10 },
  addedAt: '2026-11-01T12:00:00.000Z',
  updatedAt: '2026-11-01T12:00:00.000Z',
};

describe('ShowCard', () => {
  let fixture: ComponentFixture<ShowCard>;

  function render(show: TrackedShow): HTMLElement {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    fixture = TestBed.createComponent(ShowCard);
    fixture.componentRef.setInput('show', show);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  const spokenProgress = (card: HTMLElement) =>
    card.querySelector('.visually-hidden')?.textContent?.trim();

  // The store and the server leave these shows alone, so the card must offer no steps.
  it.each([
    ['finished', 'Ended at season 4, episode 10'],
    ['dropped', 'Stopped at season 4, episode 10'],
  ] as const)('shows the progress as text, with no stepper, on %s', (status, spoken) => {
    const card = render({ ...succession, status });

    expect(card.querySelectorAll('button')).toHaveLength(0);
    expect(spokenProgress(card)).toBe(spoken);
  });

  it('says only "Not started" on a finished show with no progress', () => {
    const card = render({ ...succession, lastWatched: undefined });

    expect(spokenProgress(card)).toBe('Not started');
  });

  // A stored poster TMDB no longer has would otherwise leave an empty place, and it only shows
  // when it happens (D199).
  it('shows the initials when the poster fails to load', async () => {
    const card = render({ ...succession, posterPath: '/gone.jpg' });
    const poster = card.querySelector('img');
    expect(poster).not.toBeNull();

    poster?.dispatchEvent(new Event('error'));
    await fixture.whenStable();

    expect(card.querySelector('img')).toBeNull();
    expect(card.querySelector('.show-thumbnail')?.textContent?.trim()).toBe('S');
  });

  // The second card becomes first when a show is started on Want to watch, and NgOptimizedImage
  // throws in development when its priority changes.
  it('keeps its poster when it becomes the first card', async () => {
    const card = render({ ...succession, posterPath: '/succession.jpg' });

    fixture.componentRef.setInput('priority', true);
    await fixture.whenStable();

    expect(card.querySelector('img')).not.toBeNull();
  });
});
