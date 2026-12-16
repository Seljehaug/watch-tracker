import { SearchTipStore } from './search-tip-store';

describe('SearchTipStore', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  // A new store is the app opened again.
  it('remembers that the tip was dismissed', () => {
    expect(new SearchTipStore().dismissed()).toBe(false);

    new SearchTipStore().dismiss();

    expect(new SearchTipStore().dismissed()).toBe(true);
  });

  // As in a private window, or with site data blocked.
  it('shows the tip, and hides it on dismiss, when storage is blocked', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError');
    });
    const store = new SearchTipStore();
    expect(store.dismissed()).toBe(false);

    store.dismiss();

    expect(store.dismissed()).toBe(true);
  });
});
