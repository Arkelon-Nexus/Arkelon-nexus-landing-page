import 'server-only';

import sanitizeHtml from 'sanitize-html';

const MEDIA_PATH = /^\/media\/[0-9a-f-]{36}$/i;
const SAFE_HREF = /^(https?:\/\/|mailto:|tel:|\/|#)/i;

/**
 * Allow-list sanitiser for editor HTML. Everything not listed is stripped, so a
 * compromised or careless admin account cannot inject scripts into public pages.
 * Images may only come from our own media library.
 */
export function sanitizePostHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: [
      'p',
      'br',
      'h2',
      'h3',
      'h4',
      'strong',
      'b',
      'em',
      'i',
      'u',
      's',
      'a',
      'ul',
      'ol',
      'li',
      'blockquote',
      'code',
      'pre',
      'hr',
      'img',
    ],
    allowedAttributes: {
      a: ['href', 'target', 'rel'],
      img: ['src', 'alt', 'width', 'height'],
    },
    allowedSchemes: ['http', 'https', 'mailto', 'tel'],
    allowedSchemesAppliedToAttributes: ['href'],
    exclusiveFilter: (frame) => frame.tag === 'img' && !MEDIA_PATH.test(frame.attribs.src ?? ''),
    transformTags: {
      a: (tagName, attribs) => {
        const href = attribs.href ?? '';
        // Anything that isn't a web, mail, phone or on-site link loses its address and so
        // becomes inert text. The tag name must stay `a`: renaming it here makes
        // sanitize-html emit a mismatched closing tag for the next link.
        if (!SAFE_HREF.test(href)) return { tagName, attribs: {} };
        const isExternal = /^https?:\/\//i.test(href);
        const linkAttributes: Record<string, string> = isExternal
          ? { href, target: '_blank', rel: 'noopener noreferrer' }
          : { href };
        return { tagName, attribs: linkAttributes };
      },
    },
  });
}

/** Plain text of (sanitised) HTML, for excerpts, reading time and search snippets. */
export function htmlToPlainText(html: string): string {
  // Separate block elements first so paragraphs don't run together ("end.Next").
  const spaced = html.replace(/<\/?(p|h[1-6]|li|ul|ol|blockquote|pre|br|hr)\b[^>]*>/gi, ' $&');
  return sanitizeHtml(spaced, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}
