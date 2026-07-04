import { NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase';
import { getUserFromRequest } from '@/lib/auth';

export async function GET() {
  try {
    const { data: skills, error } = await supabaseServer
      .from('skills')
      .select('*')
      .order('skill_name', { ascending: true });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ skills });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 550 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await getUserFromRequest(req);
    if (!user || user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const body = await req.json();
    const { skill_name, level, icon } = body;

    if (!skill_name) {
      return NextResponse.json({ error: 'Skill name is required' }, { status: 400 });
    }

    const { data, error } = await supabaseServer
      .from('skills')
      .insert({
        skill_name,
        level: level !== undefined ? Number(level) : 80,
        icon,
      })
      .select('*')
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ message: 'Skill created successfully', skill: data }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 550 });
  }
}
