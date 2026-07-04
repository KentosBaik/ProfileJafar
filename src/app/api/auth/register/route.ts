import { NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase';
import { hashPassword, getUserFromRequest } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const { name, email, password, role } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: 'Name, email, and password are required' }, { status: 400 });
    }

    // Check if any user exists in the database
    const { count, error: countError } = await supabaseServer
      .from('users')
      .select('id', { count: 'exact', head: true });

    if (countError) {
      return NextResponse.json({ error: countError.message }, { status: 500 });
    }

    const isFirstUser = count === 0;

    // If not the first user, authenticate that the requester is an admin
    if (!isFirstUser) {
      const currentUser = await getUserFromRequest(req);
      if (!currentUser || currentUser.role !== 'admin') {
        return NextResponse.json({ error: 'Unauthorized. Admin access required to register new users' }, { status: 403 });
      }
    }

    // Check if email already exists
    const { data: existingUser, error: checkError } = await supabaseServer
      .from('users')
      .select('id')
      .eq('email', email)
      .maybeSingle();

    if (checkError) {
      return NextResponse.json({ error: checkError.message }, { status: 500 });
    }

    if (existingUser) {
      return NextResponse.json({ error: 'Email already registered' }, { status: 400 });
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Insert user
    const { data: newUser, error: insertError } = await supabaseServer
      .from('users')
      .insert({
        name,
        email,
        password: hashedPassword,
        role: isFirstUser ? 'admin' : (role || 'user'),
      })
      .select('id, name, email, role, created_at')
      .single();

    if (insertError) {
      return NextResponse.json({ error: insertError.message }, { status: 500 });
    }

    return NextResponse.json({
      message: isFirstUser ? 'First Admin registered successfully' : 'User registered successfully',
      user: newUser,
    }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
