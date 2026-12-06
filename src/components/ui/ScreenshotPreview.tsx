import { useState } from 'react';
import type { ProvidedPreview } from '../../data/providedPreviews';

interface ScreenshotPreviewProps {
  preview: ProvidedPreview;
  compact?: boolean;
  priority?: boolean;
}

export function ScreenshotPreview({ preview, compact = false, priority = false }: ScreenshotPreviewProps) {
  const [failedFile, setFailedFile] = useState('');
  const src = `${import.meta.env.BASE_URL}previews/${preview.file}`;
  return (
    <figure className="space-y-3 min-w-0">
      <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`View full screenshot: ${preview.title} (opens in a new tab)`}
        className={`block overflow-hidden rounded-xl border border-[#334155] bg-[#E2E8F0] ${compact ? 'aspect-[16/10]' : ''}`}>
        {failedFile === preview.file ? (
          <span className="flex min-h-40 items-center justify-center px-5 py-10 text-base text-[#334155]">Open screenshot</span>
        ) : (
          <img src={src} alt={preview.alt} width={preview.width} height={preview.height}
            loading={priority ? 'eager' : 'lazy'} decoding="async"
            className={compact ? 'w-full h-full object-contain' : 'block w-full h-auto'}
            onError={() => setFailedFile(preview.file)} />
        )}
      </a>
      <figcaption className="text-sm text-[#94A3B8] leading-relaxed">
        {preview.caption}{' '}<a href={src} target="_blank" rel="noopener noreferrer" className="text-[#38BDF8] hover:text-white underline underline-offset-4" aria-label={`Open ${preview.title} screenshot in a new tab`}>View full screenshot</a>
      </figcaption>
    </figure>
  );
}
