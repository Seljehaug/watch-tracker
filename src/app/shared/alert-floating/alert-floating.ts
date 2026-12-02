import { Directive } from '@angular/core';
import { trackHeight } from '../track-height';

// Floats the alert at the bottom of the window and puts its height on <html>, so the page can
// leave as much room at its end.
@Directive({
  selector: '[appAlertFloating]',
  host: { class: 'alert-floating' },
})
export class AlertFloating {
  constructor() {
    trackHeight('--alert-floating-height');
  }
}
