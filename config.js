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
    'Atas waktu dan perhatian yang diberikan, kami mengucapkan banyak terima kasih.'
  ],

  // Pilihan Mess Area (ubah sesuai nama mess di lokasi).
  // Penghuni mess akan mengisi Catering + Laundry + Housekeeping; Out Camp hanya Catering.
  MESS: ['Diamond', 'Emerald', 'Kalimaya', 'Ruby', 'Topaz', 'Zamrud', 'Saphire'],
  LABEL_OUT_CAMP: 'Non-mess / Out Camp (tidak tinggal di mess)',

  SKALA: ['Tidak Memuaskan', 'Kurang Memuaskan', 'Cukup Memuaskan', 'Memuaskan', 'Sangat Memuaskan'],

  // Layanan & butir penilaian. "id" dipakai sebagai nama kolom di Google Sheet – jangan diubah setelah survei berjalan.
  LAYANAN: [
    {
      id: 'catering', nama: 'Pelayanan Jasa Catering', komentar: 'komentar_catering',
      butir: [
        { id: 'catering_rasa', nama: 'Rasa makanan' },
        { id: 'catering_variasi', nama: 'Variasi menu' },
        { id: 'catering_waktu', nama: 'Ketepatan waktu pengiriman makanan' },
        { id: 'catering_kualitas', nama: 'Kualitas makanan' },
        { id: 'catering_penampilan', nama: 'Penampilan makanan' }
      ]
    },
    {
      id: 'laundry', nama: 'Jasa Laundry', komentar: 'komentar_laundry', khususMess: true,
      butir: [
        { id: 'laundry_kebersihan', nama: 'Kebersihan laundry' },
        { id: 'laundry_kerapian', nama: 'Kerapian laundry' },
        { id: 'laundry_waktu', nama: 'Ketepatan waktu pelayanan laundry' }
      ]
    },
    {
      id: 'housekeeping', nama: 'Jasa Housekeeping', komentar: 'komentar_housekeeping', khususMess: true,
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
