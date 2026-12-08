/**
 * Stand-in photography comes from Unsplash (free Unsplash License) and is
 * served from its image CDN, which resizes on the fly. Swap a photo by
 * changing its id in `src/content/photos.ts`, or point `photoUrl` at local
 * files in `public/` if the site has to work offline.
 */
const CDN = 'https://images.unsplash.com/';

type PhotoOptions = {
  /** Height for a hard crop. Without it the photo keeps its own ratio. */
  height?: number;
  quality?: number;
};

export function photoUrl(id: string, width: number, { height, quality = 78 }: PhotoOptions = {}) {
  const params = new URLSearchParams({
    w: String(width),
    q: String(quality),
    auto: 'format',
    fit: height ? 'crop' : 'max',
  });
  if (height) params.set('h', String(height));
  return `${CDN}${id}?${params.toString()}`;
}

/** `srcSet` for the given widths, keeping the same crop ratio when one is set. */
export function photoSrcSet(id: string, widths: number[], ratio?: number) {
  return widths
    .map((w) => `${photoUrl(id, w, ratio ? { height: Math.round(w / ratio) } : {})} ${w}w`)
    .join(', ');
}
