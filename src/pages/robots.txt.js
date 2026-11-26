import { biz, url } from '../data/site.js';

export function GET() {
  return new Response(`User-agent: *
Allow: /
Disallow: ${url('bedankt', 'nl')}
Disallow: ${url('bedankt', 'en')}

Sitemap: ${biz.site}/sitemap.xml
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
