/* ==========================================================================
   LISTE DES PROJETS
   --------------------------------------------------------------------------
   C'est le seul fichier à modifier pour qu'un projet apparaisse dans la
   galerie, sur l'accueil (si vedette: true) et dans la navigation
   « projet précédent / suivant ».

   L'ordre de la liste = l'ordre d'affichage. Mets les plus récents en haut.

   Champs :
     id           identifiant unique, sans espaces ni accents. Doit être
                  identique à data-projet="..." sur la balise <body> de la page.
     titre        titre affiché sur la carte et en haut de la page du projet.
     resume       une ou deux phrases. Affiché sur la carte et sous le titre.
     annee        texte libre ("2025", "2024–2025"). Laisser "" pour masquer.
     contexte     cadre du projet (équipe, cours, personnel…). "" pour masquer.
     domaines     liste de compétences : ["Soudure TIG", "Usinage"].
     image        image de la carte (chemin depuis la racine du site).
                  Utilise une version réduite (~1600 px, dossier web/).
     page         chemin de la page du projet depuis la racine du site.
     vedette      true = affiché sur la page d'accueil (3 recommandés).
     imageEnTete  true = l'image de la carte est aussi affichée en grand
                  en haut de la page du projet.
     alt          description de l'image (lue par les lecteurs d'écran).
   ========================================================================== */

const PROJETS = [
  {
    id: "direction-fsae-2025",
    titre: "Système de direction",
    resume:
      "Conception et fabrication du système de direction de la voiture. Masse réduite de 43 % par rapport au modèle précédent, avec une rigidité accrue et sans jeu.",
    annee: "2025",
    contexte: "Formule SAE UdeS",
    domaines: ["Conception", "Fabrication"],
    image: "Project/SteeringRackProject/web/SteeringRack1.jpg",
    alt: "Boîtier de direction usiné et crémaillère tenus en main",
    page: "Project/SteeringRackProject/SteeringRackProject.html",
    vedette: true,
    imageEnTete: true,
  },
  {
    id: "soudure-fsae-2025",
    titre: "Soudure du châssis et jigs",
    resume:
      "De la conception de jigs de soudure à la complétion du châssis, en passant par le réservoir d'essence.",
    annee: "2024–2025",
    contexte: "Formule SAE UdeS",
    domaines: ["Soudure TIG", "Jigs de soudure", "Formation d'équipe"],
    image: "Project/SoudureFsae2025/web/Jig_2.jpg",
    alt: "Tubes du châssis maintenus contre la jig sur la table de soudure",
    page: "Project/SoudureFsae2025/SoudureFsae2025.html",
    vedette: true,
    imageEnTete: false,
  },
  {
    id: "rangement-fsae-2023",
    titre: "Système de rangement du garage",
    resume:
      "Conception et fabrication d'un système de rangement optimisé pour le garage de l'équipe de Formule SAE.",
    annee: "2023",
    contexte: "Formule SAE UdeS",
    domaines: ["Conception", "Fabrication"],
    image: "Project/RangementFsae/web/etagere_front.jpg",
    alt: "Établi rangé avec bacs bleus et tiroirs en bois",
    page: "Project/RangementFsae/RangementFsae.html",
    vedette: false,
    imageEnTete: false,
  },
  {
    id: "moule-injection-lego",
    titre: "Moule d'injection de plastique Lego",
    resume:
      "Conception et usinage d'un moule d'injection à trois plaques pour fabriquer des pièces de type Lego.",
    annee: "2022",
    contexte: "Cégep Limoilou, TGM 3e année",
    domaines: ["Conception de moule", "Usinage"],
    image: "Project/InjectionMoldProject/web/Pieces.jpg",
    alt: "Plaques usinées du moule d'injection disposées sur un tapis de coupe",
    page: "Project/InjectionMoldProject/InjectionMoldProject.html",
    vedette: true,
    imageEnTete: true,
  },
  {
    id: "wood-gas-stove",
    titre: "Wood gas stove démontable",
    resume:
      "Un brûleur à gazéification de bois démontable, pensé pour le transport en expédition de plein air.",
    annee: "",
    contexte: "Expo-sciences, secondaire 4",
    domaines: ["CAO SolidWorks", "Découpe laser"],
    image: "Project/WoodGasStove/Externe.jpg",
    alt: "Brûleur en acier inoxydable assemblé",
    page: "Project/WoodGasStove/WoodGasStove.html",
    vedette: false,
    imageEnTete: false,
  },
];
