// Soal per bab. Pilihan pertama selalu jawaban yang benar; urutannya diacak waktu tampil.
const KUIS = [
 {
  "judul": "Saham itu apa, sih?",
  "ingat": "Bu Tini butuh Rp100 juta buat warungnya, lalu modalnya dipotong jadi 1.000 lembar. Kamu beli 10 lembar.",
  "suara": "Halo, aku Wulan. Coba bayangin Bu Tini, yang jual nasi di ujung gang, mau buka warung kedua. Modalnya seratus juta, uangnya baru enam puluh. Kurangnya dia nggak pinjam. Dia ajak tetangga patungan. Modalnya dipotong jadi seribu lembar, selembar seratus ribu. Kamu ikut satu juta, berarti pegang sepuluh lembar. Nah, itu saham. Udah, segitu aja. Kamu ikut punya warungnya, satu persen. Tapi ayamnya tetap bayar, ya.",
  "soal": [
   [
    "Beli saham Bu Tini artinya kamu…",
    [
     "ikut punya warungnya",
     "meminjami Bu Tini uang",
     "boleh makan gratis"
    ],
    "Saham itu bukti ikut punya. Kalau meminjami uang, namanya obligasi, dan itu cerita lain."
   ],
   [
    "Bu RT pegang 200 dari 1.000 lembar. Berapa bagiannya?",
    [
     "20%",
     "2%",
     "200%"
    ],
    "200 dibagi 1.000 sama dengan 20%."
   ],
   [
    "Ada tulisan Tbk di belakang nama perusahaan. Artinya…",
    [
     "sahamnya dijual ke umum",
     "perusahaannya milik negara",
     "untungnya dijamin"
    ],
    "Tbk itu singkatan dari terbuka. Siapa pun boleh beli sahamnya, tapi untungnya nggak dijamin."
   ]
  ]
 },
 {
  "judul": "Uangnya datang dari mana?",
  "ingat": "Kamu pegang 10 lembar saham Bu Tini, jadi 1% warungnya punyamu. Dulu belinya Rp100.000 selembar.",
  "suara": "Setahun lewat, warung Bu Tini untung bersih lima belas juta. Enam juta dibagi ke para pemilik. Itu namanya dividen. Sepuluh lembarmu kebagian enam puluh ribu. Sisanya diputar lagi buat warung. Terus datang Pak Joko. Dia naksir sahammu, berani bayar seratus lima puluh ribu selembar. Dulu kamu belinya seratus ribu, kan? Kalau kamu lepas, selisihnya jadi untungmu. Jadi uangnya bisa datang dari dua arah: dibagi sama warungnya, atau dibeli orang lebih mahal.",
  "soal": [
   [
    "Warung untung Rp15 juta, lalu Rp6 juta dibagi ke pemilik. Yang dibagi itu namanya…",
    [
     "dividen",
     "capital gain",
     "modal"
    ],
    "Dividen itu bagian untung yang dibagikan. Sisanya diputar lagi di warung."
   ],
   [
    "Dividennya Rp6.000 per lembar dan kamu pegang 10 lembar. Dapat berapa sebelum pajak?",
    [
     "Rp60.000",
     "Rp6.000",
     "Rp600.000"
    ],
    "10 kali Rp6.000."
   ],
   [
    "Harga sahammu naik jadi Rp150.000, tapi belum kamu jual. Untungnya…",
    [
     "masih di atas kertas",
     "sudah masuk rekening",
     "otomatis jadi dividen"
    ],
    "Harga bisa berubah lagi besok. Untungnya baru jadi uang waktu kamu jual."
   ]
  ]
 },
 {
  "judul": "Bisa rugi, nggak?",
  "ingat": "Uang dari saham datang lewat dua jalan: dividen dan selisih harga. Dua-duanya nggak dijamin.",
  "suara": "Bisa rugi nggak? Bisa. Aku nggak mau manis-manisin. Warungnya bisa sepi. Kamu bisa beli kemahalan. Atau, ini yang paling sering bikin nyesel, kamu butuh uang buat servis motor pas harga lagi turun, terus kepaksa jual. Yang terakhir itu paling gampang dicegah. Pakai uang yang memang nggak bakal kamu sentuh beberapa tahun ke depan. Paylater dilunasin dulu, dana darurat diisi dulu. Sahamnya nggak ke mana-mana, kok.",
  "soal": [
   [
    "Sahammu turun 50%. Supaya balik modal, harus naik berapa?",
    [
     "100%",
     "50%",
     "75%"
    ],
    "Dari 100 jadi 50. Buat balik ke 100, yang 50 tadi harus naik dua kali lipat."
   ],
   [
    "Siapa yang sebaiknya belum beli saham dulu?",
    [
     "Rani, paylater-nya masih nunggak",
     "Dodi, dana daruratnya cukup enam bulan",
     "Sari, pakai sisa gaji yang nganggur"
    ],
    "Bunga paylater jalan terus, untung saham belum tentu datang. Rani lunasin dulu."
   ],
   [
    "Warungnya bagus, tapi kamu tetap rugi. Paling mungkin karena…",
    [
     "belinya kemahalan",
     "dividennya kegedean",
     "lembarnya kesedikitan"
    ],
    "Warung bagus pun bisa bikin rugi kalau harga belinya jauh di atas wajar."
   ]
  ]
 },
 {
  "judul": "Cara belinya gimana?",
  "ingat": "Pakai uang yang nggak dibutuhkan dalam waktu dekat. Kalau sudah siap, tinggal tahu jalurnya.",
  "suara": "Kamu nggak perlu datang ke bursa. Beli saham itu dari HP, lewat perusahaan sekuritas. Kamu daftar, terus dibuatkan rekening khusus atas nama kamu sendiri. Namanya RDN, Rekening Dana Nasabah. Uangnya masuk ke situ dulu, baru dipakai belanja saham. Satu hal yang wajib kamu ingat: kalau ada yang minta transfer ke rekening pribadi, siapa pun orangnya, tutup aja teleponnya. Belinya per lot, ya. Satu lot isinya seratus lembar.",
  "soal": [
   [
    "“Admin sekuritas” minta kamu transfer ke rekening atas nama pribadi. Kamu…",
    [
     "tutup, itu penipuan",
     "coba transfer sedikit dulu",
     "tawar biayanya"
    ],
    "Uang saham masuknya ke RDN atas namamu sendiri, nggak pernah ke rekening orang."
   ],
   [
    "Harga sahamnya Rp1.200 dan kamu mau 3 lot. Butuh berapa, di luar biaya?",
    [
     "Rp360.000",
     "Rp36.000",
     "Rp3.600"
    ],
    "3 lot itu 300 lembar. 300 kali Rp1.200."
   ],
   [
    "Antrean beli tertinggi 1.495, antrean jual terendah 1.500. Mau langsung dapat, pasang di…",
    [
     "1.500",
     "1.495",
     "1.490"
    ],
    "Kamu ambil harga yang diminta penjual. Pasang di bawahnya berarti ikut antre."
   ]
  ]
 },
 {
  "judul": "Baca rapor warungnya",
  "ingat": "Saham dibeli lewat sekuritas, uangnya di RDN, hitungannya per lot. Sebelum beli, baca dulu rapornya.",
  "suara": "Waktu sekolah kamu punya rapor. Perusahaan juga punya, namanya laporan keuangan, dan siapa pun boleh baca gratis. Isinya tiga. Laba rugi: warungnya untung nggak? Neraca: punya apa aja, utangnya berapa? Arus kas: duitnya beneran masuk nggak? Yang ketiga ini sering dilewatin. Padahal Bu Tini bisa aja nulis untung besar, tapi pembelinya belum bayar. Di catatan kaya, di laci kosong.",
  "soal": [
   [
    "Mau tahu utang perusahaan berapa. Buka tabel…",
    [
     "neraca",
     "laba rugi",
     "arus kas"
    ],
    "Neraca isinya semua yang dipunya, dan uangnya dari utang atau modal."
   ],
   [
    "Penjualan Rp200 juta, laba bersih Rp10 juta. Margin laba bersihnya…",
    [
     "5%",
     "10%",
     "20%"
    ],
    "10 dibagi 200. Dari tiap Rp100 yang masuk, untungnya Rp5."
   ],
   [
    "Laba naik tiga tahun, tapi kas dari jualannya minus terus. Kamu…",
    [
     "curiga, uangnya belum beneran masuk",
     "tenang, yang penting labanya naik",
     "yakin dividennya bakal besar"
    ],
    "Laba bisa cuma ada di catatan. Arus kas nunjukin duit yang beneran masuk."
   ]
  ]
 },
 {
  "judul": "Ini mahal atau murah?",
  "ingat": "Rapornya ada tiga: laba rugi, neraca, arus kas. Dari situ kelihatan laba dan modal perusahaannya.",
  "suara": "Saham lima ribu perak belum tentu lebih mahal dari saham seratus perak. Bingung? Coba ke pasar. Telur sekilo tiga puluh ribu, beras lima kilo tujuh puluh lima ribu. Mana yang mahal? Kan harus lihat isinya dulu. Di saham, isinya itu laba dan modal perusahaannya. Harga dibagi laba namanya PER. Harga dibagi modal namanya PBV. Tapi hati-hati, yang kelihatan murah kadang memang lagi ditinggal pelanggannya.",
  "soal": [
   [
    "Harga sahamnya Rp3.000, laba per lembarnya Rp200. PER-nya…",
    [
     "15 kali",
     "6 kali",
     "60 kali"
    ],
    "3.000 dibagi 200."
   ],
   [
    "Saham A Rp500 dengan PER 25. Saham B Rp5.000 dengan PER 8. Usahanya sama-sama sehat dan sejenis. Yang lebih murah…",
    [
     "B, harganya cuma 8 kali laba",
     "A, harganya cuma Rp500",
     "sama saja"
    ],
    "Yang dibandingkan harga dengan isinya, bukan harga per lembarnya."
   ],
   [
    "PER sebuah saham cuma 5, tapi labanya turun tiap tahun. Kamu…",
    [
     "cari tahu kenapa labanya turun",
     "langsung beli banyak",
     "tunggu PER-nya jadi 1"
    ],
    "Ingat warung Pak Dul. Kalau labanya terus turun, PER-nya naik sendiri tanpa harganya bergerak."
   ]
  ]
 },
 {
  "judul": "Harga wajarnya berapa?",
  "ingat": "PER itu harga dibagi laba per lembar. Kalau tahu PER usaha sejenis, harga wajarnya bisa dikira-kira.",
  "suara": "Berapa harga yang wajar buat selembar warung Bu Tini? Kita kira-kira aja. Labanya lima belas ribu selembar. Warung sejenis biasanya dihargai delapan sampai dua belas kali laba. Berarti wajarnya antara seratus dua puluh sampai seratus delapan puluh ribu. Tengahnya seratus lima puluh. Terus aku minta diskon lagi, soalnya tebakan kita bisa salah. Diskon itu namanya margin of safety, jarak aman.",
  "soal": [
   [
    "Laba per lembar Rp100, usaha sejenis PER 8 sampai 12. Kisaran wajarnya…",
    [
     "Rp800 sampai Rp1.200",
     "Rp80 sampai Rp120",
     "Rp8.000 sampai Rp12.000"
    ],
    "100 kali 8, sampai 100 kali 12."
   ],
   [
    "Harga tengahnya Rp1.000 dan kamu minta diskon 25%. Beli paling mahal di…",
    [
     "Rp750",
     "Rp975",
     "Rp250"
    ],
    "25% dari 1.000 itu 250. Sisanya 750."
   ],
   [
    "Kenapa kita minta diskon segala?",
    [
     "buat jaga-jaga kalau tebakan kita salah",
     "supaya dividennya lebih cepat",
     "karena diwajibkan sekuritas"
    ],
    "Harga wajar itu kira-kira. Diskonnya jadi bantalan kalau labanya nanti meleset."
   ]
  ]
 },
 {
  "judul": "Baca grafik tanpa pusing",
  "ingat": "Rapor dan harga wajar bantu kamu memilih perusahaan. Grafik bantu kamu memilih waktunya.",
  "suara": "Grafik saham itu cuma catatan: kemarin orang sepakat di harga berapa, hari ini di harga berapa. Dia nggak bisa meramal. Tapi catatan itu berguna. Kamu bisa lihat harganya lagi menanjak, menurun, atau jalan di tempat. Kamu bisa lihat lantai tempat harga sering mantul, namanya support, dan plafon tempat harga sering mentok, namanya resistance. Pilih warungnya pakai rapor. Grafik bantu kamu milih waktunya.",
  "soal": [
   [
    "Satu candle warnanya hijau. Artinya hari itu…",
    [
     "harga tutup di atas harga buka",
     "harga tutup di bawah harga buka",
     "perusahaannya untung"
    ],
    "Warna candle cuma cerita soal harga hari itu, bukan soal laba perusahaannya."
   ],
   [
    "Tiap turun, harganya berhenti di 1.200, lalu 1.120, lalu 1.050. Arahnya…",
    [
     "turun",
     "naik",
     "mendatar"
    ],
    "Lembahnya makin rendah, jadi arahnya turun."
   ],
   [
    "Harga tembus resistance, tapi volumenya sepi. Kamu…",
    [
     "hati-hati, bisa balik lagi",
     "yakin bakal naik terus",
     "anggap sahamnya disetop"
    ],
    "Tembus yang meyakinkan biasanya ramai. Yang sepi sering balik ke bawah plafon."
   ]
  ]
 },
 {
  "judul": "Tulis rencana sebelum beli",
  "ingat": "Kamu sudah bisa pilih perusahaan, kira-kira harganya, dan lihat arahnya. Sisanya soal disiplin.",
  "suara": "Sebelum beli, aku selalu nulis dulu. Kenapa aku mau punya perusahaan ini. Berapa harga yang aku mau. Dan yang paling penting, kapan aku bakal jual kalau ternyata aku salah. Nulisnya sebelum beli, ya, waktu kepala masih dingin. Kalau sudah beli, kita gampang banget cari-cari alasan. Terus soal jumlah. Atur supaya satu kesalahan cuma makan sedikit dari uangmu. Jadi besoknya kamu masih bisa main lagi.",
  "soal": [
   [
    "Uang sahammu Rp10 juta dan kamu rela rugi 2%. Batas ruginya…",
    [
     "Rp200.000",
     "Rp20.000",
     "Rp2.000.000"
    ],
    "2% dari 10 juta."
   ],
   [
    "Batas rugi Rp100.000, rugi per lembar kalau salah Rp100. Beli paling banyak…",
    [
     "10 lot",
     "1 lot",
     "100 lot"
    ],
    "100.000 dibagi 100 jadi 1.000 lembar. Satu lot 100 lembar, jadi 10 lot."
   ],
   [
    "Kapan rencana jual sebaiknya ditulis?",
    [
     "sebelum beli",
     "waktu harganya sudah turun",
     "kalau sempat"
    ],
    "Sebelum beli, kepala masih dingin. Sesudahnya kita jago cari alasan."
   ]
  ]
 },
 {
  "judul": "Lubang yang sering diinjak",
  "ingat": "Rencana ditulis sebelum beli, dan jumlahnya dihitung dari rugi yang kamu rela.",
  "suara": "Ini lubang yang paling sering diinjak pemula. Beli karena kata grup. Pakai uang pinjaman. Nambah terus padahal warungnya memang lagi rusak. Ngintip harga tiap lima menit. Sama yang paling bahaya, percaya orang yang janji untung pasti. Kalau ada yang janji begitu, kabur. Kamu nggak harus sempurna, kok. Hindari lima ini aja, kamu sudah jalan lebih rapi. Makasih ya sudah mampir ke teras. Kapan-kapan ngobrol lagi.",
  "soal": [
   [
    "Grup berbayar janji “pasti cuan 10% sebulan”. Kamu…",
    [
     "kabur, lalu cek izinnya ke OJK 157",
     "ikut kecil-kecilan dulu",
     "ajak teman biar ramai"
    ],
    "Untung saham nggak ada yang pasti. Siapa pun yang menjanjikan itu patut dicurigai."
   ],
   [
    "Sahammu turun 20% dan kamu mau nambah. Yang dicek dulu…",
    [
     "rapornya masih sehat atau nggak",
     "komentar orang di grup",
     "harga tertingginya tahun lalu"
    ],
    "Kalau usahanya memang rusak, nambah cuma bikin ruginya besar."
   ],
   [
    "Kenapa jangan beli saham pakai uang pinjaman?",
    [
     "cicilannya pasti, untungnya belum tentu",
     "sekuritas selalu menolaknya",
     "pajaknya jadi dua kali"
    ],
    "Cicilan datang tiap bulan, biarpun harga sahamnya lagi turun."
   ]
  ]
 }
];
