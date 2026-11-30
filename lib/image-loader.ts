/**
 * Custom next/image loader: resizing happens at wsrv.nl, not Vercel.
 *
 * Why: listing photos come from MLS CDNs as one ~2700px original per photo,
 * and the feed churns constantly, so Vercel's image optimizer billed ~60% of
 * the hosting invoice in transformations + cache writes for images that are
 * mostly seen once. wsrv.nl (images.weserv.nl) is a free, Cloudflare-backed
 * image proxy: same result for the visitor (sized, WebP, long CDN cache),
 * zero Vercel image billing.
 *
 * Local assets (/photos/..., /clients/...) are returned untouched: they are
 * already sized by the asset pipeline and served as static files.
 *
 * To revert to Vercel's optimizer, delete `images.loader`/`loaderFile` in
 * next.config.mjs and restore the remotePatterns block documented there.
 */
export default function imageLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}): string {
  if (src.startsWith("/") || src.startsWith("data:")) return src;
  const params = new URLSearchParams({
    url: src,
    w: String(width),
    q: String(quality ?? 75),
    output: "webp",
    fit: "inside",
    we: "", // never enlarge beyond the original
  });
  return `https://wsrv.nl/?${params.toString()}`;
}
