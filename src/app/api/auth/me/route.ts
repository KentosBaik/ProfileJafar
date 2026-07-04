import { NextResponse } from 'next/server';
import { getUserFromRequest } from '@/lib/auth';
import { supabaseServer } from '@/lib/supabase';

export async function GET(req: Request) {
  try {
    const decoded = await getUserFromRequest(req);
    if (!decoded) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    // Retrieve full user record from database (sans password)
    const { data: user, error } = await supabaseServer
      .from('users')
      .select('id, name, email, role, created_at')
      .eq('id', decoded.id)
      .maybeSingle();

    if (error || !user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({ user });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
