import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { AuthStore } from '../../auth/auth-store';
import { ShowStore } from '../show-store';
import type { TrackedShow } from '../tracked-show';
import { StatusTabs } from './status-tabs';

const aShow = (id: number, status: TrackedShow['status']): TrackedShow => ({
  id,
  title: `Show ${id}`,
  status,
  addedAt: '2026-10-01T00:00:00+00:00',
  updatedAt: '2026-11-01T20:00:00+00:00',
});

describe('StatusTabs', () => {
  let fixture: ComponentFixture<StatusTabs>;
  let httpTesting: HttpTestingController;

  // Each tab's name and count, as one line of text.
  const tabs = () =>
    Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('a'), (tab) =>
      tab.textContent?.replace(/\s+/g, ' ').trim(),
    );

  // The tabs open before the list arrives, as when the app starts on Library. The store fetches
  // only once someone is logged in, so the login check is answered first.
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideHttpClientTesting()] });
    httpTesting = TestBed.inject(HttpTestingController);
    TestBed.inject(AuthStore);
    httpTesting.expectOne('/api/auth/user').flush({ email: 'test@example.com' });

    fixture = TestBed.createComponent(StatusTabs);
    fixture.detectChanges();
  });

  // Reset also when verify() throws, or every later test fails with "already instantiated".
  afterEach(() => {
    vi.restoreAllMocks();
    try {
      httpTesting.verify();
    } finally {
      TestBed.resetTestingModule();
    }
  });

  // The counts follow the store, though each tab's list stays as it opened (D156).
  it("counts each status's shows, and follows the store", () => {
    httpTesting
      .expectOne('/api/shows')
      .flush([
        aShow(1, 'want-to-watch'),
        aShow(2, 'want-to-watch'),
        aShow(3, 'finished'),
        aShow(4, 'watching'),
      ]);
    fixture.detectChanges();

    expect(tabs()).toEqual(['Want to watch 2', 'Finished 1', 'Dropped 0']);

    TestBed.inject(ShowStore).add({ title: 'Show 5', status: 'dropped' }).subscribe();
    httpTesting.expectOne({ method: 'POST', url: '/api/shows' }).flush(aShow(5, 'dropped'));
    fixture.detectChanges();

    expect(tabs()).toEqual(['Want to watch 2', 'Finished 1', 'Dropped 1']);
  });

  // Every tab would say 0, which reads as an empty library.
  it('has no counts while the list loads, or when it cannot be loaded', () => {
    expect(tabs()).toEqual(['Want to watch', 'Finished', 'Dropped']);

    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    httpTesting
      .expectOne('/api/shows')
      .flush(null, { status: 500, statusText: 'Internal Server Error' });
    fixture.detectChanges();

    expect(tabs()).toEqual(['Want to watch', 'Finished', 'Dropped']);
  });
});
