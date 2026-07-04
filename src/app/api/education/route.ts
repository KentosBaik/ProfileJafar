import { NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase';
import { getUserFromRequest } from '@/lib/auth';

export async function GET() {
  try {
    const { data: educations, error } = await supabaseServer
      .from('education')
      .select('*')
      .order('start_year', { ascending: false });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ educations });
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
    const { school, degree, major, start_year, end_year, description } = body;

    if (!school || !degree) {
      return NextResponse.json({ error: 'School and degree are required' }, { status: 400 });
    }

    const { data, error } = await supabaseServer
      .from('education')
      .insert({
        school,
        degree,
        major,
        start_year: Number(start_year),
        end_year: end_year ? Number(end_year) : null,
        description,
      })
      .select('*')
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ message: 'Education created successfully', education: data }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
