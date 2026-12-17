import { BRAND } from '@/lib/brand';
// Article structured data for one content page.
export default function ArticleLd({ title, path, date }) {
  const org = { '@type': 'Organization', name: BRAND.name, url: BRAND.site, logo: { '@type': 'ImageObject', url: BRAND.site + BRAND.logo } };
  const ld = { '@context': 'https://schema.org', '@type': 'Article', headline: title.slice(0, 110), inLanguage: ['hi', 'en'], mainEntityOfPage: BRAND.site + path, image: BRAND.site + BRAND.ogImage, author: org, publisher: org, ...(date && { datePublished: date, dateModified: date }) };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />;
}
