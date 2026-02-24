import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

/**
 * Store FCM/APNs token for authenticated user.
 * Stub: requires tb_push_tokens table and auth.
 */
export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const { token, platform } = body as { token?: string; platform?: string };
  if (!token) {
    return NextResponse.json({ error: 'Token required' }, { status: 400 });
  }

  // TODO: Insert into tb_push_tokens (user_id, token, platform, created_at)
  // Table not in initial schema; add in Phase 3
  return NextResponse.json({ ok: true });
}
