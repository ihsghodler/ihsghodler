/* Mendaftarkan service worker (sw.js) supaya situs bisa dipasang di layar utama dan dibuka tanpa internet. */
(function () {
  'use strict';
  if (!('serviceWorker' in navigator)) return;
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js').then(function () { return navigator.serviceWorker.ready; }).then(function (r) {
      var muat = [location.href.split('#')[0]].concat((performance.getEntriesByType('resource') || [])
        .filter(function (x) { return /^(script|link|css|img)$/.test(x.initiatorType); }).map(function (x) { return x.name; }));
      if (r.active) r.active.postMessage({ simpan: muat });
    }).catch(function () { /* tanpa service worker situs tetap berjalan biasa */ });
  });
})();
