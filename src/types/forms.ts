/** Result returned by server actions to `useActionState` forms. */
export interface FormState {
  status: 'idle' | 'success' | 'error';
  message?: string;
  fieldErrors?: Partial<Record<string, string>>;
  /** A link to show the user, e.g. an invitation link to copy. */
  link?: string;
}

export const initialFormState: FormState = { status: 'idle' };
