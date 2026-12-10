# Portfolio de Xavier Morneau

Site statique en HTML, CSS et JavaScript, sans outil de compilation.
Pour le voir en local, double-clique sur `index.html` : tout fonctionne directement dans le navigateur.

## Ajouter un projet

1. **Copier le modèle.** Copie le dossier `Project/_Modele` et renomme-le (ex. `Project/BancEssai`).
   Renomme aussi `Modele.html` avec le même nom (ex. `BancEssai.html`).

2. **Ajouter les images.** Mets tes photos dans un sous-dossier `web/` du projet.
   Réduis-les d'abord à environ 1600 px de large (voir « Images » plus bas).

3. **Déclarer le projet.** Ouvre `data/projets.js`, copie un bloc `{ ... },` existant et adapte-le :

   ```js
   {
     id: "banc-essai",                       // sans espaces ni accents
     titre: "Banc d'essai d'amortisseurs",
     resume: "Une ou deux phrases qui résument le projet.",
     annee: "2026",
     contexte: "Stage chez ...",
     domaines: ["Instrumentation", "Conception"],
     image: "Project/BancEssai/web/couverture.jpg",
     alt: "Description de l'image",
     page: "Project/BancEssai/BancEssai.html",
     vedette: false,       // true = affiché sur l'accueil
     imageEnTete: true,    // true = image aussi en grand en haut de la page
   },
   ```

   L'ordre des blocs = l'ordre d'affichage dans la galerie. Mets les plus récents en haut.

4. **Écrire la page.** Dans ton nouveau fichier `.html`, remplace `id-du-projet` par l'`id` choisi
   (`<body data-page="projet" data-projet="banc-essai">`), puis garde les blocs utiles du modèle
   (texte, photos, mises en plan, vidéo, encadré) et supprime les autres.

Le titre, le résumé, le cartouche (année, contexte, domaines), le menu, le pied de page
et les liens « projet précédent / suivant » s'affichent automatiquement.

Si la page affiche « Projet introuvable », l'`id` dans `data/projets.js` et le `data-projet`
de la page ne sont pas identiques.

## Organisation des fichiers

| Fichier | Rôle |
| --- | --- |
| `data/projets.js` | Liste des projets : **le fichier à modifier pour ajouter un projet** |
| `assets/js/site.js` | Menu, pied de page, cartes, visionneuse d'images. Tes coordonnées (courriel, CV, LinkedIn) sont en haut du fichier, dans `SITE` |
| `assets/css/style.css` | Toute la mise en forme. Les couleurs et polices sont réglées au début, dans `:root` |
| `Project/_Modele/` | Modèle commenté pour un nouveau projet |
| `Project/<Nom>/web/` | Versions réduites des photos, utilisées sur le site |
| `index.html`, `project_galerie.html`, `about.html`, `contact.html` | Pages principales |

## Images

Les photos de cellulaire font souvent 12 à 18 Mo. Sur le site, on utilise des copies d'environ
1600 px (200 à 400 Ko) placées dans `web/`, et on garde les originaux à part.

Pour réduire une image :
- [Squoosh](https://squoosh.app) dans le navigateur : « Resize » à 1600 px, format MozJPEG, qualité 80 ;
- ou demande à Claude de le faire pour tout un dossier.

Pour une animation, une vidéo `.mp4` est beaucoup plus légère qu'un `.gif`
(le GIF de la flamme passait de 19,5 Mo à 0,7 Mo).

## Fichiers qui ne sont plus utilisés

Ces fichiers datent de l'ancienne version et peuvent être supprimés :
`index.css`, `project_galerie.css`, `project.css`, `load-nav.js`, `load-nav_project.js`,
`nav.html`, `nav_project.html`, `index.js`, `soudure.html`.

Les dossiers `Project/QuickShare_*` et `images/Test/Lefty_Loosey` ne sont utilisés par aucune page.
Ils alourdissent beaucoup le dépôt (plusieurs centaines de Mo de photos).
Déplace-les hors du dossier du site si tu veux les garder.
