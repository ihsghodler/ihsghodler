/* Penanda kunjungan samar di kanan atas halaman utama (hanya salinan publik GitHub Pages).
   - "Dibuka N×": berapa kali situs dibuka di perangkat/peramban ini (localStorage, kunci sama dengan penghitung lama
     di halaman Cek Keuangan, jadi angkanya berlanjut).
   - "N tamu hari ini": jumlah peramban berbeda yang membuka halaman utama hari ini (tanggal WIB), dihitung bersama lewat
     layanan gratis Abacus. Satu peramban dihitung sekali per hari; yang dikirim hanya sinyal +1, tanpa data pribadi.
   Bila layanan gagal, hanya bagian "Dibuka" yang tampil; bila penyimpanan diblokir, penanda disembunyikan. */
(function () {
  'use strict';
  if (document.documentElement.getAttribute('data-halaman') !== 'home') return;
  var KUNCI = 'ihsghodler-open-count', HARI = 'ihsghodler-tamu-hari', NS = 'ihsghodler';
  var dibuka = null;
  try {
    dibuka = (parseInt(localStorage.getItem(KUNCI), 10) || 0) + 1;
    localStorage.setItem(KUNCI, String(dibuka));
  } catch (e) { dibuka = null; }

  function tanggalWIB() { return new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10).replace(/-/g, ''); }
  function angka(n) { try { return Number(n).toLocaleString('id-ID'); } catch (e) { return String(n); } }

  var el = document.createElement('p');
  el.className = 'situs-kunjungan';
  el.setAttribute('aria-label', 'Statistik kunjungan');
  el.hidden = true;
  function pasang() {
    var kepala = document.getElementById('kepala');
    if (kepala && !el.parentNode) kepala.appendChild(el);
  }
  function tulis(tamu) {
    var bagian = [];
    if (dibuka !== null) bagian.push('Dibuka ' + angka(dibuka) + '×');
    if (tamu !== null && tamu !== undefined) bagian.push(angka(tamu) + ' tamu hari ini');
    el.textContent = bagian.join(' · ');
    el.title = 'Dibuka = berapa kali situs ini dibuka di perangkat ini. Tamu hari ini = jumlah peramban berbeda yang membuka situs hari ini (WIB).';
    el.hidden = !bagian.length;
    pasang();
  }
  tulis(null);

  var kunciHari = 'tamu-' + tanggalWIB(), sudah = false;
  try { sudah = localStorage.getItem(HARI) === kunciHari; } catch (e) { sudah = true; }
  if (!window.fetch) return;
  fetch('https://abacus.jasoncameron.dev/' + (sudah ? 'get' : 'hit') + '/' + NS + '/' + kunciHari, {cache: 'no-store'})
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (d) {
      if (!sudah) { try { localStorage.setItem(HARI, kunciHari); } catch (e) { /* abaikan */ } }
      tulis(d && typeof d.value === 'number' ? d.value : null);
    })
    .catch(function () { tulis(null); });
})();
