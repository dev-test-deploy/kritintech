import React from 'react';
import { cn } from '@/lib/utils';
import { optimizeImageUrl, getResponsiveSrcSet } from '@/utils/imageOptimizer';

/**
 * OptimizedImage component implementing modern web performance best practices:
 * - Compresses & resizes Unsplash images to WebP/AVIF via `?auto=format&fit=crop&w=...&q=80`
 * - Generates responsive `srcSet` and `sizes`
 * - Enforces explicit `width` and `height` to prevent Cumulative Layout Shift (CLS)
 * - Uses `fetchpriority="high"` and `loading="eager"` for LCP / hero images, and `loading="lazy"` + `decoding="async"` for offscreen images
 */
export function OptimizedImage({
  src,
  alt,
  className,
  width = 800,
  height = 500,
  priority = false,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px',
  quality = 80,
  ...props
}) {
  const optimizedSrc = optimizeImageUrl(src, Number(width) || 1200, quality);
  const srcSet = getResponsiveSrcSet(src, [480, 800, 1200, 1600], quality);

  return (
    <img
      src={optimizedSrc}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt || 'Kritin Tech Quality Engineering and Agentic AI solution'}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding={priority ? 'auto' : 'async'}
      className={cn('object-cover transition-opacity duration-300', className)}
      {...props}
    />
  );
}
