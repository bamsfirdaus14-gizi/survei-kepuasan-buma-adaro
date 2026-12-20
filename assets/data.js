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
    const lokasi = ['Pit', 'Mainshop', 'Office T300', 'Hauling'];
    const mess = (C.MESS || []).concat(['-']);
    const komen = {
      komentar_catering: ['Menu kadang berulang', 'Rasa sudah enak', 'Tambah buah segar', ''],
      komentar_laundry: ['Baju kadang telat kembali', '', 'Sudah rapi'],
      komentar_housekeeping: ['Kamar bersih', '', 'Toilet perlu lebih sering dicek']
    };
    const arr = bacaDemo();
    const pola = { catering: [3, 4, 4, 5, 4], laundry: [3, 3, 4, 2, 4], housekeeping: [4, 5, 4, 5, 4] };
    for (let i = 0; i < n; i++) {
      const tgl = new Date(); tgl.setDate(tgl.getDate() - Math.floor(Math.random() * 75));
      const j = { timestamp: tgl.toISOString(), nama: 'Responden ' + (arr.length + 1),
                  mess_area: mess[i % mess.length], lokasi_kerja: lokasi[i % lokasi.length] };
      C.LAYANAN.forEach(function (l) {
        if (l.khususMess && j.mess_area === '-') {
          l.butir.forEach(function (b) { j[b.id] = ''; }); j[l.komentar] = ''; return;
        }
        l.butir.forEach(function (b, k) {
          const p = pola[l.id]; j[b.id] = Math.max(1, Math.min(5, p[(i + k) % p.length] + (Math.random() < .2 ? -1 : 0)));
        });
        const ks = komen[l.komentar]; j[l.komentar] = ks[(i + 1) % ks.length];
      });
      arr.push(j);
    }
    simpanDemo(arr);
  }

  window.DataSurvei = { kirim: kirim, ambil: ambil, modeDemo: modeDemo, isiContohDemo: isiContohDemo,
                        hapusDemo: function () { simpanDemo([]); } };
})();
