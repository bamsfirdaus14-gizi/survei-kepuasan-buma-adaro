# Survei Kepuasan Pelanggan Terpadu – PT. Patra Supplies and Services

Aplikasi web survei kepuasan pelanggan **anonim** untuk **PT BUMA – Site PT BUMA Adaro**. Satu survei mencakup **Catering** dan **Laundry & Housekeeping** (penghuni mess), lengkap dengan analisis **SWOT, BCG Matrix, Balanced Scorecard, dan Integrasi Strategi**.

| Halaman | Isi |
|---|---|
| `index.html` | Menu pilihan survei dan formulir bertahap (ramah HP) |
| `dashboard.html` | Dashboard bertab dengan menu gelembung (bubble): Ringkasan, **Rekap & Visualisasi** (sub-menu Data Umum, Data Catering, Data HKL: kartu KPI, tabel + grafik, tren, heatmap, waterfall, bubble, Likert, radar, treemap usulan menu / topik masukan / peta butir; warna KPI seragam hijau-oranye-merah), **Resume** (laporan naratif 12 bagian, salin / unduh Word / cetak PDF), Catering, Laundry & Housekeeping, SWOT, BCG, BSC, Integrasi, Data, plus ekspor CSV dan cetak laporan lengkap |

## Alur survei

1. **Halaman awal**, pilih salah satu:
   - **Survei Kepuasan Catering** (semua karyawan): Data responden → Penilaian catering (23 butir) → Penilaian umum → Saran → *(penghuni mess)* **Laundry & Housekeeping** → Prioritas → Kirim.
   - **Survei Laundry & Housekeeping saja** (penghuni mess, misalnya yang sudah mengisi catering sebelumnya).
2. Mess: Diamond, Emerald, Kalimaya, Ruby, Topaz, Zamrud, Saphire, atau Non-mess / Out Camp.
3. Tautan langsung: `?survei=catering` atau `?survei=lh`.

Satu kiriman tersimpan sebagai satu baris di Google Sheet (sheet **Respon**). Kolom bagian yang tidak diisi dibiarkan kosong.

## Analisis (dashboard)

- **Unit layanan**: Kualitas Makanan, Menu dan Gizi, Kebersihan dan Keamanan Pangan, Pelayanan, Pack Meal, Laundry, Housekeeping.
- **SWOT per butir**:
  - Strength: skor ≥ 4,00.
  - Opportunity: skor 3,50–3,99.
  - Weakness: skor < 3,50.
  - Threat: butir kritis (keamanan pangan/higiene) dengan skor < 4,00 atau ≥ 10% responden tidak puas, insiden ≥ 5%, atau ≥ 20% responden menilai lebih buruk.
- **BCG Matrix**: sumbu X = skor kepuasan unit (batas 4,00), sumbu Y = % responden yang menganggap unit penting (batas = rata-rata).
- **Balanced Scorecard**: 4 perspektif dengan KPI dari survei. KPI di luar survei (food cost, food waste, uji lab, pelatihan) diisi di `config.js` → `BSC_MANUAL`.
- **Integrasi**: skor prioritas per unit dihitung dari SWOT + BCG + BSC, menghasilkan Prioritas 1/2/3 atau Pertahankan, lengkap dengan target waktu dan tindakan.
- Data lama dari Google Form catering (23 jawaban, 11–17 Des 2026) sudah diimpor dengan sumber **"Google Form (impor)"**.

## Struktur

```
index.html, dashboard.html, config.js   ← config.js = semua pertanyaan, opsi, ambang, target
assets/analisis.js                      ← mesin analisis (SWOT/BCG/BSC/Integrasi)
assets/data.js                          ← kirim/ambil data (Apps Script atau mode demo)
assets/style.css, assets/chart.umd.min.js
apps-script/Code.gs                     ← backend; tempel di Apps Script milik Google Sheet
```

## Pemasangan ulang / perubahan

- **Ubah pertanyaan atau opsi**: edit `config.js`. Jika `id` butir berubah, ubah juga `KOLOM` di `Code.gs` dan jalankan `siapkanSheet`.
- **Backend**: tempel `apps-script/Code.gs` di Apps Script, ganti `DASHBOARD_KEY`, lalu pilih **Terapkan → Kelola deployment → Edit → Versi baru**. URL-nya tetap sama.
- **Mode demo**: kosongkan `SCRIPT_URL` di `config.js`. Data hanya tersimpan di browser, dan dashboard menyediakan tombol "Tambah 40 data contoh".

## Butir Laundry & Housekeeping = poin SLA BUMA

Butir penilaian laundry (6 skala + 4 petugas opsional + centang masalah) dan housekeeping (5 skala + 5 petugas opsional + centang masalah) mengikuti poin **Form Inspeksi SLA Laundry Mess & Housekeeping** PT BUMA (kode SLA tampil di dashboard).
Hasil inspeksi bulanan diisi di `config.js` → `SLA_INSPEKSI` dan `BSC_MANUAL` (Kepatuhan SLA), lalu dibandingkan dengan persepsi penghuni di *Rekap & Visualisasi → Data HKL*.
Jika butir diubah, jalankan `siapkanSheet` di Apps Script: kolom disusun ulang berdasarkan id sehingga data lama tidak bergeser.

## Aplikasi HP (PWA) – khusus dashboard

Dashboard (`dashboard.html`) bisa dipasang di layar utama HP: tombol **Pasang aplikasi**, atau menu Chrome → *Instal aplikasi* / Safari → *Bagikan → Tambahkan ke Layar Utama*. Formulir survei tetap halaman web biasa.
File: `manifest-dashboard.webmanifest`, `sw.js` (scope `dashboard.html`), `assets/pwa.js`, `assets/ikon/`. Jika mengubah daftar file inti, naikkan nama `CACHE` di `sw.js`.

**Setiap rilis:** naikkan nomor `?v=` pada tautan `config.js`, `assets/*.js` dan `assets/*.css` di `index.html` dan `dashboard.html`, supaya browser tidak memakai file lama dari cache.

## SWOT, BCG, BSC & Integrasi per kelompok

Keempat halaman analisis punya pilihan **Catering | HKL** dan dihitung terpisah (`Analisis.hitung(rows, C, { grup: 'catering' | 'lh' })`): hanya unit, data responden, dan KPI BSC kelompok itu. KPI `BSC_MANUAL` tanpa `asp` dihitung ke Catering; yang ber-`asp` Laundry/Housekeeping ke HKL. Cetak laporan mencetak kedua kelompok.
