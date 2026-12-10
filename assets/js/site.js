/* ==========================================================================
   SITE.JS : éléments communs à toutes les pages
   --------------------------------------------------------------------------
   - menu de navigation (en haut) et pied de page (en bas)
   - cartes de projets : <div data-cartes="vedette"> ou <div data-cartes="tous">
   - en-tête des pages de projet : <div data-entete-projet></div>
   - navigation « projet précédent / suivant »
   - visionneuse : clic sur une image d'une <div class="galerie">

   Fonctionne en ouvrant les pages directement (double-clic sur index.html)
   et une fois en ligne (GitHub Pages) : aucun fetch(), tout est dans des
   fichiers .js chargés avec <script>.
   ========================================================================== */

/* Tes coordonnées : modifie-les ici, elles sont reprises partout. */
const SITE = {
  nom: "Xavier Morneau",
  description: "Génie mécanique, Université de Sherbrooke",
  courriel: "Xavmorne@gmail.com",
  courrielUniversitaire: "xavier.morneau@usherbrooke.ca",
  cv: "Document/Cv_XavierMorneau_20260115_revue PB.pdf",
  github: "https://github.com/xavmorne-arch",
  linkedin: "", // colle l'adresse de ton profil LinkedIn ici pour l'afficher
};

/* Racine du site, déduite de l'emplacement de ce fichier (assets/js/site.js).
   Permet d'écrire tous les chemins depuis la racine, peu importe la page. */
const RACINE = (() => {
  const src = document.currentScript ? document.currentScript.src : "";
  return src.replace(/assets\/js\/site\.js(\?.*)?$/, "");
})();

