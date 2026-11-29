'use client';

import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

import { fieldClassName, fieldErrorClassName, hintClassName, labelClassName } from './form-styles';

interface NewPasswordFieldsProps {
  minLength: number;
  errors: Partial<Record<string, string>>;
}

/** "Password" + "Confirm password", with one show/hide toggle for both. */
export function NewPasswordFields({ minLength, errors }: NewPasswordFieldsProps) {
  const [isVisible, setIsVisible] = useState(false);
  const type = isVisible ? 'text' : 'password';

  return (
    <>
      <div>
        <label htmlFor="password" className={labelClassName}>
          Password
        </label>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={type}
            autoComplete="new-password"
            minLength={minLength}
            required
            aria-invalid={errors.password ? true : undefined}
            aria-describedby={errors.password ? 'password-error' : 'password-hint'}
            className={`${fieldClassName} pr-12`}
          />
          <button
            type="button"
            onClick={() => setIsVisible((visible) => !visible)}
            aria-label={isVisible ? 'Hide passwords' : 'Show passwords'}
            aria-pressed={isVisible}
            aria-controls="password confirmPassword"
            className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-control text-muted transition-colors duration-fast hover:text-heading"
          >
            {isVisible ? (
              <EyeOff aria-hidden="true" className="size-5" />
            ) : (
              <Eye aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>
        {errors.password ? (
          <p id="password-error" className={fieldErrorClassName}>
            {errors.password}
          </p>
        ) : (
          <p id="password-hint" className={hintClassName}>
            At least {minLength} characters.
          </p>
        )}
      </div>

      <div>
        <label htmlFor="confirmPassword" className={labelClassName}>
          Confirm password
        </label>
        <input
          id="confirmPassword"
          name="confirmPassword"
          type={type}
          autoComplete="new-password"
          required
          aria-invalid={errors.confirmPassword ? true : undefined}
          aria-describedby={errors.confirmPassword ? 'confirmPassword-error' : undefined}
          className={fieldClassName}
        />
        {errors.confirmPassword ? (
          <p id="confirmPassword-error" className={fieldErrorClassName}>
            {errors.confirmPassword}
          </p>
        ) : null}
      </div>
    </>
  );
}
