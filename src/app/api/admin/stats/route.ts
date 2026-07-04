import { NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase';
import { getUserFromRequest } from '@/lib/auth';

export async function GET(req: Request) {
  try {
    // Authenticate admin
    const user = await getUserFromRequest(req);
    if (!user || user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    // Run parallel counts using Supabase count query format
    const [
      { count: portfoliosCount, error: portfoliosErr },
      { count: articlesCount, error: articlesErr },
      { count: contactsCount, error: contactsErr },
      { count: subscribersCount, error: subscribersErr },
    ] = await Promise.all([
      supabaseServer.from('portfolio').select('*', { count: 'exact', head: true }),
      supabaseServer.from('articles').select('*', { count: 'exact', head: true }),
      supabaseServer.from('contacts').select('*', { count: 'exact', head: true }),
      supabaseServer.from('push_subscriptions').select('*', { count: 'exact', head: true }),
    ]);

    if (portfoliosErr || articlesErr || contactsErr || subscribersErr) {
      const errMsg = portfoliosErr?.message || articlesErr?.message || contactsErr?.message || subscribersErr?.message;
      return NextResponse.json({ error: errMsg }, { status: 500 });
    }

    return NextResponse.json({
      stats: {
        portfolios: portfoliosCount || 0,
        articles: articlesCount || 0,
        contacts: contactsCount || 0,
        subscribers: subscribersCount || 0,
      },
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
