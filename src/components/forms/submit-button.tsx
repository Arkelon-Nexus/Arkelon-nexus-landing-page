import { clsx } from 'clsx';
import { LoaderCircle } from 'lucide-react';

import { Button } from '@/components/ui/button';

interface SubmitButtonProps {
  isPending: boolean;
  className?: string;
}

/** Form "Submit" button: shows a spinner and "Submitting…" while the form sends. */
export function SubmitButton({ isPending, className }: SubmitButtonProps) {
  return (
    <Button
      type="submit"
      variant="accent"
      size="lg"
      disabled={isPending}
      aria-busy={isPending || undefined}
      className={clsx(
        'inline-flex items-center gap-2 disabled:cursor-wait disabled:opacity-90',
        className,
      )}
    >
      {isPending ? (
        <>
          <LoaderCircle aria-hidden="true" className="size-5 animate-spin" />
          Submitting…
        </>
      ) : (
        'Submit'
      )}
    </Button>
  );
}
