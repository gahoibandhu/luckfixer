// lib/crumbs.js — the trail after "Home" for a page inside a section: [section (a link, label from lib/nav.js), ...more, current page].
// Usage: <PageHero crumbs={trail('/vrat', { hi: v.hi, en: v.en })} …/>   (the "Home ›" part is added by <Breadcrumbs/>)
import { itemByHref } from '@/lib/nav';

export function trail(sectionHref, ...rest) {
  const s = itemByHref(sectionHref);
  return [...(s ? [{ hi: s.hi, en: s.en, href: sectionHref }] : []), ...rest];
}
