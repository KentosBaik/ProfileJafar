import { NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase';
import { getUserFromRequest } from '@/lib/auth';

export async function GET() {
  try {
    const { data: profiles, error } = await supabaseServer
      .from('profile')
      .select('*')
      .order('created_at', { ascending: true });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // Return the first profile in the table, or null
    const profile = profiles && profiles.length > 0 ? profiles[0] : null;

    return NextResponse.json({ profile });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    // Authenticate admin
    const user = await getUserFromRequest(req);
    if (!user || user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized. Admin access required.' }, { status: 403 });
    }

    const body = await req.json();
    const {
      id,
      full_name,
      nim,
      title,
      bio,
      photo,
      cv_url,
      email,
      phone,
      location,
      github,
      linkedin,
      instagram,
    } = body;

    if (!full_name) {
      return NextResponse.json({ error: 'Full name is required' }, { status: 400 });
    }

    let result;

    if (id) {
      // Update existing by id
      const { data, error } = await supabaseServer
        .from('profile')
        .update({
          full_name,
          nim,
          title,
          bio,
          photo,
          cv_url,
          email,
          phone,
          location,
          github,
          linkedin,
          instagram,
        })
        .eq('id', id)
        .select('*')
        .single();

      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      result = data;
    } else {
      // Check if there are any existing profile records first
      const { data: existing } = await supabaseServer.from('profile').select('id');
      if (existing && existing.length > 0) {
        // Update the first one instead of inserting a new one
        const { data, error } = await supabaseServer
          .from('profile')
          .update({
            full_name,
            nim,
            title,
            bio,
            photo,
            cv_url,
            email,
            phone,
            location,
            github,
            linkedin,
            instagram,
          })
          .eq('id', existing[0].id)
          .select('*')
          .single();

        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
        result = data;
      } else {
        // Insert new
        const { data, error } = await supabaseServer
          .from('profile')
          .insert({
            full_name,
            nim,
            title,
            bio,
            photo,
            cv_url,
            email,
            phone,
            location,
            github,
            linkedin,
            instagram,
          })
          .select('*')
          .single();

        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
        result = data;
      }
    }

    return NextResponse.json({ message: 'Profile updated successfully', profile: result });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
