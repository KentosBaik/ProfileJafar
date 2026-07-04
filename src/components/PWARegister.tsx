'use client';

import { useEffect } from 'react';

// Utility helper to convert base64 VAPID public key to Uint8Array required by pushManager
function urlBase64ToUint8Array(base64String: string) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

export async function syncPushSubscription(registration: ServiceWorkerRegistration) {
  try {
    const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
    if (!publicKey) {
      console.warn('VAPID public key (NEXT_PUBLIC_VAPID_PUBLIC_KEY) is missing. Skipping subscription sync.');
      return null;
    }

    const applicationServerKey = urlBase64ToUint8Array(publicKey);
    
    // Subscribe device to push notification gateway
    const subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey,
    });

    // Send subscription object to our serverless database endpoint
    const response = await fetch('/api/push/subscribe', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(subscription),
    });

    if (!response.ok) {
      throw new Error('Failed to register subscription on API backend');
    }

    const data = await response.json();
    return data.subscription;
  } catch (error) {
    console.error('Error syncing push subscription to database:', error);
    return null;
  }
}

export async function subscribeUserToPush() {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator) || !('PushManager' in window)) {
    return { success: false, error: 'Push notifications are not supported in this browser.' };
  }

  try {
    // Request permission from the user
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') {
      return { success: false, error: 'Permission denied by user.' };
    }

    const registration = await navigator.serviceWorker.ready;
    const subscription = await syncPushSubscription(registration);
    
    if (!subscription) {
      return { success: false, error: 'Failed to negotiate browser push subscription.' };
    }

    return { success: true, subscription };
  } catch (error: any) {
    return { success: false, error: error.message || 'Push registration failed.' };
  }
}

export default function PWARegister() {
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      !('serviceWorker' in navigator) ||
      !('PushManager' in window)
    ) {
      return;
    }

    const registerSW = async () => {
      try {
        const registration = await navigator.serviceWorker.register('/sw.js');
        
        // If permission is already granted, refresh subscription on backend to keep it active
        if (Notification.permission === 'granted') {
          syncPushSubscription(registration);
        }
      } catch (error) {
        console.error('Service Worker registration failed:', error);
      }
    };

    registerSW();
  }, []);

  return null;
}
