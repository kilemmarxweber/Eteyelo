/* Eteyelo — alertes navigateur / Windows (repli quand `new Notification` est refusé).
 * Pas de gestion `fetch` : ce service worker n'intercepte aucune requête.
 */
self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("message", (event) => {
  const data = event.data;
  if (data && typeof data === "object" && data.type === "skipWaiting") {
    self.skipWaiting();
  }
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const data = event.notification.data || {};
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ("focus" in client) {
          client.postMessage({ type: "notification-click", id: data.id });
          return client.focus();
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow(data.url || "/admin");
      return undefined;
    }),
  );
});
