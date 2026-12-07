/**
 * An image slot from the design.
 *
 * `src` is a path under /public WITHOUT a file extension (e.g. `/images/hero/about`).
 * The first existing file among .avif/.webp/.png/.jpg/.jpeg/.svg is used, so assets
 * can be dropped in with any common format and no code change. Until a file exists,
 * a placeholder of the same size is rendered.
 */
export interface ImageAsset {
  src: string;
  alt: string;
}
