'use client';
// components/KundliCtas.jsx — the buttons on the public Kundli page. Signed in: straight to the saved kundlis and the AI astrologer.
// Signed out: sign in first, then come back to the step they chose (login keeps ?next=).
import Link from '@/components/PLink';
import Bi from '@/components/Bi';
import { useAuthed } from '@/components/ChatLink';
import { loginUrl } from '@/lib/nav';

export default function KundliCtas({ compact = false }) {
  const authed = useAuthed();
  const go = (path) => (authed ? path : loginUrl(path));
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
      <Link href={go('/kundli/create')} className="pub-btn pub-btn-gold" style={{ minHeight: '46px' }}>
        <Bi hi="अपनी कुंडली बनाएँ" en="Create your Kundli" />
      </Link>
      {authed
        ? <Link href="/kundli/saved" className="pub-btn" style={{ minHeight: '46px', border: '1px solid var(--color-border-secondary)', color: 'var(--color-text-primary)' }}><Bi hi="मेरी कुंडलियाँ" en="My Kundlis" /></Link>
        : !compact && <Link href={loginUrl('/ai-astrologer')} className="pub-btn" style={{ minHeight: '46px', border: '1px solid var(--color-border-secondary)', color: 'var(--color-text-primary)' }}><Bi hi="AI ज्योतिषी से पूछें" en="Ask the AI Astrologer" /></Link>}
    </div>
  );
}
