# DevPulse PWA
Install Node.js, then run `npm ci` and `npm start`. Open http://localhost:3000. A service worker requires localhost or HTTPS.

- App shell and offline fallback are precached under named, versioned DevPulse caches.
- Page navigations use network first, then the exact cached page or the fallback.
- News uses network first with a saved JSON response, or JSON HTTP 503 on a cold offline miss.
- Tips use stale-while-revalidate: refresh improves the *next* request while the current request can render immediately.
- Static assets use cache-first; only same-origin GET requests are intercepted.
- The activation step removes only older DevPulse caches with known suffixes.

To try it: load the home page online and wait for the feed. Switch the browser offline, reload the home page, and confirm the saved source timestamps remain. Navigate directly to /about while offline to see the unknown-page fallback. Reconnect, refresh twice with a second between refreshes, and compare the tip timestamp.
