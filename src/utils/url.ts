export type LinkKind = 'internal' | 'external' | 'protocol';

const EXTERNAL_URL_PATTERN = /^(?:[a-z][a-z\d+\-.]*:)?\/\//i;
const NON_NAVIGATING_PROTOCOL_PATTERN = /^(?:mailto|tel|sms):/i;

/**
 * Classifies an href so link components can choose the right element and attributes.
 * - `internal`: app routes and in-page anchors (`/pricing`, `#faq`)
 * - `external`: absolute or protocol-relative URLs (`https://…`, `//cdn…`)
 * - `protocol`: mail / phone / sms handlers that should not open a new tab
 */
export function getLinkKind(href: string): LinkKind {
  if (NON_NAVIGATING_PROTOCOL_PATTERN.test(href)) return 'protocol';
  if (EXTERNAL_URL_PATTERN.test(href)) return 'external';
  return 'internal';
}
