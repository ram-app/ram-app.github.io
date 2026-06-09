/**
 * Canonical site origin (no path, no trailing slash).
 * This is what `metadataBase` in `app/layout.tsx` should use — NOT your image URL.
 *
 * Set `NEXT_PUBLIC_SITE_URL` in CI or `.env.local` if production differs
 * (e.g. `https://ram-app.github.io`).
 */
const raw =
  typeof process.env.NEXT_PUBLIC_SITE_URL === 'string' &&
  process.env.NEXT_PUBLIC_SITE_URL.length > 0
    ? process.env.NEXT_PUBLIC_SITE_URL
    : 'https://ram-surat.dev';

export const siteUrl = raw.replace(/\/$/, '');

export function absoluteUrl(path: string) {
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${siteUrl}${p}`;
}

/**
 * Social preview image: served from `/public/ram-surat.jpeg`.
 * Source asset: `app/assets/photos/ram-surat.jpeg`
 * Live URL:     `{siteUrl}/ram-surat.jpeg`
 *
 * In Next.js metadata, pass this path as `url` on `openGraph.images`
 * together with `metadataBase: new URL(siteUrl)` — Next resolves the full URL.
 */
export const OG_IMAGE_PATH = '/ram-surat.jpeg' as const;

export const OG_IMAGE_WIDTH = 2162;
export const OG_IMAGE_HEIGHT = 2560;
export const OG_IMAGE_TYPE = 'image/jpeg' as const;

/** Absolute OG image URL (for JSON-LD, manual meta tags, sharing debuggers). */
export const ogImageAbsoluteUrl = absoluteUrl(OG_IMAGE_PATH);

export const defaultOgImage = {
  url: ogImageAbsoluteUrl,
  width: OG_IMAGE_WIDTH,
  height: OG_IMAGE_HEIGHT,
  type: OG_IMAGE_TYPE,
} as const;
