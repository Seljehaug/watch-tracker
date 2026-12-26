import {afterNextRender, Component, computed, ElementRef, inject, Injector, input, signal, viewChild} from '@angular/core';
import {form, FormField, FormRoot} from '@angular/forms/signals';
import {PageHeader} from '../shared/page-header/page-header';
import {FormFieldWrapper} from '../shared/form-field/form-field';
import {LoginPostModel, loginPostModelSchema} from './login-post-model';
import {firstValueFrom} from 'rxjs';
import {AuthStore, isUnauthorized} from './auth-store';
import {FormFieldControl} from '../shared/form-field/form-field-control';
import {AlertError} from '../shared/alert-error/alert-error';
import {Router} from '@angular/router';
import {HttpErrorResponse, HttpStatusCode} from '@angular/common/http';

type LoginError = 'failed' | 'wrongCredentials' | null;
type DemoError = 'failed' | 'tooManyDemosFromNetwork' | 'demoIsFull' | null;

@Component({
  imports: [
    PageHeader,
    FormFieldWrapper,
    FormField,
    FormFieldControl,
    AlertError,
    FormRoot
  ],
  selector: 'app-login',
  styles: `
    button[type="submit"] {
      margin: 0 auto;
    }

    .demo {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--spacing-1);
    }

    .demo-divider {
      display: flex;
      align-items: center;
      width: 100%;
      gap: var(--spacing-1);

      &::before, &::after {
        display: block;
        content: '';
        height: 1px;
        background: var(--color-divider);
        flex: 1;
      }
    }
  `,
  template: `
    <div class="container-inner-centered">
      <app-page-header heading="Log in"></app-page-header>

      <form [formRoot]="form">
        <app-form-field label="Email" [showErrors]="hasTriedToLogin()">
          <input type="email" [formField]="form.email" appFormFieldControl autocomplete="username"/>
        </app-form-field>

        <app-form-field label="Password" [showErrors]="hasTriedToLogin()">
          <input type="password" [formField]="form.password" appFormFieldControl autocomplete="current-password"/>
        </app-form-field>

        <button type="submit" [attr.aria-disabled]="form().submitting() || null">
          <span class="button-labels">
            <span [class.button-label-hidden]="form().submitting()">Log in</span>
            <span [class.button-label-hidden]="!form().submitting()">Logging in…</span>
          </span>
        </button>
      </form>

      @if (loginError() !== null) {
        <app-alert-error>
          @if (hasWrongCredentials()) {
            <p>Wrong email or password.</p>
          }
          @else if (loginHasFailed()) {
            <p>Couldn't log in.</p>
          }
        </app-alert-error>
      }

      <div class="demo">
        <div class="demo-divider">
          <span>or</span>
        </div>

        <button type="button" class="button button-secondary" (click)="startDemo()" [attr.aria-disabled]="isCreatingDemo() || null">
          <span class="button-labels">
            <span [class.button-label-hidden]="isCreatingDemo()">Try it without an account</span>
            <span [class.button-label-hidden]="!isCreatingDemo()">Starting demo…</span>
          </span>
        </button>

        @if (demoError() !== null) {
          <app-alert-error>
            @if (hasTooManyDemosFromNetwork()) {
              <p>Too many demos from your network. Try again in an hour.</p>
            }
            @else if (demoIsFull()) {
              <p>The demo is full right now. Try again later.</p>
            }
            @else {
              <p>Couldn't start the demo.</p>
            }
          </app-alert-error>
        }
      </div>
    </div>
  `,
})
export class Login {
  private readonly authStore = inject(AuthStore);
  private readonly injector = inject(Injector);
  private readonly router = inject(Router);

  protected readonly returnUrl = input<string>();

  private readonly alertError = viewChild<AlertError, ElementRef<HTMLElement>>(AlertError, { read: ElementRef });

  protected readonly hasTriedToLogin = signal(false);
  protected readonly loginError = signal<LoginError>(null);
  protected readonly hasWrongCredentials = computed(() => this.loginError() === 'wrongCredentials');
  protected readonly loginHasFailed = computed(() => this.loginError() === 'failed');

  protected readonly isCreatingDemo = signal(false);
  protected readonly demoError = signal<DemoError>(null);
  protected readonly hasTooManyDemosFromNetwork = computed(() => this.demoError() === 'tooManyDemosFromNetwork');
  protected readonly demoIsFull = computed(() => this.demoError() === 'demoIsFull');

  private readonly model = signal<LoginPostModel>(this.createEmptyPostModel());

  protected readonly form = form<LoginPostModel>(this.model, loginPostModelSchema, {
    submission: {
      action: async (fieldTree) => {
        this.hasTriedToLogin.set(true);
        this.loginError.set(null);
        this.demoError.set(null);

        const postModel = fieldTree().value();

        try {
          await firstValueFrom(this.authStore.login(postModel));
        }
        catch (error: unknown) {
          if (isUnauthorized(error)) {
            this.loginError.set('wrongCredentials');
          }
          else {
            this.loginError.set('failed');
          }

          console.error('Could not log in user.', error);
          afterNextRender(
            () => { this.alertError()?.nativeElement.scrollIntoView({ block: 'nearest' }) },
            { injector: this.injector }
          );
          return;
        }

        await this.router.navigateByUrl(this.returnUrl() ?? '/', { replaceUrl: true });
      },
      onInvalid: (fieldTree) => {
        this.hasTriedToLogin.set(true);
        this.loginError.set(null);
        this.demoError.set(null);

        afterNextRender(
          () => fieldTree().errorSummary()[0]?.fieldTree().focusBoundControl(),
          { injector: this.injector }
        )
      }
    }
  });

  private createEmptyPostModel(): LoginPostModel {
    return {
      email: '',
      password: ''
    }
  }

  protected async startDemo() {
    if (this.isCreatingDemo()) return;
    this.demoError.set(null);
    this.loginError.set(null);

    try {
      this.isCreatingDemo.set(true);
      await firstValueFrom(this.authStore.startDemo());
    }
    catch (error: unknown) {
      this.isCreatingDemo.set(false);

      if (error instanceof HttpErrorResponse && error.status === HttpStatusCode.TooManyRequests) {
        this.demoError.set('tooManyDemosFromNetwork');
      }
      else if (error instanceof HttpErrorResponse && error.status === HttpStatusCode.ServiceUnavailable) {
        this.demoError.set('demoIsFull');
      }
      else {
        this.demoError.set('failed');
      }

      console.error('Could not create demo account.', error);
      afterNextRender(
        () => { this.alertError()?.nativeElement.scrollIntoView({ block: 'nearest' }) },
        { injector: this.injector }
      );
      return;
    }

    await this.router.navigateByUrl(this.returnUrl() ?? '/', { replaceUrl: true });
  }
}
