import type { ImgHTMLAttributes } from 'react';
import type { Photo } from '../content/photos';
import { photoSrcSet, photoUrl } from '../lib/img';

type ImgProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet' | 'alt'> & {
  photo: Photo;
  /** Widths offered in srcset (CSS px × device pixel ratios). */
  widths: number[];
  /** Crop ratio (width / height). Leave out to keep the original ratio. */
  ratio?: number;
  sizes: string;
  /** Pass true for decorative copies (the alt text is then empty). */
  decorative?: boolean;
  priority?: boolean;
};

export function Img({ photo, widths, ratio, sizes, decorative, priority, ...rest }: ImgProps) {
  const fallback = widths[Math.min(1, widths.length - 1)];
  return (
    <img
      src={photoUrl(photo.id, fallback, ratio ? { height: Math.round(fallback / ratio) } : {})}
      srcSet={photoSrcSet(photo.id, widths, ratio)}
      sizes={sizes}
      alt={decorative ? '' : photo.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
      draggable={false}
      {...rest}
    />
  );
}
