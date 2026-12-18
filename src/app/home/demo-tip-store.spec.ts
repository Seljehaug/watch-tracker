import { DemoTipStore } from './demo-tip-store';

describe('DemoTipStore', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  // A new store is the app opened again. A later demo in the same browser gets its own tip.
  it('remembers which demo dismissed the tip', () => {
    expect(new DemoTipStore().isDismissedFor('demo-1@demo.invalid')).toBe(false);

    new DemoTipStore().dismissFor('demo-1@demo.invalid');

    const store = new DemoTipStore();
    expect(store.isDismissedFor('demo-1@demo.invalid')).toBe(true);
    expect(store.isDismissedFor('demo-2@demo.invalid')).toBe(false);
  });

  // As in a private window, or with site data blocked.
  it('shows the tip, and hides it on dismiss, when storage is blocked', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError');
    });
    const store = new DemoTipStore();
    expect(store.isDismissedFor('demo-1@demo.invalid')).toBe(false);

    store.dismissFor('demo-1@demo.invalid');

    expect(store.isDismissedFor('demo-1@demo.invalid')).toBe(true);
  });
});
