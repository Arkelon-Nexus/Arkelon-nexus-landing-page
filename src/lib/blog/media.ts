import 'server-only';

import { eq } from 'drizzle-orm';
import sharp, { type OutputInfo } from 'sharp';

import { getDb } from '@/db/client';
import { media } from '@/db/schema';
import { mediaUrl } from '@/utils/media-url';

export const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;
const ACCEPTED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/avif']);
const MAX_WIDTH = 1920;

export class InvalidImageError extends Error {}

export interface StoredImage {
  id: string;
  url: string;
  width: number;
  height: number;
}

/**
 * Normalises an upload (EXIF rotation, max 1920px wide, WebP q80, metadata stripped)
 * and stores it. Typical photos end up at 150–400 KB, keeping the free database tier
 * comfortable for hundreds of images.
 */
export async function storeImage(file: File, uploadedBy: string): Promise<StoredImage> {
  if (!ACCEPTED_TYPES.has(file.type)) {
    throw new InvalidImageError('Please upload a JPG, PNG, WebP or AVIF image.');
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new InvalidImageError('Images must be 8 MB or smaller.');
  }

  let output: { data: Buffer; info: OutputInfo };
  try {
    output = await sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 50_000_000 })
      .rotate()
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toBuffer({ resolveWithObject: true });
  } catch {
    throw new InvalidImageError('That file could not be read as an image.');
  }

  const db = await getDb();
  const [row] = await db
    .insert(media)
    .values({
      data: output.data,
      contentType: 'image/webp',
      width: output.info.width,
      height: output.info.height,
      byteSize: output.info.size,
      uploadedBy,
    })
    .returning({ id: media.id });

  if (!row) throw new Error('Image could not be saved.');
  return {
    id: row.id,
    url: mediaUrl(row.id),
    width: output.info.width,
    height: output.info.height,
  };
}

export async function readImage(id: string) {
  const db = await getDb();
  const [row] = await db
    .select({ data: media.data, contentType: media.contentType })
    .from(media)
    .where(eq(media.id, id))
    .limit(1);
  return row ?? null;
}
