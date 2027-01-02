self.addEventListener("push", function (event) {
  let data = {};
  try {
    data = event.data.json();
  } catch (e) {}

  const title = data.title || "CAPRIK STORE";
  const options = {
    body: data.body || "Ada pesanan baru!",
    icon: "/favicon.ico",
    data: { url: data.url || "/" }
  };

  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  event.waitUntil(
    clients.openWindow(event.notification.data.url)
  );
});
