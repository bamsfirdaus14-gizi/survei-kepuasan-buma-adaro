/* =====================================================================
   KONFIGURASI SURVEI TERPADU – Catering + Laundry & Housekeeping
   Ubah teks/opsi di sini. "id" dipakai sebagai nama kolom di Google Sheet –
   jangan diubah setelah survei berjalan (kecuali juga diubah di Code.gs).
   ===================================================================== */
window.SURVEI = {
  // URL Web App Google Apps Script (berakhiran /exec). Kosongkan = MODE DEMO.
  SCRIPT_URL: 'https://script.google.com/macros/s/AKfycby3KHmfpzBLq5WHdflUbAXDzuEEiJhnqp8d2F36gzX8VD1dhjL33R_euDwu9fYgRMw/exec',

  JUDUL: 'Survei Kepuasan Pelanggan PT. Patra Supplies and Services',
  PELANGGAN: 'PT BUMA',
  LOKASI: 'Site PT BUMA Adaro',
  PEMBUKA: [
    'Suatu kebanggaan bagi kami dapat memberikan pelayanan jasa kepada {PELANGGAN} di {LOKASI}.',
    'Dalam upaya meningkatkan pelayanan yang kami berikan kepada pelanggan, kami mohon Bapak/Ibu meluangkan waktu ± 5 menit untuk mengisi survei berikut.',
    'Survei bersifat ANONIM – tidak perlu menuliskan nama. Atas waktu dan perhatian yang diberikan, kami mengucapkan banyak terima kasih.'
  ],

  MESS: ['Diamond', 'Emerald', 'Kalimaya', 'Ruby', 'Saphire', 'Topaz', 'Zamrud'],   // urut abjad
  LABEL_NON_MESS: 'Out Camp (tidak tinggal di mess)',

  SKALA: ['Sangat tidak puas', 'Tidak puas', 'Cukup', 'Puas', 'Sangat puas'],

  // ---------------- Profil responden (jalur Catering) ----------------
  PROFIL: {
    // Teks utama (sebelum kurung) = nilai yang disimpan & dianalisis; isi kurung = contoh singkat.
    posisi: ['Operator Alat Berat (Dozer, Excavator, HD, Grader)',
             'Mekanik / Plant (Mechanic, Electrician, Welder, Tyreman)',
             'Pekerja Lapangan (Surveyor, Geologist, HSE, Pit Control)',
             'Pekerja Kantor (Admin, HR, Finance, IT)',
             'Pekerja Pendukung (Driver, Security, Medic, Catering)',
             'Pengawas (Foreman, Group Leader, Supervisor)',
             'Superintendent / Manajemen (Dept Head, Manager, PJO)',
             'Lainnya'],
    layanan: ['Prasmanan di mess', 'Pack meal di lokasi kerja', 'Prasmanan di Kantin Mainshop', 'Prasmanan di Kantin Office T300'],
    shift: ['Rotasi 2 shift', 'Non-shift (office hour)', 'Night shift saja'],
    lama: ['< 1 bulan', '1 – 6 bulan', '6 – 12 bulan', '> 12 bulan'],
    waktu: ['Breakfast', 'Lunch', 'Dinner', 'Supper']
  },

  // ---------------- Unit layanan yang dinilai ----------------
  // grup: 'catering' atau 'lh' (laundry & housekeeping). kritis = butir keamanan/higiene → penanda Threat.
  UNIT: [
    { id: 'kualitas', nama: 'Kualitas Makanan', grup: 'catering',
      ket: 'Nilailah makanan yang Anda santap: rasa, aroma, tampilan, tingkat kematangan, suhu saat disajikan, dan kesegaran bahannya.', butir: [
      { id: 'c_rasa', nama: 'Rasa makanan' },
      { id: 'c_aroma', nama: 'Aroma dan penampilan makanan' },
      { id: 'c_kematangan', nama: 'Tingkat kematangan', kritis: true },
      { id: 'c_suhu', nama: 'Suhu penyajian (panas/dingin sesuai)' },
      { id: 'c_kesegaran', nama: 'Kesegaran bahan makanan', kritis: true }] },
    { id: 'menu', nama: 'Menu dan Gizi', grup: 'catering',
      ket: 'Nilailah pilihan menu dan porsi yang disediakan: apakah bervariasi, cukup untuk kebutuhan kerja Anda, seimbang gizinya, dan sesuai selera.', butir: [
      { id: 'm_variasi', nama: 'Variasi menu (tidak monoton)' },
      { id: 'm_porsi', nama: 'Kecukupan porsi untuk kebutuhan kerja' },
      { id: 'm_gizi', nama: 'Keseimbangan gizi (nasi, lauk, sayur, buah)' },
      { id: 'm_sehat', nama: 'Ketersediaan pilihan menu sehat' },
      { id: 'm_selera', nama: 'Kesesuaian menu dengan selera' }] },
    { id: 'kebersihan', nama: 'Kebersihan dan Keamanan Pangan', grup: 'catering',
      ket: 'Nilailah kebersihan ruang makan, alat makan dan minum, area prasmanan, serta petugas yang menyajikan makanan.', butir: [
      { id: 'k_ruang', nama: 'Kebersihan ruang makan' },
      { id: 'k_alat', nama: 'Kebersihan alat makan dan minum', kritis: true },
      { id: 'k_petugas', nama: 'Kebersihan dan kerapian petugas (APD, celemek, penutup kepala)', kritis: true },
      { id: 'k_saji', nama: 'Kebersihan area penyajian (prasmanan)', kritis: true }] },
    { id: 'pelayanan', nama: 'Pelayanan', grup: 'catering',
      ket: 'Nilailah pelayanan petugas catering saat jam makan, termasuk apakah makanan masih tersedia sampai jam makan berakhir.', butir: [
      { id: 'p_ramah', nama: 'Keramahan dan kesopanan petugas' },
      { id: 'p_cepat', nama: 'Kecepatan pelayanan' },
      { id: 'p_jam', nama: 'Ketepatan jam makan' },
      { id: 'p_tersedia', nama: 'Ketersediaan makanan hingga akhir jam makan' },
      { id: 'p_keluhan', nama: 'Tanggapan terhadap keluhan/masukan' }] },
    { id: 'packmeal', nama: 'Pack Meal', grup: 'catering', opsional: true,
      ket: 'Diisi jika Anda menerima pack meal (makanan kemasan) di lokasi kerja. Jika tidak, centang pilihan di bawah ini.', butir: [
      { id: 'pm_waktu', nama: 'Ketepatan waktu pengiriman ke lokasi kerja' },
      { id: 'pm_kemasan', nama: 'Kondisi kemasan (rapat, tidak bocor)' },
      { id: 'pm_kondisi', nama: 'Kondisi makanan saat diterima (tidak basi/tumpah)', kritis: true },
      { id: 'pm_isi', nama: 'Kelengkapan isi (nasi, lauk, sayur, buah, air)' }] },
    // Butir Laundry & Housekeeping mengikuti poin SLA Form Inspeksi BUMA (sla = nomor poin pada form inspeksi)
    // Butir Laundry & Housekeeping mengikuti poin SLA Form Inspeksi BUMA (sla = nomor poin pada form inspeksi).
    // Urutan mengikuti alur layanan. ket, subAwal, masalah = teks untuk penghuni mess (bahasa responden).
    // wajib: false = boleh dilewati (sikap petugas).
    { id: 'laundry', nama: 'Laundry', grup: 'lh', komentar: 'komentar_laundry',
      ket: 'Nilailah layanan laundry yang Anda terima selama tinggal di mess, mulai dari pakaian harian hingga sprei, sarung bantal/guling, keset, dan selimut.',
      subAwal: 'Hasil Layanan Laundry', butir: [
      { id: 'l_tagging', nama: 'Setiap pakaian diberi label/nomor (tagging) yang jelas saat diserahkan', sla: 'L3–4' },
      { id: 'l_sameday', nama: 'Pakaian kembali di hari yang sama (paling lama 24 jam)', sla: 'L1–2' },
      { id: 'l_hilang', nama: 'Pakaian kembali lengkap, tidak ada yang hilang atau tertukar', kritis: true, sla: 'L7–8' },
      { id: 'l_noda', nama: 'Pakaian bersih, tidak ada noda', kritis: true, sla: 'L6' },
      { id: 'l_utuh', nama: 'Pakaian kembali utuh, tidak rusak', kritis: true, sla: 'L5' },
      { id: 'l_wangi', nama: 'Pakaian wangi dan wanginya bertahan lama', sla: 'Temuan' },
      { id: 'l_sprei', nama: 'Sprei, sarung bantal & guling dicuci sesuai jadwal (2 minggu sekali), bersih dan tidak rusak', sla: 'L9–14' },
      { id: 'l_selimut', nama: 'Keset & selimut dicuci sesuai jadwal (2 minggu sekali), bersih dan tidak rusak', sla: 'L15–20' },
      // Sikap & kinerja petugas (di luar SLA, tidak wajib). Petugas laundry tidak masuk kamar → tanpa butir penampilan.
      { id: 'lp_ramah', nama: 'Petugas laundry ramah dan sopan saat menerima dan menyerahkan pakaian', sla: 'Petugas', wajib: false, sub: 'Sikap & Kinerja Petugas Laundry' },
      { id: 'lp_etika', nama: 'Petugas menjaga privasi dan menghormati barang penghuni (menangani pakaian dengan hati-hati, tidak membuka atau membicarakan isi cucian)', sla: 'Petugas', wajib: false },
      { id: 'lp_jujur', nama: 'Barang yang tertinggal di kantong (uang, kunci, kartu) dikembalikan utuh', sla: 'Petugas', wajib: false },
      { id: 'lp_respon', nama: 'Petugas cepat menanggapi keluhan (pakaian telat, rusak, hilang, tertukar)', sla: 'Petugas', wajib: false }],
      masalah: { id: 'masalah_laundry', tanya: 'Dalam 1 bulan terakhir, masalah laundry apa yang pernah Anda alami?',
        opsi: ['Pakaian kembali lebih dari 24 jam', 'Pakaian tidak diberi label/nomor', 'Pakaian hilang atau tertukar', 'Pakaian masih bernoda', 'Pakaian rusak (robek, luntur, kancing lepas)', 'Pakaian tidak wangi / bau apek', 'Sprei, sarung bantal/guling tidak diganti sesuai jadwal', 'Keset atau selimut tidak dicuci sesuai jadwal', 'Tidak ada masalah'] } },
    { id: 'housekeeping', nama: 'Housekeeping', grup: 'lh', komentar: 'komentar_housekeeping',
      ket: 'Nilailah kebersihan area mess yang Anda gunakan sehari-hari: kamar, koridor, ruang TV, ruang makan, ruang dan lapangan olahraga, klinik, tempat ibadah, ruang seni, tempat air minum, dan toilet.',
      subAwal: 'Kebersihan Area Mess', butir: [
      { id: 'hk_lantai', nama: 'Lantai kamar dan koridor bersih, tidak licin, tidak ada sampah atau genangan air', kritis: true, sla: 'HK1' },
      { id: 'hk_perabot', nama: 'Furniture, perabot & peralatan bersih, tidak berdebu', sla: 'HK2, HK5' },
      { id: 'hk_dinding', nama: 'Dinding, langit-langit & jendela bersih, tidak ada sarang laba-laba', sla: 'HK4' },
      { id: 'hk_toilet', nama: 'Toilet bersih, tidak becek, tidak berbau', kritis: true, sla: 'HK11–12' },
      { id: 'hk_bak', nama: 'Bak air toilet bersih, tidak ada jentik', kritis: true, sla: 'HK13' },
      { id: 'hk_air', nama: 'Dispenser & galon air minum bersih, tidak bocor, air minum selalu tersedia', kritis: true, sla: 'HK8–10' },
      { id: 'hk_sampah', nama: 'Sampah dibuang rutin ke TPS, tidak menumpuk', sla: 'HK3' },
      { id: 'hk_halaman', nama: 'Lapangan olahraga & halaman rapi (rumput ≤ 5 cm, tanpa ilalang, sampah, atau genangan)', sla: 'HK6–7' },
      { id: 'hk_perbaikan', nama: 'Kerusakan perlengkapan (kran, pintu, lampu, dll.) cepat dilaporkan dan diperbaiki', sla: 'HK14' },
      // Sikap & kinerja petugas (di luar SLA, tidak wajib)
      { id: 'hp_ramah', nama: 'Petugas housekeeping ramah dan sopan kepada penghuni', sla: 'Petugas', wajib: false, sub: 'Sikap & Kinerja Petugas Housekeeping' },
      { id: 'hp_etika', nama: 'Petugas menghormati privasi dan barang penghuni (mengetuk/izin sebelum masuk, tidak memindahkan barang pribadi)', sla: 'Petugas', wajib: false },
      { id: 'hp_disiplin', nama: 'Petugas bekerja sesuai jadwal dan mudah dihubungi saat dibutuhkan', sla: 'Petugas', wajib: false },
      { id: 'hp_respon', nama: 'Petugas cepat menindaklanjuti permintaan atau keluhan penghuni', sla: 'Petugas', wajib: false },
      { id: 'hp_apd', nama: 'Petugas memakai seragam dan APD (sarung tangan, masker) saat membersihkan toilet dan sampah', sla: 'Petugas', wajib: false }],
      masalah: { id: 'masalah_housekeeping', tanya: 'Dalam 1 bulan terakhir, masalah kebersihan apa yang pernah Anda temui di mess?',
        opsi: ['Lantai licin atau ada genangan air', 'Kamar atau koridor berdebu / kotor', 'Toilet kotor, becek, atau berbau', 'Ada jentik di bak air', 'Galon kosong atau dispenser kotor/bocor', 'Sampah menumpuk', 'Halaman atau lapangan tidak terawat', 'Kerusakan (kran, pintu, lampu) lama tidak diperbaiki', 'Tidak ada masalah'] } }
  ],

  TREN: ['Lebih baik', 'Sama saja', 'Lebih buruk', 'Belum 6 bulan / tidak tahu'],
  INSIDEN: ['Benda asing dalam makanan (rambut, plastik, serangga, dll.)',
            'Makanan basi atau berbau tidak normal',
            'Makanan kurang matang',
            'Gangguan pencernaan setelah makan (mual, diare, sakit perut)',
            'Kehabisan menu atau porsi',
            'Tidak pernah'],
  INSIDEN_PANGAN: 4,   // 4 pilihan pertama = insiden keamanan pangan

  // ---------------- Analisis ----------------
  AMBANG_KUAT: 4.0,            // skor ≥ 4,00 → Strength / target BSC / batas BCG
  AMBANG_LEMAH: 3.5,           // skor < 3,50 → Weakness
  AMBANG_TIDAK_PUAS: 0.10,     // butir kritis: ≥10% nilai 1–2 → Threat
  AMBANG_INSIDEN: 0.05,        // insiden ≥5% responden → Threat
  AMBANG_MEMBURUK: 0.20,       // ≥20% "Lebih buruk" → Threat
  TARGET: { indeks: 81, puas: 80, netTren: 0, skor: 4.0, insiden: 5, kehabisan: 5 },

  // KPI BSC yang tidak diukur survei – isi "aktual" lalu push/commit (null = belum ada data)
  BSC_MANUAL: [
    { p: 'Keuangan', kpi: 'Realisasi food cost terhadap anggaran', sat: '%', arah: 'Turun', target: 100, aktual: null },
    { p: 'Keuangan', kpi: 'Sisa makanan (food waste) dari total produksi', sat: '%', arah: 'Turun', target: 10, aktual: null },
    { p: 'Proses Bisnis Internal', kpi: 'Sampel makanan uji lab memenuhi syarat', sat: '%', arah: 'Naik', target: 100, aktual: null },
    { p: 'Pembelajaran & Pertumbuhan', kpi: 'Penjamah makanan sudah pelatihan higiene sanitasi', sat: '%', arah: 'Naik', target: 100, aktual: null },
    // Hasil Form Inspeksi SLA BUMA (nilai bulanan). Perbarui tiap periode inspeksi.
    { p: 'Proses Bisnis Internal', kpi: 'Kepatuhan SLA Laundry (inspeksi BUMA)', sat: '%', arah: 'Naik', target: 95, aktual: 99, asp: 'Laundry' },
    { p: 'Proses Bisnis Internal', kpi: 'Kepatuhan SLA Housekeeping (inspeksi BUMA)', sat: '%', arah: 'Naik', target: 95, aktual: 98, asp: 'Housekeeping' }
  ],

  // Rincian inspeksi SLA HKL terakhir – dibandingkan dengan persepsi penghuni di dashboard (Data HKL)
  SLA_INSPEKSI: {
    periode: '21 November – 20 Desember 2026',
    target: 95,
    unit: [
      { nama: 'Laundry', bulan: 99, minggu: [100, 100, 100, 95], poin: 20,
        temuan: ['W4 (20 Des): pakaian tidak wangi karena kualitas parfum kurang bagus, wangi tidak bertahan lama – 1 complaint (poin 2).'] },
      { nama: 'Housekeeping', bulan: 98, minggu: [93, 100, 100, 100], poin: 14,
        temuan: ['W1 (29 Nov, Mess Diamond, Zamrud, Emerald): lantai licin, ada genangan air (poin 1).'] }
    ]
  },

  REKOMENDASI: {
    'Kualitas Makanan': 'Tinjau resep standar dan bumbu, lakukan uji organoleptik sebelum penyajian, jaga suhu holding makanan panas minimal 60 °C.',
    'Menu dan Gizi': 'Evaluasi siklus menu agar tidak berulang, sesuaikan porsi (termasuk buah, bubur, es) dengan jumlah pekerja per shift, tambah pilihan menu sehat.',
    'Kebersihan dan Keamanan Pangan': 'Perketat inspeksi sanitasi harian (alat makan, area saji), verifikasi APD dan higiene petugas, lakukan briefing keamanan pangan.',
    'Pelayanan': 'Atur refill prasmanan dan stok lauk hingga akhir jam makan (terutama pekerja pulang shift), tambah petugas di jam puncak, tetapkan alur tanggapan keluhan.',
    'Pack Meal': 'Evaluasi jadwal dan rute pengiriman, cek kerapatan kemasan dan suhu saat distribusi, gunakan checklist kelengkapan isi.',
    'Laundry': 'Jaga same day service 24 jam dan tagging setiap pakaian; cek noda, kerusakan dan kehilangan saat serah-terima; ganti/evaluasi parfum laundry (temuan SLA W4); patuhi jadwal cuci sprei, sarung bantal/guling, keset dan selimut 2 minggu sekali.',
    'Housekeeping': 'Pastikan lantai kering dan tidak licin (temuan SLA W1), sampah dibuang ke TPS, dinding bebas sarang laba-laba; cek dispenser/galon dan bak toilet (jentik) setiap hari; laporkan dan perbaiki kerusakan kran, pintu, lampu ≤ 1×24 jam.'
  },

  // Tautan arsip analisis Google Form catering lama (opsional)
  LINK_ARSIP_CATERING: 'https://docs.google.com/spreadsheets/d/1ppE4R2dDKCGqrLWF5baDm3XKEjOmol1-yE8Qc9ijgs0/edit'
};
