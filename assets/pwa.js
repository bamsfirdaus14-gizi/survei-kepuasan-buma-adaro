/* Aplikasi HP (khusus dashboard): service worker + tombol "Pasang aplikasi" */
(function () {
  if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js', { scope: './dashboard.html' }).catch(() => {}));
  const tombol = document.getElementById('btnPasang'), info = document.getElementById('infoPasang');
  if (!tombol) return;
  const terpasang = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (terpasang) return;
  let tunda = null;
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); tunda = e; tombol.hidden = false; });
  window.addEventListener('appinstalled', () => { tombol.hidden = true; if (info) info.hidden = true; });
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (ios) tombol.hidden = false; // Safari iOS tidak punya prompt otomatis
  tombol.addEventListener('click', async () => {
    if (tunda) { tunda.prompt(); await tunda.userChoice; tunda = null; tombol.hidden = true; return; }
    if (info) { info.hidden = !info.hidden; }
  });
})();