function chemin(relatif) {
  if (!relatif) return "";
  if (/^(https?:|mailto:|#)/.test(relatif)) return relatif;
  return RACINE + encodeURI(relatif);
}

function listeProjets() {
  return typeof PROJETS !== "undefined" ? PROJETS : [];
}

/* ---------- Menu ---------- */

function construireEntete() {
  const page = document.body.dataset.page || "";
  const actif = page === "projet" ? "projets" : page;
  const liens = [
    { cle: "accueil", texte: "Accueil", href: "index.html" },
    { cle: "projets", texte: "Projets", href: "project_galerie.html" },
    { cle: "apropos", texte: "À propos", href: "about.html" },
    { cle: "contact", texte: "Contact", href: "contact.html" },
  ];

  const entete = document.createElement("header");
  entete.className = "site-entete";
  entete.id = "haut";
  entete.innerHTML = `
    <a class="lien-evitement" href="#contenu">Aller au contenu</a>
    <div class="conteneur site-entete__barre">
      <a class="site-nom" href="${chemin("index.html")}">${SITE.nom}</a>
      <button class="menu-bouton" type="button" aria-expanded="false" aria-controls="menu-principal">
        <span class="menu-bouton__icone" aria-hidden="true"></span>
        <span class="sr-only">Menu</span>
      </button>
      <nav id="menu-principal" class="site-nav" aria-label="Navigation principale">
        <ul>
          ${liens
            .map(
              (l) =>
                `<li><a href="${chemin(l.href)}"${l.cle === actif ? ' aria-current="page"' : ""}>${l.texte}</a></li>`
            )
            .join("")}
        </ul>
      </nav>
    </div>`;
  document.body.prepend(entete);

  const bouton = entete.querySelector(".menu-bouton");
  bouton.addEventListener("click", () => {
    const ouvert = bouton.getAttribute("aria-expanded") === "true";
    bouton.setAttribute("aria-expanded", String(!ouvert));
    entete.classList.toggle("menu-ouvert", !ouvert);
  });

  const main = document.querySelector("main");
  if (main && !main.id) main.id = "contenu";
}

/* ---------- Pied de page ---------- */

function construirePied() {
  const liens = [
    SITE.courriel && `<a href="mailto:${SITE.courriel}">${SITE.courriel}</a>`,
    SITE.linkedin && `<a href="${SITE.linkedin}">LinkedIn</a>`,
    SITE.github && `<a href="${SITE.github}">GitHub</a>`,
    SITE.cv && `<a href="${chemin(SITE.cv)}" download>Télécharger mon CV</a>`,
  ].filter(Boolean);

  const pied = document.createElement("footer");
  pied.className = "site-pied";
  pied.innerHTML = `
    <div class="conteneur site-pied__grille">
      <div>
        <p class="site-pied__nom">${SITE.nom}</p>
        <p class="site-pied__description">${SITE.description}</p>
      </div>
      <ul class="site-pied__liens">${liens.map((l) => `<li>${l}</li>`).join("")}</ul>
      <a class="site-pied__haut" href="#haut">Haut de page</a>
    </div>`;
  document.body.append(pied);
}

/* Liens et textes repris de SITE : data-lien-cv, data-courriel, etc. */
function remplirCoordonnees() {
  document.querySelectorAll("[data-lien-cv]").forEach((a) => {
    a.href = chemin(SITE.cv);
    a.setAttribute("download", "CV_Xavier_Morneau.pdf");
  });
  document.querySelectorAll("[data-courriel]").forEach((a) => {
    const adresse = a.dataset.courriel === "universitaire" ? SITE.courrielUniversitaire : SITE.courriel;
    a.href = `mailto:${adresse}`;
    if (!a.classList.contains("bouton")) a.textContent = adresse; // les boutons gardent leur texte
  });
  document.querySelectorAll("[data-lien]").forEach((el) => {
    const url = SITE[el.dataset.lien];
    if (url) el.querySelector("a").href = url;
    else el.remove(); // lien vide dans SITE : on masque la ligne
  });
}

/* ---------- Cartouche (case Année / Contexte / Domaines) ---------- */

function cellulesProjet(p) {
  const cellules = [
    p.annee && { titre: "Année", valeur: p.annee },
    p.contexte && { titre: "Contexte", valeur: p.contexte },
    p.domaines && p.domaines.length && { titre: "Domaines", valeur: p.domaines.join(", "), large: true },
  ].filter(Boolean);
  // Une case seule sur sa ligne prend toute la largeur (pas de case vide).
  const etroites = cellules.filter((c) => !c.large);
  if (etroites.length === 1) etroites[0].large = true;
  return cellules;
}

function cartoucheHTML(cellules, classe = "") {
  return `<dl class="cartouche ${classe}">${cellules
    .map(
      (c) =>
        `<div class="cartouche__case${c.large ? " cartouche__case--large" : ""}"><dt>${c.titre}</dt><dd>${c.valeur}</dd></div>`
    )
    .join("")}</dl>`;
}

/* ---------- Cartes de projets ---------- */

function carteHTML(p) {
  return `
    <article class="carte">
      <a class="carte__lien" href="${chemin(p.page)}">
        <div class="carte__image">
          <img src="${chemin(p.image)}" alt="" loading="lazy" decoding="async">
        </div>
        <div class="carte__corps">
          <h3 class="carte__titre">${p.titre}</h3>
          <p class="carte__resume">${p.resume}</p>
        </div>
        ${cartoucheHTML(cellulesProjet(p))}
      </a>
    </article>`;
}

function construireCartes() {
  document.querySelectorAll("[data-cartes]").forEach((zone) => {
    const tous = listeProjets();
    const projets = zone.dataset.cartes === "vedette" ? tous.filter((p) => p.vedette) : tous;
    zone.classList.add("cartes");
    zone.innerHTML = projets.map(carteHTML).join("");
  });
}

/* ---------- Pages de projet ---------- */

function construirePageProjet() {
  const zone = document.querySelector("[data-entete-projet]");
  if (!zone) return;

  const id = document.body.dataset.projet;
  const projets = listeProjets();
  const p = projets.find((x) => x.id === id);

  if (!p) {
    zone.innerHTML = `<p class="avertissement">Projet « ${id} » introuvable dans data/projets.js.
      Vérifie que <code>data-projet</code> sur la balise &lt;body&gt; correspond exactement à un <code>id</code> de la liste.</p>`;
    return;
  }

  document.title = `${p.titre} | ${SITE.nom}`;
  zone.classList.add("projet-entete");
  zone.innerHTML = `
    <a class="retour" href="${chemin("project_galerie.html")}">Tous les projets</a>
    <h1>${p.titre}</h1>
    <p class="chapeau">${p.resume}</p>
    ${cartoucheHTML(cellulesProjet(p), "cartouche--large")}
    ${
      p.imageEnTete
        ? `<figure class="projet-image"><img src="${chemin(p.image)}" alt="${p.alt || ""}" fetchpriority="high"></figure>`
        : ""
    }`;

  const i = projets.indexOf(p);
  const prec = projets[i - 1];
  const suiv = projets[i + 1];
  if (!prec && !suiv) return;

  const nav = document.createElement("nav");
  nav.className = "projets-nav";
  nav.setAttribute("aria-label", "Autres projets");
  nav.innerHTML = `
    ${prec ? `<a class="projets-nav__prec" href="${chemin(prec.page)}"><span>Projet précédent</span>${prec.titre}</a>` : ""}
    ${suiv ? `<a class="projets-nav__suiv" href="${chemin(suiv.page)}"><span>Projet suivant</span>${suiv.titre}</a>` : ""}`;
  document.querySelector("main").append(nav);
}

/* ---------- Visionneuse d'images ---------- */

function initVisionneuse() {
  const images = document.querySelectorAll(".galerie img");
  if (!images.length) return;

  const dlg = document.createElement("dialog");
  dlg.className = "visionneuse";
  dlg.setAttribute("aria-label", "Visionneuse d'images");
  dlg.innerHTML = `
    <figure class="visionneuse__figure">
      <img alt="">
      <figcaption></figcaption>
    </figure>
    <button class="visionneuse__fermer" type="button" aria-label="Fermer">&times;</button>
    <button class="visionneuse__prec" type="button" aria-label="Image précédente">&lsaquo;</button>
    <button class="visionneuse__suiv" type="button" aria-label="Image suivante">&rsaquo;</button>
    <p class="visionneuse__compteur" aria-live="polite"></p>`;
  document.body.append(dlg);

  const grande = dlg.querySelector("img");
  const legende = dlg.querySelector("figcaption");
  const compteur = dlg.querySelector(".visionneuse__compteur");
  let groupe = [];
  let index = 0;

  function afficher(i) {
    index = (i + groupe.length) % groupe.length;
    const img = groupe[index];
    const figure = img.closest("figure");
    const texte = figure && figure.querySelector("figcaption");
    grande.src = img.currentSrc || img.src;
    grande.alt = img.alt;
    legende.textContent = texte ? texte.textContent : img.alt;
    compteur.textContent = groupe.length > 1 ? `${index + 1} / ${groupe.length}` : "";
    dlg.classList.toggle("visionneuse--seule", groupe.length < 2);
  }

  images.forEach((img) => {
    img.tabIndex = 0;
    img.setAttribute("role", "button");
    img.setAttribute("aria-label", `Agrandir : ${img.alt || "image"}`);
    const ouvrir = () => {
      groupe = [...img.closest(".galerie").querySelectorAll("img")];
      afficher(groupe.indexOf(img));
      dlg.showModal();
    };
    img.addEventListener("click", ouvrir);
    img.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        ouvrir();
      }
    });
  });

  dlg.querySelector(".visionneuse__fermer").addEventListener("click", () => dlg.close());
  dlg.querySelector(".visionneuse__prec").addEventListener("click", () => afficher(index - 1));
  dlg.querySelector(".visionneuse__suiv").addEventListener("click", () => afficher(index + 1));
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close(); // clic à côté de l'image
  });
  dlg.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") afficher(index - 1);
    if (e.key === "ArrowRight") afficher(index + 1);
  });
}

/* ---------- Démarrage ---------- */

construireEntete();
construirePied();
remplirCoordonnees();
construireCartes();
construirePageProjet();
initVisionneuse();
