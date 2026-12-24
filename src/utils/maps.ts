/**
 * Keyless Google Maps embed URL for a free-text place query.
 * Swap for the Maps Embed API (`/maps/embed/v1/place?key=…`) if an API key is provisioned.
 */
export function buildGoogleMapsEmbedUrl(query: string, zoom = 15): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=${zoom}&output=embed`;
}

/** Ordinary Google Maps search link (opens the full map; no embed, no cookies on our site). */
export function buildGoogleMapsLink(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
