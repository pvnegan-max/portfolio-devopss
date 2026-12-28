/* ============================================================
   script.js — Petites interactions du portfolio
   ------------------------------------------------------------
   Ce fichier contient seulement 4 fonctionnalités :
     1. Ouvrir et fermer le menu sur téléphone (menu mobile)
     2. Défiler doucement vers une section quand on clique sur un lien
     3. Afficher l'année actuelle dans le pied de page
     4. Afficher un bouton pour revenir en haut de la page

   Tout le code est en JavaScript classique (pas de framework).
   ============================================================ */

// On attend que le HTML soit entièrement chargé avant de manipuler la page.
document.addEventListener("DOMContentLoaded", function () {

  /* ---------- 1. MENU MOBILE ---------- */
  var boutonMenu = document.getElementById("boutonMenu");
  var menu = document.getElementById("menu");

  // Ferme le menu et remet le bouton dans son état normal.
  function fermerMenu() {
    menu.classList.remove("est-ouvert");
    boutonMenu.classList.remove("est-actif");
    boutonMenu.setAttribute("aria-expanded", "false");
    boutonMenu.setAttribute("aria-label", "Ouvrir le menu");
  }

  // Un clic sur le bouton hamburger ouvre ou ferme le menu.
  boutonMenu.addEventListener("click", function () {
    var estOuvert = menu.classList.toggle("est-ouvert");

    boutonMenu.classList.toggle("est-actif", estOuvert);
    boutonMenu.setAttribute("aria-expanded", estOuvert ? "true" : "false");
    boutonMenu.setAttribute("aria-label", estOuvert ? "Fermer le menu" : "Ouvrir le menu");
  });

  // La touche Échap ferme le menu.
  document.addEventListener("keydown", function (evenement) {
    if (evenement.key === "Escape") {
      fermerMenu();
    }
  });

  /* ---------- 2. DÉFILEMENT FLUIDE VERS LES SECTIONS ---------- */
  // On sélectionne tous les liens qui commencent par "#" (les liens internes).
  var liensInternes = document.querySelectorAll('a[href^="#"]');

  liensInternes.forEach(function (lien) {
    lien.addEventListener("click", function (evenement) {
      var identifiant = lien.getAttribute("href");       // exemple : "#projets"
      var sectionCible = document.querySelector(identifiant);

      // Si la section n'existe pas, on laisse le navigateur faire son travail.
      if (!sectionCible) {
        return;
      }

      // On empêche le saut brutal et on défile doucement à la place.
      evenement.preventDefault();
      sectionCible.scrollIntoView({ behavior: "smooth", block: "start" });

      // Sur téléphone, le menu se referme après le clic.
      fermerMenu();
    });
  });

  /* ---------- 3. ANNÉE ACTUELLE DANS LE PIED DE PAGE ---------- */
  var annee = document.getElementById("annee");

  if (annee) {
    // new Date().getFullYear() renvoie l'année en cours (exemple : 2026).
    annee.textContent = new Date().getFullYear();
  }

  /* ---------- 4. BOUTON « RETOUR EN HAUT » ---------- */
  var boutonHaut = document.getElementById("boutonHaut");

  // Affiche le bouton seulement quand on a descendu la page de plus de 300 pixels.
  function gererBoutonHaut() {
    if (window.scrollY > 300) {
      boutonHaut.classList.add("est-visible");
    } else {
      boutonHaut.classList.remove("est-visible");
    }
  }

  window.addEventListener("scroll", gererBoutonHaut);
  gererBoutonHaut(); // vérifie l'état au chargement de la page

  // Un clic sur le bouton remonte en haut de la page, en douceur.
  boutonHaut.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

});
