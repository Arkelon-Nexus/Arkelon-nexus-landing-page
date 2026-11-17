import { isDatabaseConfigured } from '@/db/client';
import { readImage } from '@/lib/blog/media';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Serves uploaded blog images from the database. Each upload gets a new id and
 * is never modified, so responses are cached as immutable by browsers and CDNs.
 */
export async function GET(_request: Request, context: RouteContext<'/media/[id]'>) {
  const { id } = await context.params;
  if (!UUID.test(id) || !isDatabaseConfigured()) return new Response('Not found', { status: 404 });

  const image = await readImage(id);
  if (!image) return new Response('Not found', { status: 404 });

  return new Response(new Uint8Array(image.data), {
    headers: {
      'Content-Type': image.contentType,
      'Content-Length': String(image.data.length),
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
