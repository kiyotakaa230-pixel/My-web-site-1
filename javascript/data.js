/* Données produits (modifiable). */
(function () {
  const PRODUCTS = [
    // ===== INFORMATIQUE =====
    {
      id: "p1",
      name: "Clavier Mécanique Compact 60%",
      price: 69.9,
      category: "Informatique",
      image: "../images/products/p1.jpg",
      shortDesc: "Frappe précise, format compact.",
      description:
        "Clavier mécanique 60% idéal pour coder et gagner de la place. Switches réactifs, construction solide, look sobre."
    },
    {
      id: "p2",
      name: "Souris Gaming Wireless Pro",
      price: 49.0,
      category: "Informatique",
      image: "../images/products/p2.jpg",
      shortDesc: "Légère, autonomie longue.",
      description:
        "Souris sans fil confortable, capteur précis, plusieurs profils. Parfaite pour le bureau comme pour le gaming."
    },
    {
      id: "p3",
      name: "SSD NVMe 1 To",
      price: 79.9,
      category: "Informatique",
      image: "../images/products/p3.jpg",
      shortDesc: "Démarrages ultra rapides.",
      description:
        "SSD NVMe 1To pour booster PC et laptops compatibles. Gains importants sur le chargement des applis et jeux."
    },
    {
          id: "p16",
          name: "Casque Bluetooth Over-Ear",
          price: 59.9,
          category: "Informatique",
          image: "../images/products/p16.jpg",
          shortDesc: "Confort, micro, autonomie 25h.",
          description:
            "Casque Bluetooth confortable pour visio et musique : micro intégré, isolation correcte, commandes sur l’oreillette. Idéal télétravail."
        },
        {
              id: "p17",
              name: "Écran 24\" Full HD IPS",
              price: 129.9,
              category: "Bureau",
              image: "../images/products/p17.jpg",
              shortDesc: "Couleurs fidèles, 75Hz.",
              description:
                "Écran 24 pouces Full HD IPS, image nette et confortable. Parfait pour bureautique, dev et multimédia. Support inclinable, bords fins."
            },



    // ===== TÉLÉPHONIE =====
    {
      id: "p4",
      name: "Chargeur Rapide USB-C 30W",
      price: 19.9,
      category: "Téléphonie",
      image: "../images/products/p4.jpg",
      shortDesc: "Compact, charge rapide.",
      description:
        "Chargeur USB-C 30W compatible smartphones/tablettes. Format compact pour sac et déplacements."
    },
    {
      id: "p5",
      name: "Coque Antichoc Transparente",
      price: 12.5,
      category: "Téléphonie",
      image: "../images/products/p5.jpg",
      shortDesc: "Protection + design visible.",
      description:
        "Coque transparente antichoc, bords renforcés. Protège des chutes du quotidien sans cacher la couleur du téléphone."
    },
    {
      id: "p6",
      name: "Écouteurs Sans Fil Mini",
      price: 29.9,
      category: "Téléphonie",
      image: "../images/products/p6.jpg",
      shortDesc: "Appels clairs, boîte compacte.",
      description:
        "Écouteurs true wireless avec micro. Connexion stable et format discret, idéal transport et télétravail."
    },

    // ===== OBJETS CONNECTÉS =====
    {
      id: "p7",
      name: "Montre Connectée Sport",
      price: 59.0,
      category: "Objets connectés",
      image: "../images/products/p7.jpg",
      shortDesc: "Suivi activité + notifications.",
      description:
        "Montre connectée pour sport et quotidien : pas, cardio, notifications. Interface simple et autonomie correcte."
    },
    {
      id: "p8",
      name: "Ampoule LED Wi-Fi",
      price: 14.9,
      category: "Objets connectés",
      image: "../images/products/p8.jpg",
      shortDesc: "Ambiances, contrôle via app.",
      description:
        "Ampoule connectée Wi-Fi : intensité et couleurs pilotées depuis smartphone. Pratique pour une ambiance maison."
    },

    // ===== CONNECTIQUE =====
    {
      id: "p9",
      name: "Câble USB-C vers USB-C 2m",
      price: 9.9,
      category: "Connectique",
      image: "../images/products/p9.jpg",
      shortDesc: "Solide, usage quotidien.",
      description:
        "Câble USB-C 2 mètres pour charge et données. Gaine renforcée, idéal maison/bureau."
    },
    {
      id: "p10",
      name: "Hub USB-C 6-en-1",
      price: 39.9,
      category: "Connectique",
      image: "../images/products/p10.jpg",
      shortDesc: "HDMI + USB + SD.",
      description:
        "Hub USB-C pratique pour laptop : ports USB, lecteur SD, HDMI. Parfait pour bureautique et présentations."
    },
    {
      id: "p11",
      name: "Adaptateur HDMI vers VGA",
      price: 11.9,
      category: "Connectique",
      image: "../images/products/p11.jpg",
      shortDesc: "Pour écrans/vidéoprojecteurs.",
      description:
        "Adaptateur HDMI vers VGA pour relier un ordinateur récent à un ancien écran ou vidéoprojecteur."
    },

    // ===== PIÈCES DE RECHANGE =====
    {
      id: "p12",
      name: "Kit Outils Précision (20-en-1)",
      price: 17.9,
      category: "Pièces de rechange",
      image: "../images/products/p12.jpg",
      shortDesc: "Réparations smartphone/PC.",
      description:
        "Kit de tournevis de précision pour petites réparations : téléphone, laptop, manettes. Prise en main confortable."
    },
    {
      id: "p13",
      name: "Pâte Thermique Haute Performance",
      price: 8.9,
      category: "Pièces de rechange",
      image: "../images/products/p13.jpg",
      shortDesc: "Refroidissement CPU/GPU.",
      description:
        "Pâte thermique pour améliorer la dissipation et réduire les températures. Idéal entretien PC."
    },

    // ===== BUREAU =====
    {
      id: "p14",
      name: "Table de Bureau Minimaliste",
      price: 129.0,
      category: "Bureau",
      image: "../images/products/p14.jpg",
      shortDesc: "Stable, look clean.",
      description:
        "Bureau simple et robuste, parfait pour setup informatique. Surface agréable, design minimaliste."
    },
    {
      id: "p15",
      name: "Support Écran Réglable",
      price: 24.9,
      category: "Bureau",
      image: "../images/products/p15.jpg",
      shortDesc: "Ergonomie, gain de place.",
      description:
        "Support d’écran pour améliorer la posture et libérer de l’espace. Réglage facile, style discret."
    }
  ];

  // Ordre des catégories (style boutique informatique)
  const CATEGORY_ORDER = [
    "Toutes",
    "Informatique",
    "Téléphonie",
    "Objets connectés",
    "Connectique",
    "Pièces de rechange",
    "Bureau"
  ];

  // Construit la liste finale : ordre voulu + ajout de catégories inattendues si besoin
  const existing = new Set(PRODUCTS.map(p => p.category));
  const ordered = CATEGORY_ORDER.filter(c => c === "Toutes" || existing.has(c));
  for (const c of existing) if (!ordered.includes(c)) ordered.push(c);

  const CATEGORIES = ordered;

  function normalizeImagePath(imgPath) {
    const isRoot =
      location.pathname.endsWith("/") ||
      location.pathname.endsWith("/index.html") ||
      !location.pathname.includes("/content/");
    if (isRoot) return imgPath.replace("../", "");
    return imgPath;
  }

  const PRODUCTS_WITH_FIXED_PATHS = PRODUCTS.map(p => ({
    ...p,
    image: normalizeImagePath(p.image)
  }));

  window.PRODUCTS = PRODUCTS_WITH_FIXED_PATHS;
  window.CATEGORIES = CATEGORIES;
})();
