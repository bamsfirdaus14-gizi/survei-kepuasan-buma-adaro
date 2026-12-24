/**
 * BACKEND SURVEI KEPUASAN PELANGGAN TERPADU – Google Apps Script
 * Catering + Laundry & Housekeeping (anonim). Menyimpan jawaban dari web
 * (GitHub Pages) ke sheet "Respon" dan mengirim data ke dashboard.
 *
 * PASANG: Ekstensi → Apps Script pada Google Sheet → tempel kode ini →
 * ganti DASHBOARD_KEY → jalankan siapkanSheet → Terapkan sebagai Aplikasi web
 * (Jalankan sebagai: Saya · Akses: Siapa saja). Setiap kode diubah:
 * Terapkan → Kelola deployment → Edit → Versi baru → Terapkan (URL tetap).
 */

// Kunci untuk membuka dashboard (ganti dengan kata sandi Anda sendiri)
const DASHBOARD_KEY = 'GANTI-KUNCI-INI';
const NAMA_SHEET = 'Respon';

// Urutan kolom – id HARUS sama dengan config.js
const KOLOM = [
  ['timestamp', 'Timestamp'],
  ['sumber', 'Sumber'],
  ['jenis', 'Jenis Survei'],
  ['mess', 'Mess / Tempat Tinggal'],
  ['posisi', 'Posisi / Jabatan'],
  ['layanan', 'Layanan Catering'],
  ['shift', 'Shift'],
  ['lama', 'Lama Menerima Layanan'],
  ['waktu_makan', 'Waktu Makan'],
  ['c_rasa', 'Kualitas Makanan – Rasa makanan'],
  ['c_aroma', 'Kualitas Makanan – Aroma dan penampilan makanan'],
  ['c_kematangan', 'Kualitas Makanan – Tingkat kematangan'],
  ['c_suhu', 'Kualitas Makanan – Suhu penyajian (panas/dingin sesuai)'],
  ['c_kesegaran', 'Kualitas Makanan – Kesegaran bahan makanan'],
  ['m_variasi', 'Menu dan Gizi – Variasi menu (tidak monoton)'],
  ['m_porsi', 'Menu dan Gizi – Kecukupan porsi untuk kebutuhan kerja'],
  ['m_gizi', 'Menu dan Gizi – Keseimbangan gizi (nasi, lauk, sayur, buah)'],
  ['m_sehat', 'Menu dan Gizi – Ketersediaan pilihan menu sehat'],
  ['m_selera', 'Menu dan Gizi – Kesesuaian menu dengan selera'],
  ['k_ruang', 'Kebersihan dan Keamanan Pangan – Kebersihan ruang makan'],
  ['k_alat', 'Kebersihan dan Keamanan Pangan – Kebersihan alat makan dan minum'],
  ['k_petugas', 'Kebersihan dan Keamanan Pangan – Kebersihan dan kerapian petugas (APD, celemek, penutup kepala)'],
  ['k_saji', 'Kebersihan dan Keamanan Pangan – Kebersihan area penyajian (prasmanan)'],
  ['p_ramah', 'Pelayanan – Keramahan dan kesopanan petugas'],
  ['p_cepat', 'Pelayanan – Kecepatan pelayanan'],
  ['p_jam', 'Pelayanan – Ketepatan jam makan'],
  ['p_tersedia', 'Pelayanan – Ketersediaan makanan hingga akhir jam makan'],
  ['p_keluhan', 'Pelayanan – Tanggapan terhadap keluhan/masukan'],
  ['pm_waktu', 'Pack Meal – Ketepatan waktu pengiriman ke lokasi kerja'],
  ['pm_kemasan', 'Pack Meal – Kondisi kemasan (rapat, tidak bocor)'],
  ['pm_kondisi', 'Pack Meal – Kondisi makanan saat diterima (tidak basi/tumpah)'],
  ['pm_isi', 'Pack Meal – Kelengkapan isi (nasi, lauk, sayur, buah, air)'],
  ['keseluruhan', 'Kepuasan Keseluruhan Catering'],
  ['tren', 'Tren 6 Bulan'],
  ['insiden', 'Insiden 1 Bulan'],
  ['c_positif', 'Kesan Positif Catering'],
  ['c_perbaiki', 'Perlu Diperbaiki (Catering)'],
  ['c_usulan', 'Usulan Catering'],
  ['c_keluhan', 'Keluhan/Kekhawatiran Catering'],
  ['sudah_isi_catering', 'Sudah Isi Survei Catering (jalur LH)'],
  ['l_tagging', 'Laundry – Tagging number jelas (SLA L3–4)'],
  ['l_sameday', 'Laundry – Same day service 24 jam (SLA L1–2)'],
  ['l_hilang', 'Laundry – Tidak hilang/tertukar (SLA L7–8)'],
  ['l_noda', 'Laundry – Bersih, tidak ada noda (SLA L6)'],
  ['l_utuh', 'Laundry – Pakaian utuh, tidak rusak (SLA L5)'],
  ['l_wangi', 'Laundry – Wangi bertahan lama'],
  ['l_sprei', 'Laundry – Sprei, sarung bantal & guling sesuai jadwal (SLA L9–14)'],
  ['l_selimut', 'Laundry – Keset & selimut sesuai jadwal (SLA L15–20)'],
  ['lp_ramah', 'Petugas Laundry – Ramah & sopan'],
  ['lp_etika', 'Petugas Laundry – Menjaga privasi & barang penghuni'],
  ['lp_jujur', 'Petugas Laundry – Barang tertinggal dikembalikan utuh'],
  ['lp_respon', 'Petugas Laundry – Cepat menanggapi keluhan'],
  ['masalah_laundry', 'Masalah Laundry (1 bulan)'],
  ['komentar_laundry', 'Komentar Laundry'],
  ['hk_lantai', 'Housekeeping – Lantai bersih, tidak licin/genangan (SLA HK1)'],
  ['hk_perabot', 'Housekeeping – Furniture & peralatan tidak berdebu (SLA HK2, HK5)'],
  ['hk_dinding', 'Housekeeping – Dinding, langit-langit, jendela bersih (SLA HK4)'],
  ['hk_toilet', 'Housekeeping – Toilet bersih, tidak becek/berbau (SLA HK11–12)'],
  ['hk_bak', 'Housekeeping – Bak air tanpa jentik (SLA HK13)'],
  ['hk_air', 'Housekeeping – Dispenser & galon air minum (SLA HK8–10)'],
  ['hk_sampah', 'Housekeeping – Sampah tidak menumpuk (SLA HK3)'],
  ['hk_halaman', 'Housekeeping – Lapangan & halaman rapi (SLA HK6–7)'],
  ['hk_perbaikan', 'Housekeeping – Kerusakan cepat diperbaiki (SLA HK14)'],
  ['hp_ramah', 'Petugas Housekeeping – Ramah & sopan'],
  ['hp_etika', 'Petugas Housekeeping – Menghormati privasi & barang penghuni'],
  ['hp_disiplin', 'Petugas Housekeeping – Sesuai jadwal & mudah dihubungi'],
  ['hp_respon', 'Petugas Housekeeping – Cepat menindaklanjuti keluhan'],
  ['hp_apd', 'Petugas Housekeeping – Seragam & APD'],
  ['masalah_housekeeping', 'Masalah Housekeeping (1 bulan)'],
  ['komentar_housekeeping', 'Komentar Housekeeping'],
  ['penting', 'Aspek Paling Penting']
];
const MESS = ['Diamond', 'Emerald', 'Kalimaya', 'Ruby', 'Topaz', 'Zamrud', 'Saphire'];
const JENIS = ['Catering + Laundry/HK', 'Catering', 'Laundry/HK'];
const ID_CATERING = ["c_rasa", "c_aroma", "c_kematangan", "c_suhu", "c_kesegaran", "m_variasi", "m_porsi", "m_gizi", "m_sehat", "m_selera", "k_ruang", "k_alat", "k_petugas", "k_saji", "p_ramah", "p_cepat", "p_jam", "p_tersedia", "p_keluhan", "pm_waktu", "pm_kemasan", "pm_kondisi", "pm_isi"];
const ID_LH = ["l_tagging", "l_sameday", "l_hilang", "l_noda", "l_utuh", "l_wangi", "l_sprei", "l_selimut", "lp_ramah", "lp_etika", "lp_jujur", "lp_respon", "hk_lantai", "hk_perabot", "hk_dinding", "hk_toilet", "hk_bak", "hk_air", "hk_sampah", "hk_halaman", "hk_perbaikan", "hp_ramah", "hp_etika", "hp_disiplin", "hp_respon", "hp_apd"];
// Butir sikap petugas boleh kosong
const ID_OPSIONAL = ["lp_ramah", "lp_etika", "lp_jujur", "lp_respon", "hp_ramah", "hp_etika", "hp_disiplin", "hp_respon", "hp_apd"];

function siapkanSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(NAMA_SHEET);
  if (!sh) sh = ss.insertSheet(NAMA_SHEET);
  if (sh.getLastRow() < 2) sh.insertRowsAfter(1, 1);
  // Susun ulang kolom berdasarkan id di baris 2 supaya data lama tidak bergeser saat butir berubah.
  const lamaLebar = Math.max(1, sh.getLastColumn()), nData = Math.max(0, sh.getLastRow() - 2);
  const idLama = sh.getRange(2, 1, 1, lamaLebar).getValues()[0].map(String);
  const data = nData ? sh.getRange(3, 1, nData, lamaLebar).getValues() : [];
  const idBaru = KOLOM.map(function (k) { return k[0]; });
  // kolom lama yang tidak dipakai lagi tapi berisi data → disimpan di belakang sebagai arsip
  const arsip = idLama.map(function (id, j) { return { id: id, j: j }; }).filter(function (x) {
    return x.id && idBaru.indexOf(x.id) < 0 && data.some(function (r) { return r[x.j] !== '' && r[x.j] !== null; });
  });
  const lebar = KOLOM.length + arsip.length;
  if (sh.getMaxColumns() < lebar) sh.insertColumnsAfter(sh.getMaxColumns(), lebar - sh.getMaxColumns());
  const judul = KOLOM.map(function (k) { return k[1]; }).concat(arsip.map(function (x) { return 'Arsip – ' + x.id; }));
  const ids = idBaru.concat(arsip.map(function (x) { return 'arsip_' + x.id; }));
  const susun = data.map(function (r) {
    return idBaru.map(function (id) { const j = idLama.indexOf(id); return j >= 0 ? r[j] : ''; }).concat(arsip.map(function (x) { return r[x.j]; }));
  });
  sh.getRange(1, 1, sh.getMaxRows(), sh.getMaxColumns()).clearContent();
  sh.getRange(1, 1, 2, lebar).setValues([judul, ids]);
  if (susun.length) sh.getRange(3, 1, susun.length, lebar).setValues(susun);
  sh.getRange(3, 1, Math.max(1, susun.length), 1).setNumberFormat('dd/mm/yyyy hh:mm:ss');
  sh.getRange(1, 1, 1, lebar).setFontWeight('bold').setBackground('#12355b').setFontColor('#ffffff').setWrap(true).setVerticalAlignment('middle');
  sh.setFrozenRows(1);
  sh.hideRows(2);
  Logger.log('✅ Sheet "' + NAMA_SHEET + '" siap (' + lebar + ' kolom, ' + susun.length + ' baris data dipertahankan' + (arsip.length ? ', ' + arsip.length + ' kolom arsip' : '') + ').');
}

