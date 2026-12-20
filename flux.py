#!/usr/bin/env python3
"""Crée flux.xml (flux RSS de la galerie) pour publier automatiquement les nouveautés sur Facebook.

Netlify lance ce script à chaque mise à jour (voir netlify.toml). Les photos et vidéos
se gèrent dans Pages CMS (data/galerie.json) : rien à modifier ici.
"""
import json, os
from email.utils import formatdate
from html import escape

ICI = os.path.dirname(os.path.abspath(__file__))
BASE = os.environ.get('URL', 'https://kina-ong.org').rstrip('/')


def x(v):
    return escape(str(v or ''), quote=True)


def absolu(v):
    v = str(v or '').strip()
    if not v or v.lower().startswith(('javascript:', 'data:')):
        return ''
    if v.startswith(('http://', 'https://')):
        return v
    return BASE + '/' + v.lstrip('/')


def item(titre, texte, lien, guid, image=''):
    desc, encl = x(texte), ''
    if image:
        desc = x(f'<p><img src="{x(image)}" alt=""></p>') + desc
        ext = image.rsplit('.', 1)[-1].lower()
        mime = {'png': 'image/png', 'webp': 'image/webp', 'gif': 'image/gif'}.get(ext, 'image/jpeg')
        encl = f'<enclosure url="{x(image)}" length="0" type="{mime}"/>'
    return f'''  <item>
    <title>{x(titre)}</title>
    <link>{x(lien)}</link>
    <guid isPermaLink="false">{x(guid)}</guid>
    <description>{desc}</description>{encl}
  </item>
'''


with open(os.path.join(ICI, 'data', 'galerie.json'), encoding='utf-8') as f:
    g = json.load(f)

items = []
# Pages CMS ajoute les nouveautés en bas de liste : on les met en tête du flux.
for p in reversed(g.get('photos') or []):
    im = absolu(p.get('image'))
    if im:
        titre = p.get('legende') or 'Nouvelle photo dans la galerie KINA'
        items.append(item(titre, titre, f'{BASE}/galerie.html', 'photo-' + str(p.get('image')).strip(), im))
for v in reversed(g.get('videos') or []):
    lien = absolu(v.get('lien'))
    if lien:
        titre = v.get('titre') or 'Nouvelle vidéo KINA'
        items.append(item(titre, titre, lien, 'video-' + lien))

with open(os.path.join(ICI, 'flux.xml'), 'w', encoding='utf-8') as f:
    f.write(f'''<?xml version="1.0" encoding="utf-8"?>
<rss version="2.0">
<channel>
  <title>ONG KINA : galerie</title>
  <link>{BASE}/</link>
  <description>Les nouvelles photos et vidéos de l'ONG KINA.</description>
  <language>fr</language>
  <lastBuildDate>{formatdate(usegmt=True)}</lastBuildDate>
{''.join(items)}</channel>
</rss>
''')
print('flux.xml :', len(items), 'éléments')
