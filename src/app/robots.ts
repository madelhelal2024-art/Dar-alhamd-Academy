import type { MetadataRoute } from 'next';

/** Private learning platform: block all crawlers. */
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: '*', disallow: '/' }] };
}
