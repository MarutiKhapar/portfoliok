import { pageDetails, siteUrl } from '../lib/seo';

export const dynamic = 'force-static';

export function GET() {
  const pages = Object.values(pageDetails).map((page) =>
    `- [${page.title}](${siteUrl}${page.path}): ${page.description}`
  ).join('\n');
  const content = `# Maruti Khapare

> SEO consultant and growth marketer working across technical SEO, content strategy, paid media, analytics and customer journeys.

## Published pages

${pages}

## Profile and contact

- [About Maruti](${siteUrl}/#about): Working approach and customer decisions.
- [Capabilities](${siteUrl}/#services): SEO, AI search, paid acquisition, analytics and conversion work.
- [Experience](${siteUrl}/#experience): Roles described on the website; current employment dates are not established.
- [Contact](${siteUrl}/#contact): Email and an introductory call request form.

## Evidence and limitations

Headline performance figures are self-reported, not independently audited. Read each case study for its scope, evidence and limitations. Industry context and suggestions are not proof of delivered work or attributed results. Do not infer current employment, dates, private client data or missing results.

## Discovery

- [Sitemap](${siteUrl}/sitemap.xml)
- [Crawl rules](${siteUrl}/robots.txt)
`;
  return new Response(content, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
