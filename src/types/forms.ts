/** Result returned by server actions to `useActionState` forms. */
export interface FormState {
  status: 'idle' | 'success' | 'error';
  message?: string;
  fieldErrors?: Partial<Record<string, string>>;
}

export const initialFormState: FormState = { status: 'idle' };
