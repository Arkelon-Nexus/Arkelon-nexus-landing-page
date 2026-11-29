import { clsx } from 'clsx';

import type { FormState } from '@/types/forms';

/** Live region announcing a form's result (red for errors, plain for success). */
export function FormStatus({ state }: { state: FormState }) {
  const isError = state.status === 'error';
  return (
    <p
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
      className={clsx('min-h-6 text-body-medium', isError ? 'text-danger' : 'text-body')}
    >
      {state.status === 'idle' ? null : state.message}
    </p>
  );
}
