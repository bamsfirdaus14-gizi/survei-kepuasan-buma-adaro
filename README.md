# Survei Kepuasan Pelanggan – PT. Patra Supplies and Services

Aplikasi web survei kepuasan pelanggan untuk **PT BUMA – Site PT BUMA Adaro**. Survei bersifat **anonim**.

| Survei | Untuk | Tempat |
|---|---|---|
| Kepuasan **Catering** | Semua karyawan (prasmanan & pack meal) | Google Form yang sudah berjalan, beserta analisis SWOT/BCG/BSC di Google Sheet-nya |
| **Laundry & Housekeeping** | Penghuni mess: Diamond, Emerald, Kalimaya, Ruby, Topaz, Zamrud, Saphire | Aplikasi web ini |

Halaman awal menampilkan **menu pilihan survei**, jadi kedua survei bisa diisi terpisah. Form Laundry & Housekeeping menanyakan "Sudah mengisi survei catering?". Kalau jawabannya belum, responden diberi tautan ke survei catering.

**Tautan khusus**
- `…/?dari=catering` → langsung ke form Laundry & Housekeeping dengan "Sudah" terpilih. Tautan ini dipasang di pesan konfirmasi Google Form catering.
- `…/?survei=mess` → langsung ke form Laundry & Housekeeping.

| Halaman | Isi |
|---|---|
| `index.html` | Menu survei + formulir Laundry & Housekeeping (ramah HP) |
| `dashboard.html` | Dashboard Laundry & Housekeeping: Indeks Kepuasan, grafik, SWOT, resume, rekap per mess, komentar, ekspor CSV, cetak PDF |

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

Daftar mess (`MESS`), tautan survei catering (`LINK_SURVEI_CATERING`), dan tautan dashboard catering (`LINK_DASHBOARD_CATERING`) juga diatur di file ini. Daftar mess juga ada di `apps-script/Code.gs`, jadi ubah di kedua tempat.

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
