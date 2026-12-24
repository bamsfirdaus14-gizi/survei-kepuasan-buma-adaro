/* =====================================================================
   MESIN ANALISIS – Statistik, SWOT, BCG, Balanced Scorecard, Integrasi
   Murni perhitungan (tanpa DOM) → dipakai dashboard.html.
   ===================================================================== */
(function (root) {
  const rata = (v) => v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
  const angka = (v) => { const n = Number(v); return n >= 1 && n <= 5 ? n : null; };
  const singkat = (x) => String(x || '').trim().replace(/\s*\([^()]*\)\s*$/, '');
  const pecah = (v) => String(v || '').split(/,\s*(?![^()]*\))/).map((x) => x.trim()).filter(Boolean);

  function normal(r, C) {
    const o = Object.assign({}, r);
    o._t = r.timestamp ? new Date(r.timestamp) : null;
    if (o._t && isNaN(o._t)) o._t = null;
    o._bulan = o._t ? o._t.getFullYear() + '-' + String(o._t.getMonth() + 1).padStart(2, '0') : '';
    C.UNIT.forEach((u) => u.butir.forEach((b) => { o[b.id] = angka(r[b.id]); }));
    o.keseluruhan = angka(r.keseluruhan);
    ['mess', 'jenis', 'sumber', 'posisi', 'layanan', 'shift', 'lama', 'waktu_makan', 'tren', 'insiden', 'penting', 'sudah_isi_catering']
      .forEach((k) => { o[k] = String(r[k] == null ? '' : r[k]).trim(); });
    o._cat = C.UNIT.some((u) => u.grup === 'catering' && u.butir.some((b) => o[b.id] != null)) || o.keseluruhan != null;
    o._lh = C.UNIT.some((u) => u.grup === 'lh' && u.butir.some((b) => o[b.id] != null));
    return o;
  }

  function kategoriIndeks(i) {
    return i == null ? '–' : i >= 81 ? 'Sangat Puas' : i >= 66 ? 'Puas' : i >= 51 ? 'Cukup Puas' : i >= 35 ? 'Kurang Puas' : 'Tidak Puas';
  }

  function capaian(arah, target, aktual) {
    if (aktual === null || aktual === undefined || isNaN(aktual)) return null;
    if (arah === 'Turun') return aktual <= target ? 1 : (aktual > 0 ? target / aktual : 1);
    if (target <= 0) return aktual >= target ? 1 : Math.max(0, 1 + (aktual - target) / 100);
    return Math.min(1, aktual / target);
  }

  // opsi.grup = 'catering' | 'lh' → analisis khusus satu kelompok layanan (unit, data, dan KPI BSC kelompok itu saja)
  function hitung(rowsAsli, C, opsi) {
    const Cpenuh = C, grup = opsi && opsi.grup;
    const rows0 = rowsAsli.map((r) => r._normal ? r : Object.assign(normal(r, Cpenuh), { _normal: true }));
    if (grup) C = Object.assign({}, C, { UNIT: C.UNIT.filter((u) => u.grup === grup) });
    const rows = grup ? rows0.filter((r) => grup === 'catering' ? r._cat : r._lh) : rows0;
    const rCat = rows.filter((r) => r._cat), rLH = rows.filter((r) => r._lh);
    const K = C.AMBANG_KUAT, L = C.AMBANG_LEMAH;

    // ---------- Butir & unit ----------
    const items = [], units = [];
    C.UNIT.forEach((u) => {
      const basis = u.grup === 'catering' ? rCat : rLH;
      const ms = [], semuaNilai = [];
      u.butir.forEach((b) => {
        const v = basis.map((r) => r[b.id]).filter((x) => x != null);
        if (!v.length) { items.push({ id: b.id, nama: b.nama, unit: u.nama, grup: u.grup, kritis: !!b.kritis, sla: b.sla || '', n: 0, mean: null, kat: null }); return; }
        const mean = rata(v), puas = v.filter((x) => x >= 4).length / v.length, tdk = v.filter((x) => x <= 2).length / v.length;
        let kat;
        if (b.kritis && (mean < K || tdk >= C.AMBANG_TIDAK_PUAS)) kat = 'T';
        else if (mean >= K) kat = 'S'; else if (mean < L) kat = 'W'; else kat = 'O';
        items.push({ id: b.id, nama: b.nama, unit: u.nama, grup: u.grup, kritis: !!b.kritis, sla: b.sla || '', n: v.length, mean: mean, puas: puas, tdk: tdk, kat: kat });
        ms.push(mean); semuaNilai.push.apply(semuaNilai, v);
      });
      const nRated = basis.filter((r) => u.butir.some((b) => r[b.id] != null)).length;
      const dipilih = basis.filter((r) => pecah(r.penting).indexOf(u.nama) >= 0).length;
      const its = items.filter((i) => i.unit === u.nama && i.mean != null);
      units.push({ id: u.id, nama: u.nama, grup: u.grup, mean: rata(ms), nRated: nRated,
        pPenting: basis.length ? dipilih / basis.length : 0,
        puas: semuaNilai.length ? semuaNilai.filter((x) => x >= 4).length / semuaNilai.length : null,
        tdk: rata(its.map((i) => i.tdk)) || 0, nilai: semuaNilai,
        swot: { S: its.filter((i) => i.kat === 'S').length, W: its.filter((i) => i.kat === 'W').length, O: its.filter((i) => i.kat === 'O').length, T: its.filter((i) => i.kat === 'T').length } });
    });
    const unit = (nama) => units.filter((u) => u.nama === nama)[0];
    const item = (id) => items.filter((i) => i.id === id)[0];

    // ---------- Catering: penilaian umum ----------
    const vK = rCat.map((r) => r.keseluruhan).filter((x) => x != null);
    const meanK = rata(vK);
    const indeksCat = meanK == null ? null : meanK / 5 * 100;
    const nTren = rCat.filter((r) => r.tren).length;
    const tren = {}; C.TREN.forEach((t) => { tren[t] = rCat.filter((r) => r.tren === t).length; });
    const pBaik = nTren ? tren[C.TREN[0]] / nTren : 0, pBuruk = nTren ? tren[C.TREN[2]] / nTren : 0;
    const nIns = rCat.filter((r) => r.insiden).length;
    const insiden = {}; C.INSIDEN.forEach((t) => { insiden[t] = rCat.filter((r) => r.insiden.indexOf(t) >= 0).length; });
    const nPangan = rCat.filter((r) => C.INSIDEN.slice(0, C.INSIDEN_PANGAN).some((t) => r.insiden.indexOf(t) >= 0)).length;
    const pPangan = nIns ? nPangan / nIns : 0;
    const pHabis = nIns ? insiden[C.INSIDEN[4]] / nIns : 0;

    // ---------- Laundry & HK ----------
    const nilaiLH = []; units.filter((u) => u.grup === 'lh').forEach((u) => nilaiLH.push.apply(nilaiLH, u.nilai));
    const indeksLH = nilaiLH.length ? rata(nilaiLH) / 5 * 100 : null;
    const nLHonly = rows.filter((r) => r.jenis === 'Laundry/HK');
    const pSudahCatering = nLHonly.length ? nLHonly.filter((r) => r.sudah_isi_catering === 'Sudah').length / nLHonly.length : null;

    // ---------- BCG ----------
    const uAda = units.filter((u) => u.mean != null);
    const cutX = K, cutY = rata(uAda.map((u) => u.pPenting)) || 0;
    const bcg = uAda.map((u) => {
      const tx = u.mean >= cutX, ty = u.pPenting >= cutY;
      return { nama: u.nama, grup: u.grup, x: u.mean, y: u.pPenting, tdk: u.tdk, n: u.nRated,
               kuad: tx && ty ? 'Star' : !tx && ty ? 'Question Mark' : tx ? 'Cash Cow' : 'Dog' };
    });

    // ---------- Balanced Scorecard ----------
    const T = C.TARGET, mean = (x) => x ? x.mean : null;
    const kpi = [
      ['Keuangan', 'Skor kecukupan porsi (nilai layanan)', 'Survei', 'skor', 'Naik', T.skor, mean(item('m_porsi')), 'Menu dan Gizi'],
      ['Keuangan', 'Responden mengalami kehabisan menu/porsi', 'Survei', '%', 'Turun', T.kehabisan, nIns ? pHabis * 100 : null, 'Pelayanan'],
      ['Keuangan', 'Skor pakaian utuh, tidak rusak (risiko ganti rugi, SLA L5)', 'Survei', 'skor', 'Naik', T.skor, mean(item('l_utuh')), 'Laundry'],
      ['Pelanggan', 'Indeks Kepuasan Catering', 'Survei', '%', 'Naik', T.indeks, indeksCat, '(Catering)'],
      ['Pelanggan', 'Responden puas/sangat puas terhadap catering', 'Survei', '%', 'Naik', T.puas, vK.length ? 100 * vK.filter((x) => x >= 4).length / vK.length : null, '(Catering)'],
      ['Pelanggan', 'Net tren catering (lebih baik − lebih buruk)', 'Survei', '%', 'Naik', T.netTren, nTren ? 100 * (pBaik - pBuruk) : null, '(Catering)'],
      ['Pelanggan', 'Indeks Kepuasan Laundry', 'Survei', '%', 'Naik', T.indeks, unit('Laundry') && unit('Laundry').mean ? unit('Laundry').mean / 5 * 100 : null, 'Laundry'],
      ['Pelanggan', 'Indeks Kepuasan Housekeeping', 'Survei', '%', 'Naik', T.indeks, unit('Housekeeping') && unit('Housekeeping').mean ? unit('Housekeeping').mean / 5 * 100 : null, 'Housekeeping'],
      ['Proses Bisnis Internal', 'Skor Kualitas Makanan', 'Survei', 'skor', 'Naik', T.skor, mean(unit('Kualitas Makanan')), 'Kualitas Makanan'],
      ['Proses Bisnis Internal', 'Skor Kebersihan dan Keamanan Pangan', 'Survei', 'skor', 'Naik', T.skor, mean(unit('Kebersihan dan Keamanan Pangan')), 'Kebersihan dan Keamanan Pangan'],
      ['Proses Bisnis Internal', 'Responden mengalami insiden keamanan pangan', 'Survei', '%', 'Turun', T.insiden, nIns ? pPangan * 100 : null, 'Kebersihan dan Keamanan Pangan'],
      ['Proses Bisnis Internal', 'Skor ketepatan jam makan', 'Survei', 'skor', 'Naik', T.skor, mean(item('p_jam')), 'Pelayanan'],
      ['Proses Bisnis Internal', 'Skor kondisi pack meal saat diterima', 'Survei', 'skor', 'Naik', T.skor, mean(item('pm_kondisi')), 'Pack Meal'],
      ['Proses Bisnis Internal', 'Skor same day service laundry (SLA L1–2)', 'Survei', 'skor', 'Naik', T.skor, mean(item('l_sameday')), 'Laundry'],
      ['Proses Bisnis Internal', 'Skor pakaian tidak hilang/tertukar (SLA L7–8)', 'Survei', 'skor', 'Naik', T.skor, mean(item('l_hilang')), 'Laundry'],
      ['Proses Bisnis Internal', 'Skor kebersihan toilet (SLA HK11–12)', 'Survei', 'skor', 'Naik', T.skor, mean(item('hk_toilet')), 'Housekeeping'],
      ['Proses Bisnis Internal', 'Skor air minum & dispenser (SLA HK8–10)', 'Survei', 'skor', 'Naik', T.skor, mean(item('hk_air')), 'Housekeeping'],
      ['Pembelajaran & Pertumbuhan', 'Skor keramahan dan kesopanan petugas catering', 'Survei', 'skor', 'Naik', T.skor, mean(item('p_ramah')), 'Pelayanan'],
      ['Pembelajaran & Pertumbuhan', 'Skor kebersihan & APD petugas catering', 'Survei', 'skor', 'Naik', T.skor, mean(item('k_petugas')), 'Kebersihan dan Keamanan Pangan'],
      ['Pembelajaran & Pertumbuhan', 'Skor tanggapan terhadap keluhan', 'Survei', 'skor', 'Naik', T.skor, mean(item('p_keluhan')), 'Pelayanan'],
      ['Pembelajaran & Pertumbuhan', 'Skor sikap & kinerja petugas laundry', 'Survei', 'skor', 'Naik', T.skor, rata(['lp_ramah', 'lp_etika', 'lp_jujur', 'lp_respon'].map((id) => mean(item(id))).filter((v) => v != null)), 'Laundry'],
      ['Pembelajaran & Pertumbuhan', 'Skor sikap & kinerja petugas housekeeping', 'Survei', 'skor', 'Naik', T.skor, rata(['hp_ramah', 'hp_etika', 'hp_disiplin', 'hp_respon', 'hp_apd'].map((id) => mean(item(id))).filter((v) => v != null)), 'Housekeeping']
    ].concat((C.BSC_MANUAL || []).map((m) => [m.p, m.kpi, 'Input manual (config.js)', m.sat, m.arah, m.target, m.aktual == null ? null : Number(m.aktual), m.asp || '(Umum)']));
    const PERSPEKTIF = ['Keuangan', 'Pelanggan', 'Proses Bisnis Internal', 'Pembelajaran & Pertumbuhan'];
    const grupAsp = (asp) => asp === '(Catering)' || asp === '(Umum)' ? 'catering' : ((Cpenuh.UNIT.filter((u) => u.nama === asp)[0] || {}).grup || 'catering');
    const bscBaris = kpi.map((k) => ({ p: k[0], kpi: k[1], src: k[2], sat: k[3], arah: k[4], target: k[5], aktual: k[6], asp: k[7], grup: grupAsp(k[7]), c: capaian(k[4], k[5], k[6]) }))
      .filter((b) => !grup || b.grup === grup)
      .sort((a, b) => PERSPEKTIF.indexOf(a.p) - PERSPEKTIF.indexOf(b.p));
    const bscRing = PERSPEKTIF.map((p) => {
      const b = bscBaris.filter((x) => x.p === p && x.c !== null);
      return { p: p, skor: rata(b.map((x) => x.c)), capai: b.filter((x) => x.c >= 1).length, nData: b.length, total: bscBaris.filter((x) => x.p === p).length };
    });
    const bscTotal = rata(bscRing.filter((r) => r.skor !== null).map((r) => r.skor));
    const statusKPI = (c) => c === null ? 'Belum ada data' : c >= 1 ? 'Tercapai' : c >= 0.9 ? 'Mendekati' : 'Belum tercapai';
    const katSkor = (s) => s === null || s === undefined ? 'Belum ada data' : s >= 0.9 ? 'Baik' : s >= 0.75 ? 'Cukup' : 'Perlu perbaikan';

    // ---------- SWOT tambahan (non-butir) ----------
    const ekstra = { catering: { S: [], W: [], O: [], T: [] }, lh: { S: [], W: [], O: [], T: [] } };
    if (nTren && pBaik >= 0.5) ekstra.catering.S.push(Math.round(pBaik * 100) + '% responden menilai catering LEBIH BAIK dibanding 6 bulan lalu');
    if (nTren && pBuruk >= C.AMBANG_MEMBURUK) ekstra.catering.T.push(Math.round(pBuruk * 100) + '% responden menilai catering LEBIH BURUK dibanding 6 bulan lalu');
    C.INSIDEN.slice(0, -1).forEach((t) => {
      const p = nIns ? insiden[t] / nIns : 0;
      if (p >= C.AMBANG_INSIDEN) ekstra.catering.T.push(Math.round(p * 100) + '% responden mengalami: ' + t);
    });
    // Masalah laundry/housekeeping (checkbox): hitung per pilihan; ≥ ambang insiden → Threat
    const masalah = {};
    C.UNIT.filter((u) => u.masalah).forEach((u) => {
      const isi = rows.map((r) => String(r[u.masalah.id] || '')).filter((v) => v.trim());
      const hitung = {}; u.masalah.opsi.forEach((o) => { hitung[o] = isi.filter((v) => v.indexOf(o) >= 0).length; });
      const tinggi = u.masalah.opsi.slice(0, -1).filter((o) => isi.length && hitung[o] / isi.length >= C.AMBANG_INSIDEN);
      masalah[u.nama] = { id: u.masalah.id, opsi: u.masalah.opsi, n: isi.length, hitung: hitung, tinggi: tinggi };
      tinggi.forEach((o) => ekstra[u.grup].T.push(Math.round(hitung[o] / isi.length * 100) + '% penghuni mengalami: ' + o.toLowerCase() + ' (' + u.nama + ')'));
    });
    units.filter((u) => u.mean != null).sort((a, b) => b.pPenting - a.pPenting).slice(0, 2).forEach((u) => {
      ekstra[u.grup].O.push('"' + u.nama + '" dianggap penting oleh ' + Math.round(u.pPenting * 100) + '% responden → fokus program peningkatan');
    });
    const komentar = (k) => rows.map((r) => ({ t: String(r[k] || '').trim(), r: r })).filter((x) => x.t.length > 2 && !/^(-|tidak ada|gk ada|ga ada)\.?$/i.test(x.t));

    // ---------- Integrasi ----------
    const integrasi = units.filter((u) => u.mean != null).map((u) => {
      const b = bcg.filter((x) => x.nama === u.nama)[0];
      const kk = bscBaris.filter((x) => x.asp === u.nama && x.c !== null);
      const merah = kk.filter((x) => x.c < 0.9).length, kuning = kk.filter((x) => x.c >= 0.9 && x.c < 1).length;
      let skor = 0; const alasan = [];
      let nT = u.swot.T;
      if (u.nama === 'Kebersihan dan Keamanan Pangan' && nIns && pPangan >= C.AMBANG_INSIDEN) { nT++; alasan.push('insiden pangan ' + Math.round(pPangan * 100) + '%'); }
      if (u.nama === 'Pelayanan' && nIns && pHabis >= C.AMBANG_INSIDEN) { nT++; alasan.push('kehabisan menu/porsi ' + Math.round(pHabis * 100) + '%'); }
      const ms = masalah[u.nama];
      if (ms && ms.tinggi.length) { nT++; alasan.push('masalah ≥ ' + Math.round(C.AMBANG_INSIDEN * 100) + '%: ' + ms.tinggi.map((o) => o.toLowerCase()).join(', ')); }
      if (nT) { skor += 3; if (u.swot.T) alasan.unshift(u.swot.T + ' butir Threat'); alasan.unshift('Threat'); }
      if (u.swot.W) { skor += 2; alasan.push(u.swot.W + ' butir Weakness'); }
      if (b.kuad === 'Question Mark') { skor += 2; alasan.push('BCG Question Mark'); } else if (b.kuad === 'Dog') { skor += 1; alasan.push('BCG Dog'); }
      if (merah) { skor += 2; alasan.push(merah + ' KPI belum tercapai'); } else if (kuning) { skor += 1; alasan.push(kuning + ' KPI mendekati'); }
      const prio = skor >= 5 ? 'Prioritas 1 – Segera' : skor >= 3 ? 'Prioritas 2 – Terencana' : skor >= 1 ? 'Prioritas 3 – Pantau' : 'Pertahankan';
      const waktu = skor >= 5 ? '≤ 1 bulan' : skor >= 3 ? '1–3 bulan' : skor >= 1 ? 'Review bulanan' : 'Review per periode survei';
      const lemah = items.filter((i) => i.unit === u.nama && i.mean != null).sort((a, c) => a.mean - c.mean)[0];
      const tindakan = nT ? 'Investigasi segera. ' + C.REKOMENDASI[u.nama] : skor >= 3 ? C.REKOMENDASI[u.nama] + ' Fokus: ' + lemah.nama + '.'
        : skor >= 1 ? 'Pantau tiap bulan, fokus: ' + lemah.nama + '.' : 'Pertahankan standar dan dokumentasikan sebagai praktik baik.';
      return { nama: u.nama, grup: u.grup, mean: u.mean, pPenting: u.pPenting, swot: u.swot, kuad: b.kuad,
               kpiCapai: kk.filter((x) => x.c >= 1).length, kpiTotal: kk.length,
               statusBSC: !kk.length ? 'Belum ada data' : merah ? 'Belum tercapai' : kuning ? 'Mendekati' : 'Tercapai',
               skor: skor, alasan: alasan, prio: prio, waktu: waktu, lemah: lemah, tindakan: tindakan };
    }).sort((a, b) => b.skor - a.skor || a.mean - b.mean);

    // ---------- Profil ----------
    const frek = (list, k, fn) => { const h = {}; list.forEach((r) => (fn ? fn(r[k]) : [r[k]]).forEach((v) => { v = singkat(v); if (v) h[v] = (h[v] || 0) + 1; })); return h; };
    const profil = {
      jenis: frek(rows, 'jenis'), sumber: frek(rows, 'sumber'), mess: frek(rows, 'mess'),
      posisi: frek(rCat, 'posisi'), layanan: frek(rCat, 'layanan', pecah), shift: frek(rCat, 'shift'), lama: frek(rCat, 'lama')
    };

    return {
      grup: grup || null, rows: rows, n: rows.length, nCat: rCat.length, nLH: rLH.length, items: items, units: units,
      catering: { meanK: meanK, indeks: indeksCat, kat: kategoriIndeks(indeksCat), pPuas: vK.length ? vK.filter((x) => x >= 4).length / vK.length : null,
                  dist: [1, 2, 3, 4, 5].map((k) => vK.filter((x) => x === k).length), tren: tren, nTren: nTren, pBaik: pBaik, pBuruk: pBuruk,
                  insiden: insiden, nIns: nIns, nPangan: nPangan, pPangan: pPangan, pHabis: pHabis },
      lh: { indeks: indeksLH, kat: kategoriIndeks(indeksLH), pSudahCatering: pSudahCatering, nLHonly: nLHonly.length },
      bcg: { cutX: cutX, cutY: cutY, data: bcg },
      bsc: { baris: bscBaris, ring: bscRing, total: bscTotal, status: statusKPI, kat: katSkor },
      ekstra: ekstra, masalah: masalah, komentar: komentar, integrasi: integrasi, profil: profil, kategoriIndeks: kategoriIndeks
    };
  }

  root.Analisis = { hitung: hitung, normal: normal, kategoriIndeks: kategoriIndeks, singkat: singkat, pecah: pecah, rata: rata };
})(typeof window !== 'undefined' ? window : globalThis);
