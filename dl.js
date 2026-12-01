// Download-Zeile: passenden Knopf fürs Gerät nach vorne und hervorheben (nichts gespeichert, keine Cookies).
// Ohne JavaScript bleiben alle Knöpfe sichtbar, Windows vorne.
(function () {
  var row = document.getElementById('dl');
  if (!row) return;
  var ua = navigator.userAgent || '';
  var os = /Android/i.test(ua) ? 'android' : /Windows/i.test(ua) ? 'win' : /Linux|X11|CrOS/i.test(ua) ? 'linux' : '';
  // Server-Seite: am PC (Windows) wird meist das Linux-Paket für den Server geladen
  if (row.getAttribute('data-page') === 'server' && os === 'win') os = 'linux';
  var b = os && row.querySelector('[data-os="' + os + '"]');
  if (!b) return;
  var old = row.querySelector('.btn.main');
  if (old && old !== b) old.classList.remove('main');
  b.classList.add('main');
  row.insertBefore(b, row.firstChild);
  var hint = document.getElementById('dlHint');
  if (hint) hint.hidden = false;
})();
