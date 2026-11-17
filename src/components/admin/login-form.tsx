'use client';

import { Eye, EyeOff } from 'lucide-react';
import { useActionState, useState } from 'react';

import { Button } from '@/components/ui/button';
import { loginAction } from '@/lib/auth/actions';
import { initialFormState } from '@/types/forms';

import { fieldClassName, labelClassName } from './form-styles';

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(loginAction, initialFormState);
  // Controlled so the email survives React's automatic form reset after a failed attempt.
  const [email, setEmail] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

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
          className={fieldClassName}
        />
      </div>
      <div>
        <label htmlFor="password" className={labelClassName}>
          Password
        </label>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={isPasswordVisible ? 'text' : 'password'}
            autoComplete="current-password"
            required
            className={`${fieldClassName} pr-12`}
          />
          <button
            type="button"
            onClick={() => setIsPasswordVisible((visible) => !visible)}
            aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
            aria-pressed={isPasswordVisible}
            aria-controls="password"
            className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-control text-muted transition-colors duration-fast hover:text-heading"
          >
            {isPasswordVisible ? (
              <EyeOff aria-hidden="true" className="size-5" />
            ) : (
              <Eye aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>
      </div>

      <p role="alert" aria-live="assertive" className="min-h-6 text-body-medium text-danger">
        {state.status === 'error' ? state.message : null}
      </p>

      <Button type="submit" fullWidth size="lg" disabled={isPending}>
        {isPending ? 'Signing in…' : 'Sign in'}
      </Button>
    </form>
  );
}
