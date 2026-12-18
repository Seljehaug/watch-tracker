import {Service, signal} from '@angular/core';

const STORAGE_KEY = 'watch-tracker.demo-tip-dismissed';

// Remembers which demo closed the tip, so a new demo in the same browser sees it again.
@Service()
export class DemoTipStore {
  // The email of the demo that closed the tip, or null.
  private readonly dismissedEmail = signal(readDismissedEmail());

  isDismissedFor(email: string): boolean {
    return this.dismissedEmail() === email;
  }

  dismissFor(email: string): void {
    this.dismissedEmail.set(email);
    try {
      localStorage.setItem(STORAGE_KEY, email);
    } catch {
      // Storage is blocked: the tip stays hidden until the page closes.
    }
  }
}

function readDismissedEmail(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}
