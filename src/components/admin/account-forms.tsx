'use client';

import { useActionState, useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  acceptInviteAction,
  requestPasswordResetAction,
  requestSetupAction,
  resetPasswordAction,
} from '@/lib/auth/actions';
import { initialFormState } from '@/types/forms';

import { FormStatus } from './form-status';
import { fieldClassName, fieldErrorClassName, labelClassName } from './form-styles';
import { NewPasswordFields } from './new-password-fields';

/** First-admin setup: one button that emails the link to the configured owner. */
export function SetupRequestForm() {
  const [state, formAction, isPending] = useActionState(requestSetupAction, initialFormState);
  return (
    <form action={formAction} className="space-y-5">
      <FormStatus state={state} />
      <Button type="submit" fullWidth size="lg" disabled={isPending}>
        {isPending ? 'Sending…' : state.status === 'success' ? 'Send again' : 'Send setup link'}
      </Button>
    </form>
  );
}

/** Completes a setup or invitation link: name + chosen password. */
export function AcceptInviteForm({
  token,
  email,
  passwordMinLength,
}: {
  token: string;
  email: string;
  passwordMinLength: number;
}) {
  const [state, formAction, isPending] = useActionState(acceptInviteAction, initialFormState);
  // Controlled so the name survives React's automatic form reset after a failed attempt.
  const [name, setName] = useState('');
  const errors = state.fieldErrors ?? {};

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <input type="hidden" name="token" value={token} />
      <div>
        <label htmlFor="email" className={labelClassName}>
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="username"
          value={email}
          readOnly
          className={`${fieldClassName} bg-background-subtle`}
        />
      </div>
      <div>
        <label htmlFor="name" className={labelClassName}>
          Full name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? 'name-error' : undefined}
          className={fieldClassName}
        />
        {errors.name ? (
          <p id="name-error" className={fieldErrorClassName}>
            {errors.name}
          </p>
        ) : null}
      </div>
      <NewPasswordFields minLength={passwordMinLength} errors={errors} />
      <FormStatus state={state} />
      <Button type="submit" fullWidth size="lg" disabled={isPending}>
        {isPending ? 'Creating account…' : 'Create account'}
      </Button>
    </form>
  );
}

export function ForgotPasswordForm() {
  const [state, formAction, isPending] = useActionState(
    requestPasswordResetAction,
    initialFormState,
  );
  const [email, setEmail] = useState('');
  const errors = state.fieldErrors ?? {};

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <div>
        <label htmlFor="email" className={labelClassName}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? 'email-error' : undefined}
          className={fieldClassName}
        />
        {errors.email ? (
          <p id="email-error" className={fieldErrorClassName}>
            {errors.email}
          </p>
        ) : null}
      </div>
      <FormStatus state={state} />
      <Button type="submit" fullWidth size="lg" disabled={isPending}>
        {isPending ? 'Sending…' : 'Email me a reset link'}
      </Button>
    </form>
  );
}

export function ResetPasswordForm({
  token,
  email,
  passwordMinLength,
}: {
  token: string;
  email: string;
  passwordMinLength: number;
}) {
  const [state, formAction, isPending] = useActionState(resetPasswordAction, initialFormState);
  return (
    <form action={formAction} className="space-y-5" noValidate>
      <input type="hidden" name="token" value={token} />
      {/* Lets password managers save the new password against the right account. */}
      <input type="hidden" name="username" autoComplete="username" value={email} />
      <NewPasswordFields minLength={passwordMinLength} errors={state.fieldErrors ?? {}} />
      <FormStatus state={state} />
      <Button type="submit" fullWidth size="lg" disabled={isPending}>
        {isPending ? 'Saving…' : 'Save new password'}
      </Button>
    </form>
  );
}
