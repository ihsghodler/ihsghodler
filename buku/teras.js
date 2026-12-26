// Satu halaman untuk semua bab: ?b=1#suara atau ?b=1#kuis. Isi soal ada di kuis.js.
// ?bab= dipakai PDF cetakan lama (18 bab, sebelum bab modal kerja ada), jadi nomornya tetap nomor lama.
(function () {
  'use strict';
  const isi = document.getElementById('isi'), q = new URLSearchParams(location.search), LAMA = KUIS.filter((x) => !x.berkas), kunci = q.has('bab') ? 'bab' : 'b', D = q.has('bab') ? LAMA : KUIS;
  const n = Number(q.get(kunci)), b = D[n - 1];
  const el = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
  const kaki = '<footer>Untuk belajar, bukan ajakan membeli atau menjual saham. Suara dan gambar Kak Wulan dibuat dengan bantuan AI.</footer>';
  if (!b) {
    isi.innerHTML = '<div class="kepala"><div><h1>Duduk dulu di teras</h1></div><img src="aset/wulan_jelas.webp" alt="Kak Wulan"></div><section class="daftar">' +
      KUIS.map((x, i) => `<a href="?b=${i + 1}"><b>${i + 1}</b>${x.judul}</a>`).join('') + '</section>' + kaki;
    return;
  }
  document.title = `Bab ${n}: ${b.judul}`;
  isi.innerHTML = `<div class="kepala"><div><small>Bab ${n}</small><h1>${b.judul}</h1></div><img src="aset/wulan_jelas.webp" alt="Kak Wulan"></div>
    <section id="suara" class="kartu"><h2>Dengerin Kak Wulan</h2>
      <button class="putar" type="button"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="22" fill="#12302f"/><path class="ik" d="M17 13l15 9-15 9z" fill="#f2b632"/></svg><div><b>Putar</b><span></span></div></button>
      <div class="jalur"><i></i></div><details><summary>Baca teksnya</summary><p>${b.suara}</p></details></section>
    <section id="kuis"><h2>Tiga soal, santai aja</h2><div class="ingat"><b>Ingat lagi, yuk</b>${b.ingat}</div><div class="soal2"></div></section>
    <nav class="pindah">${n > 1 ? `<a href="?${kunci}=${n - 1}">Bab ${n - 1}</a>` : '<span></span>'}<a href="./">Semua bab</a>${n < D.length ? `<a href="?${kunci}=${n + 1}">Bab ${n + 1}</a>` : '<span></span>'}</nav>${kaki}`;

  // suara
  const a = new Audio(`suara/${b.berkas || 'bab' + String(LAMA.indexOf(b) + 1).padStart(2, '0')}.mp3`); a.preload = 'metadata';
  const t = isi.querySelector('.putar'), lbl = t.querySelector('b'), ket = t.querySelector('span'), ik = t.querySelector('.ik'), bar = isi.querySelector('.jalur i');
  const jam = (s) => `${Math.floor(s / 60)}.${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const segar = () => { const p = a.paused; lbl.textContent = p ? 'Putar' : 'Jeda'; ik.setAttribute('d', p ? 'M17 13l15 9-15 9z' : 'M15 13h5v18h-5zM24 13h5v18h-5z'); if (a.duration) { ket.textContent = `${jam(a.currentTime)} dari ${jam(a.duration)}`; bar.style.width = `${a.currentTime / a.duration * 100}%`; } };
  ['play', 'pause', 'timeupdate', 'loadedmetadata', 'ended'].forEach((e) => a.addEventListener(e, segar));
  a.addEventListener('error', () => { t.hidden = true; isi.querySelector('.jalur').hidden = true; isi.querySelector('details').open = true; isi.querySelector('summary').textContent = 'Suaranya lagi nggak bisa diputar. Ini teksnya.'; });
  t.addEventListener('click', () => { if (a.paused) a.play().catch(() => {}); else a.pause(); });

  // kuis
  const wadah = isi.querySelector('.soal2');
  const acak = (x) => { for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
  const mulai = () => {
    wadah.textContent = ''; let jawab = 0, benar = 0;
    b.soal.forEach(([tanya, pil, sebab], i) => {
      const k = el(`<div class="soal" role="group"><p>${i + 1}. ${tanya}</p></div>`);
      const tombol = acak(pil.map((x, j) => { const q = el(`<button class="pil" type="button"><span>${x}</span></button>`); q.dataset.ok = j === 0 ? '1' : ''; return q; }));
      tombol.forEach((q) => { k.append(q); q.addEventListener('click', () => {
        const ok = !!q.dataset.ok; jawab++; if (ok) benar++;
        tombol.forEach((r) => { r.disabled = true; if (r.dataset.ok) { r.classList.add('benar'); r.append(el('<em>Benar</em>')); } });
        if (!ok) { q.classList.add('salah'); q.append(el('<em>Kurang tepat</em>')); }
        k.append(el(`<div class="kata" role="status"><img src="aset/wulan_kepala.webp" alt="Kak Wulan"><div>${sebab}</div></div>`));
        if (jawab === b.soal.length) {
          const h = el(`<div class="hasil" role="status"><div><h2>${benar} dari ${b.soal.length}</h2><span>${benar === b.soal.length ? 'Mantap, bab ini sudah nempel.' : 'Buka lagi babnya di buku, terus coba sekali lagi.'}</span><br><button type="button">Ulangi</button></div><img src="aset/${benar === b.soal.length ? 'wulan_tepuk' : 'wulan_pikir'}.webp" alt=""></div>`);
          h.querySelector('button').addEventListener('click', () => { mulai(); document.getElementById('kuis').scrollIntoView(); }); wadah.append(h);
        }
      }); });
      wadah.append(k);
    });
  };
  mulai();
  // tautan dari buku: langsung ke bagiannya, dan tetap di situ selama huruf dan suara masih dimuat
  const loncat = () => { if (location.hash && !sentuh) document.querySelector(location.hash === '#kuis' ? '#kuis' : '#suara').scrollIntoView({ behavior: 'instant' }); };
  let sentuh = false; ['pointerdown', 'wheel', 'touchstart', 'keydown'].forEach((e) => addEventListener(e, () => { sentuh = true; }, { once: true, passive: true }));
  loncat(); addEventListener('load', loncat); document.fonts.ready.then(loncat); a.addEventListener('error', loncat); a.addEventListener('loadedmetadata', loncat);
})();
