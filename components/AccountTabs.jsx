'use client';
// components/AccountTabs.jsx — the three pages of the account: overview, chats, settings (v20.8).
import { usePathname } from 'next/navigation';
import Link from '@/components/PLink';
import Bi from '@/components/Bi';

const TABS = [
  ['/dashboard', 'मेरा अकाउंट', 'My account'],
  ['/dashboard/chats', 'बातचीत', 'Chats'],
  ['/dashboard/settings', 'सेटिंग्स', 'Settings'],
];

export default function AccountTabs() {
  const path = usePathname() || '';
  return (
    <nav aria-label="Account" style={{ display: 'flex', gap: '6px', marginBottom: '16px', borderBottom: '0.5px solid var(--color-border-tertiary)', overflowX: 'auto' }}>
      {TABS.map(([href, hi, en]) => {
        const on = path === href;
        return (
          <Link key={href} href={href} aria-current={on ? 'page' : undefined}
            style={{ padding: '10px 14px', fontSize: '14px', textDecoration: 'none', whiteSpace: 'nowrap', marginBottom: '-0.5px', borderBottom: `2px solid ${on ? '#9a5800' : 'transparent'}`, color: on ? 'var(--color-text-primary)' : 'var(--color-text-secondary)', fontWeight: on ? 700 : 500 }}>
            <Bi hi={hi} en={en} />
          </Link>
        );
      })}
    </nav>
  );
}
