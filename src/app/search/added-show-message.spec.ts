import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { TrackedShow } from '../shows/tracked-show';
import { AddedShowMessage } from './added-show-message';

const see: TrackedShow = {
  id: 3,
  title: 'See',
  status: 'watching',
  addedAt: '2026-12-14T12:00:00.000Z',
  updatedAt: '2026-12-14T12:00:00.000Z',
};

describe('AddedShowMessage', () => {
  let fixture: ComponentFixture<AddedShowMessage>;
  let expiredCount: number;

  // jsdom has no ResizeObserver, which the floating alert needs.
  beforeEach(() => {
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe = (): void => undefined;
        unobserve = (): void => undefined;
        disconnect = (): void => undefined;
      },
    );
    vi.useFakeTimers();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    fixture = TestBed.createComponent(AddedShowMessage);
    fixture.componentRef.setInput('show', see);
    expiredCount = 0;
    fixture.componentInstance.expired.subscribe(() => expiredCount++);
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  const host = () => fixture.nativeElement as HTMLElement;
  const link = () => host().querySelector('a') as HTMLAnchorElement;

  function wait(ms: number): void {
    vi.advanceTimersByTime(ms);
  }

  it('goes after 10 seconds', () => {
    wait(9_999);
    expect(expiredCount).toBe(0);

    wait(1);
    expect(expiredCount).toBe(1);
  });

  // The whole 10 seconds again, not what was left when it was held (WCAG 2.2.1).
  it.each<[string, () => void, () => void]>([
    [
      'hovered',
      () => host().dispatchEvent(new MouseEvent('mouseenter')),
      () => host().dispatchEvent(new MouseEvent('mouseleave')),
    ],
    ['focused', () => link().focus(), () => link().blur()],
  ])('stays while %s, and goes 10 seconds after it is let go', (_, hold, letGo) => {
    wait(5_000);
    hold();
    fixture.detectChanges();
    wait(60_000);
    expect(expiredCount).toBe(0);

    letGo();
    fixture.detectChanges();
    wait(9_999);
    expect(expiredCount).toBe(0);

    wait(1);
    expect(expiredCount).toBe(1);
  });
});
