import {afterNextRender, Component, computed, ElementRef, inject, Injector, signal, viewChild} from '@angular/core';
import {PageHeader} from '../shared/page-header/page-header';
import {AuthStore} from '../auth/auth-store';
import {firstValueFrom} from 'rxjs';
import {Router} from '@angular/router';
import {AlertError} from '../shared/alert-error/alert-error';
import {DatePipe, NgOptimizedImage} from '@angular/common';

@Component({
  imports: [
    PageHeader,
    AlertError,
    NgOptimizedImage,
    DatePipe
  ],
  selector: 'app-account',
  styles: `
    section {
      margin-top: var(--spacing-1);
    }

    .credits {
      display: flex;
      flex-direction: column;
      gap: var(--spacing-half);
      font-size: var(--font-size-small);
      color: var(--color-text-muted);
    }

    .credits img {
      width: fit-content;
      height: 1em;
    }
  `,
  template: `
    <div class="container-inner-centered">
      <app-page-header heading="Account"/>

      <section>
        @if (email() !== null) {
          <h2>Logged in as</h2>
          @if (demoExpiresAt(); as expiresAt) {
            <p>Demo account</p>
            <p class="text-muted">
              The account will be deleted automatically on
              <time [dateTime]="expiresAt">{{ expiresAt | date: "EEEE d MMMM 'at' HH:mm" }}</time>.
            </p>
          }
          @else {
            <p>{{ email() }}</p>
          }
        }
        @else if (authCheckHasFailed()) {
          <p>Couldn't check who is logged in. Reload the page to try again.</p>
        }

        <button type="button" class="button button-secondary spacing-top-1" [attr.aria-disabled]="isLoggingOut() || null" (click)="logout()">
          <span class="button-labels">
            <span [class.button-label-hidden]="isLoggingOut()">Log out</span>
            <span [class.button-label-hidden]="!isLoggingOut()">Logging out…</span>
          </span>
        </button>
      </section>

      @if (logoutHasFailed()) {
        <app-alert-error class="spacing-top-1">
          <p>Couldn't log out.</p>
        </app-alert-error>
      }

      <section>
        <h2>About</h2>
        <p>Keep track of your shows: which episode you're on, what you want to watch next, and where they're available to stream.</p>

        <div class="credits spacing-top-2">
          <img ngSrc="/tmdb-logo.svg" width="300" height="39" alt="TMDB" />
          <p>This website uses TMDB and the TMDB APIs but is not endorsed, certified, or otherwise approved by TMDB.</p>
          <p>Streaming info is provided by JustWatch.</p>
        </div>
      </section>
    </div>
  `,
})
export class Account {
  private readonly authStore = inject(AuthStore);
  private readonly router = inject(Router);
  private readonly injector = inject(Injector);

  private readonly alertError = viewChild<AlertError, ElementRef<HTMLElement>>(AlertError, { read: ElementRef });

  private readonly loggedInUser = computed(() => this.authStore.getLoggedInUserOrNull());
  protected readonly email = computed(() => this.loggedInUser()?.email ?? null);
  protected readonly demoExpiresAt = computed(() => this.loggedInUser()?.demoExpiresAt ?? null);

  protected readonly authCheckHasFailed = computed(() => this.authStore.authState().status === 'failed');

  protected readonly isLoggingOut = signal(false);
  protected readonly logoutHasFailed = signal(false);

  protected async logout() {
    if (this.isLoggingOut()) return;

    this.logoutHasFailed.set(false);
    this.isLoggingOut.set(true);

    try {
      await firstValueFrom(this.authStore.logout());
    }
    catch (error: unknown) {
      this.isLoggingOut.set(false);
      this.logoutHasFailed.set(true);
      console.error('Could not log out.', error);

      afterNextRender(
        () => { this.alertError()?.nativeElement.scrollIntoView({ block: 'nearest' }) },
        { injector: this.injector }
      );

      return;
    }

    await this.router.navigateByUrl('/login', { replaceUrl: true });
  }
}
