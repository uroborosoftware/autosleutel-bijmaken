import { biz } from '../data/site.js';
import { allRoutes } from '../lib/routes.js';

const absolute = path => `${biz.site}/${path}`;

export function GET() {
  const urls = allRoutes().filter(route => !route.noindex).map(({ path, alt }) => `  <url>
    <loc>${absolute(path)}</loc>
    <xhtml:link rel="alternate" hreflang="nl-NL" href="${absolute(alt.nl)}" />
    <xhtml:link rel="alternate" hreflang="en" href="${absolute(alt.en)}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${absolute(alt.nl)}" />
  </url>`);

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`, { headers: { 'Content-Type': 'application/xml' } });
}
