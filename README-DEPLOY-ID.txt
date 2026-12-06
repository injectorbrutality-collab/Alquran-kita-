# AL QURAN KITA — Cloudflare Workers

Paket ini memperbaiki pemuatan koleksi hadits melalui endpoint Worker `/api/hadith`. Browser tidak lagi menghubungi API hadits pihak ketiga secara langsung. Worker mencoba sumber utama `api-hadis.vercel.app`, lalu cadangan `api.hadith.gading.dev`, dan menyimpan cache respons selama 1 jam.

## Isi paket
- `public/index.html` — aplikasi
- `public/data/quran.json.gz` — data Al-Qur’an (tetap dikompres, jangan diekstrak)
- `public/developer.jpg` — foto profil developer
- `worker.js` — proxy API hadits
- `wrangler.toml` — konfigurasi Cloudflare Workers Static Assets

## Deploy melalui GitHub → Cloudflare Workers
1. Ekstrak ZIP ini. Unggah seluruh isi folder ke repository GitHub (jangan hanya `index.html`). Struktur folder `public` harus tetap sama.
2. Di Cloudflare buka **Workers & Pages** → pilih Worker yang terhubung ke repository GitHub.
3. Pada pengaturan build/deploy, gunakan perintah deploy `npx wrangler deploy`. Pastikan root directory repository adalah `/` dan `wrangler.toml` berada di root repository.
4. Jalankan deployment. Cloudflare akan membaca `wrangler.toml`, memasang `public` sebagai aset statis, dan menjalankan `worker.js` untuk `/api/hadith`.
5. Buka alamat Worker, lalu uji menu Hadits. Endpoint uji: `/api/hadith?book=bukhari&start=1&end=2` — hasil yang benar berupa JSON dengan `data.hadiths`.

Catatan: fitur membutuhkan koneksi internet karena sumber teks hadits tetap diambil dari layanan API eksternal melalui Worker. Proxy mengatasi akses lintas-origin browser dan menambahkan cache, tetapi tidak dapat menjamin layanan sumber pihak ketiga selalu aktif. Jangan menghapus `public/data/quran.json.gz`.
