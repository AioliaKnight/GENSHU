const CACHE_VERSION = "v88";
const SHELL_CACHE = `mingli-shell-${CACHE_VERSION}`;
const STATIC_CACHE = `mingli-static-${CACHE_VERSION}`;
const TAROT_CACHE = `mingli-tarot-${CACHE_VERSION}`;
const MEDIA_CACHE = `mingli-media-${CACHE_VERSION}`;
const FONTS_CACHE = `mingli-fonts-${CACHE_VERSION}`;
const KB_API_CACHE = `mingli-kb-${CACHE_VERSION}`;
const ACTIVE_CACHES = [SHELL_CACHE, STATIC_CACHE, TAROT_CACHE, MEDIA_CACHE, FONTS_CACHE, KB_API_CACHE];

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
  "/notification-badge.png",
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
      // Always activate newly deployed SW promptly so open mobile tabs / PWAs
      // never stay trapped on stale HTML/CSS/JS across deploys.
      await self.skipWaiting();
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
    event.waitUntil(self.skipWaiting());
  } else if (event.data.type === "CLEAR_CACHES") {
    event.waitUntil(
      caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
    );
  } else if (event.data.type === "GET_SW_STATUS") {
    const port = event.ports && event.ports[0];
    if (port) {
      event.waitUntil(
        (async () => {
          try {
            const counts = {};
            let totalEntries = 0;
            for (const name of ACTIVE_CACHES) {
              const cache = await caches.open(name);
              const keys = await cache.keys();
              counts[name] = keys.length;
              totalEntries += keys.length;
            }
            port.postMessage({
              ok: true,
              version: CACHE_VERSION,
              caches: counts,
              totalEntries,
            });
          } catch {
            port.postMessage({ ok: false, version: CACHE_VERSION, caches: {}, totalEntries: 0 });
          }
        })()
      );
    }
  } else if (event.data.type === "WARM_OFFLINE_SHELL") {
    event.waitUntil(
      (async () => {
        try {
          const shell = await caches.open(SHELL_CACHE);
          const warmPages = ["/home", "/overview"];
          for (const routePath of warmPages) {
            const normUrl = new URL(routePath, self.location.origin).toString();
            const existing = await shell.match(normUrl);
            if (!existing) {
              const resp = await fetchWithTimeout(
                normUrl,
                { cache: "no-store", credentials: "same-origin" },
                6000
              ).catch(() => null);
              if (resp && resp.ok && !resp.redirected) {
                await shell.put(normUrl, resp.clone()).catch(() => {});
              }
            }
          }
        } catch {
          // best-effort offline warming
        }
      })()
    );
  } else if (event.data.type === "SHOW_LOCAL_NOTIFICATION" && event.data.payload) {
    const p = event.data.payload;
    event.waitUntil(
      self.registration.showNotification(p.title || "GENSHU 玄樞・每日簡報", {
        body: p.body || "點開查看今日星座運勢與黃曆宜忌。",
        icon: "/icon-192.png",
        badge: "/notification-badge.png",
        tag: p.tag || `genshu-local-${Date.now()}`,
        renotify: true,
        silent: false,
        vibrate: [120, 60, 120],
        timestamp: Date.now(),
        data: { url: p.url || "/home#daily-briefing" },
      })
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

  // Never intercept SW script, any root/child PWA manifest, or Next.js App Router RSC Flight requests
  if (
    url.pathname === "/sw.js" ||
    url.pathname.endsWith("/manifest.webmanifest") ||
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

  // Never intercept mutable/personal/auth API or OAuth callback routes
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/auth/")) return;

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

  // 2a. Tarot Card Artwork (/tarot/*) -> Dedicated Cache-First + background revalidate
  //     (bounded to 90 entries so all 78 Rider-Waite cards + card backs load instantaneously offline)
  if (url.pathname.startsWith("/tarot/")) {
    event.respondWith(
      caches.open(TAROT_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        const revalidate = fetch(request)
          .then((fresh) => {
            if (fresh.ok) {
              cache.put(request, fresh.clone()).catch(() => {});
              trimCache(TAROT_CACHE, 90).catch(() => {});
            }
            return fresh;
          })
          .catch(() => cached || new Response("", { status: 504 }));
        if (cached) {
          event.waitUntil(revalidate);
          return cached;
        }
        return revalidate;
      })
    );
    return;
  }

  // 2b. Static Images & Icons -> Stale-While-Revalidate (fast + bounded)
  if (/\.(?:png|jpg|jpeg|webp|avif|svg|ico|woff2)$/i.test(url.pathname)) {
    event.respondWith(
      caches.open(MEDIA_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        const networkPromise = fetch(request)
          .then((fresh) => {
            if (fresh.ok) {
              cache.put(request, fresh.clone()).catch(() => {});
              trimCache(MEDIA_CACHE, 120).catch(() => {});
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

  // 3b. Standalone interactive route assets (/night/, /dream/, /shared/) ->
  //     Network-First with cache: "no-cache" so mobile PWAs never hold stale CSS/JS.
  if (
    /^\/(?:night|dream|shared)\//.test(url.pathname) &&
    /\.(?:css|js)$/i.test(url.pathname)
  ) {
    event.respondWith(
      fetchWithTimeout(
        request,
        { cache: "no-cache", credentials: "same-origin" },
        8000
      )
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

// Handle incoming Web Push background notifications even when PWA is closed (Android & iOS hardened)
self.addEventListener("push", (event) => {
  let data = {
    title: "GENSHU 玄樞・今日星座運勢與黃曆晨報",
    body: "今日運勢評分、財喜方位與 15 秒活盤校準已備妥，點開檢視。",
    url: "/home#daily-briefing",
    tag: `genshu-daily-push-${new Date().toISOString().slice(0, 10)}`,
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
    Promise.all([
      self.navigator && typeof self.navigator.setAppBadge === "function"
        ? self.navigator.setAppBadge(1).catch(() => {})
        : Promise.resolve(),
      self.registration.showNotification(data.title, {
      body: data.body,
      icon: "/icon-192.png",
      badge: "/notification-badge.png",
      tag: data.tag,
      renotify: true,
      silent: false,
      vibrate: [120, 60, 120],
      timestamp: Date.now(),
      actions: [
        { action: "open", title: "立即查看" },
        { action: "dismiss", title: "稍後" },
      ],
      data: { url: data.url || "/home#daily-briefing" },
      }),
    ])
  );
});

// Handle Android Chrome Periodic Background Sync for installed PWAs
self.addEventListener("periodicsync", (event) => {
  if (event.tag !== "genshu-daily-briefing") return;
  const todayKey = new Date().toISOString().slice(0, 10);
  event.waitUntil(
    self.registration.showNotification("GENSHU 玄樞・今日星座運勢與黃曆已更新", {
      body: "點開 APP 首頁檢視今日四維運勢、幸運釉色與財喜方位。",
      icon: "/icon-192.png",
      badge: "/notification-badge.png",
      tag: `genshu-periodic-${todayKey}`,
      renotify: false,
      silent: false,
      vibrate: [100, 50, 100],
      timestamp: Date.now(),
      data: { url: "/home#daily-briefing" },
    })
  );
});

// Handle PWA daily living-chart check-in notification clicks (reuse open app window before spawning a new one)
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  if (self.navigator && typeof self.navigator.clearAppBadge === "function") {
    self.navigator.clearAppBadge().catch(() => {});
  }
  if (event.action === "dismiss") {
    return;
  }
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