function keluaran_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
function skor_(v) { const n = Number(v); return n >= 1 && n <= 5 && Math.round(n) === n ? n : null; }

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (d.website) return keluaran_({ ok: true }); // jebakan bot
    if (JENIS.indexOf(d.jenis) < 0) return keluaran_({ ok: false, pesan: 'Jenis survei tidak valid' });
    const adaCat = d.jenis !== 'Laundry/HK', adaLH = d.jenis !== 'Catering';
    if (adaLH && MESS.indexOf(String(d.mess)) < 0) return keluaran_({ ok: false, pesan: 'Mess tidak valid' });
    if (adaCat && MESS.concat(['Non-mess']).indexOf(String(d.mess)) < 0) return keluaran_({ ok: false, pesan: 'Tempat tinggal tidak valid' });
    if (adaCat && (!d.posisi || !skor_(d.keseluruhan) || !d.tren)) return keluaran_({ ok: false, pesan: 'Data catering belum lengkap' });
    if (!adaCat && ['Sudah', 'Belum'].indexOf(String(d.sudah_isi_catering)) < 0) return keluaran_({ ok: false, pesan: 'Pilihan survei catering tidak valid' });

    const baris = KOLOM.map(function (k) {
      const id = k[0], v = d[id];
      if (id === 'timestamp') return new Date();
      if (id === 'sumber') return 'Web';
      if (ID_CATERING.indexOf(id) >= 0) {
        if (!adaCat) return '';
        if (/^pm_/.test(id) && v === 'Tidak menerima') return 'Tidak menerima';
        const n = skor_(v); if (n === null) throw new Error('Nilai ' + id + ' harus 1–5'); return n;
      }
      if (ID_LH.indexOf(id) >= 0) {
        if (!adaLH) return '';
        if (ID_OPSIONAL.indexOf(id) >= 0 && (v === '' || v == null)) return '';
        const n = skor_(v); if (n === null) throw new Error('Nilai ' + id + ' harus 1–5'); return n;
      }
      if (id === 'keseluruhan') return adaCat ? skor_(v) : '';
      return String(v == null ? '' : v).slice(0, 1000).replace(/^[=+\-@]/, "'$&"); // cegah formula injection
    });
    const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(NAMA_SHEET);
    if (!sh) throw new Error('Sheet belum disiapkan – jalankan siapkanSheet');
    sh.appendRow(baris);
    return keluaran_({ ok: true });
  } catch (err) {
    return keluaran_({ ok: false, pesan: String(err.message || err) });
  } finally {
    try { lock.releaseLock(); } catch (e2) { /* abaikan */ }
  }
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.aksi !== 'data') return keluaran_({ ok: true, pesan: 'Backend survei aktif.' });
  if (p.kunci !== DASHBOARD_KEY) return keluaran_({ ok: false, pesan: 'Kunci dashboard salah.' });
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(NAMA_SHEET);
  if (!sh || sh.getLastRow() < 3) return keluaran_({ ok: true, data: [] });
  const nilai = sh.getRange(2, 1, sh.getLastRow() - 1, sh.getLastColumn()).getValues();
  const ids = nilai[0].map(String);
  const data = nilai.slice(1).filter(function (r) { return r[0] !== ''; }).map(function (r) {
    const o = {};
    ids.forEach(function (id, i) {
      if (!id) return;
      const v = r[i];
      o[id] = v instanceof Date ? v.toISOString() : (typeof v === 'string' ? v.replace(/^'/, '') : v);
    });
    return o;
  });
  return keluaran_({ ok: true, data: data });
}
