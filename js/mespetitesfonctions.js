/* mespetitesfonctions.js
   Comme dans l'exemple du cours, loadLeafletMap() crée la carte
   avec Leaflet 1.9.3 puis lit data/pays.csv pour placer les 70 points.
   Par contre on n'a pas mis les tuiles OpenStreetMap : on voulait
   des continents en couleurs pastel, sans les noms des villes.
   Le fond est donc dessiné avec un fichier GeoJSON des pays
   (voir la page GeoJSON de la doc de Leaflet).
*/

// couleurs pastel des continents
const couleursContinents = {
  "amerique-nord": "#C8D9A6",
  "amerique-sud": "#D8C5DC",
  "europe": "#B1D0E4",
  "afrique": "#F9DDA0",
  "asie": "#F6C3B7",
  "oceanie": "#F8D0A9"
};

// les noms des océans à écrire sur la carte
const oceans = [
  { nom: "Océan<br>Arctique", lat: 76, lon: 2 },
  { nom: "Océan<br>Atlantique", lat: 24, lon: -42 },
  { nom: "Océan<br>Pacifique", lat: 2, lon: -138 },
  { nom: "Océan<br>Pacifique", lat: 22, lon: 166 },
  { nom: "Océan<br>Indien", lat: -24, lon: 78 },
  { nom: "Océan<br>Antarctique", lat: -50, lon: 20 }
];


function loadLeafletMap() {
  // 1) la carte, cadrée sur le monde entier
  const carte = L.map("carte", { zoomSnap: 0.25, maxZoom: 7, maxBounds: [[-75, -200], [86, 225]] });
  carte.fitBounds([[-58, -170], [82, 192]]);
  carte.setMinZoom(carte.getZoom()); // on ne peut pas dézoomer plus loin que le monde entier

  // on cite la source du fond de carte (obligatoire)
  carte.attributionControl.addAttribution("Fond de carte : Natural Earth (domaine public)");

  // 2) le fond : les pays coloriés selon leur continent
  fetch("data/monde.geojson")
    .then(function (reponse) {
      if (!reponse.ok) {
        throw new Error("monde.geojson introuvable");
      }
      return reponse.json();
    })
    .then(function (donnees) {
      L.geoJSON(donnees, {
        interactive: false, // seuls les points sont cliquables
        style: function (pays) {
          return {
            fillColor: couleursContinents[pays.properties.continent],
            fillOpacity: 1,
            color: "#FFFDF8", // frontières fines blanc crème
            weight: 0.8
          };
        }
      }).addTo(carte);

      // 3) les noms des océans (un marqueur qui contient juste du texte)
      oceans.forEach(function (ocean) {
        const etiquette = L.divIcon({
          className: "etiquette-ocean",
          html: ocean.nom,
          iconSize: [180, 46],
          iconAnchor: [90, 23]
        });
        L.marker([ocean.lat, ocean.lon], { icon: etiquette, interactive: false }).addTo(carte);
      });

      // 4) les points des pays, lus dans le CSV
      return fetch("data/pays.csv");
    })
    .then(function (reponse) {
      if (!reponse.ok) {
        throw new Error("pays.csv introuvable");
      }
      return reponse.text();
    })
    .then(function (texte) {
      placerPoints(carte, lireCSV(texte));
    })
    .catch(function (erreur) {
      // ça arrive si on ouvre la page en double-cliquant dessus (file://)
      console.error(erreur);
      const message = document.createElement("p");
      message.className = "erreur-chargement";
      message.textContent = "La carte n'a pas pu charger ses données (" + erreur.message + "). Le site doit être ouvert avec un serveur (Live Server ou GitHub Pages).";
      document.getElementById("carte").appendChild(message);
    });
}


function placerPoints(carte, listePays) {
  // points un peu plus petits sur téléphone
  let rayonDeBase = 4;
  if (window.innerWidth < 600) {
    rayonDeBase = 3.5;
  }

  listePays.forEach(function (pays) {
    // si le CSV a été réenregistré par un tableur français, on remplace la virgule par un point
    const lat = parseFloat(pays.latitude.replace(",", "."));
    const lon = parseFloat(pays.longitude.replace(",", "."));
    if (isNaN(lat) || isNaN(lon)) {
      console.warn("Coordonnées incorrectes pour : " + pays.pays);
      return;
    }

    const point = L.circleMarker([lat, lon], {
      radius: rayonDeBase,
      fillColor: "#C65D32", // terracotta
      fillOpacity: 1,
      color: "#FFFFFF", // bordure blanche
      weight: 1.5
    }).addTo(carte);

    // le nom du pays au survol
    point.bindTooltip(pays.pays, { direction: "top", className: "bulle-pays" });

    // au clic on ouvre la fiche du pays (fonction dans fenetres.js)
    point.on("click", function () {
      ouvrirFenetre("fiche-" + pays.id);
    });
  });
}
