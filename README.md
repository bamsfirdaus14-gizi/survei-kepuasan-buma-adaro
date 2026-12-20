# Survei Kepuasan Pelanggan – PT. Patra Supplies and Services

Aplikasi web survei kepuasan layanan **Catering, Laundry, dan Housekeeping** untuk PT BUMA di Site PT BUMA Adaro (mess Diamond, Emerald, Kalimaya, Ruby, Topaz, Zamrud, Saphire). Halaman web dihosting gratis di **GitHub Pages**, dan jawaban disimpan ke **Google Sheet** lewat Google Apps Script.

| Halaman | Isi |
|---|---|
| `index.html` | Formulir survei untuk responden (ramah HP) |
| `dashboard.html` | Dashboard: Indeks Kepuasan, grafik, SWOT, resume, komentar, ekspor CSV, cetak PDF |

```
survei-patra/
├── index.html          ← formulir survei
├── dashboard.html      ← dashboard hasil
├── config.js           ← SATU-SATUNYA file yang perlu diubah
├── assets/             ← tampilan, penyimpanan data, Chart.js
└── apps-script/Code.gs ← backend (ditempel ke Google Apps Script, bukan GitHub)
```

## Langkah 1 – Siapkan Google Sheet (penyimpanan jawaban)

1. Buat **Google Sheet baru**, beri nama misalnya *Respon Survei Kepuasan BUMA Adaro*.
2. Menu **Ekstensi → Apps Script**. Hapus isi `Code.gs`, lalu tempel isi file `apps-script/Code.gs`.
3. Ganti `const DASHBOARD_KEY = 'GANTI-KUNCI-INI';` dengan kata sandi dashboard Anda, lalu **Simpan**.
4. Pilih fungsi **siapkanSheet**, klik ▶ **Jalankan**, dan izinkan akses.
5. Klik **Terapkan → Deployment baru**. Pada ikon roda gigi pilih **Aplikasi web**, lalu atur:
   - Jalankan sebagai: **Saya**
   - Yang memiliki akses: **Siapa saja**
6. Klik **Terapkan**, lalu salin **URL aplikasi web** (berakhiran `/exec`).

## Langkah 2 – Isi `config.js`

```js
SCRIPT_URL: 'https://script.google.com/macros/s/XXXX/exec',
```

Judul, nama pelanggan, lokasi, dan butir penilaian juga diatur di file ini.

**Daftar mess** diatur di bagian `MESS` (sudah diisi: Diamond, Emerald, Kalimaya, Ruby, Topaz, Zamrud, Saphire).

Alur pengisian formulir:
- Responden **memilih Mess Area terlebih dahulu**.
- **Penghuni mess** menilai Catering, Laundry, dan Housekeeping (12 butir).
- **Non-mess / Out Camp** hanya menilai Catering (5 butir); bagian Laundry dan Housekeeping disembunyikan.
- Di dashboard, rata-rata Laundry dan Housekeeping dihitung hanya dari penghuni mess.

## Langkah 3 – Upload ke GitHub dan aktifkan GitHub Pages

1. Login ke github.com, lalu klik **New repository**. Beri nama misalnya `survei-kepuasan-buma-adaro`, pilih **Public**, lalu klik **Create repository**.
2. Klik **uploading an existing file**, lalu seret **semua isi** folder ini (`index.html`, `dashboard.html`, `config.js`, folder `assets`) dan klik **Commit changes**. Folder `apps-script` tidak wajib di-upload.
3. Buka **Settings → Pages**. Pada *Source* pilih **Deploy from a branch**, branch **main**, folder **/(root)**, lalu klik **Save**.
4. Tunggu 1–2 menit. Link aplikasi akan muncul:
   - Formulir: `https://NAMA-AKUN.github.io/survei-kepuasan-buma-adaro/`
   - Dashboard: `https://NAMA-AKUN.github.io/survei-kepuasan-buma-adaro/dashboard.html`

Bagikan **link formulir** ke responden (bisa dijadikan QR code). Link dashboard cukup untuk tim internal; dashboard meminta **kunci** sebelum data ditampilkan.

## Mode demo

Selama `SCRIPT_URL` masih kosong, aplikasi berjalan dalam **mode demo**: jawaban hanya tersimpan di browser yang dipakai. Di dashboard ada tombol **Tambah 30 data contoh** untuk melihat tampilan. Mode ini cocok untuk mencoba sebelum Langkah 1.

## Analisis di dashboard

- **Indeks Kepuasan** = rata-rata seluruh penilaian ÷ 5 × 100%. Kategorinya: ≥ 81% Sangat Puas, 66–80% Puas, 51–65% Cukup Puas, 35–50% Kurang Puas, < 35% Tidak Puas.
- **SWOT per butir**: Strength jika rata-rata ≥ 4,00; Opportunity jika 3,50–3,99; Weakness jika < 3,50; Threat jika ≥ 10% responden memberi nilai 1–2. Batas ini bisa diubah di `config.js`.
- **Filter** tersedia untuk periode (bulan), lokasi kerja, dan mess area. **Tren bulanan** muncul otomatis begitu data mencakup lebih dari satu bulan.

## Catatan

- Kalau `Code.gs` diubah, terapkan ulang lewat **Terapkan → Kelola deployment → Edit → Versi baru**. URL-nya tetap sama.
- Jangan ubah `id` butir di `config.js` setelah survei berjalan, karena `id` dipakai sebagai nama kolom.
- Data jawaban (termasuk nama responden) tersimpan di Google Sheet milik Anda, bukan di GitHub.
