const CLOUDINARY_HOST = 'res.cloudinary.com';
const UPLOAD_MARKER = '/image/upload/';

export function optimizeCloudinaryUrl(
  url: string,
  width?: number,
  quality: 'auto:good' | 'auto:eco' | 'auto' = 'auto:good'
): string {
  if (!url || !url.includes(CLOUDINARY_HOST) || !url.includes(UPLOAD_MARKER)) {
    return url;
  }

  const [prefix, rest] = url.split(UPLOAD_MARKER);
  if (!rest) return url;

  // Avoid double-transforming if URL already has transformation directives before v123/
  const firstSegment = rest.split('/')[0];
  if (firstSegment && !/^v\d+$/.test(firstSegment) && firstSegment.includes('f_auto')) {
    return url;
  }

  const transforms = ['f_auto', `q_${quality}`];
  if (width && width > 0) {
    transforms.push(`w_${width}`, 'c_limit');
  }

  return `${prefix}${UPLOAD_MARKER}${transforms.join(',')}/${rest}`;
}

export function getCloudinarySrcSet(
  url: string,
  widths: number[] = [480, 800, 1280],
  quality: 'auto:good' | 'auto:eco' | 'auto' = 'auto:good'
): string | undefined {
  if (!url || !url.includes(CLOUDINARY_HOST) || !url.includes(UPLOAD_MARKER)) {
    return undefined;
  }

  return widths
    .map((w) => `${optimizeCloudinaryUrl(url, w, quality)} ${w}w`)
    .join(', ');
}
