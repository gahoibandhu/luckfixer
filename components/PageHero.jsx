// components/PageHero.jsx — the dark "night sky" band at the top of each public page: glyph, title and one line of context.
// Must be the first child inside <PublicShell> (it pulls itself edge-to-edge with negative margins).
import Breadcrumbs from '@/components/Breadcrumbs';

// crumbs (optional): [{hi,en,href?}] — the trail after "Home"; left out, it is Home › the section of the current page (see Breadcrumbs).
export default function PageHero({ glyph = '✦', title, sub = null, crumbs }) {
  return (
    <div className="pub-pagehero">
      <div className="pub-pagehero-crumbs"><Breadcrumbs crumbs={crumbs} /></div>
      <div className="pub-pagehero-in">
        <span className="gl" aria-hidden="true">{glyph}</span>
        <div>
          <h1>{title}</h1>
          {sub && <p>{sub}</p>}
        </div>
      </div>
    </div>
  );
}
