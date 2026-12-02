import { DestroyRef, DOCUMENT, ElementRef, inject } from '@angular/core';

// Puts the host element's height on <html> as the CSS variable `name`, kept up to date, so the
// page's CSS can make room for it. Call it in a constructor or a field initializer, as it uses
// inject().
export function trackHeight(name: string): void {
  const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  const root = inject(DOCUMENT).documentElement;

  const observer = new ResizeObserver(([entry]) => {
    root.style.setProperty(name, `${entry.borderBoxSize[0].blockSize}px`);
  });
  observer.observe(element);

  inject(DestroyRef).onDestroy(() => {
    observer.disconnect();
    root.style.removeProperty(name);
  });
}
