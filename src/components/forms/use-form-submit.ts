'use client';

import { type FormEvent, useState, useTransition } from 'react';

import { type FormState, initialFormState } from '@/types/forms';

/**
 * Submits a form to a server action without React's automatic form reset, so a
 * visitor never loses what they typed when sending fails. The form is cleared only
 * after a successful send.
 */
export function useFormSubmit(action: (formData: FormData) => Promise<FormState>) {
  const [state, setState] = useState<FormState>(initialFormState);
  const [isPending, startTransition] = useTransition();

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    startTransition(async () => {
      try {
        const result = await action(formData);
        setState(result);
        if (result.status === 'success') form.reset();
      } catch {
        setState({
          status: 'error',
          message: 'Your message could not be sent. Check your connection and try again.',
        });
      }
    });
  }

  return { state, isPending, onSubmit };
}
