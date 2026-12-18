# Khonsou — Journal lunaire

Site statique installable et hors ligne, prévu pour GitHub Pages à la racine de la branche `main`.

## Fichiers

- `index.html` : page d’accueil GitHub Pages.
- `khonsou_journal.html` : page du journal, avec le même contenu que l’accueil.
- `manifest.json`, `sw.js` : configuration PWA et cache hors ligne.
- `icon-180.png`, `icon-192.png`, `icon-512.png` : icônes iOS et PWA.
- `app.js`, `styles.css` : navigation quotidienne, anecdotes et présentation.

La date est calculée selon le calendrier local du navigateur. Les anecdotes suivent les jours de l’année et sont affichées avec leurs repères bibliographiques.

Pour activer Pages : ouvrir **Settings → Pages**, choisir **Deploy from a branch**, sélectionner `main` et `/ (root)`, puis enregistrer. L’équivalent en CLI est `gh api -X POST repos/guillotgaelle066-wq/Khonsou_journal-/pages -f 'source[branch]=main' -f 'source[path]=/'`.
