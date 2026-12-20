/**
 * BACKEND SURVEI KEPUASAN PELANGGAN – Google Apps Script
 * Menyimpan jawaban dari web (GitHub Pages) ke Google Sheet dan
 * mengirim data ke dashboard.
 *
 * CARA PASANG (sekali saja):
 * 1. Buat Google Sheet baru → menu Ekstensi → Apps Script.
 * 2. Hapus isi Code.gs, tempel seluruh kode ini, ganti DASHBOARD_KEY, simpan.
 * 3. Jalankan fungsi  siapkanSheet  sekali → izinkan akses.
 * 4. Klik Terapkan (Deploy) → Deployment baru → jenis: Aplikasi web
 *      - Jalankan sebagai : Saya
 *      - Yang memiliki akses : Siapa saja
 *    → Terapkan → salin URL yang berakhiran /exec ke config.js (SCRIPT_URL).
 * 5. Setiap kali kode ini diubah: Terapkan → Kelola deployment → Edit →
 *    Versi: Versi baru → Terapkan (URL tetap sama).
 */

// Kunci untuk membuka dashboard (ganti dengan kata sandi Anda sendiri)
const DASHBOARD_KEY = 'GANTI-KUNCI-INI';

const NAMA_SHEET = 'Respon';

// Urutan kolom – HARUS sama dengan "id" di config.js (survei anonim, tanpa nama)
const KOLOM = [
  ['timestamp', 'Timestamp'],
  ['mess_area', 'Mess'],
  ['lokasi_kerja', 'Lokasi Kerja'],
  ['sudah_isi_catering', 'Sudah Isi Survei Catering'],
  ['laundry_kebersihan', 'Laundry – Kebersihan'],
  ['laundry_kerapian', 'Laundry – Kerapian'],
  ['laundry_waktu', 'Laundry – Ketepatan waktu pelayanan'],
  ['komentar_laundry', 'Komentar Jasa Laundry'],
  ['hk_kebersihan', 'Housekeeping – Kebersihan'],
  ['hk_kerapian', 'Housekeeping – Kerapian'],
  ['hk_waktu', 'Housekeeping – Ketepatan waktu'],
  ['hk_pelayanan', 'Housekeeping – Pelayanan'],
  ['komentar_housekeeping', 'Komentar Jasa Housekeeping']
];
const MESS = ['Diamond', 'Emerald', 'Kalimaya', 'Ruby', 'Topaz', 'Zamrud', 'Saphire'];

function siapkanSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(NAMA_SHEET);
  if (!sh) sh = ss.insertSheet(NAMA_SHEET);
  if (sh.getLastRow() < 2) sh.insertRowsAfter(1, 1);
  // Baris 1 = judul kolom, baris 2 (tersembunyi) = id kolom yang dibaca dashboard
  const lebar = Math.max(sh.getLastColumn(), KOLOM.length);
  sh.getRange(1, 1, 2, lebar).clearContent();
  sh.getRange(1, 1, 2, KOLOM.length).setValues([KOLOM.map(function (k) { return k[1]; }), KOLOM.map(function (k) { return k[0]; })]);
  sh.getRange(1, 1, 1, lebar).setFontWeight('bold').setBackground('#12355b').setFontColor('#ffffff').setWrap(true);
  sh.setFrozenRows(1);
  sh.hideRows(2);
  Logger.log('✅ Sheet "' + NAMA_SHEET + '" siap (' + KOLOM.length + ' kolom).');
}

function keluaran_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (d.website) return keluaran_({ ok: true }); // jebakan bot

    if (MESS.indexOf(String(d.mess_area)) < 0) return keluaran_({ ok: false, pesan: 'Mess tidak valid' });
    if (['Sudah', 'Belum'].indexOf(String(d.sudah_isi_catering)) < 0) return keluaran_({ ok: false, pesan: 'Pilihan survei catering tidak valid' });
    const baris = KOLOM.map(function (k) {
      const id = k[0];
      if (id === 'timestamp') return new Date();
      const v = d[id];
      if (/^(laundry|hk)_/.test(id)) {
        const n = Number(v);
        if (!(n >= 1 && n <= 5)) throw new Error('Nilai ' + id + ' harus 1–5');
        return n;
      }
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
