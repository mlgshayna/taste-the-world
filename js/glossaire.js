/* ---------- glossaire.js ----------
   La barre de recherche du glossaire : quand on tape un mot,
   on cache les termes qui ne le contiennent pas
   (on cherche dans le terme, le pays et la définition).
*/

const champRecherche = document.getElementById("recherche-glossaire");
const termes = document.querySelectorAll(".terme");
const messageAucun = document.getElementById("aucun-resultat");

// on enlève les accents et les majuscules pour que "perou" trouve "Pérou"
// (et aussi les lettres des autres langues : hāngī, chicharrón, gulyás...)
function simplifier(texte) {
  return texte.toLowerCase()
    .replace(/[àâäáāã]/g, "a")
    .replace(/[éèêëē]/g, "e")
    .replace(/[îïíīı]/g, "i")
    .replace(/[ôöóōõ]/g, "o")
    .replace(/[ùûüúū]/g, "u")
    .replace(/ñ/g, "n")
    .replace(/ç/g, "c")
    .replace(/œ/g, "oe")
    .replace(/’/g, "'")
    .trim();
}

champRecherche.addEventListener("input", function () {
  const recherche = simplifier(champRecherche.value);
  let nbTrouves = 0;

  termes.forEach(function (terme) {
    if (simplifier(terme.textContent).includes(recherche)) {
      terme.hidden = false;
      nbTrouves = nbTrouves + 1;
    } else {
      terme.hidden = true;
    }
  });

  // message si on ne trouve rien
  messageAucun.hidden = nbTrouves > 0;
});
