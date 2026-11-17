/** Public URL of an uploaded image (served by src/app/media/[id]/route.ts). */
export function mediaUrl(id: string): string {
  return `/media/${id}`;
}
