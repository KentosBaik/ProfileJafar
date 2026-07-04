import { NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase';

export async function POST(req: Request) {
  try {
    const subscription = await req.json();

    if (!subscription || !subscription.endpoint) {
      return NextResponse.json({ error: 'Invalid subscription object' }, { status: 400 });
    }

    const { endpoint, keys } = subscription;

    // Check if subscription already exists
    const { data: existing } = await supabaseServer
      .from('push_subscriptions')
      .select('id')
      .eq('endpoint', endpoint)
      .maybeSingle();

    let result;

    if (existing) {
      // Update keys if already exists
      const { data, error } = await supabaseServer
        .from('push_subscriptions')
        .update({
          keys_p256dh: keys?.p256dh || '',
          keys_auth: keys?.auth || '',
          updated_at: new Date().toISOString(),
        })
        .eq('id', existing.id)
        .select('*')
        .single();

      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      result = data;
    } else {
      // Create new subscription entry
      const { data, error } = await supabaseServer
        .from('push_subscriptions')
        .insert({
          endpoint,
          keys_p256dh: keys?.p256dh || '',
          keys_auth: keys?.auth || '',
        })
        .select('*')
        .single();

      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      result = data;
    }

    return NextResponse.json({ message: 'Subscribed to push notifications successfully', subscription: result });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 550 });
  }
}
