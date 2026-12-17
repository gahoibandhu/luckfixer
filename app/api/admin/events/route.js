import { createClient } from '@/lib/supabase-server';
import { requireAdmin } from '@/lib/admin-auth';
import { serviceClient } from '@/lib/supabase-service';
export const dynamic = 'force-dynamic';
export async function GET() {
  if (!(await requireAdmin(await createClient()))) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const { data, error } = await serviceClient().rpc('analytics_counts');
  return Response.json({ rows: data || [], error: error?.message });
}
