/* Envoi des formulaires KINA par WhatsApp ou e-mail (aucun serveur nécessaire) */
(function () {
  var WA = '2250748059926';
  var MAIL = 'contact@kina-ong.org';
  function labelOf(form, el) {
    var l = el.id && form.querySelector('label[for="' + el.id + '"]');
    return l ? l.textContent.replace('*', '').trim() : el.name;
  }
  document.querySelectorAll('form[data-kina]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var via = (e.submitter && e.submitter.value) || 'whatsapp';
      var lines = [form.getAttribute('data-kina') + ' – site kina-ong.org', ''];
      form.querySelectorAll('input, select, textarea').forEach(function (el) {
        if (el.type === 'checkbox' || el.type === 'hidden' || !el.value.trim()) return;
        if (el.closest('[hidden]')) return;
        lines.push(labelOf(form, el) + ' : ' + el.value.trim());
      });
      var miss = Array.prototype.map.call(form.querySelectorAll('input[name="missions[]"]:checked'), function (c) { return c.value; });
      var box = form.querySelector('.missions');
      if (miss.length && !(box && box.hidden)) lines.push('Missions souhaitées : ' + miss.join(' ; '));
      var text = lines.join('\n');
      var c = window.KINA_C || {};
      var mail = c.email || MAIL;
      var wa = c.whatsapp ? c.whatsapp.replace(/\D/g, '') : WA;
      if (wa.length === 10) wa = '225' + wa;
      if (via === 'email') {
        location.href = 'mailto:' + mail + '?subject=' + encodeURIComponent(form.getAttribute('data-kina') + ' – ONG KINA') + '&body=' + encodeURIComponent(text);
      } else {
        window.open('https://wa.me/' + wa + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
      }
    });
  });
})();
