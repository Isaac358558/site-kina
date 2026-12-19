/* Galerie KINA : lit data/galerie.json (modifiable depuis l'espace d'administration) */
(function () {
  function esc(s) { return String(s || '').replace(/[&<>"']/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function yt(url) {
    var m = String(url).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([\w-]{11})/);
    return m ? m[1] : null;
  }
  fetch('data/galerie.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) {
    var P = document.getElementById('g-photos'), V = document.getElementById('g-videos');
    var photos = (d.photos || []).filter(function (p) { return p && p.image; });
    if (photos.length) {
      P.innerHTML = photos.map(function (p) {
        var src = esc(String(p.image).replace(/^\//, ''));
        return '<figure class="ph"><a href="' + src + '" target="_blank" rel="noopener"><img src="' + src + '" alt="' + esc(p.legende || 'Photo ONG KINA') + '" loading="lazy"></a>' + (p.legende ? '<figcaption>' + esc(p.legende) + '</figcaption>' : '') + '</figure>';
      }).join('');
    }
    var videos = (d.videos || []).filter(function (v) { return v && v.lien; });
    if (videos.length) {
      V.innerHTML = videos.map(function (v) {
        var id = yt(v.lien), t = esc(v.titre || 'Vidéo ONG KINA');
        var body = id
          ? '<div class="vbox"><iframe src="https://www.youtube-nocookie.com/embed/' + id + '" title="' + t + '" loading="lazy" allowfullscreen></iframe></div>'
          : '<a class="vlink" href="' + esc(v.lien) + '" target="_blank" rel="noopener">▶ ' + t + '</a>';
        return '<figure class="ph">' + body + (v.titre ? '<figcaption>' + t + '</figcaption>' : '') + '</figure>';
      }).join('');
    }
  }).catch(function () {});
})();
