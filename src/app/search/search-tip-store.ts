import {Service, signal} from '@angular/core';

const STORAGE_KEY = 'watch-tracker.search-tip-dismissed';

@Service()
export class SearchTipStore {
  private readonly _dismissed = signal(readDismissed());
  readonly dismissed = this._dismissed.asReadonly();

  dismiss(): void {
    this._dismissed.set(true);
    try {
      localStorage.setItem(STORAGE_KEY, 'true');
    } catch {
      // Storage is blocked: the tip stays hidden until the page closes.
    }
  }
}

function readDismissed(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}
