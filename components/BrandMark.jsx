/* eslint-disable @next/next/no-img-element */
// components/BrandMark.jsx — the AstroBharat name as drawn in the brand lockup (not plain text).
//   variant="compact"  logo mark + wordmark, no tagline   -> header, drawer
//   variant="wordmark" wordmark only                      -> next to the existing logo mark (home hero)
//   variant="full"     whole lockup with the tagline      -> footer, big brand spots
// tone="dark" = for navy backgrounds ("Astr" in white); tone="light" = for light backgrounds ("Astr" in navy).
// Files: public/brand/lockup-horizontal-{tone}.svg (as supplied) and wordmark-{tone}.svg (the same paths, mark and tagline removed).
// Server-safe: no hooks, so pages stay static.
import { BRAND } from '@/lib/brand';

export default function BrandMark({ variant = 'compact', tone = 'dark', className = '' }) {
  if (variant === 'full') {
    return <img src={`/brand/lockup-horizontal-${tone}.svg`} alt={BRAND.name} width="762" height="136" className={`bm-full ${className}`} />;
  }
  if (variant === 'wordmark') {
    return <img src={`/brand/wordmark-${tone}.svg`} alt={BRAND.name} width="602" height="76" className={`bm-word ${className}`} />;
  }
  return (
    <span className={`bm-compact ${className}`}>
      <img src={BRAND.logo} alt="" width="36" height="36" className="bm-mark" />
      <img src={`/brand/wordmark-${tone}.svg`} alt={BRAND.name} width="602" height="76" className="bm-word" />
    </span>
  );
}
