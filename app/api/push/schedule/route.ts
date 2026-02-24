import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

/**
 * Stub for server-side notification scheduling.
 * Integrate with cron/edge function or Supabase pg_cron in Phase 3.
 */
export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const { type, payload } = body as { type?: string; payload?: unknown };

  // TODO: Queue notification for FCM/APNs delivery
  // Timezone-aware; respect user.preferences
  return NextResponse.json({ ok: true, type, payload });
}
