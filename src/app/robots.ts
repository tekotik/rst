import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

const noindex = process.env.SITE_NOINDEX === '1';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: noindex ? undefined : '/',
        disallow: noindex ? ['/'] : ['/poisk'],
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url.replace(/^https?:\/\//, ''),
  };
}
