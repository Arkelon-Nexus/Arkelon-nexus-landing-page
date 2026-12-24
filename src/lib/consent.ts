'use client';

import { useSyncExternalStore } from 'react';

/**
 * Visitor choices for optional third-party content. The only optional item today is the
 * embedded Google Map on the Contact page (Google may set cookies when it loads). The
 * site itself uses no analytics or advertising cookies. Choices are kept in
 * localStorage on the visitor's device and can be changed from "Cookie Settings".
 */
export interface ConsentChoices {
  /** Embedded Google Maps. */
  maps: boolean;
}

const STORAGE_KEY = 'arkelon-consent';
const CHANGE_EVENT = 'arkelon-consent-change';
const DEFAULT_CHOICES: ConsentChoices = { maps: false };

let cachedRaw: string | null | undefined;
let cachedChoices: ConsentChoices = DEFAULT_CHOICES;

function readChoices(): ConsentChoices {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    // Storage blocked (private mode, strict settings): treat as "not granted".
  }
  // Return a stable object while the stored value is unchanged (useSyncExternalStore needs it).
  if (raw === cachedRaw) return cachedChoices;
  cachedRaw = raw;
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : null;
    cachedChoices =
      parsed && typeof parsed === 'object' && 'maps' in parsed
        ? { maps: (parsed as { maps: unknown }).maps === true }
        : DEFAULT_CHOICES;
  } catch {
    cachedChoices = DEFAULT_CHOICES;
  }
  return cachedChoices;
}

export function saveConsent(choices: ConsentChoices): void {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...choices, updatedAt: new Date().toISOString() }),
    );
  } catch {
    // Storage blocked: the choice applies until the page is reloaded.
    cachedRaw = undefined;
    cachedChoices = choices;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void): () => void {
  window.addEventListener(CHANGE_EVENT, onChange);
  // Keeps other open tabs in step.
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
}

/** Current choices; "nothing granted" during server rendering and before hydration. */
export function useConsent(): ConsentChoices {
  return useSyncExternalStore(subscribe, readChoices, () => DEFAULT_CHOICES);
}
