import { clsx } from 'clsx';

import type { FormState } from '@/types/forms';

/** Announces the result of a form submission (polite live region). */
export function FormStatus({ state, className }: { state: FormState; className?: string }) {
  return (
    <p
      role="status"
      aria-live="polite"
      className={clsx(
        'text-body-medium',
        state.status === 'success' && 'text-accent-green',
        state.status === 'error' && 'text-danger',
        className,
      )}
    >
      {state.status === 'idle' ? null : state.message}
    </p>
  );
}

/**
 * Hidden field that real visitors never see or fill in. Automated spam usually
 * does, and the server then silently drops the submission.
 */
export function HoneypotField() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
      <label>
        Leave this field empty
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}
