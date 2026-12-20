/* =====================================================================
   KONFIGURASI SURVEI – ubah di sini saja
   ===================================================================== */
window.SURVEI = {
  // URL Web App dari Google Apps Script (berakhiran /exec).
  // Kosongkan untuk MODE DEMO: jawaban hanya tersimpan di browser ini.
  SCRIPT_URL: 'https://script.google.com/macros/s/AKfycby3KHmfpzBLq5WHdflUbAXDzuEEiJhnqp8d2F36gzX8VD1dhjL33R_euDwu9fYgRMw/exec',

  JUDUL: 'Survei Kepuasan Pelanggan PT. Patra Supplies and Services',
  PELANGGAN: 'PT BUMA',
  LOKASI: 'Site PT BUMA Adaro',

  PEMBUKA: [
    'Suatu kebanggaan bagi kami dapat memberikan pelayanan jasa kepada {PELANGGAN} di {LOKASI}.',
    'Dalam upaya meningkatkan pelayanan yang kami berikan kepada pelanggan, kami mohon Bapak/Ibu agar meluangkan waktu untuk mengisi formulir survei berikut ini.',
    'Survei bersifat ANONIM – Bapak/Ibu tidak perlu menuliskan nama. Atas waktu dan perhatian yang diberikan, kami mengucapkan banyak terima kasih.'
  ],

  // Survei Kepuasan Catering memakai Google Form yang sudah berjalan (terpisah, anonim).
  LINK_SURVEI_CATERING: 'https://docs.google.com/forms/d/e/1FAIpQLSf32-gK47HTw3QUNj6lx6A3BSh9QCUKjYVhOttPdDwqDaniFw/viewform',
  // Dashboard/analisis Catering (Google Sheet hasil survei catering) – hanya bisa dibuka akun yang diberi akses.
  LINK_DASHBOARD_CATERING: 'https://docs.google.com/spreadsheets/d/1ppE4R2dDKCGqrLWF5baDm3XKEjOmol1-yE8Qc9ijgs0/edit',

  // Survei Laundry & Housekeeping khusus penghuni mess
  MESS: ['Diamond', 'Emerald', 'Kalimaya', 'Ruby', 'Topaz', 'Zamrud', 'Saphire'],

  SKALA: ['Tidak Memuaskan', 'Kurang Memuaskan', 'Cukup Memuaskan', 'Memuaskan', 'Sangat Memuaskan'],

  // Layanan & butir penilaian. "id" dipakai sebagai nama kolom di Google Sheet – jangan diubah setelah survei berjalan.
  LAYANAN: [
    {
      id: 'laundry', nama: 'Jasa Laundry', komentar: 'komentar_laundry',
      butir: [
        { id: 'laundry_kebersihan', nama: 'Kebersihan laundry' },
        { id: 'laundry_kerapian', nama: 'Kerapian laundry' },
        { id: 'laundry_waktu', nama: 'Ketepatan waktu pelayanan laundry' }
      ]
    },
    {
      id: 'housekeeping', nama: 'Jasa Housekeeping', komentar: 'komentar_housekeeping',
      butir: [
        { id: 'hk_kebersihan', nama: 'Kebersihan housekeeping' },
        { id: 'hk_kerapian', nama: 'Kerapian housekeeping' },
        { id: 'hk_waktu', nama: 'Ketepatan waktu housekeeping' },
        { id: 'hk_pelayanan', nama: 'Pelayanan housekeeping' }
      ]
    }
  ],

  // Batas analisis SWOT (skala 1–5)
  AMBANG_KUAT: 4.0,         // rata-rata ≥ 4,00 → Strength
  AMBANG_LEMAH: 3.5,        // rata-rata < 3,50 → Weakness (di antaranya → Opportunity)
  AMBANG_TIDAK_PUAS: 0.10   // ≥ 10% responden memberi nilai 1–2 → Threat
};
