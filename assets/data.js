/* Penyimpanan & pengambilan jawaban (Apps Script atau mode demo di browser) */
(function () {
  const C = window.SURVEI;
  const KUNCI_DEMO = 'survei_patra_demo_v1';

  function modeDemo() { return !C.SCRIPT_URL; }

  function bacaDemo() {
    try { return JSON.parse(localStorage.getItem(KUNCI_DEMO) || '[]'); } catch (e) { return []; }
  }
  function simpanDemo(arr) {
    try { localStorage.setItem(KUNCI_DEMO, JSON.stringify(arr)); return true; } catch (e) { return false; }
  }

  async function kirim(jawaban) {
    if (modeDemo()) {
      const arr = bacaDemo();
      arr.push(Object.assign({ timestamp: new Date().toISOString() }, jawaban));
      simpanDemo(arr);
      return { ok: true, demo: true };
    }
    const body = JSON.stringify(Object.assign({ aksi: 'kirim' }, jawaban));
    try {
      // text/plain → tidak memicu preflight CORS di Apps Script
      const res = await fetch(C.SCRIPT_URL, { method: 'POST', body: body, headers: { 'Content-Type': 'text/plain;charset=utf-8' } });
      const hasil = await res.json();
      if (!hasil.ok) throw new Error(hasil.pesan || 'Gagal menyimpan');
      return hasil;
    } catch (e) {
      if (e instanceof TypeError) {
        // Beberapa jaringan memblokir pembacaan respons CORS; kirim ulang tanpa membaca respons.
        await fetch(C.SCRIPT_URL, { method: 'POST', body: body, mode: 'no-cors' });
        return { ok: true, tanpaKonfirmasi: true };
      }
      throw e;
    }
  }

  async function ambil(kunciDashboard) {
    if (modeDemo()) return bacaDemo();
    const url = C.SCRIPT_URL + '?aksi=data&kunci=' + encodeURIComponent(kunciDashboard || '');
    const res = await fetch(url);
    const hasil = await res.json();
    if (!hasil.ok) throw new Error(hasil.pesan || 'Gagal mengambil data');
    return hasil.data;
  }

  function isiContohDemo(n) {
    const arr = bacaDemo();
    const pilih = (a, i) => a[i % a.length];
    const acak = (base) => Math.max(1, Math.min(5, base + (Math.random() < .25 ? -1 : 0) + (Math.random() < .15 ? 1 : 0)));
    const dasar = { kualitas: 4, menu: 3, kebersihan: 4, pelayanan: 3, packmeal: 4, laundry: 3, housekeeping: 4 };
    const P = C.PROFIL;
    for (let i = 0; i < n; i++) {
      const tgl = new Date(); tgl.setDate(tgl.getDate() - Math.floor(Math.random() * 75));
      const jalurLH = i % 7 === 6;
      const mess = i % 4 === 3 ? 'Non-mess' : pilih(C.MESS, i);
      const j = { timestamp: tgl.toISOString(), sumber: 'Demo', mess: jalurLH && mess === 'Non-mess' ? C.MESS[0] : mess };
      const adaLH = jalurLH || j.mess !== 'Non-mess';
      j.jenis = jalurLH ? 'Laundry/HK' : (adaLH ? 'Catering + Laundry/HK' : 'Catering');
      const unitDinilai = [];
      if (!jalurLH) {
        j.posisi = pilih(P.posisi, i); j.layanan = pilih(P.layanan, i) + (i % 3 === 0 ? ', Pack meal di lokasi kerja' : '');
        j.shift = pilih(P.shift, i); j.lama = pilih(P.lama, i + 1); j.waktu_makan = 'Breakfast, Dinner';
        C.UNIT.filter((u) => u.grup === 'catering').forEach((u) => {
          const tanpa = u.opsional && j.layanan.indexOf('Pack meal') < 0;
          u.butir.forEach((b) => { j[b.id] = tanpa ? 'Tidak menerima' : acak(dasar[u.id]); });
          if (!tanpa) unitDinilai.push(u.nama);
        });
        j.keseluruhan = acak(4); j.tren = pilih(C.TREN, i); j.insiden = i % 5 === 0 ? 'Kehabisan menu atau porsi' : (i % 11 === 0 ? C.INSIDEN[0] : 'Tidak pernah');
        j.c_positif = pilih(['Rasa enak', 'Petugas ramah', 'Menu variatif'], i); j.c_perbaiki = pilih(['Buah sering habis', 'Menu berulang', 'Sambal terlalu berminyak'], i);
        j.c_usulan = i % 2 ? 'Tambah menu nusantara' : ''; j.c_keluhan = '';
      } else { j.sudah_isi_catering = i % 2 ? 'Sudah' : 'Belum'; }
      if (adaLH) C.UNIT.filter((u) => u.grup === 'lh').forEach((u) => {
        u.butir.forEach((b) => { j[b.id] = (b.wajib === false && i % 4 === 0) ? '' : acak(dasar[u.id]); });
        if (u.masalah) { const o = u.masalah.opsi; j[u.masalah.id] = i % 3 === 0 ? o[o.length - 1] : [o[i % (o.length - 1)], o[(i * 3 + 1) % (o.length - 1)]].filter((v, k, a) => a.indexOf(v) === k).join(', '); } j[u.komentar] = i % 3 ? '' : pilih(['Pakaian kadang telat kembali', 'Kamar bersih', 'Toilet perlu dicek lebih sering'], i);
        unitDinilai.push(u.nama);
      });
      j.penting = unitDinilai.filter((x, k) => (k + i) % 3 === 0).slice(0, 3).join(', ') || unitDinilai[0];
      arr.push(j);
    }
    simpanDemo(arr);
  }

  window.DataSurvei = { kirim: kirim, ambil: ambil, modeDemo: modeDemo, isiContohDemo: isiContohDemo,
                        hapusDemo: function () { simpanDemo([]); } };
})();
