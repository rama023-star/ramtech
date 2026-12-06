import { useState } from 'react';
import type { SiteImage } from '../../config/imagery';

interface EditorialImageProps {
  image: SiteImage;
  className?: string;
  priority?: boolean;
}

function Image({ image, priority = false, decorative = false }: EditorialImageProps & { decorative?: boolean }) {
  const [failedSource, setFailedSource] = useState('');
  if (failedSource === image.src) return null;

  return (
    <img
      src={image.src}
      srcSet={`${image.small} 640w, ${image.src} 1440w`}
      sizes={decorative ? '100vw' : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 440px'}
      alt={decorative ? '' : image.alt}
      width={1440}
      height={810}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      style={{ objectPosition: image.position }}
      onError={() => setFailedSource(image.src)}
    />
  );
}

export function ImageBackdrop({ image, className = '', priority = true }: EditorialImageProps) {
  return (
    <div className={`image-backdrop ${className}`} aria-hidden="true">
      <Image image={image} priority={priority} decorative />
    </div>
  );
}

export function CardImage({ image, className = '' }: EditorialImageProps) {
  return (
    <div className={`card-image ${className}`}>
      <Image image={image} />
    </div>
  );
}
