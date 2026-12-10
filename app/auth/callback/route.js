// app/auth/callback/route.js
import { createClient } from '@/lib/supabase-server';
import { NextResponse } from 'next/server';
import { safeNext, NEXT_COOKIE } from '@/lib/nav';

export async function GET(request) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get('code');

  if (code) {
    const supabase = await createClient();
    const { data: { session } } = await supabase.auth.exchangeCodeForSession(code);

    if (session) {
      // Upsert profile on first Google login
      await supabase.from('user_profiles').upsert({
        id:         session.user.id,
        email:      session.user.email,
        full_name:  session.user.user_metadata?.full_name || '',
        avatar_url: session.user.user_metadata?.avatar_url || '',
      }, { onConflict: 'id', ignoreDuplicates: true });
    }
  }

  // back to the page the visitor asked for before signing in (cookie set by the login page), else the AI astrologer
  let wanted = null;
  try { wanted = decodeURIComponent(request.cookies.get(NEXT_COOKIE)?.value || ''); } catch { /* bad cookie: ignore */ }
  const res = NextResponse.redirect(new URL(safeNext(wanted), request.url));
  res.cookies.set(NEXT_COOKIE, '', { path: '/', maxAge: 0 });
  return res;
}
