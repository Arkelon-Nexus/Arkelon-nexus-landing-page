export interface UploadedImage {
  id: string;
  url: string;
  width: number;
  height: number;
}

/** Sends an image to the admin upload endpoint; throws with a readable message. */
export async function uploadImage(file: File): Promise<UploadedImage> {
  const body = new FormData();
  body.append('file', file);

  const response = await fetch('/admin/media', { method: 'POST', body });
  const result: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      result && typeof result === 'object' && 'error' in result && typeof result.error === 'string'
        ? result.error
        : 'The image could not be uploaded.';
    throw new Error(message);
  }
  return result as UploadedImage;
}

export const ACCEPTED_IMAGE_TYPES = 'image/jpeg,image/png,image/webp,image/avif';
