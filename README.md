# Taste the World

70 plats, 70 pays, 70 histoires : une carte du monde interactive pour découvrir les cultures à travers leur gastronomie.

Projet réalisé par Shayna Mehalleg, Master 1 CTM, Université Paris 1 Panthéon-Sorbonne (2026).

## Ouvrir le site

Le site lit des fichiers de données (`data/pays.csv` et `data/monde.geojson`), il faut donc l'ouvrir depuis un serveur : la version en ligne sur GitHub Pages, ou l'extension Live Server de VS Code en local. En double-cliquant sur `index.html`, la carte reste vide.

## Organisation des fichiers

- `index.html` : la page d'accueil, la carte et les 70 fiches
- `glossaire.html` : le glossaire (104 termes)
- `css/style.css` : la présentation
- `js/mespetitesfonctions.js` : la carte (Leaflet 1.9.3)
- `js/fenetres.js` : les fenêtres et la lecture du CSV
- `js/glossaire.js` : la recherche dans le glossaire
- `data/` : les coordonnées des 70 points et le fond de carte
- `assets/` : le logo, les illustrations et les polices

## Licence

Textes sous licence Creative Commons BY-NC-SA 4.0. Fond de carte : Natural Earth (domaine public). Polices Fraunces et Nunito : SIL Open Font License. Illustrations réalisées avec ChatGPT (OpenAI), novembre 2026.
