const ALLOWED_BOOKS = new Set(["bukhari", "muslim", "tirmidzi", "abu-daud"]);
const SOURCES = ["https://api-hadis.vercel.app", "https://api.hadith.gading.dev"];
const ICON_192 = "iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAIAAADdvvtQAAAE0ElEQVR42u3dy20UQRAG4HELOQLO3HyyRCAQAXdSQMSASIE7EUAghMCZIDhYsiyvH7vTj+mu+n755F1pd2e+qeqe59X17c0msjfFIhCABCABSAASAUgAEoAEIBGABCABSILmzfiP/PP9g+XeL++//B75cVdjjsZDExVTd0CndAZvItkyeIH3AvToZ0AzA6Yea6ELoIffG52pGDVfHY0BoZONUUtA918RnfkZtVpHhZ6c87JW8+I2Feju26CzXCmqX2WFnsylqL4OFXoYOgwQPQwVehiqMVRq9EjIGf64Fqb8BJvbDwKkeWlk+wFpXhpZgxam/GhkDcZAIpcBMvoxElKB5KAKpPwoQiqQHDoGEgFIjgBkAGQYpAKJFiYACUAiAAlAAtDs+fvjk4UAUJUehgCqrT0MAbRTz7vPPxkCqEoPQwBV1R6GAKrSwxBAtXoYAqhWD0MA1ephCKBaPQwBVKuHIYBq9TAEUK0ehlIDaqKHoaSALtJzDovMhgo9r76ZIYBqaw9DAO3UcxGLhIYKPa++maHsgCprD0OpAdXrYSgvoFZ6GMoIqK0ehnIB6qGHoSyA+ulhKD6g3noYigxojB6GYgIaqYehaIDG62EoDqCj9DBU6GEoNaAZ9GQ2VOhhKCmg2fTkNFToYSgdoJn1ZDNU6GEoEaBV9OQxVOhhKAWgFfVkMFToYSg4oNX1xDZU6Hku/359e/jH0HqAjtLzpJgmjOIZKvScQtn9akJDhZ7nfLz9+PXhH0PLAJpEz6NXGVoD0AxzrlM9L/8/s6FCz6Oi8rKS+1fNy6YDFGN/TzZDhR6GIgDKfGHD0htPsSHSE2cQfaChM0fHZ4618zTu6abxM9Sh5ww1mXkFG/bNuCPxKEMv7yp8eTdj2knD1fXtzTnv+/P9w7Zt77/8Dj84eLXMZNBz/uqe92DqDHUop57lW9gMhp48FkbPSi0s3kJf6IdEaGFTzctsBgsDCmAo8IGaZS7rWddQ7MN8K11YuKKh8AeJF7u0eS1DGU4xWO/mCqsYSnKCypK3d5nfUJ7Tm1a9wdTMhlKdHLfwLe7mNJTt1Mq1b7I5m6GEJ+Yuf5vfeQzlPK07wo3GZzCU9qKAII86ONZQ5ktK4jxs5ShDmfVswR73NN5Qcj1bvAfOjTREzxbykZdjDNETFtAAQ/QEB9TVED0pAHUyRE8iQM0N0ZMOUEND9CQF1MQQPakBVRqiB6AGdYie7IB2G6IHoCpD9ADUpg7RA9AeQ/QA1MtQcj2pAW1jT+cAiCF6AGpkiB6A9huiB6D9hugBaL8hegDab4gegPYbogeg/YboAahBHaIHoJ2G6AGoyhA9ALWpQwKQACQACUAiAAlAsgagu4fX3T3ITmLnoqdTqkCihQlAEh+QYZABkAokh7YwRUj5UYFkgkG0IhS1/HQHdFF9k+Vy6fotuz9DEUo++mkwBmIoc/OqAqSRaV61FUgjS968GrQwhpLr2er3AzGUWc/WZEciQ2n1bNt2dX1703Ykb3y9ypyryZpqdijj/tsoRXn0tKxAp3qUojnptF01jQFhlIdOR0CnjQyjw+l0Wgu9AD33G2AajKb3Au8OyMj6wAzYVgcBgikSmoMBSaQ4pVUAEoAEIAFIBCABSAASgEQAEoBk4vwHoq8oHAZpwjAAAAAASUVORK5CYII=";
const ICON_512 = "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";

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // PWA manifest and assets are served directly by this Worker.
    if (url.pathname === "/manifest.webmanifest") {
      return new Response(JSON.stringify({
        id: "/", name: "AL-QUR'AN KITA", short_name: "AL-QUR'AN KITA",
        description: "Teman ibadah harian untuk membaca Al-Qur'an, daftar surah, membaca ayat, menyimpan ayat, hadits, murottal, dan shalat.",
        lang: "id", start_url: "/", scope: "/", display: "standalone", orientation: "portrait",
        background_color: "#061f1b", theme_color: "#062b25", categories: ["education", "lifestyle"],
        icons: [
          { src: "/app-icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
          { src: "/app-icon-512.png", sizes: "512x512", type: "image/png", purpose: "any maskable" }
        ]
      }), { headers: { "Content-Type": "application/manifest+json; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
    }
    if (url.pathname === "/app-icon-192.png") return png(ICON_192);
    if (url.pathname === "/app-icon-512.png") return png(ICON_512);
    if (url.pathname === "/service-worker.js") {
      return new Response(`self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{if(e.request.method==="GET")e.respondWith(fetch(e.request));});`, {
        headers: { "Content-Type": "application/javascript; charset=utf-8", "Cache-Control": "no-cache", "Service-Worker-Allowed": "/" }
      });
    }

    if (url.pathname === "/api/hadith") {
      if (request.method !== "GET") return json({ error: "Method tidak diizinkan" }, 405);
      const book = (url.searchParams.get("book") || "").toLowerCase();
      const start = Number(url.searchParams.get("start") || 1);
      const end = Number(url.searchParams.get("end") || 1);
      if (!ALLOWED_BOOKS.has(book)) return json({ error: "Nama kitab tidak valid" }, 400);
      if (!Number.isInteger(start) || !Number.isInteger(end) || start < 1 || end < start || end - start + 1 > 300) {
        return json({ error: "Rentang harus 1–300 hadits per permintaan" }, 400);
      }
      const cacheKey = new Request(`${url.origin}/api/hadith?book=${book}&start=${start}&end=${end}`);
      const cache = caches.default;
      const cached = await cache.match(cacheKey);
      if (cached) return cached;
      let lastError = "Sumber hadits tidak tersedia";
      for (const base of SOURCES) {
        try {
          const upstream = await fetch(`${base}/books/${book}?range=${start}-${end}`, {
            headers: { Accept: "application/json" }, cf: { cacheTtl: 3600, cacheEverything: true }
          });
          if (!upstream.ok) throw new Error(`Sumber mengembalikan HTTP ${upstream.status}`);
          const data = await upstream.json();
          const hadiths = data?.data?.hadiths || data?.data?.hadith || data?.hadiths || data?.data;
          if (!Array.isArray(hadiths) || hadiths.length === 0) throw new Error("Data kitab kosong atau format tidak dikenali");
          const response = json(data, 200, { "Cache-Control": "public, max-age=3600" });
          ctx.waitUntil(cache.put(cacheKey, response.clone()));
          return response;
        } catch (error) { lastError = error?.message || lastError; }
      }
      return json({ error: `Gagal mengambil ${book}: ${lastError}` }, 502);
    }

    const asset = await env.ASSETS.fetch(request);
    if (url.pathname === "/" || url.pathname.endsWith(".html")) {
      const contentType = asset.headers.get("Content-Type") || "";
      if (contentType.includes("text/html")) {
        let html = await asset.text();
        if (!html.includes('rel="manifest"')) {
          html = html.replace("</head>", '<link rel="manifest" href="/manifest.webmanifest"><link rel="icon" type="image/png" sizes="192x192" href="/app-icon-192.png"><link rel="apple-touch-icon" href="/app-icon-192.png"></head>');
        }
        if (!html.includes("serviceWorker.register")) {
          html = html.replace("</body>", '<script>if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("/service-worker.js").catch(()=>{}));}</script></body>');
        }
        const headers = new Headers(asset.headers);
        headers.set("Content-Type", "text/html; charset=utf-8");
        return new Response(html, { status: asset.status, headers });
      }
    }
    return asset;
  }
};

function png(encoded) {
  const bytes = Uint8Array.from(atob(encoded), c => c.charCodeAt(0));
  return new Response(bytes, { headers: { "Content-Type": "image/png", "Cache-Control": "public, max-age=31536000, immutable" } });
}
function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", ...extraHeaders } });
}
