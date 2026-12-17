// Bekleme listesi formlari - TAKILABILIR (ayarla.py yazar). Sayfadaki her form.bekleme-formu (ust + alt) ayni kurallar:
//   form action https://...  -> o adrese POST (Web3Forms: --form-anahtari; Formspree vb.: --form-action)
//   form action mailto:...   -> anahtar/servis yok: e-posta uygulamasi acilir, site yine calisir
// Kisisel veri: sadece e-posta + secilen alan.
(function () {
  var tr = document.documentElement.lang === 'tr';
  var M = tr ? { tamam: 'Teşekkürler! Listedesin; açıldığında sana yazacağız.', hata: 'Gönderilemedi. Biraz sonra tekrar dene.',
    onay: 'Devam etmek için onay kutusunu işaretle.', eposta: 'Geçerli bir e-posta yaz.',
    posta: 'E-posta uygulaman açılıyor; gönder tuşuna basınca listeye eklenirsin.' }
    : { tamam: "Thanks! You're on the list; we'll email you at launch.", hata: 'Could not send. Please try again later.',
    onay: 'Please tick the consent box to continue.', eposta: 'Please enter a valid email.',
    posta: 'Your email app is opening; press send to join the list.' };
  var formlar = document.querySelectorAll('form.bekleme-formu');
  Array.prototype.forEach.call(formlar, function (f) {
    var d = f.querySelector('[role=status]');
    var dugme = f.querySelector('button[type=submit]');
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value)) { d.textContent = M.eposta; f.email.focus(); return; }
      if (!f.onay.checked) { d.textContent = M.onay; f.onay.focus(); return; }
      if (f.botcheck && f.botcheck.checked) return;
      var kim = f.kim ? f.kim.value : '';
      var hedef = f.getAttribute('action') || '';
      if (hedef.indexOf('https://') !== 0) {
        window.location.href = 'mailto:' + f.getAttribute('data-eposta') + '?subject=' +
          encodeURIComponent(tr ? 'R-VI bekleme listesi' : 'R-VI waitlist') + '&body=' +
          encodeURIComponent(f.email.value + ' / ' + kim);
        d.textContent = M.posta;
        return;
      }
      var veri = new FormData(f);
      var anahtar = f.getAttribute('data-anahtar');
      if (anahtar) veri.append('access_key', anahtar);
      veri.append('subject', 'R-VI bekleme listesi / waitlist');
      veri.append('dil', document.documentElement.lang);
      dugme.disabled = true;
      fetch(hedef, { method: 'POST', body: veri, headers: { Accept: 'application/json' } })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) {
          return r.ok && j.success !== false; }); })
        .then(function (ok) { d.textContent = ok ? M.tamam : M.hata; if (ok) f.reset(); })
        .catch(function () { d.textContent = M.hata; })
        .finally(function () { dugme.disabled = false; });
    });
  });
})();
