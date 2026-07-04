import { NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase';
import { getUserFromRequest, hashPassword } from '@/lib/auth';

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const activeUser = await getUserFromRequest(req);
    if (!activeUser || activeUser.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const { id } = await params;
    const body = await req.json();
    const { name, email, password, role } = body;

    if (!name || !email) {
      return NextResponse.json({ error: 'Name and email are required' }, { status: 400 });
    }

    // Prepare update payload
    const updateData: any = {
      name,
      email,
      role: role || 'user',
    };

    // If new password provided, hash it
    if (password && password.trim() !== '') {
      updateData.password = await hashPassword(password);
    }

    const { data: updatedUser, error } = await supabaseServer
      .from('users')
      .update(updateData)
      .eq('id', id)
      .select('id, name, email, role, created_at, updated_at')
      .single();

    if (error) {
      if (error.code === '23505') {
        return NextResponse.json({ error: 'Email already in use' }, { status: 400 });
      }
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ message: 'User updated successfully', user: updatedUser });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const activeUser = await getUserFromRequest(req);
    if (!activeUser || activeUser.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const { id } = await params;

    // Prevent deleting oneself
    if (activeUser.id === id) {
      return NextResponse.json({ error: 'Cannot delete your own administrator account' }, { status: 400 });
    }

    const { error } = await supabaseServer
      .from('users')
      .delete()
      .eq('id', id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ message: 'User account deleted successfully' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
