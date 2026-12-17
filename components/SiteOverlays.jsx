'use client';
// components/SiteOverlays.jsx — the two things the header and the bottom bar both open: the full menu (drawer) and the search.
// Mounted ONCE in the root layout. Anything can open them with window.dispatchEvent(new Event('ab:menu')) / ('ab:search');
// "/" and Ctrl/⌘+K open the search. The search code (and its index) is loaded only the first time it is opened.
import { Fragment, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from '@/components/PLink';
import Bi from '@/components/Bi';
import BrandMark from '@/components/BrandMark';
import LangToggle from '@/components/LangToggle';
import { useAuthed } from '@/components/ChatLink';
import { MENUS, PAGES, loginUrl } from '@/lib/nav';
import { BRAND } from '@/lib/brand';

const SearchOverlay = dynamic(() => import('@/components/SearchOverlay'), { ssr: false });

export default function SiteOverlays() {
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [searchLoaded, setSearchLoaded] = useState(false);
  const closeRef = useRef(null);
  const authed = useAuthed();

  useEffect(() => {
    const m = () => setMenu(true);
    const s = () => { setSearchLoaded(true); setSearch(true); setMenu(false); };
    const key = (e) => {
      const el = document.activeElement;
      const typing = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable);
      if ((e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) { e.preventDefault(); s(); }
    };
    window.addEventListener('ab:menu', m); window.addEventListener('ab:search', s); window.addEventListener('keydown', key);
    return () => { window.removeEventListener('ab:menu', m); window.removeEventListener('ab:search', s); window.removeEventListener('keydown', key); };
  }, []);

  useEffect(() => {
    if (!menu) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const esc = (e) => { if (e.key === 'Escape') setMenu(false); };
    document.addEventListener('keydown', esc);
    return () => { document.body.style.overflow = prev; document.removeEventListener('keydown', esc); };
  }, [menu]);

  const close = () => setMenu(false);
  return (
    <>
      {menu && (
        <>
          <div className="sx-scrim" onClick={close} />
          <aside className="sx-drawer" role="dialog" aria-modal="true" aria-label="Menu">
            <div className="sx-dhead">
              <Link href="/" onClick={close} aria-label="AstroBharat — home"><BrandMark variant="compact" tone="dark" /></Link>
              <button type="button" ref={closeRef} className="sx-x" onClick={close} aria-label="Close menu">✕</button>
            </div>
            <div className="sx-dbody">
              <div className="sx-quick">
                <Link href={authed ? '/ai-astrologer' : loginUrl('/ai-astrologer')} onClick={close} className="sx-gold"><Bi hi="AI ज्योतिषी से पूछें" en="Ask AI Astrologer" /></Link>
                <button type="button" className="sx-line" onClick={() => { close(); window.dispatchEvent(new Event('ab:search')); }}>🔍 <Bi hi="खोजें" en="Search" /></button>
              </div>
              <Link href={authed ? '/dashboard' : '/login'} onClick={close} className="sx-acct">👤 <Bi hi={authed ? 'मेरा अकाउंट' : 'लॉगिन / साइन अप'} en={authed ? 'My account' : 'Log in / Sign up'} /></Link>
              {authed && <Link href="/dashboard/settings" onClick={close} className="sx-acct">⚙️ <Bi hi="सेटिंग्स" en="Settings" /></Link>}
              {MENUS.map(m => (
                <details key={m.id} className="sx-group">
                  <summary><Bi hi={m.hi} en={m.en} /></summary>
                  <ul>
                    {m.items.map((it, k) => (
                      <Fragment key={it.href}>
                        {it.sec && it.sec.en !== m.items[k - 1]?.sec?.en && <li className="sx-sec"><Bi hi={it.sec.hi} en={it.sec.en} /></li>}
                        <li><Link href={it.href} onClick={close}><Bi hi={it.hi} en={it.en} />{it.login && <span className="sh-lock" aria-label="login needed"> 🔒</span>}</Link></li>
                      </Fragment>
                    ))}
                  </ul>
                </details>
              ))}
              <div className="sx-foot">
                <div className="sx-pages">
                  {PAGES.filter(p => p.href !== '/search').map(p => <Link key={p.href} href={p.href} onClick={close}><Bi hi={p.hi} en={p.en} /></Link>)}
                </div>
                <div className="sx-row"><LangToggle /><a href={`mailto:${BRAND.contactEmail}`}>{BRAND.contactEmail}</a></div>
              </div>
            </div>
          </aside>
        </>
      )}
      {searchLoaded && <SearchOverlay open={search} onClose={() => setSearch(false)} />}
    </>
  );
}
