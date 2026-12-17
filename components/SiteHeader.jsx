'use client';
// components/SiteHeader.jsx — the one header for the whole site (public pages via PublicShell, app pages via AppTopBar).
// Desktop: logo + wordmark, five mega-menus, search box, language, AI button, account. Mobile: logo + wordmark, search, language, menu.
// The mega-menu panels are in the HTML on first load (links visible to search engines); a menu opens on hover (mouse devices), on click/Enter, and closes on Esc or an outside click.
// Search and the mobile menu are single instances in <SiteOverlays/> (root layout); this header only asks them to open.
import { Fragment, useEffect, useRef, useState } from 'react';
import Link from '@/components/PLink';
import Bi from '@/components/Bi';
import BrandMark from '@/components/BrandMark';
import LangToggle from '@/components/LangToggle';
import { useAuthed } from '@/components/ChatLink';
import { MENUS, loginUrl } from '@/lib/nav';

export const openSearch = () => window.dispatchEvent(new Event('ab:search'));
// warm the search up (its code + index) when the pointer or finger reaches the button; nothing is loaded on a plain page view
const warmSearch = () => { import('@/components/SearchOverlay').then(m => m.preload()).catch(() => {}); };
export const openMenu = () => window.dispatchEvent(new Event('ab:menu'));

const Chev = () => <svg className="sh-chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;

export default function SiteHeader({ skipTo = '#main-content' }) {
  const [open, setOpen] = useState(null);
  const navRef = useRef(null);
  const authed = useAuthed();

  useEffect(() => {
    if (!open) return;
    const away = (e) => { if (navRef.current && !navRef.current.contains(e.target)) setOpen(null); };
    const esc = (e) => { if (e.key === 'Escape') setOpen(null); };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc); };
  }, [open]);

  return (
    <div className="pub sh-root" style={{ display: 'contents' }}>
      <a className="sh-skip" href={skipTo}><Bi hi="मुख्य सामग्री पर जाएँ" en="Skip to main content" /></a>
      <header className="sh">
        <div className="sh-in">
          <Link href="/" className="sh-brand" aria-label="AstroBharat — home"><BrandMark variant="compact" tone="dark" /></Link>

          <nav className="sh-nav" aria-label="Main" ref={navRef}>
            {MENUS.map((m, i) => (
              <div key={m.id} className={`sh-item${open === m.id ? ' open' : ''}${i >= MENUS.length - 2 ? ' end' : ''}`}>
                <button type="button" className="sh-trig" aria-expanded={open === m.id} aria-controls={`sh-p-${m.id}`}
                  onClick={() => setOpen(open === m.id ? null : m.id)}>
                  <Bi hi={m.hi} en={m.en} /><Chev />
                </button>
                <div className="sh-panel" id={`sh-p-${m.id}`}>
                  <div className="sh-panel-in">
                    {m.items.map((it, k) => (
                      <Fragment key={it.href}>
                        {it.sec && it.sec.en !== m.items[k - 1]?.sec?.en && <div className="sh-sec"><Bi hi={it.sec.hi} en={it.sec.en} /></div>}
                        <Link href={it.href} className="sh-link" onClick={() => setOpen(null)}>
                          <b><Bi hi={it.hi} en={it.en} />{it.login && <span className="sh-lock" title="Login" aria-label="login needed">🔒</span>}</b>
                          <span><Bi hi={it.dHi} en={it.dEn} /></span>
                        </Link>
                      </Fragment>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </nav>

          <div className="sh-right">
            <button type="button" className="sh-search" onClick={openSearch} onPointerEnter={warmSearch} onFocus={warmSearch} onTouchStart={warmSearch} aria-label="Search / खोजें">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
              <span><Bi hi="खोजें: चालीसा, पंचांग, एकादशी…" en="Search: chalisa, panchang, ekadashi…" /></span><kbd>/</kbd>
            </button>
            <LangToggle />
            <Link href={authed ? '/ai-astrologer' : loginUrl('/ai-astrologer')} className="sh-cta"><Bi hi="AI ज्योतिषी से पूछें" en="Ask AI Astrologer" /></Link>
            <Link href={authed ? '/dashboard' : '/login'} className="sh-acct"><Bi hi={authed ? 'मेरा अकाउंट' : 'लॉगिन'} en={authed ? 'My account' : 'Log in'} /></Link>
            <button type="button" className="sh-burger" onClick={openMenu} aria-label="Menu / मेनू">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}
