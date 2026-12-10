# Portfolio de Xavier Morneau : notes pour Claude

Portfolio personnel d'un étudiant en génie mécanique (Université de Sherbrooke, coop).
Public visé : recruteurs de stages. Contenu en français (fr-CA).

## Contraintes

- Site statique HTML/CSS/JS, **sans outil de compilation ni dépendance**. Xavier apprend le HTML/CSS :
  garder le code lisible, commenté en français, sans framework.
- Le site doit fonctionner **en ouvrant les fichiers directement** (`file://`) et sur GitHub Pages
  (`xavmorne-arch/Porfolio_Test`). Donc **pas de `fetch()`** : les données sont dans des `.js` chargés avec `<script defer>`.
- Ne jamais modifier ni supprimer les photos originales. Créer des copies réduites dans `Project/<Nom>/web/`
  (≈1600 px de côté, JPEG qualité ~80, EXIF retiré, orientation corrigée).
- Ne pas inventer de contenu sur Xavier (compétences, résultats, dates). Corriger l'orthographe est correct ;
  réécrire le sens demande son accord.

## Structure

- `data/projets.js` : tableau `PROJETS` (id, titre, resume, annee, contexte, domaines, image, alt, page, vedette, imageEnTete).
  Ordre du tableau = ordre d'affichage.
- `assets/js/site.js` : objet `SITE` (coordonnées), menu, pied de page, cartes (`[data-cartes="vedette|tous"]`),
  en-tête des projets (`[data-entete-projet]` + `body[data-projet]`), navigation précédent/suivant, visionneuse (`.galerie img`).
  Les chemins sont résolus depuis la racine grâce à l'emplacement de `site.js`.
- `assets/css/style.css` : feuille unique. Variables dans `:root`.
- Pages de projet : `Project/<Nom>/<Nom>.html`, basées sur `Project/_Modele/Modele.html`.
- Chaque page déclare `body[data-page]` : `accueil`, `projets`, `apropos`, `contact` ou `projet`.

## Direction visuelle

- Thème sombre graphite, accent jaune sécurité (`--jaune`) utilisé avec parcimonie (lien actif, focus, bouton principal).
- Élément signature : le **cartouche** (case-titre de mise en plan) qui présente Année / Contexte / Domaines.
- Polices locales : Jost (titres), HK Grotesk (texte), dans `fonts/`.
- Coins droits, traits fins de 1 px, pas d'ombres ni de dégradés décoratifs.
- Toujours vérifier le rendu sur mobile (≈390 px) et ordinateur.

## Pour ajouter un projet

Voir `README.md`, section « Ajouter un projet ».
