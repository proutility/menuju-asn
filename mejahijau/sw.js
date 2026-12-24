// Service Worker untuk PWA PRO-TAMA CBT PRO-TAMA (Live Conference Multiplayer & Auto-Sync v4.87)
const CACHE_NAME = 'protama-cbt-v4.87';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './style.css',
  './firebase-config.js',
  './typing_practice.js',
  './lobby_modern.js',
  './data_asesmen_pimpinan_hakim.js',
  './soal-to0.js',
  './soal_bonus.js',
  './bank_kasus.js',
  './data_kisi_elvin.js',
  './data_uu_perkawinan.js',
  './data_khes.js',
  './data_lembar_cepat_hir_rbg_bw.js',
  './data_qanun_jinayat.js',
  './data_uu_ma.js',
  './data_uu_pa.js',
  './data_khi.js',
  './data_uu_kk.js',
  './data_buku_dua.js',
  './data_regulasi_ma_mk.js',
  './data_essay_cakim.js',
  './data_tryout_prediksi_100.js',
  './data_drill_angka_100.js',
  './data_timeline_regulasi.js',
  './data_formil_cbt_305.js',
  './data_kitab_300_menit.js',
  './data_simulator_yustisial.js',
  './papi_consult_report.js',
  './figural_visual_animator.js',
  './kraepelin_pauli_pro.js',
  './app.js',
  './PRO-TAMA.png',
  './manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE).catch((err) => {
        console.warn('PWA Cache pre-fetch partial failure:', err);
      });
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  // Hanya proses GET dan hindari interception permintaan Firebase / eksternal API
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) return;

  // Jangan pernah cache file sw.js itu sendiri agar cek versi selalu real-time dari server
  if (url.pathname.endsWith('/sw.js') || url.pathname === 'sw.js') {
    event.respondWith(fetch(event.request, { cache: 'no-store' }));
    return;
  }

  // Untuk file inti aplikasi (HTML/JS/CSS), paksa revalidate ke network (no-cache) saat online
  const isCoreAsset = url.pathname === '/' ||
                      url.pathname.endsWith('.html') ||
                      url.pathname.endsWith('.js') ||
                      url.pathname.endsWith('.css');

  event.respondWith(
    fetch(event.request, isCoreAsset ? { cache: 'no-cache' } : undefined)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const clone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return networkResponse;
      })
      .catch(() => {
        return caches.match(event.request, { ignoreSearch: true }).then((cachedResponse) => {
          if (cachedResponse) return cachedResponse;
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html', { ignoreSearch: true });
          }
        });
      })
  );
});
