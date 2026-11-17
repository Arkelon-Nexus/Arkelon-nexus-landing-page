import { getCurrentAdmin } from '@/lib/auth/session';
import { InvalidImageError, storeImage } from '@/lib/blog/media';

function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
}

/** Image upload for the post editor. Admin session required; same-origin only. */
export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  if (origin && new URL(origin).host !== new URL(request.url).host) {
    return json({ error: 'Cross-origin uploads are not allowed.' }, 403);
  }

  const admin = await getCurrentAdmin();
  if (!admin) return json({ error: 'Your session has expired. Please sign in again.' }, 401);

  const formData = await request.formData().catch(() => null);
  const file = formData?.get('file');
  if (!(file instanceof File)) return json({ error: 'No image was received.' }, 400);

  try {
    return json(await storeImage(file, admin.id), 201);
  } catch (error) {
    if (error instanceof InvalidImageError) return json({ error: error.message }, 422);
    console.error('Image upload failed', error);
    return json({ error: 'The image could not be saved. Please try again.' }, 500);
  }
}
