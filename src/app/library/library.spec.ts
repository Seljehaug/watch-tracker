import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { Library } from './library';
import { AuthStore } from '../auth/auth-store';
import { ShowStore } from '../shows/show-store';
import type { TrackedShow } from '../shows/tracked-show';

const wantToWatch = (id: number, title: string, updatedAt: string): TrackedShow => ({
  id,
  title,
  status: 'want-to-watch',
  addedAt: '2026-10-01T00:00:00+00:00',
  updatedAt,
});

const pachinko = wantToWatch(1, 'Pachinko', '2026-11-01T20:00:00+00:00');
const andor = wantToWatch(2, 'Andor', '2026-11-02T20:00:00+00:00');
const severance: TrackedShow = {
  ...wantToWatch(3, 'Severance', '2026-11-02T21:00:00+00:00'),
  status: 'watching',
  lastWatched: { season: 2, episode: 5 },
};

describe('Library', () => {
  let fixture: ComponentFixture<Library>;
  let httpTesting: HttpTestingController;

  const page = () => fixture.nativeElement as HTMLElement;
  const titles = () =>
    Array.from(page().querySelectorAll('h2'), (heading) => heading.textContent?.trim());
  const description = () => page().querySelector('app-page-header p')?.textContent?.trim();

  // The page opens on Want to watch before the list arrives, as when the app starts there. The
  // store fetches only once someone is logged in, so the login check is answered first.
  function open(): void {
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideHttpClientTesting()] });
    httpTesting = TestBed.inject(HttpTestingController);
    TestBed.inject(AuthStore);
    httpTesting.expectOne('/api/auth/user').flush({ email: 'test@example.com' });

    fixture = TestBed.createComponent(Library);
    fixture.componentRef.setInput('status', 'want-to-watch');
    fixture.detectChanges();
  }

  function render(shows: TrackedShow[]): void {
    open();
    httpTesting.expectOne('/api/shows').flush(shows);
    fixture.detectChanges();
  }

  // Reset also when verify() throws, or every later test fails with "already instantiated".
  afterEach(() => {
    vi.restoreAllMocks();
    try {
      httpTesting.verify();
    } finally {
      TestBed.resetTestingModule();
    }
  });

  // + on Pachinko's card, which the server answers by starting it (D34).
  function startPachinko(): void {
    page().querySelector<HTMLButtonElement>('button[aria-label^="Start Pachinko:"]')?.click();
    httpTesting.expectOne({ method: 'POST', url: '/api/shows/1/next-episode' }).flush({
      ...pachinko,
      status: 'watching',
      lastWatched: { season: 1, episode: 1 },
      updatedAt: '2026-11-03T12:00:00+00:00',
    });
    fixture.detectChanges();
  }

  // D156: the card stays until the tab opens again.
  it('keeps a card that + made Watching, and leaves it out of the count', () => {
    render([pachinko, andor]);

    startPachinko();

    expect(titles()).toEqual(['Andor', 'Pachinko']);
    expect(description()).toBe('1 show to watch');
  });

  // The texts are tested in ShowListMessages' spec; this one tells that Library places it.
  it('reads out the progress the server answers to a step', () => {
    render([pachinko, andor]);

    startPachinko();

    expect(page().querySelector('[aria-live="polite"]')?.textContent?.trim()).toBe(
      'Pachinko: last watched season 1, episode 1',
    );
  });

  it("puts a show that gets the tab's status after it opened first, and no other", () => {
    render([pachinko, severance]);

    TestBed.inject(ShowStore).add({ title: 'Brand new', status: 'want-to-watch' }).subscribe();
    httpTesting
      .expectOne({ method: 'POST', url: '/api/shows' })
      .flush(wantToWatch(4, 'Brand new', '2026-11-03T12:00:00+00:00'));
    fixture.detectChanges();

    expect(titles()).toEqual(['Brand new', 'Pachinko']);
  });

  // The page's list is empty until the list has come, which must not read as an empty tab.
  it('says "Loading…", not "Nothing here yet.", while the list loads', () => {
    open();

    expect(description()).toBe('Loading…');
    expect(page().textContent).not.toContain('Nothing here yet.');
    httpTesting.expectOne('/api/shows').flush([]);
  });

  it('shows the load error, with no count and not "Nothing here yet.", when the list cannot be loaded', () => {
    open();
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    httpTesting
      .expectOne('/api/shows')
      .flush(null, { status: 500, statusText: 'Internal Server Error' });
    fixture.detectChanges();

    expect(page().querySelector('app-show-list-load-error')).not.toBeNull();
    expect(description()).toBeUndefined();
    expect(page().textContent).not.toContain('Nothing here yet.');
  });
});
