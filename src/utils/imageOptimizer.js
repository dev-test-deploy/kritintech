/**
 * Optimizes Unsplash URLs by appending auto=format (WebP/AVIF), fit=crop, width, and quality parameters.
 * Prevents multi-megabyte raw camera image downloads that hurt LCP and bandwidth.
 */
export function optimizeImageUrl(url, width = 1200, quality = 80) {
  if (!url || typeof url !== 'string') return url;
  if (!url.includes('images.unsplash.com')) return url;

  const baseUrl = url.split('?')[0];
  return `${baseUrl}?auto=format&fit=crop&w=${width}&q=${quality}`;
}

export function getResponsiveSrcSet(url, widths = [480, 800, 1200, 1600], quality = 80) {
  if (!url || typeof url !== 'string' || !url.includes('images.unsplash.com')) {
    return undefined;
  }
  const baseUrl = url.split('?')[0];
  return widths
    .map((w) => `${baseUrl}?auto=format&fit=crop&w=${w}&q=${quality} ${w}w`)
    .join(', ');
}
