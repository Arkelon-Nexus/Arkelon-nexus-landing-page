'use client';

import { Check, Copy, Send, Trash2, UserMinus } from 'lucide-react';
import { useActionState, useState } from 'react';

import { Button } from '@/components/ui/button';
import { inviteAdminAction, removeAdminAction, revokeInviteAction } from '@/lib/auth/team-actions';
import { initialFormState } from '@/types/forms';

import { FormStatus } from './form-status';
import { fieldClassName, fieldErrorClassName, labelClassName } from './form-styles';

const rowButtonClassName =
  'inline-flex items-center gap-2 rounded-control px-3 py-2 text-label-large text-danger transition-colors duration-fast hover:bg-secondary';

export function InviteAdminForm() {
  const [state, formAction, isPending] = useActionState(inviteAdminAction, initialFormState);
  const [email, setEmail] = useState('');
  // Remembers which link was copied, so a newly created link starts as "Copy link".
  const [copiedLink, setCopiedLink] = useState<string | null>(null);
  const copied = Boolean(state.link) && copiedLink === state.link;
  const errors = state.fieldErrors ?? {};

  return (
    <div className="space-y-4">
      <form action={formAction} className="flex flex-col gap-3 sm:flex-row sm:items-end" noValidate>
        <div className="flex-1">
          <label htmlFor="invite-email" className={labelClassName}>
            Email address
          </label>
          <input
            id="invite-email"
            name="email"
            type="email"
            autoComplete="off"
            placeholder="name@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? 'invite-email-error' : undefined}
            className={fieldClassName}
          />
          {errors.email ? (
            <p id="invite-email-error" className={fieldErrorClassName}>
              {errors.email}
            </p>
          ) : null}
        </div>
        <Button type="submit" disabled={isPending}>
          <Send aria-hidden="true" className="size-4" />
          {isPending ? 'Sending…' : 'Send invite'}
        </Button>
      </form>

      <FormStatus state={state} />

      {state.link ? (
        <div className="flex flex-col gap-2 rounded-control bg-background-subtle p-3 sm:flex-row sm:items-center">
          <code className="min-w-0 flex-1 break-all text-body-small text-body">{state.link}</code>
          <Button
            variant="secondary"
            size="sm"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(state.link ?? '');
                setCopiedLink(state.link ?? null);
              } catch {
                setCopiedLink(null);
              }
            }}
          >
            {copied ? (
              <Check aria-hidden="true" className="size-4" />
            ) : (
              <Copy aria-hidden="true" className="size-4" />
            )}
            {copied ? 'Copied' : 'Copy link'}
          </Button>
        </div>
      ) : null}
    </div>
  );
}

export function RevokeInviteButton({ tokenHash, email }: { tokenHash: string; email: string }) {
  return (
    <form
      action={revokeInviteAction}
      onSubmit={(event) => {
        if (!window.confirm(`Cancel the invitation for ${email}? The link will stop working.`)) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="tokenHash" value={tokenHash} />
      <button type="submit" className={rowButtonClassName}>
        <Trash2 aria-hidden="true" className="size-4" />
        Cancel<span className="sr-only"> invitation for {email}</span>
      </button>
    </form>
  );
}

export function RemoveAdminButton({ id, name }: { id: string; name: string }) {
  return (
    <form
      action={removeAdminAction}
      onSubmit={(event) => {
        if (!window.confirm(`Remove ${name}'s admin access? They are signed out immediately.`)) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button type="submit" className={rowButtonClassName}>
        <UserMinus aria-hidden="true" className="size-4" />
        Remove<span className="sr-only"> {name}</span>
      </button>
    </form>
  );
}
