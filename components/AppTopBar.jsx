'use client';
// components/AppTopBar.jsx — the site header on the app pages (kundli, milan, profile, numerology, remedies, support, ram-shalaka …).
// v20.1: it is now the same <SiteHeader/> as the public pages (before: a slim "Home" bar on desktop only). Public-shell pages draw their own header,
// and /chat, /login, /admin and /auth keep their own screens, so those are skipped here.
import { usePathname } from 'next/navigation';
import SiteHeader from '@/components/SiteHeader';
import { isShellPath } from '@/lib/nav';

const OWN_SCREEN = ['/chat', '/login', '/admin', '/auth'];

export default function AppTopBar() {
  const pathname = usePathname() || '/';
  if (isShellPath(pathname) || OWN_SCREEN.some(x => pathname === x || pathname.startsWith(x + '/'))) return null;
  return <SiteHeader />;
}
