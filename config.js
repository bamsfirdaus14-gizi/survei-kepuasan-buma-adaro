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

  MESS: ['Diamond', 'Emerald', 'Kalimaya', 'Ruby', 'Topaz', 'Zamrud', 'Saphire'],
  LABEL_NON_MESS: 'Non-mess / Out Camp (tidak tinggal di mess)',

  SKALA: ['Sangat tidak puas', 'Tidak puas', 'Cukup', 'Puas', 'Sangat puas'],

  // ---------------- Profil responden (jalur Catering) ----------------
  PROFIL: {
    posisi: ['Operator Alat Berat (Dozer, Excavator, Grader, HD, Support Equipment, Water Truck)',
             'Mekanik / Plant (Electrician, Fuelman, Lubeman, Mechanic, Tyreman, Welder)',
             'Pekerja Lapangan (Blaster, ERT, Geologist, HSE/Environment, Hydrology, Pit Control, QC, Sipil, Surveyor)',
             'Pekerja Kantor (Admin, Dispatcher, Document Controller, Finance, FS, HR, IR / ER, IT, Planner, Procurement, Sekretaris, Trainer)',
             'Pekerja Pendukung (Catering, Driver, Housekeeping, Klinik/Medic, Security, Warehouse / Logistik, dll.)',
             'Pengawas (Foreman, Group Leader, Supervisor)',
             'Superintendent / Manajemen (Dept Head, Manager, PJO, Superintendent)',
             'Lainnya'],
    layanan: ['Prasmanan di mess', 'Pack meal di lokasi kerja', 'Prasmanan di Kantin Mainshop', 'Prasmanan di Kantin Office T300'],
    shift: ['Rotasi 2 shift', 'Non-shift (office hour)', 'Night shift saja'],
    lama: ['< 1 bulan', '1 – 6 bulan', '6 – 12 bulan', '> 12 bulan'],
    waktu: ['Breakfast', 'Lunch', 'Dinner', 'Supper']
  },

  // ---------------- Unit layanan yang dinilai ----------------
  // grup: 'catering' atau 'lh' (laundry & housekeeping). kritis = butir keamanan/higiene → penanda Threat.
  UNIT: [
    { id: 'kualitas', nama: 'Kualitas Makanan', grup: 'catering', butir: [
      { id: 'c_rasa', nama: 'Rasa makanan' },
      { id: 'c_aroma', nama: 'Aroma dan penampilan makanan' },
      { id: 'c_kematangan', nama: 'Tingkat kematangan', kritis: true },
      { id: 'c_suhu', nama: 'Suhu penyajian (panas/dingin sesuai)' },
      { id: 'c_kesegaran', nama: 'Kesegaran bahan makanan', kritis: true }] },
    { id: 'menu', nama: 'Menu dan Gizi', grup: 'catering', butir: [
      { id: 'm_variasi', nama: 'Variasi menu (tidak monoton)' },
      { id: 'm_porsi', nama: 'Kecukupan porsi untuk kebutuhan kerja' },
      { id: 'm_gizi', nama: 'Keseimbangan gizi (nasi, lauk, sayur, buah)' },
      { id: 'm_sehat', nama: 'Ketersediaan pilihan menu sehat' },
      { id: 'm_selera', nama: 'Kesesuaian menu dengan selera' }] },
    { id: 'kebersihan', nama: 'Kebersihan dan Keamanan Pangan', grup: 'catering', butir: [
      { id: 'k_ruang', nama: 'Kebersihan ruang makan' },
      { id: 'k_alat', nama: 'Kebersihan alat makan dan minum', kritis: true },
      { id: 'k_petugas', nama: 'Kebersihan dan kerapian petugas (APD, celemek, penutup kepala)', kritis: true },
      { id: 'k_saji', nama: 'Kebersihan area penyajian (prasmanan)', kritis: true }] },
    { id: 'pelayanan', nama: 'Pelayanan', grup: 'catering', butir: [
      { id: 'p_ramah', nama: 'Keramahan dan kesopanan petugas' },
      { id: 'p_cepat', nama: 'Kecepatan pelayanan' },
      { id: 'p_jam', nama: 'Ketepatan jam makan' },
      { id: 'p_tersedia', nama: 'Ketersediaan makanan hingga akhir jam makan' },
      { id: 'p_keluhan', nama: 'Tanggapan terhadap keluhan/masukan' }] },
    { id: 'packmeal', nama: 'Pack Meal', grup: 'catering', opsional: true, butir: [
      { id: 'pm_waktu', nama: 'Ketepatan waktu pengiriman ke lokasi kerja' },
      { id: 'pm_kemasan', nama: 'Kondisi kemasan (rapat, tidak bocor)' },
      { id: 'pm_kondisi', nama: 'Kondisi makanan saat diterima (tidak basi/tumpah)', kritis: true },
      { id: 'pm_isi', nama: 'Kelengkapan isi (nasi, lauk, sayur, buah, air)' }] },
    { id: 'laundry', nama: 'Laundry', grup: 'lh', komentar: 'komentar_laundry', butir: [
      { id: 'laundry_kebersihan', nama: 'Kebersihan laundry', kritis: true },
      { id: 'laundry_kerapian', nama: 'Kerapian laundry' },
      { id: 'laundry_waktu', nama: 'Ketepatan waktu pelayanan laundry' }] },
    { id: 'housekeeping', nama: 'Housekeeping', grup: 'lh', komentar: 'komentar_housekeeping', butir: [
      { id: 'hk_kebersihan', nama: 'Kebersihan housekeeping (kamar, toilet, area mess)', kritis: true },
      { id: 'hk_kerapian', nama: 'Kerapian housekeeping' },
      { id: 'hk_waktu', nama: 'Ketepatan waktu housekeeping' },
      { id: 'hk_pelayanan', nama: 'Pelayanan petugas housekeeping' }] }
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
    { p: 'Pembelajaran & Pertumbuhan', kpi: 'Penjamah makanan sudah pelatihan higiene sanitasi', sat: '%', arah: 'Naik', target: 100, aktual: null }
  ],

  REKOMENDASI: {
    'Kualitas Makanan': 'Tinjau resep standar dan bumbu, lakukan uji organoleptik sebelum penyajian, jaga suhu holding makanan panas minimal 60 °C.',
    'Menu dan Gizi': 'Evaluasi siklus menu agar tidak berulang, sesuaikan porsi (termasuk buah, bubur, es) dengan jumlah pekerja per shift, tambah pilihan menu sehat.',
    'Kebersihan dan Keamanan Pangan': 'Perketat inspeksi sanitasi harian (alat makan, area saji), verifikasi APD dan higiene petugas, lakukan briefing keamanan pangan.',
    'Pelayanan': 'Atur refill prasmanan dan stok lauk hingga akhir jam makan (terutama pekerja pulang shift), tambah petugas di jam puncak, tetapkan alur tanggapan keluhan.',
    'Pack Meal': 'Evaluasi jadwal dan rute pengiriman, cek kerapatan kemasan dan suhu saat distribusi, gunakan checklist kelengkapan isi.',
    'Laundry': 'Tetapkan standar waktu antar-jemput laundry, cek mutu cuci (noda, bau, pewangi) dan kerapian lipatan, buat log penerimaan/penyerahan per kamar.',
    'Housekeeping': 'Perbarui jadwal dan checklist kebersihan kamar/toilet per mess, lakukan inspeksi supervisor harian, tindak lanjuti keluhan penghuni ≤ 1×24 jam.'
  },

  // Tautan arsip analisis Google Form catering lama (opsional)
  LINK_ARSIP_CATERING: 'https://docs.google.com/spreadsheets/d/1ppE4R2dDKCGqrLWF5baDm3XKEjOmol1-yE8Qc9ijgs0/edit'
};
