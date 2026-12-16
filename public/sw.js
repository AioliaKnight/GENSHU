const CACHE_VERSION = "v8";
const SHELL_CACHE = `mingli-shell-${CACHE_VERSION}`;
const STATIC_CACHE = `mingli-static-${CACHE_VERSION}`;
const MEDIA_CACHE = `mingli-media-${CACHE_VERSION}`;
const FONTS_CACHE = `mingli-fonts-${CACHE_VERSION}`;
const KB_API_CACHE = `mingli-kb-${CACHE_VERSION}`;
const ACTIVE_CACHES = [SHELL_CACHE, STATIC_CACHE, MEDIA_CACHE, FONTS_CACHE, KB_API_CACHE];

// Auth/sign-in HTML must never be cached in SHELL_CACHE so OAuth state & session status stay fresh.
const NO_CACHE_NAV_PATHS = new Set(["/login"]);

// Only precache version-independent assets — NEVER precache "/" or "/home" HTML on install,
// so installed Home Screen PWAs never hold stale Next.js chunk manifests across deploys.
const SHELL_ASSETS = [
  "/offline.html",
  "/manifest.webmanifest",
  "/icon-192.png",
  "/icon-512.png",
  "/icon-512-maskable.png",
  "/apple-touch-icon.png",
  "/favicon.svg",
];

async function trimCache(cacheName, maxEntries) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  if (keys.length > maxEntries) {
    await Promise.all(keys.slice(0, keys.length - maxEntries).map((k) => cache.delete(k)));
  }
}

async function notifyClientsChunkStale() {
  try {
    const clients = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const client of clients) {
      client.postMessage({ type: "CHUNK_STALE" });
    }
  } catch {
    // ignore postMessage errors
  }
}

