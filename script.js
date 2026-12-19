const WHATSAPP_VENDEUR = "22790225754";
const EMAIL_VENDEUR = "sidikou@gmail.com";

const PRODUITS = [
  {
    id: "laptop",
    nom: "PC Portable Pro 14\"",
    categorie: "pc",
    specs: "Core i5, 16 Go RAM, SSD 512 Go",
    prix: 385000,
    image: "img/laptop.jpg"
  },
  {
    id: "ecran",
    nom: "Écran IPS 24\" Full HD",
    categorie: "pc",
    specs: "100 Hz, HDMI et DisplayPort",
    prix: 95000,
    image: "img/ecran.jpg"
  },
  {
    id: "ssd",
    nom: "SSD NVMe 1 To",
    categorie: "stockage",
    specs: "M.2 PCIe Gen4",
    prix: 58000,
    image: "img/ssd.jpg"
  },
  {
    id: "clavier",
    nom: "Clavier mécanique AZERTY",
    categorie: "accessoires",
    specs: "Filaire USB-C, rétroéclairé",
    prix: 32000,
    image: "img/clavier.jpg"
  },
  {
    id: "souris",
    nom: "Souris sans fil ergonomique",
    categorie: "accessoires",
    specs: "2,4 GHz + Bluetooth",
    prix: 14000,
    image: "img/souris.jpg"
  },
   {
    id: "souris2",
    nom: "Souris sans fil ergonomique",
    categorie: "accessoires",
    specs: "2,4 GHz + Bluetooth",
    prix: 14000,
    image: "img/t.jpg"
  },
  {
    id: "routeur",
    nom: "Routeur Wi-Fi 6 double bande",
    categorie: "accessoires",
    specs: "4 ports Gigabit",
    prix: 45000,
    image: "img/routeur.jpg"
  },
  {
    id: "imprimante",
    nom: "Imprimante Laser Multifonction",
    categorie: "pc",
    specs: "Impression, scan, copie, Wi-Fi, recto-verso",
    prix: 145000,
    image: "img/imprimante.jpg"
  },
  {
    id: "onduleur",
    nom: "Onduleur Line-Interactive 1200 VA",
    categorie: "accessoires",
    specs: "Écran LCD, 4 prises protégées",
    prix: 68000,
    image: "img/onduleur.jpg"
  },
  {
    id: "disque-externe",
    nom: "Disque Dur Externe SSD 1 To",
    categorie: "stockage",
    specs: "Boîtier aluminium, USB-C haute vitesse",
    prix: 55000,
    image: "img/disque-externe.jpg"
  },
  {
    id: "casque",
    nom: "Casque Audio avec Micro",
    categorie: "accessoires",
    specs: "Réduction de bruit, idéal visioconférence",
    prix: 26000,
    image: "img/casque.jpg"
  },
  {
    id: "projecteur",
    nom: "Vidéoprojecteur LED Portable",
    categorie: "pc",
    specs: "Full HD 1080p, HDMI et USB",
    prix: 120000,
    image: "img/projecteur.jpg"
  },
  {
    id: "camera",
    nom: "Caméra de Surveillance Wi-Fi",
    categorie: "accessoires",
    specs: "Vision nocturne, rotation 360°",
    prix: 28000,
    image: "img/camera.jpg"
  },
  {
    id: "hub-usbc",
    nom: "Station d'accueil Hub USB-C 7-en-1",
    categorie: "accessoires",
    specs: "HDMI 4K, 3x USB 3.0, lecteur SD, charge PD",
    prix: 22000,
    image: "img/hub-usbc.jpg"
  },
  {
    id: "tablette",
    nom: "Tablette Tactile 11 pouces",
    categorie: "pc",
    specs: "Écran Full HD, 8 Go RAM, 128 Go",
    prix: 165000,
    image: "img/tablette.jpg"
  }

];

const panier = new Map();
const grille = document.getElementById("grille-produits");
const listePanier = document.getElementById("liste-panier");
const totalPanier = document.getElementById("total-panier");
const form = document.getElementById("form-commande");
const btnEmail = document.getElementById("btn-email");
const statut = document.getElementById("message-statut");

function formaterPrix(valeur) {
  return `${valeur.toLocaleString("fr-FR")} FCFA`;
}

const champRecherche = document.getElementById("champ-recherche");
const btnHaut = document.getElementById("btn-haut");
const btnBas = document.getElementById("btn-bas");

let categorieActive = "tous";
let texteRecherche = "";

