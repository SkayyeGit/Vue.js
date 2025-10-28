# Games Showcase

Ce projet est une démo multi-fichiers (HTML/CSS/JS/data) qui présente des jeux vidéo avec des contrôles interactifs.

Structure:
- `index.html` — page principale.
- `css/style.css` — styles.
- `data/games.js` — jeu de données (jeux vidéo).
- `js/app.js` — logique Vue (recherche, filtres, tri, autoplay, navigation clavier).

Fonctionnalités:
- Recherche full-text, filtres par plateforme et genre, plage de rating.
- Tri et modes d'affichage grille/liste.
- Sélection d'un item pour voir détails, autoplay, navigation clavier.

Lancer:
1. Ouvre `index.html` dans un navigateur.
2. Optionnel: lancer un mini-serveur local si tu veux (recommandé si certaines images posent problème).

Exemple (PowerShell avec Python):

```powershell
python -m http.server 8000
# ouvrir http://localhost:8000
```

Notes:
- Les images utilisées sont des ressources publiques pour la démo. On peut remplacer par des images locales.
- Dis‑moi si tu veux que j'ajoute : favoris persistants (localStorage), modal détaillé, téléchargement d'images locales, ou intégration API.
