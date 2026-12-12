'use client';
// components/BottomTabs.jsx — mobile bottom bar (replaces BottomNav in v20.1).
// Five tabs, the same on every page, public pages included: Home · Panchang · AI (centre, gold) · Kundli · Menu.
// Stays visible mid-chat as before (per the earlier explicit request). /ai-astrologer sizes its own shell (.lf-chat-shell) to leave room for it;
// every other page gets the in-flow spacer below. Signed-out visitors who tap AI go to the sign-in page and come back (?next=); the Kundli tab opens the public Kundli page, or the saved kundlis once signed in.
import { usePathname } from 'next/navigation';
import Link from '@/components/PLink';
import { House, CalendarDays, Sparkles, LayoutGrid, Menu } from 'lucide-react';
import { useAuthed } from '@/components/ChatLink';
import { useUiLang } from '@/lib/i18n';
import { TABS, loginUrl } from '@/lib/nav';

const ICONS = { home: House, panchang: CalendarDays, ai: Sparkles, kundli: LayoutGrid, menu: Menu };
const OWNS_ITS_OWN_SPACE = ['/ai-astrologer'];

function isActive(tab, pathname) {
  if (tab.id === 'home') return pathname === '/';
  if (tab.id === 'kundli') return pathname === '/kundli' || pathname.startsWith('/kundli/');
  if (tab.id === 'ai') return pathname === '/ai-astrologer';
  if (tab.id === 'panchang') return pathname === '/panchang' || pathname.startsWith('/panchang/') || pathname === '/calendar' || pathname.startsWith('/calendar/');
  return false;
}

export default function BottomTabs() {
  const pathname = usePathname() || '/';
  const authed = useAuthed();
  const en = useUiLang() === 'en';
  return (
    <>
      {!OWNS_ITS_OWN_SPACE.includes(pathname) && <div className="lf-bottom-nav-spacer" />}
      <nav className="lf-bottom-nav" aria-label="Bottom">
        {TABS.map(tab => {
          const Icon = ICONS[tab.id];
          const active = isActive(tab, pathname);
          const label = en ? tab.en : tab.hi;
          const inner = <><Icon size={tab.center ? 24 : 22} strokeWidth={active ? 2.4 : 2} aria-hidden="true" /><span>{label}</span></>;
          const cls = `lf-bottom-nav-item${tab.center ? ' lf-bn-ai' : ''}${active ? ' on' : ''}`;
          if (tab.id === 'menu') return <button key={tab.id} type="button" className={cls} onClick={() => window.dispatchEvent(new Event('ab:menu'))} aria-label={label}>{inner}</button>;
          const href = tab.login && !authed ? loginUrl(tab.href) : (authed && tab.authedHref) || tab.href;
          return <Link key={tab.id} href={href} className={cls} aria-current={active ? 'page' : undefined}>{inner}</Link>;
        })}
      </nav>
    </>
  );
}
