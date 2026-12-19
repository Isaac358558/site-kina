# Site de l'ONG KINA (kina-ong.org)

Site statique (HTML + CSS), hébergé sur Netlify, aux couleurs de la charte graphique KINA.

## Ajouter des photos ou des vidéos (sans coder)

1. Aller sur **https://app.pagescms.org** et se connecter avec ce compte GitHub.
2. Ouvrir le dépôt `site-kina`, puis **Galerie (photos et vidéos)**.
3. Cliquer sur **Ajouter** sous « Photos » (envoyer l'image, écrire une légende) ou sous « Vidéos » (coller un lien YouTube ou Facebook).
4. Cliquer sur **Enregistrer**. Netlify republie le site automatiquement en une à deux minutes.

## Fichiers

- `index.html`, `campagne.html`, `adhesion.html`, `galerie.html`, `prix.html`, `contact.html` : les pages.
- `style.css` : les couleurs et la mise en page.
- `data/galerie.json` : la liste des photos et vidéos (modifiée par l'espace d'administration).
- `images/galerie/` : les photos de la galerie.
- `envoi.js` : envoi des formulaires d'adhésion et de contact par WhatsApp ou e-mail.
- `.pages.yml` : configuration de l'espace d'administration (Pages CMS).

L'ancienne version du site (avec `build.js` et la page anglaise) est conservée dans la branche `ancienne-version`.
