'use client';

import { X } from 'lucide-react';
import { useId, useRef, useState } from 'react';

import { Button } from '@/components/ui/button';
import { AppLink } from '@/components/ui/app-link';
import { routes } from '@/config/navigation';
import { saveConsent, useConsent } from '@/lib/consent';

interface CookieSettingsProps {
  /** Classes for the trigger, so it matches the links beside it. */
  className?: string;
}

/**
 * "Cookie Settings" link and its dialog. Strictly necessary storage is always on; the
 * embedded Google Map is optional and loads only once allowed here (or from the map itself).
 */
export function CookieSettings({ className }: CookieSettingsProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const consent = useConsent();
  const [maps, setMaps] = useState(consent.maps);
  const titleId = useId();
  const mapsId = useId();

  function open() {
    setMaps(consent.maps);
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  function save(choices: { maps: boolean }) {
    saveConsent(choices);
    close();
  }

  return (
    <>
      <button type="button" onClick={open} className={className}>
        Cookie Settings
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        // Clicking the dimmed backdrop (the dialog element itself) closes it.
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        // It sits inside the dark footer in the DOM, so restore the normal (dark) focus ring.
        className="w-full max-w-lg rounded-card bg-surface p-0 text-left text-body shadow-raised backdrop:bg-black/50 [&_:focus-visible]:outline-focus"
      >
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <h2 id={titleId} className="text-title-large font-medium text-heading">
              Cookie Settings
            </h2>
            <button
              type="button"
              onClick={close}
              aria-label="Close cookie settings"
              className="rounded-control p-1 text-body hover:bg-secondary"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>
          <p className="mt-2 text-body-medium">
            We do not use analytics or advertising cookies. You can choose whether to load
            third-party content that may set its own cookies. See our{' '}
            <AppLink href={routes.cookies} className="text-primary underline">
              Cookie Policy
            </AppLink>
            .
          </p>

          <ul className="mt-5 divide-y divide-border rounded-control border border-border">
            <li className="flex items-start justify-between gap-4 p-4">
              <div>
                <p className="text-body-medium font-medium text-heading">Strictly necessary</p>
                <p className="mt-1 text-body-small">
                  Security, admin sign-in and remembering these choices.
                </p>
              </div>
              <span className="shrink-0 text-label-large text-accent-green">Always on</span>
            </li>
            <li className="flex items-start justify-between gap-4 p-4">
              <div>
                <label htmlFor={mapsId} className="text-body-medium font-medium text-heading">
                  Embedded maps
                </label>
                <p className="mt-1 text-body-small">
                  The Google Map on our Contact page. Google may set cookies when it loads.
                </p>
              </div>
              <input
                id={mapsId}
                type="checkbox"
                role="switch"
                checked={maps}
                onChange={(event) => setMaps(event.target.checked)}
                className="mt-1 size-5 shrink-0 accent-primary"
              />
            </li>
          </ul>

          <div className="mt-6 flex flex-wrap justify-end gap-3">
            <Button
              variant="ghost"
              size="sm"
              className="border border-border-strong"
              onClick={() => save({ maps: false })}
            >
              Reject optional
            </Button>
            <Button variant="secondary" size="sm" onClick={() => save({ maps })}>
              Save choices
            </Button>
            <Button variant="strong" size="sm" onClick={() => save({ maps: true })}>
              Accept all
            </Button>
          </div>
        </div>
      </dialog>
    </>
  );
}
