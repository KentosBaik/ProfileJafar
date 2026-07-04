import { NextResponse } from 'next/server';
import webpush from 'web-push';
import { supabaseServer } from '@/lib/supabase';
import { getUserFromRequest } from '@/lib/auth';

// Configure Web Push VAPID credentials
const vapidDetails = {
  subject: `mailto:${process.env.NEXT_PUBLIC_ADMIN_EMAIL || 'jafar@example.com'}`,
  publicKey: process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY || '',
  privateKey: process.env.VAPID_PRIVATE_KEY || '',
};

if (vapidDetails.publicKey && vapidDetails.privateKey) {
  webpush.setVapidDetails(
    vapidDetails.subject,
    vapidDetails.publicKey,
    vapidDetails.privateKey
  );
}

export async function POST(req: Request) {
  try {
    // Authenticate admin
    const user = await getUserFromRequest(req);
    if (!user || user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    if (!vapidDetails.publicKey || !vapidDetails.privateKey) {
      return NextResponse.json({ error: 'Web Push VAPID credentials are not configured on the server.' }, { status: 501 });
    }

    const body = await req.json();
    const { title, body: messageBody, icon, url } = body;

    if (!title || !messageBody) {
      return NextResponse.json({ error: 'Title and body are required' }, { status: 400 });
    }

    // Retrieve all active device subscriptions from database
    const { data: subscriptions, error } = await supabaseServer
      .from('push_subscriptions')
      .select('*');

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    if (!subscriptions || subscriptions.length === 0) {
      return NextResponse.json({ message: 'No subscriptions found to broadcast.' });
    }

    const payload = JSON.stringify({
      title,
      body: messageBody,
      icon: icon || '/icons/icon-192x192.png',
      url: url || '/',
    });

    const results = await Promise.all(
      subscriptions.map(async (sub) => {
        try {
          const pushSubscription = {
            endpoint: sub.endpoint,
            keys: {
              p256dh: sub.keys_p256dh,
              auth: sub.keys_auth,
            },
          };

          await webpush.sendNotification(pushSubscription, payload);
          return { endpoint: sub.endpoint, success: true };
        } catch (pushErr: any) {
          // If subscription has expired or unsubscribed, delete it from our database
          if (pushErr.statusCode === 404 || pushErr.statusCode === 410) {
            await supabaseServer
              .from('push_subscriptions')
              .delete()
              .eq('id', sub.id);
          }
          return { endpoint: sub.endpoint, success: false, error: pushErr.message };
        }
      })
    );

    const successful = results.filter((r) => r.success).length;
    const failed = results.filter((r) => !r.success).length;

    return NextResponse.json({
      message: 'Broadcast completed',
      stats: {
        total: subscriptions.length,
        successful,
        failed,
      },
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
