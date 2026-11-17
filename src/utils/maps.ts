/**
 * Keyless Google Maps embed URL for a free-text place query.
 * Swap for the Maps Embed API (`/maps/embed/v1/place?key=…`) if an API key is provisioned.
 */
export function buildGoogleMapsEmbedUrl(query: string, zoom = 15): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=${zoom}&output=embed`;
}
