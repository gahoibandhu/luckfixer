// Closes the account: login is blocked and e-mails stop. The data is kept.
import { createClient } from '@/lib/supabase-server';
import { serviceClient } from '@/lib/supabase-service';
export async function POST() {
  const { data: { user } } = await (await createClient()).auth.getUser();
  if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const db = serviceClient();
  const { error } = await db.from('account_deletions').upsert({ user_id: user.id, email: user.email });
  if (error) return Response.json({ error: 'failed' }, { status: 500 });
  const ban = await db.auth.admin.updateUserById(user.id, { ban_duration: '876000h' });
  if (ban.error) return Response.json({ error: 'failed' }, { status: 500 });
  await db.from('user_profiles').update({ email: null, email_remedy_reminders: false }).eq('id', user.id);
  return Response.json({ ok: true });
}
