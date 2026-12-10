'use client';
// components/Breadcrumbs.jsx — "Home › Section" trail (with BreadcrumbList data for search engines).
// With no `crumbs` prop it builds Home › <section of the current path> from lib/nav.js (always accurate: it never guesses a page title).
// A page that wants a deeper trail passes crumbs=[{hi,en,href?}, …] (Home is added; the last item has no href).
import { usePathname } from 'next/navigation';
import Link from '@/components/PLink';
import Bi from '@/components/Bi';
import { BRAND } from '@/lib/brand';
import { sectionOf } from '@/lib/nav';

export default function Breadcrumbs({ crumbs }) {
  const pathname = usePathname() || '/';
  let trail = crumbs;
  if (!trail) {
    const sec = sectionOf(pathname);
    if (!sec) return null;
    trail = [{ hi: sec.hi, en: sec.en, ...(pathname === sec.href ? {} : { href: sec.href }) }];
  }
  const all = [{ hi: 'होम', en: 'Home', href: '/' }, ...trail];
  const ld = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: all.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.en, ...(c.href ? { item: BRAND.site + (c.href === '/' ? '' : c.href) } : {}) })),
  };
  return (
    <nav className="bc" aria-label="Breadcrumb">
      <ol>
        {all.map((c, i) => (
          <li key={i} aria-current={i === all.length - 1 ? 'page' : undefined}>
            {c.href ? <Link href={c.href}><Bi hi={c.hi} en={c.en} /></Link> : <Bi hi={c.hi} en={c.en} />}
          </li>
        ))}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </nav>
  );
}