function afficherProduits() {
  const terme = texteRecherche.trim().toLowerCase();

  const liste = PRODUITS.filter((p) => {
    const okCategorie = categorieActive === "tous" || p.categorie === categorieActive;
    const okRecherche =
      !terme ||
      p.nom.toLowerCase().includes(terme) ||
      p.specs.toLowerCase().includes(terme);
    return okCategorie && okRecherche;
  });

  if (liste.length === 0) {
    grille.innerHTML = `<p class="aucun-resultat">Aucun produit ne correspond à « ${texteRecherche} ».</p>`;
    return;
  }

  grille.innerHTML = liste.map((p) => `
    <article class="carte">
      <img src="${p.image}" alt="${p.nom}">
      <div class="carte-corps">
        <h3>${p.nom}</h3>
        <p class="specs">${p.specs}</p>
        <p class="prix">${formaterPrix(p.prix)}</p>
        <button type="button" class="btn-ajout" data-ajout="${p.id}">Ajouter</button>
      </div>
    </article>
  `).join("");
}

document.querySelectorAll(".filtre").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".filtre.actif").classList.remove("actif");
    btn.classList.add("actif");
    categorieActive = btn.dataset.categorie;
    afficherProduits();
  });
});

champRecherche.addEventListener("input", (e) => {
  texteRecherche = e.target.value;
  afficherProduits();
});

btnHaut.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

btnBas.addEventListener("click", () => {
  document.getElementById("commande").scrollIntoView({ behavior: "smooth" });
});

function mettreAJourFleches() {
  btnHaut.classList.toggle("cache", window.scrollY < 200);
}

window.addEventListener("scroll", mettreAJourFleches, { passive: true });
mettreAJourFleches();


function afficherPanier() {
  if (panier.size === 0) {
    listePanier.innerHTML = "<li>Aucun article sélectionné.</li>";
    totalPanier.textContent = formaterPrix(0);
    return;
  }

  let total = 0;
  const lignes = [];

  for (const [id, quantite] of panier.entries()) {
    const produit = PRODUITS.find((p) => p.id === id);
    const sousTotal = produit.prix * quantite;
    total += sousTotal;

    lignes.push(`
      <li class="ligne-panier">
        <div>
          <strong>${produit.nom}</strong><br>
          <small>${formaterPrix(sousTotal)}</small>
        </div>
        <div class="qte">
          <button type="button" data-delta="-1" data-id="${id}" aria-label="Retirer">−</button>
          <span>${quantite}</span>
          <button type="button" data-delta="1" data-id="${id}" aria-label="Ajouter">+</button>
        </div>
      </li>
    `);
  }

  listePanier.innerHTML = lignes.join("");
  totalPanier.textContent = formaterPrix(total);
}

function construireMessage() {
  if (panier.size === 0) {
    statut.textContent = "Ajoutez au moins un article avant d'envoyer.";
    return null;
  }

  if (!form.reportValidity()) return null;

  const donnees = new FormData(form);
  let total = 0;
  const articles = [];

  for (const [id, quantite] of panier.entries()) {
    const produit = PRODUITS.find((p) => p.id === id);
    const sousTotal = produit.prix * quantite;
    total += sousTotal;
    articles.push(`- ${produit.nom} x${quantite} : ${formaterPrix(sousTotal)}`);
  }

  return [
    "Bonjour, je souhaite commander :",
    ...articles,
    `Total estimé : ${formaterPrix(total)}`,
    "",
    `Nom : ${donnees.get("nom")}`,
    `Téléphone : ${donnees.get("telephone")}`,
    `E-mail : ${donnees.get("email") || "Non renseigné"}`,
    `Ville : ${donnees.get("ville")}`,
    `Adresse : ${donnees.get("adresse")}`,
    `Notes : ${donnees.get("notes") || "Aucune"}`
  ].join("\n");
}

document.querySelectorAll(".filtre").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".filtre.actif").classList.remove("actif");
    btn.classList.add("actif");
    afficherProduits(btn.dataset.categorie);
  });
});

grille.addEventListener("click", (e) => {
  const id = e.target.dataset.ajout;
  if (!id) return;
  panier.set(id, (panier.get(id) || 0) + 1);
  statut.textContent = "";
  afficherPanier();
});

listePanier.addEventListener("click", (e) => {
  const id = e.target.dataset.id;
  const delta = Number(e.target.dataset.delta);
  if (!id || !delta) return;

  const nouvelleQte = (panier.get(id) || 0) + delta;
  if (nouvelleQte <= 0) panier.delete(id);
  else panier.set(id, nouvelleQte);

  afficherPanier();
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const message = construireMessage();
  if (!message) return;

  const url = "https://wa.me" + "/" + WHATSAPP_VENDEUR + "?text=" + encodeURIComponent(message);


  window.open(url, "_blank", "noopener");
  statut.textContent = "Récapitulatif prêt dans WhatsApp.";
});

btnEmail.addEventListener("click", () => {
  const message = construireMessage();
  if (!message) return;

  const sujet = encodeURIComponent("Nouvelle commande matériel informatique");
  const corps = encodeURIComponent(message);
  window.location.href = `mailto:${EMAIL_VENDEUR}?subject=${sujet}&body=${corps}`;
  statut.textContent = "Récapitulatif ouvert dans votre messagerie.";
});

afficherProduits();
afficherPanier();
