const CACHE_NAME = 'jafar-portfolio-cache-v1';
const ASSETS_TO_CACHE = [
  '/',
  '/manifest.json',
  '/logo.svg',
];

// Installation: Pre-cache core shell resources
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// Activation: Clean up deprecated cache versions
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Network-first with cache fallback logic
self.addEventListener('fetch', (event) => {
  // Only cache GET requests, avoiding API routes, hot-reload, and Supabase connections
  if (
    event.request.method !== 'GET' ||
    event.request.url.includes('/api/') ||
    event.request.url.includes('/_next/') ||
    event.request.url.includes('supabase.co')
  ) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseClone);
          });
        }
        return networkResponse;
      })
      .catch(() => {
        // Fallback: If network fails (offline), query caches
        return caches.match(event.request).then((cachedResponse) => {
          if (cachedResponse) {
            return cachedResponse;
          }
        });
      })
  );
});

// Handle incoming Push Notification events
self.addEventListener('push', (event) => {
  let payload = {
    title: 'Jafar Khotob Al Fadil',
    body: 'Terima kasih telah mengunjungi website saya.',
    icon: '/logo.svg',
    badge: '/logo.svg',
    data: { url: '/' }
  };

  if (event.data) {
    try {
      payload = event.data.json();
    } catch (e) {
      payload.body = event.data.text();
    }
  }

  const options = {
    body: payload.body,
    icon: payload.icon || '/logo.svg',
    badge: payload.badge || '/logo.svg',
    vibrate: [100, 50, 100],
    data: {
      url: payload.data?.url || '/'
    }
  };

  event.waitUntil(
    self.registration.showNotification(payload.title, options)
  );
});

// Handle push notification click: redirects user to target URL
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const redirectUrl = new URL(event.notification.data?.url || '/', self.location.origin).href;

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windowClients) => {
      // Search for an already open tab with the target URL
      for (const client of windowClients) {
        if (client.url === redirectUrl && 'focus' in client) {
          return client.focus();
        }
      }
      // If none are open, spawn a new tab
      if (clients.openWindow) {
        return clients.openWindow(redirectUrl);
      }
    })
  );
});
