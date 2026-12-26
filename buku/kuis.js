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
  "ingat": "Uang dari saham datang lewat dua jalan: dividen dan capital gain. Dua-duanya nggak dijamin.",
  "suara": "Bisa rugi nggak? Bisa. Aku nggak mau manis-manisin. Warungnya bisa sepi. Kamu bisa beli kemahalan. Atau, ini yang paling sering bikin nyesel, kamu butuh uang buat servis motor pas harga lagi turun, terus kepaksa jual. Yang terakhir itu paling gampang dicegah. Pakai uang yang memang nggak bakal kamu sentuh beberapa tahun ke depan. Paylater dilunasin dulu, dana darurat diisi dulu. Sahamnya nggak ke mana-mana, kok.",
  "soal": [
   [
    "Sahammu turun 50%. Supaya balik modal, harus naik berapa?",
    [
     "100%",
     "50%",
     "75%"
    ],
    "Dari 100 jadi 50. Buat balik ke 100, yang 50 tadi harus jadi dua kali lipat."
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
    "Warung bagus pun bisa bikin rugi kalau harga belinya jauh di atas fair value."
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
    "Bid tertinggi 1.495, offer terendah 1.500. Mau langsung dapat, pasang di…",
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
  "suara": "Waktu sekolah kamu punya rapor. Perusahaan juga punya, dan siapa pun boleh baca gratis. Isinya tiga. Income statement: warungnya untung nggak? Balance sheet: punya apa aja, utangnya berapa? Cash flow: duitnya beneran masuk nggak? Yang ketiga ini sering dilewatin. Padahal Bu Tini bisa aja nulis untung besar, tapi pembelinya belum bayar. Di catatan kaya, di laci kosong. Jadi baca ketiganya, ya, jangan cuma untungnya.",
  "soal": [
   [
    "Mau tahu utang perusahaan berapa. Buka tabel…",
    [
     "balance sheet",
     "income statement",
     "cash flow"
    ],
    "Balance sheet isinya semua yang dipunya, dan uangnya dari utang atau modal pemilik."
   ],
   [
    "Revenue Rp200 juta, net profit Rp10 juta. Net profit margin-nya…",
    [
     "5%",
     "10%",
     "20%"
    ],
    "10 dibagi 200. Dari tiap Rp100 yang masuk, untungnya Rp5."
   ],
   [
    "Net profit naik tiga tahun, tapi uang dari jualannya minus terus. Kamu…",
    [
     "curiga, uangnya belum beneran masuk",
     "tenang, yang penting untungnya naik",
     "yakin dividennya bakal besar"
    ],
    "Untung bisa cuma ada di catatan. Cash flow nunjukin duit yang beneran masuk."
   ]
  ]
 },
 {
  "judul": "Ini mahal atau murah?",
  "ingat": "Rapornya ada tiga: income statement, balance sheet, cash flow. Dari situ kelihatan laba dan modal perusahaannya.",
  "suara": "PER itu gampang kalau kamu bayangin balik modal. Pak Joko bayar seratus lima puluh ribu buat selembar saham warung. Selembar itu ngasilin laba lima belas ribu setahun. Berarti sepuluh tahun balik modal. Nah, itu PER sepuluh. Dibalik juga bisa: tiap tahun, sepuluh persen modalnya dibalikin. Makin mahal kamu beli, makin lama baliknya. Tapi ingat, hitungan ini anggap labanya tetap. Kalau labanya turun terus, kayak warung Pak Dul, bisa-bisa nggak balik.",
  "soal": [
   [
    "Harga sahamnya Rp3.000, laba per lembarnya Rp200. Balik modalnya berapa tahun?",
    [
     "15 tahun",
     "6 tahun",
     "60 tahun"
    ],
    "3.000 dibagi 200 sama dengan 15. Itu PER 15."
   ],
   [
    "PER sebuah saham 20. Kalau labanya tetap, tiap tahun modalmu dibalikin berapa persen?",
    [
     "5%",
     "20%",
     "10%"
    ],
    "100 dibagi 20 sama dengan 5. Sebagian dalam bentuk dividen, sebagian diputar lagi di usahanya."
   ],
   [
    "PER sebuah saham cuma 5, tapi labanya turun tiap tahun. Kamu…",
    [
     "cari tahu dulu kenapa labanya turun",
     "langsung beli, lima tahun balik modal",
     "tunggu PER-nya jadi 1"
    ],
    "Lima tahun balik modal itu kalau labanya tetap. Kalau turun terus, bisa jauh lebih lama, atau nggak balik."
   ]
  ]
 },
 {
  "judul": "Berapa fair value-nya?",
  "ingat": "PER itu lama balik modal: harga dibagi laba per lembar. Kalau tahu PER usaha sejenis, fair value-nya bisa dikira-kira.",
  "suara": "Berapa fair value selembar saham warung Bu Tini? Kita kira-kira aja. Labanya lima belas ribu selembar. Warung sejenis biasanya dihargai delapan sampai dua belas kali laba. Berarti antara seratus dua puluh sampai seratus delapan puluh ribu. Tengahnya seratus lima puluh. Pas sama tawaran Pak Joko. Tapi kalau aku yang beli, aku minta diskon lagi, soalnya tebakan kita bisa salah. Jarak aman itu namanya margin of safety.",
  "soal": [
   [
    "EPS Rp100, usaha sejenis PER 8 sampai 12. Kisaran fair value-nya…",
    [
     "Rp800 sampai Rp1.200",
     "Rp80 sampai Rp120",
     "Rp8.000 sampai Rp12.000"
    ],
    "100 kali 8, sampai 100 kali 12."
   ],
   [
    "Fair value tengahnya Rp1.000 dan kamu minta margin of safety 25%. Beli paling mahal di…",
    [
     "Rp750",
     "Rp975",
     "Rp250"
    ],
    "25% dari 1.000 itu 250. Sisanya 750."
   ],
   [
    "Kenapa kita minta margin of safety?",
    [
     "buat jaga-jaga kalau tebakan kita salah",
     "supaya dividennya lebih cepat",
     "karena diwajibkan sekuritas"
    ],
    "Fair value itu kira-kira. Margin of safety jadi bantalan kalau labanya nanti meleset."
   ]
  ]
 },
 {
  "judul": "Baca grafik tanpa pusing",
  "ingat": "Rapor dan fair value bantu kamu memilih perusahaan. Chart bantu kamu memilih waktunya.",
  "suara": "Grafik saham itu cuma catatan: kemarin orang sepakat di harga berapa, hari ini di harga berapa. Dia nggak bisa meramal. Tapi catatan itu berguna. Kamu bisa lihat harganya lagi menanjak, menurun, atau jalan di tempat. Kamu bisa lihat lantai tempat harga sering mantul, namanya support, dan plafon tempat harga sering mentok, namanya resistance. Pilih warungnya pakai rapor. Grafik bantu kamu milih waktunya.",
  "soal": [
   [
    "Satu candle warnanya hijau. Artinya hari itu…",
    [
     "harga close di atas harga open",
     "harga close di bawah harga open",
     "perusahaannya untung"
    ],
    "Warna candle cuma cerita soal harga hari itu, bukan soal laba perusahaannya."
   ],
   [
    "Tiap turun, harganya berhenti di 1.200, lalu 1.120, lalu 1.050. Ini…",
    [
     "downtrend",
     "uptrend",
     "sideways"
    ],
    "Lembahnya makin rendah, jadi downtrend."
   ],
   [
    "Harga breakout dari resistance, tapi volumenya sepi. Kamu…",
    [
     "hati-hati, bisa balik lagi",
     "yakin bakal naik terus",
     "anggap sahamnya disetop"
    ],
    "Breakout yang meyakinkan biasanya ramai. Yang sepi sering balik ke bawah resistance."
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
  "suara": "Ini lubang yang paling sering diinjak pemula. Beli karena kata grup. Pakai uang pinjaman. Nambah terus padahal warungnya memang lagi rusak. Ngintip harga tiap lima menit. Sama yang paling bahaya, percaya orang yang janji untung pasti. Kalau ada yang janji begitu, kabur. Kamu nggak harus sempurna, kok. Hindari lima ini aja, jalanmu sudah lebih rapi. Kalau mau berhenti di sini, sudah cukup. Kalau masih penasaran, yuk, lanjut ke bagian dua.",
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
 },
 {
  "judul": "Duitnya ngalir ke mana?",
  "ingat": "Income statement bilang untung atau nggak, balance sheet bilang punya apa dan utang berapa, cash flow bilang duitnya beneran masuk atau nggak.",
  "suara": "Bu Tini bingung. Untungnya lima belas juta, tapi lacinya cuma nambah lima juta. Sepuluh jutanya ke mana? Ternyata nggak hilang. Ada yang jadi stok beras, ada yang jadi kompor baru, ada yang dibagi jadi dividen. Makanya untung dan uang itu dua hal yang beda. Yang paling enak dilihat namanya free cash flow, uang yang benar-benar bebas setelah usahanya diurus. Untung bisa cuma ada di catatan. Free cash flow itu uang yang beneran ada.",
  "soal": [
   [
    "Net profit Rp20 juta, depreciation Rp4 juta, stok naik Rp6 juta, capex Rp8 juta, tanpa dividen. Laci nambah…",
    [
     "Rp10 juta",
     "Rp20 juta",
     "Rp38 juta"
    ],
    "20 + 4 − 6 − 8 = 10."
   ],
   [
    "Kenapa depreciation ditambahkan balik waktu menghitung uang masuk?",
    [
     "karena uangnya nggak keluar tahun itu",
     "karena itu untung tambahan",
     "karena dibayar pemerintah"
    ],
    "Depreciation cuma catatan bahwa peralatan makin tua. Uangnya sudah keluar waktu alatnya dibeli."
   ],
   [
    "Temanmu bilang revenue bakal naik dua kali lipat, tanpa tambah stok, tanpa capex. Kamu…",
    [
     "tanya, naiknya pakai apa?",
     "percaya, usahanya efisien",
     "naikkan tebakannya jadi tiga kali"
    ],
    "Tiga tabel harus nyambung. Tumbuh hampir selalu butuh belanja."
   ]
  ]
 },
 {
  "judul": "Untungnya besar, uangnya nyangkut",
  "berkas": "modal_kerja",
  "ingat": "Cash conversion cycle = ARDOH + IDOH − APDOH. Itu lamanya uangmu nyangkut, dari beli bahan sampai dibayar pembeli.",
  "suara": "Bu Tini lagi senang. Kantor di ujung jalan mau pesan katering tiap hari. Tapi bayarnya sebulan kemudian. Aku tanya, berasnya siapa yang nalangin? Soalnya beras dibeli sekarang, uangnya baru datang nanti. Kalau pesanannya jadi tiga kali lipat, yang ditalangin juga tiga kali lipat. Banyak usaha tutup bukan karena sepi, tapi karena uangnya nyangkut. Jadi jangan cuma tanya untungnya berapa. Tanya juga, uangnya balik berapa hari lagi.",
  "soal": [
   [
    "Bu Tini ambil beras hari ini, bayarnya 20 hari lagi. Itu namanya apa?",
    [
     "Utang usaha, atau accounts payable",
     "Piutang usaha, atau accounts receivable",
     "Inventory"
    ],
    "Berasnya sudah diambil, uangnya belum dibayar. Itu pinjam waktu dari pemasok."
   ],
   [
    "ARDOH 40 hari, IDOH 30 hari, APDOH 25 hari. Uangnya nyangkut berapa lama?",
    [
     "45 hari",
     "95 hari",
     "35 hari"
    ],
    "40 + 30 − 25 = 45 hari. APDOH dikurangi, karena selama itu kamu belum bayar pemasok."
   ],
   [
    "Dua perusahaan ROE-nya sama-sama 20%. Kenapa kamu masih harus bongkar isinya?",
    [
     "Karena bisa jadi yang satu tinggi cuma gara-gara utangnya banyak",
     "Karena ROE nggak ada gunanya",
     "Karena yang sahamnya lebih mahal pasti lebih bagus"
    ],
    "ROE bisa datang dari margin, perputaran aset, atau utang. Cari tahu mesin mana yang kerja."
   ]
  ]
 },
 {
  "judul": "Uang nanti nggak sama dengan uang sekarang",
  "ingat": "Free cash flow itu uang yang bebas setelah usaha dan peralatannya diurus.",
  "suara": "Mau satu setengah juta hari ini, atau satu setengah juta tiga tahun lagi? Pasti hari ini, kan? Soalnya uang hari ini bisa diputar dulu, dan yang nanti belum tentu datang. Makanya uang masa depan selalu kita potong nilainya. Persen pemotongnya namanya discount rate. Makin lama nunggunya, makin besar potongannya. Makin berisiko usahanya, makin besar juga. Buat satu perusahaan, pemotongnya kita sebut WACC, rata-rata yang diminta semua orang yang memodali.",
  "soal": [
   [
    "Terima Rp1,1 juta setahun lagi, discount rate 10%. Nilainya hari ini…",
    [
     "Rp1 juta",
     "Rp1,1 juta",
     "Rp1,21 juta"
    ],
    "1,1 juta dibagi 1,1."
   ],
   [
    "Risiko usahanya naik. Discount rate dan nilainya hari ini jadi…",
    [
     "discount rate naik, nilainya turun",
     "dua-duanya naik",
     "discount rate turun, nilainya naik"
    ],
    "Makin berisiko, makin besar potongannya, makin kecil nilainya."
   ],
   [
    "WACC itu…",
    [
     "rata-rata imbal hasil yang diminta pemilik dan pemberi utang",
     "bunga pinjaman bank saja",
     "pajak perusahaan"
    ],
    "Dihitung sesuai porsi masing-masing, equity dan debt."
   ]
  ]
 },
 {
  "judul": "DCF: harga dari uang yang bakal masuk",
  "ingat": "Uang nanti dipotong pakai discount rate. Buat menilai seluruh perusahaan, pakai WACC.",
  "suara": "DCF itu kedengarannya seram, padahal cuma empat langkah. Tebak uang yang bakal dihasilkan warungnya lima tahun ke depan. Potong satu-satu ke nilai hari ini. Hitung nilai semua tahun sesudahnya sekaligus, namanya terminal value. Jumlahkan, kurangi utang, bagi jumlah lembar. Ketemu seratus lima puluh dua ribu. Tapi geser tebakannya sedikit aja, hasilnya lari jauh. Jadi DCF nggak bisa bilang harga pastinya. Tapi dia bisa nunjukin, supaya harga ini pantas, apa yang harus terjadi.",
  "soal": [
   [
    "Enterprise value Rp300 juta, utang bersih Rp50 juta, 1.000 lembar. Per lembar…",
    [
     "Rp250.000",
     "Rp300.000",
     "Rp350.000"
    ],
    "300 dikurangi 50, sisanya 250 juta, dibagi 1.000 lembar."
   ],
   [
    "Terminal value itu…",
    [
     "nilai semua tahun sesudah masa forecast",
     "harga saham lima tahun lagi",
     "utang yang jatuh tempo"
    ],
    "Biasanya bagian terbesar dari DCF, dan paling susah ditebak."
   ],
   [
    "WACC dinaikkan dari 14% ke 16%, yang lain tetap. Nilai DCF-nya…",
    [
     "turun",
     "naik",
     "tetap"
    ],
    "Pemotongnya lebih besar, jadi nilainya hari ini lebih kecil."
   ]
  ]
 },
 {
  "judul": "Bandingin sama tetangga",
  "ingat": "DCF menghitung dari uang yang bakal masuk, dan hasilnya selalu berupa kisaran.",
  "suara": "Kalau mau jual rumah, kamu pasti nanya rumah sebelah laku berapa. Di saham juga ada dua cara. Comparable company, lihat harga saham usaha sejenis hari ini. Comparable transaction, lihat harga waktu usaha sejenis beneran dibeli orang. Yang kedua biasanya lebih mahal, soalnya yang beli dapat kuasanya juga. Harga di chart itu masih sekeluarga sama cara ini, bukti ada orang yang beneran bayar. Tapi hati-hati, bukti bisa dibuat-buat.",
  "soal": [
   [
    "Comparable transaction biasanya lebih tinggi dari comparable company karena…",
    [
     "pembelinya ikut membayar kuasa atas usahanya",
     "pajaknya lebih besar",
     "datanya lebih baru"
    ],
    "Namanya control premium."
   ],
   [
    "Pembanding yang paling pas buat warung nasi…",
    [
     "warung nasi lain yang ukurannya mirip",
     "restoran di mal besar",
     "pabrik beras"
    ],
    "Jenis usaha, ukuran, dan pertumbuhannya harus sebanding."
   ],
   [
    "EBITDA Rp20 juta, pembanding EV/EBITDA 6, utang bersih Rp20 juta, 1.000 lembar. Per lembar…",
    [
     "Rp100.000",
     "Rp120.000",
     "Rp140.000"
    ],
    "20 × 6 = 120 juta, dikurangi 20 = 100 juta, dibagi 1.000 lembar."
   ]
  ]
 },
 {
  "judul": "Ada yang mau beli, nggak?",
  "ingat": "Harga di chart itu bukti transaksi, tapi yang pindah tangan mungkin cuma sedikit.",
  "suara": "Di layar tulisannya seribu lima ratus. Begitu kamu jual semua, dapatnya rata-rata cuma seribu empat ratus dua puluhan. Lho, kok bisa? Soalnya harga di layar itu harga transaksi terakhir, bukan janji. Kamu cuma bisa jual ke orang yang lagi antre. Kalau antreannya tipis, harganya kamu dorong turun sendiri. Itu namanya liquidity. Jadi sebelum beli, jangan cuma nanya bisa naik berapa. Tanya juga, nanti keluarnya lewat mana, dan butuh berapa hari.",
  "soal": [
   [
    "Harga terakhir di layar Rp1.000. Kamu mau jual 500 lot dan antrean bid-nya cuma 50 lot. Kemungkinan…",
    [
     "rata-rata jualmu di bawah Rp1.000",
     "semua laku di Rp1.000",
     "harganya naik"
    ],
    "Sisanya harus turun ke pembeli berikutnya. Selisihnya disebut slippage."
   ],
   [
    "Kamu pegang Rp40 juta. Transaksi hariannya Rp80 juta dan kamu cuma mau ambil 10%. Keluarnya…",
    [
     "5 hari",
     "2 hari",
     "1 hari"
    ],
    "Jatahnya Rp8 juta sehari. 40 dibagi 8 sama dengan 5."
   ],
   [
    "Harga terkunci di ARB dan nggak ada pembeli. Cut loss-mu…",
    [
     "belum tentu jalan, karena harus ada yang beli",
     "pasti jalan otomatis",
     "diganti bursa"
    ],
    "Cut loss butuh pembeli. Makanya liquidity dicek sebelum beli."
   ]
  ]
 },
 {
  "judul": "Psikologi di balik grafik",
  "ingat": "Liquidity itu seberapa gampang kamu keluar tanpa bikin harganya jatuh.",
  "suara": "Chart itu jejak rasa takut dan rasa serakah. Orang yang nyangkut nunggu balik modal, jadilah resistance. Orang yang nyesel telat beli nunggu harga lama, jadilah support. Polanya berulang karena orangnya ya begitu terus. Tapi karena soal perasaan, chart juga bisa dimainkan. Saham sepi dikumpulin pelan-pelan, dikerek, dibikin ramai, terus dijual ke orang yang takut ketinggalan. Jadi kalau ada saham kecil terbang tanpa kabar apa-apa, tanya dulu: siapa yang bakal beli dari aku nanti?",
  "soal": [
   [
    "Resistance sering muncul karena…",
    [
     "banyak yang nyangkut di situ dan mau jual waktu balik modal",
     "bursa melarang harga lewat situ",
     "labanya mentok di angka itu"
    ],
    "Orang ingat harga belinya. Itu anchoring."
   ],
   [
    "Saham kecil naik kencang, volume meledak di puncak, lalu jatuh. Pola ini paling mirip…",
    [
     "pump and dump",
     "dividen",
     "IPO"
    ],
    "Volume ramai di puncak sering berarti ada yang lagi jualan ke orang yang FOMO."
   ],
   [
    "Breakout yang lebih layak dipercaya…",
    [
     "close di atas resistance dengan volume ramai",
     "cuma nyentuh sebentar",
     "ramai di grup tapi volumenya sepi"
    ],
    "Harga harus bertahan, dan banyak yang ikut membeli."
   ]
  ]
 },
 {
  "judul": "Satu prinsip, banyak aset",
  "ingat": "Chart mencatat rasa takut dan serakah, dan paling gampang dimainkan di saham yang sepi.",
  "suara": "Saham, emas, crypto, forex. Barangnya beda, prinsipnya sama. Ikut trend-nya. Tentukan ruginya dulu. Sesuaikan ukuran belinya sama goyangannya. Jangan numpuk yang geraknya kembar. Dan hati-hati uang pinjaman. Emas goyangnya kecil, crypto liar. Jadi kalau batas rugimu sama, belinya crypto harus jauh lebih kecil. Pertanyaannya nggak pernah ganti, mau pegang apa pun: kalau aku salah, hilang berapa?",
  "soal": [
   [
    "Batas rugi Rp200.000, stop 10%. Paling banyak beli…",
    [
     "Rp2 juta",
     "Rp20 juta",
     "Rp200.000"
    ],
    "200.000 dibagi 10%."
   ],
   [
    "Kamu punya lima saham bank. Ini…",
    [
     "belum tersebar, geraknya mirip",
     "sudah aman, kan ada lima",
     "pasti untung waktu krisis"
    ],
    "Correlation-nya tinggi. Begitu satu kena, yang lain ikut."
   ],
   [
    "Leverage 10 kali, harganya turun 10%. Uangmu…",
    [
     "habis",
     "berkurang 1%",
     "berkurang 10%"
    ],
    "Yang kamu kendalikan sepuluh kali lipat, jadi ruginya juga."
   ]
  ]
 },
 {
  "judul": "Catat, hitung, perbaiki",
  "ingat": "Batas rugi ditentukan dulu, lalu ukuran beli mengikuti goyangan asetnya.",
  "suara": "Kita gampang ingat yang untung, dan gampang lupa yang rugi. Makanya semua transaksi dicatat. Pak Joko salah enam kali dari sepuluh, tapi totalnya tetap untung. Kok bisa? Kalau salah, ruginya kecil. Kalau benar, untungnya dibiarin jalan. Yang dihitung rata-ratanya, namanya expectancy. Dan sebelum pakai uang beneran, uji dulu caramu, lengkap sama biayanya. Makasih ya, sudah duduk lama di terasku. Kapan-kapan, gantian kamu yang cerita.",
  "soal": [
   [
    "Menang 50%, rata-rata untung 2R, rata-rata rugi 1R. Expectancy-nya…",
    [
     "+0,5R",
     "+1R",
     "0R"
    ],
    "0,5 × 2 = 1. 0,5 × 1 = 0,5. Selisihnya +0,5R."
   ],
   [
    "Strategi yang diutak-atik sampai sempurna di masa lalu biasanya…",
    [
     "gagal waktu ketemu data baru",
     "pasti jalan terus",
     "nggak perlu diuji lagi"
    ],
    "Itu overfitting. Coba di data yang belum pernah kamu lihat."
   ],
   [
    "Yang paling jujur ditulis di jurnal…",
    [
     "semua transaksi, termasuk yang rugi",
     "cuma yang untung",
     "cuma yang besar"
    ],
    "Kalau yang rugi nggak dicatat, expectancy-nya bohong."
   ]
  ]
 }
];
