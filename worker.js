const ALLOWED_BOOKS = new Set(['bukhari','muslim','tirmidzi','abu-daud']);
const SOURCES = ['https://api-hadis.vercel.app','https://api.hadith.gading.dev'];

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/api/hadith') {
      if (request.method !== 'GET') return json({ error: 'Method tidak diizinkan' }, 405);
      const book = (url.searchParams.get('book') || '').toLowerCase();
      const start = Number(url.searchParams.get('start') || 1);
      const end = Number(url.searchParams.get('end') || 1);
      if (!ALLOWED_BOOKS.has(book)) return json({ error: 'Nama kitab tidak valid' }, 400);
      if (!Number.isInteger(start) || !Number.isInteger(end) || start < 1 || end < start || end - start + 1 > 300) {
        return json({ error: 'Rentang harus 1–300 hadits per permintaan' }, 400);
      }
      const cacheKey = new Request(`${url.origin}/api/hadith?book=${book}&start=${start}&end=${end}`);
      const cache = caches.default;
      const cached = await cache.match(cacheKey);
      if (cached) return cached;
      let lastError = 'Sumber hadits tidak tersedia';
      for (const base of SOURCES) {
        try {
          const upstream = await fetch(`${base}/books/${book}?range=${start}-${end}`, {
            headers: { 'Accept': 'application/json' },
            cf: { cacheTtl: 3600, cacheEverything: true }
          });
          if (!upstream.ok) throw new Error(`Sumber mengembalikan HTTP ${upstream.status}`);
          const data = await upstream.json();
          const hadiths = data?.data?.hadiths || data?.data?.hadith || data?.hadiths || data?.data;
          if (!Array.isArray(hadiths) || hadiths.length === 0) throw new Error('Data kitab kosong atau format tidak dikenali');
          const response = json(data, 200, { 'Cache-Control': 'public, max-age=3600' });
          ctx.waitUntil(cache.put(cacheKey, response.clone()));
          return response;
        } catch (error) {
          lastError = error?.message || lastError;
        }
      }
      return json({ error: `Gagal mengambil ${book}: ${lastError}` }, 502);
    }
    return env.ASSETS.fetch(request);
  }
};

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...extraHeaders }
  });
}
