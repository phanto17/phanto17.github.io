import type { ImageMetadata } from 'astro';

// Data files keep site-style paths ('/images/<project>/<file>'); the files live in src/assets/images
// so Astro can optimise them (resize, WebP, hashed URLs).
const files = import.meta.glob<ImageMetadata>('../assets/images/**/*.{png,jpg,jpeg,webp,svg}', {
  eager: true,
  import: 'default',
});

export function asset(path: string): ImageMetadata {
  const file = files[`../assets${path}`];
  if (!file) throw new Error(`Image not found in src/assets: ${path}`);
  return file;
}
