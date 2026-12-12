// components/PublicShell.jsx — header / footer for the public pages. Server component.
// v20.1: the header is now <SiteHeader/> (five mega-menus, search, wordmark) and the footer <SiteFooter/>; both read lib/nav.js.
// The props are unchanged (children, flush) so the ~35 pages that use this shell need no edit. Breadcrumbs are drawn by <PageHero/> (inside its dark band).
import ChatLink from '@/components/ChatLink';
import Bi from '@/components/Bi';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { mukta, tiro } from '@/lib/public-fonts';

// kept for the existing public components
export const card = { background: 'var(--color-background-primary)', border: '1px solid var(--color-border-tertiary)', borderRadius: '14px', padding: '16px' };

export default function PublicShell({ children, flush = false }) {
  return (
    <div className={`pub ${mukta.variable} ${tiro.variable}`} style={{ minHeight: '100vh' }}>
      <SiteHeader />
      {flush
        ? <div id="main-content">{children}</div>
        : <main id="main-content" className="pub-wrap" style={{ paddingTop: '22px', paddingBottom: '8px' }}>{children}</main>}
      {/* desktop only (CSS): on a phone the bottom bar has the AI button */}
      <ChatLink className="pub-fab" aria-label="AI chat"><span aria-hidden="true">💬</span><Bi hi="AI से चैट करें" en="Chat with AI" /></ChatLink>
      <SiteFooter />
    </div>
  );
}