async function fetchWithTimeout(input, init, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(input, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      try {
        const cache = await caches.open(SHELL_CACHE);
        await cache.addAll(SHELL_ASSETS);
      } catch {
        // non-fatal if an individual asset fails during install
      }
      // Only auto-activate on first install (or when no controlled window is open).
      // When an active user tab exists, stay in `waiting` so PwaInstallBanner can offer a clean manual upgrade.
      try {
        const activeWindows = await self.clients.matchAll({ type: "window", includeUncontrolled: false });
        if (activeWindows.length === 0) {
          await self.skipWaiting();
        }
      } catch {
        await self.skipWaiting();
      }
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      try {
        if (self.registration.navigationPreload) {
          await self.registration.navigationPreload.enable();
        }
      } catch {
        // ignore browsers without Navigation Preload support
      }
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((k) => !ACTIVE_CACHES.includes(k)).map((k) => caches.delete(k))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener("message", (event) => {
  if (!event.data) return;
  if (event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  } else if (event.data.type === "CLEAR_CACHES") {
    event.waitUntil(
      caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
    );
  }
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // 0. Google Fonts (CSS2 & WOFF2) -> Offline-ready typography for mobile & PWA
  if (url.origin === "https://fonts.googleapis.com") {
    event.respondWith(
      caches.open(FONTS_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        const networkPromise = fetch(request)
          .then((fresh) => {
            if (fresh.ok) cache.put(request, fresh.clone()).catch(() => {});
            return fresh;
          })
          .catch(() => cached || new Response("", { status: 504 }));
        return cached || networkPromise;
      })
    );
    return;
  }

  if (url.origin === "https://fonts.gstatic.com") {
    event.respondWith(
      caches.open(FONTS_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        try {
          const fresh = await fetch(request);
          if (fresh.ok) {
            cache.put(request, fresh.clone()).catch(() => {});
            trimCache(FONTS_CACHE, 40).catch(() => {});
          }
          return fresh;
        } catch {
          return new Response("", { status: 504 });
        }
      })
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  // Never intercept SW script, manifest, or Next.js App Router RSC Flight requests
  if (
    url.pathname === "/sw.js" ||
    url.pathname === "/manifest.webmanifest" ||
    url.searchParams.has("_rsc") ||
    request.headers.get("RSC") === "1"
  ) {
    return;
  }

  // 0.5 Read-only Knowledge Base API (/api/kb) -> Stale-While-Revalidate for offline lookup
  if (url.pathname === "/api/kb") {
    event.respondWith(
      caches.open(KB_API_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        const networkPromise = fetch(request)
          .then((fresh) => {
            if (fresh.ok) {
              cache.put(request, fresh.clone()).catch(() => {});
              trimCache(KB_API_CACHE, 40).catch(() => {});
            }
            return fresh;
          })
          .catch(
            () =>
              cached ||
              new Response("{}", {
                status: 503,
                headers: { "Content-Type": "application/json" },
              })
          );
        return cached || networkPromise;
      })
    );
    return;
  }

  // Never intercept mutable/personal/auth API routes
  if (url.pathname.startsWith("/api/")) return;

  // 1. Immutable Next.js build chunks -> Cache-First; if 404 (rotated deploy), notify clients to self-heal!
  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(
      caches.open(STATIC_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        try {
          const fresh = await fetch(request);
          if (fresh.ok) {
            cache.put(request, fresh.clone()).catch(() => {});
            trimCache(STATIC_CACHE, 160).catch(() => {});
          } else if (fresh.status === 404) {
            // Rotated build chunk after new Vercel deployment -> wake client self-heal
            void notifyClientsChunkStale();
          }
          return fresh;
        } catch {
          return new Response("", { status: 503 });
        }
      })
    );
    return;
  }

  // 2. Tarot / Static Images & Icons -> Stale-While-Revalidate (fast + bounded)
  if (
    url.pathname.startsWith("/tarot/") ||
    /\.(?:png|jpg|jpeg|webp|avif|svg|ico|woff2)$/i.test(url.pathname)
  ) {
    event.respondWith(
      caches.open(MEDIA_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        const networkPromise = fetch(request)
          .then((fresh) => {
            if (fresh.ok) {
              cache.put(request, fresh.clone()).catch(() => {});
              trimCache(MEDIA_CACHE, 160).catch(() => {});
            }
            return fresh;
          })
          .catch(() => cached || new Response("", { status: 504 }));
        return cached || networkPromise;
      })
    );
    return;
  }

  // 3. Page Navigation (including Home Screen PWA start_url /home?source=pwa) ->
  //    ALWAYS Network-First with cache: "no-store" so iOS/Android standalone never serves stale HTML.
  //    Pass request.url string instead of the navigate Request object to prevent Safari/WebKit TypeError.
  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        const canCacheNav = !NO_CACHE_NAV_PATHS.has(url.pathname);
        const normUrl = new URL(url.pathname, self.location.origin).toString();
        try {
          const preloadResp = await event.preloadResponse;
          const fresh =
            preloadResp ||
            (await fetchWithTimeout(
              request.url,
              { cache: "no-store", credentials: "same-origin", redirect: "follow" },
              8000
            ));
          if (fresh && fresh.ok && !fresh.redirected && canCacheNav) {
            const clone = fresh.clone();
            caches
              .open(SHELL_CACHE)
              .then((c) => c.put(normUrl, clone))
              .then(() => trimCache(SHELL_CACHE, 30))
              .catch(() => {});
          }
          return fresh;
        } catch {
          if (canCacheNav) {
            const cachedNorm = await caches.match(normUrl);
            if (cachedNorm) return cachedNorm;
          }
          const cachedHome = await caches.match("/home");
          if (cachedHome) return cachedHome;
          const cachedRoot = await caches.match("/");
          if (cachedRoot) return cachedRoot;
          const offlinePage = await caches.match("/offline.html");
          return offlinePage || new Response("Offline", { status: 503 });
        }
      })()
    );
    return;
  }

  // 4. Other same-origin GET requests -> Network-First with bounded safe cache fallback
  event.respondWith(
    fetch(request)
      .then((fresh) => {
        if (fresh.ok) {
          const clone = fresh.clone();
          caches
            .open(SHELL_CACHE)
            .then((c) => c.put(request, clone))
            .then(() => trimCache(SHELL_CACHE, 30))
            .catch(() => {});
        }
        return fresh;
      })
      .catch(async () => {
        const cached = await caches.match(request);
        return cached || new Response("", { status: 503 });
      })
  );
});

// Handle incoming Web Push background notifications even when PWA is closed
self.addEventListener("push", (event) => {
  let data = {
    title: "GENSHU 玄樞・今日 15 秒活盤微校準",
    body: "今天的專屬輪替小問題已準備好，花 15 秒讓活盤更懂你。",
    url: "/living-chart",
    tag: "genshu-daily-ema-push",
  };
  try {
    if (event.data) {
      const parsed = event.data.json();
      data = { ...data, ...parsed };
    }
  } catch {
    if (event.data) {
      data.body = event.data.text() || data.body;
    }
  }
  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: "/icon-192.png",
      badge: "/icon-192.png",
      tag: data.tag,
      data: { url: data.url || "/living-chart" },
    })
  );
});

// Handle PWA daily living-chart check-in notification clicks (reuse open app window before spawning a new one)
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetPath = (event.notification.data && event.notification.data.url) || "/living-chart";
  const targetFullUrl = new URL(targetPath, self.location.origin).href;
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(async (clientsArr) => {
      for (const client of clientsArr) {
        if (client.url.includes(targetPath) && "focus" in client) {
          return client.focus();
        }
      }
      for (const client of clientsArr) {
        if (client.url.startsWith(self.location.origin) && "focus" in client) {
          try {
            if ("navigate" in client) {
              await client.navigate(targetFullUrl);
            }
          } catch {
            // fallback to just focusing existing window
          }
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetFullUrl);
      }
    })
  );
});
