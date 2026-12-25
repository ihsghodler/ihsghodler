/* Service worker situs IHSGHodler: situs bisa dipasang di layar utama dan tetap terbuka tanpa internet.
   - Berkas situs: SELALU coba jaringan dulu supaya data terbaru tampil; salinan tersimpan hanya dipakai saat luring.
   - Pustaka luar berversi tetap (d3, font): salinan tersimpan dulu.
   - Penghitung tamu (Abacus) dan alamat lain tidak disentuh.
   Naikkan VERSI untuk membuang semua salinan lama. */
'use strict';
const VERSI = 'ihsghodler-1';
const TETAP = ['cdnjs.cloudflare.com', 'fonts.gstatic.com'];
const LUAR = ['fonts.googleapis.com', 'cdn.tailwindcss.com'];

// Berkas situs disimpan tanpa ?v=..., jadi versi baru menimpa yang lama dan simpanan tidak membengkak.
function kunci(url) { return url.origin === self.location.origin ? url.origin + url.pathname : url.href; }
function dikelola(url) {
  return url.href.indexOf(self.registration.scope) === 0 || TETAP.includes(url.hostname) || LUAR.includes(url.hostname);
}
async function simpan(url, jawab) {
  if (jawab && (jawab.ok || jawab.type === 'opaque')) {
    try { await (await caches.open(VERSI)).put(kunci(url), jawab); } catch (e) { /* penyimpanan penuh: abaikan */ }
  }
}

self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    for (const n of await caches.keys()) if (n.indexOf('ihsghodler-') === 0 && n !== VERSI) await caches.delete(n);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (!dikelola(url)) return;
  e.respondWith((async function () {
    const lama = await caches.match(kunci(url));
    if (lama && TETAP.includes(url.hostname)) return lama;
    try {
      const baru = await fetch(e.request);
      e.waitUntil(simpan(url, baru.clone()));
      return baru;
    } catch (galat) {
      if (lama) return lama;
      throw galat;
    }
  })());
});

// Halaman mengirim daftar berkas yang sudah dimuat pada kunjungan pertama, supaya langsung bisa dibuka saat luring.
self.addEventListener('message', function (e) {
  const daftar = (e.data && e.data.simpan) || [];
  e.waitUntil(Promise.all(daftar.map(async function (alamat) {
    try {
      const url = new URL(alamat);
      if (!dikelola(url) || await caches.match(kunci(url))) return;
      await simpan(url, await fetch(alamat, url.origin === self.location.origin ? {} : { mode: 'no-cors' }));
    } catch (galat) { /* satu berkas gagal tidak menggagalkan yang lain */ }
  })));
});
