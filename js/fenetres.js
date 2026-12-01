/* ---------- fenetres.js ----------
   La fenêtre qui s'ouvre au milieu de l'écran :
   - pour les 70 fiches (quand on clique sur un point)
   - pour les liens du pied de page (sources, remerciements, crédits)
*/

// les éléments de la fenêtre (déjà écrits dans le HTML)
const fondFenetre = document.getElementById("fond-fenetre");
const contenuFenetre = document.getElementById("contenu-fenetre");
const boutonFermer = document.querySelector(".bouton-fermer");


// fonction pour lire un CSV séparé par des ;
// la 1ère ligne contient les noms des colonnes
function lireCSV(texte) {
  const lignes = texte.trim().split(/\r?\n/); // marche aussi si le fichier vient de Windows
  const colonnes = lignes[0].split(";");
  const resultat = [];

  for (let i = 1; i < lignes.length; i++) {
    if (lignes[i].replace(/;/g, "").trim() === "") {
      continue; // on saute les lignes vides
    }
    const valeurs = lignes[i].split(";");
    const objet = {};
    for (let j = 0; j < colonnes.length; j++) {
      objet[colonnes[j]] = valeurs[j];
    }
    resultat.push(objet);
  }
  return resultat;
}


// ouvrir la fenêtre avec le contenu qui a cet id (ex : "fiche-maroc" ou "sources")
// les fiches sont écrites dans le HTML mais cachées : on en met une copie dans la fenêtre
function ouvrirFenetre(idContenu) {
  const source = document.getElementById(idContenu);
  if (source === null) {
    console.warn("Fiche introuvable : " + idContenu);
    return;
  }

  contenuFenetre.textContent = ""; // on vide la fenêtre
  const copie = source.cloneNode(true);
  copie.removeAttribute("id"); // sinon il y aurait deux fois le même id
  contenuFenetre.appendChild(copie);

  fondFenetre.classList.add("ouverte");
  document.body.classList.add("fenetre-ouverte");
  contenuFenetre.scrollTop = 0; // on revient en haut de la fiche
}


// fermer la fenêtre (la carte n'a pas bougé derrière)
function fermerFenetre() {
  fondFenetre.classList.remove("ouverte");
  document.body.classList.remove("fenetre-ouverte");
  contenuFenetre.textContent = "";
}

// on ferme avec la croix...
boutonFermer.addEventListener("click", fermerFenetre);

// ... avec un clic à côté de la fenêtre ...
fondFenetre.addEventListener("click", function (evenement) {
  if (evenement.target === fondFenetre) {
    fermerFenetre();
  }
});

// ... ou avec la touche Échap
document.addEventListener("keydown", function (evenement) {
  if (evenement.key === "Escape") {
    fermerFenetre();
  }
});


// les liens du pied de page ouvrent aussi la fenêtre
const liensPied = document.querySelectorAll(".lien-fenetre");

liensPied.forEach(function (lien) {
  lien.addEventListener("click", function (evenement) {
    evenement.preventDefault(); // on reste sur la page
    ouvrirFenetre(lien.getAttribute("data-cible"));
  });
});
