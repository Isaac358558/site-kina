/* Coordonnées de l'ONG KINA : modifiables dans Pages CMS (data/contacts.json).
   Les liens marqués data-c="email|whatsapp|facebook" sont mis à jour ici. */
(function () {
  function waNum(t) { var d = String(t).replace(/\D/g, ''); return d.length === 10 ? '225' + d : d; }
  function apply(c) {
    window.KINA_C = c;
    document.querySelectorAll('[data-c]').forEach(function (a) {
      var k = a.getAttribute('data-c'), v = c[k];
      if (!v) return;
      var label = v;
      if (k === 'email') {
        var q = (a.getAttribute('href') || '').split('?')[1];
        a.href = 'mailto:' + v + (q ? '?' + q : '');
      } else if (k === 'whatsapp') {
        a.href = 'https://wa.me/' + waNum(v);
      } else if (k === 'facebook') {
        if (!/^https?:\/\//.test(v)) v = 'https://' + v;
        if (!/^https:\/\/([a-z]+\.)?facebook\.com\//.test(v)) return;
        a.href = v; label = v.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
      }
      if (a.hasAttribute('data-c-text')) a.textContent = label;
    });
  }
  fetch('/data/contacts.json', { cache: 'no-cache' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (c) { if (c) apply(c); })
    .catch(function () {});
})();
