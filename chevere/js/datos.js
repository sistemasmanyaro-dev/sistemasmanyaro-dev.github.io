/* ------------------------------------------------------------------
   BAR RESTAURANTE CHÉVERE · datos de la web
   Este es el único archivo que hay que tocar para cambiar la carta,
   los precios, el horario o el teléfono.

   - precio: en euros, con coma. "" = no se enseña precio.
   - agotado: true  → sale tachado y no se puede apuntar en la comanda
   - encargo: true  → sale el aviso "Por encargo"
   - foto: nombre del archivo de /img y /img/m. redonda: true para las
     fotos con fondo, que se enseñan dentro de un círculo.
------------------------------------------------------------------- */
window.CHEVERE = {
  local: {
    nombre: "Chévere",
    telefono: "974 48 09 78",
    direccion: "Plaza de la Constitución, 6",
    ciudad: "22600 Sabiñánigo (Huesca)",
    mapa: "https://www.google.com/maps/search/?api=1&query=Restaurante+Bar+Ch%C3%A9vere+Sabi%C3%B1%C3%A1nigo",
    reservas: "https://bookings.agorapos.com/reservas/widget/2167/calendario/6e9511d965b90ea993521da1049c60e0b079282e",
    instagram: "https://www.instagram.com/bar_restaurante_chevere/",
    facebook: "https://www.facebook.com/BarRestauranteChevereSabinanigo/",
    abre: "09:00",
    cierra: "24:00"
  },

  /* Pon esto en false cuando los precios sean los de verdad */
  preciosDeMuestra: true,

  /* Los platos que se cantan en la portada. ancho: tamaño sobre la barra */
  gritos: [
    { id: "bravas",    a: "¡Una de",     b: "bravas!",    foto: "bravas",          ancho: 1.00 },
    { id: "calamares", a: "¡Marchando",  b: "calamares!", foto: "calamares-cesta", ancho: 0.78 },
    { id: "cana",      a: "¡Y una",      b: "caña!",      foto: "cana",            ancho: 0.30 },
    { id: "croquetas", a: "¡Otra de",    b: "croquetas!", foto: "croquetas",       ancho: 0.74 },
    { id: "paella",    a: "¡Sale",       b: "paella!",    foto: "paella",          ancho: 1.04 },
    { id: "pinchos",   a: "¡Oído,",      b: "pinchos!",   foto: "pintxos",         ancho: 0.94 },
    { id: "tiramisu",  a: "¡Y un",       b: "tiramisú!",  foto: "tiramisu",        ancho: 0.84 }
  ],

  /* Las comandas colgadas de la portada: categoría y platos que se leen */
  comandas: [
    { cat: "tapas",   foto: "calamares", platos: ["bravas", "croquetas", "calamares", "jamon"] },
    { cat: "huevos",  foto: "ensalada",  platos: ["ensalada-cabra", "huevos-foie", "huevos-gulas", "crepe"] },
    { cat: "arroces", foto: "arroz",     platos: ["paella", "bogavante"] },
    { cat: "brasa",   foto: "chuleton-c", redonda: true, platos: ["chuleton", "solomillo", "secreto", "bacalao"] },
    { cat: "postres", foto: "tarta",     platos: ["tiramisu", "ferrero"] },
    { cat: "beber",   foto: "vino",      platos: ["cana", "vino", "refresco", "cafe"] }
  ],

  carta: [
    {
      id: "tapas",
      nombre: { es: "Tapas y raciones", en: "Tapas and sharing plates", fr: "Tapas et assiettes" },
      platos: [
        { id: "bravas",    foto: "bravas",          precio: "5,50",  nombre: { es: "Patatas bravas", en: "Patatas bravas", fr: "Patatas bravas" }, texto: { es: "Con su salsa, que pica lo justo.", en: "Fried potatoes with our mildly spicy sauce.", fr: "Pommes de terre frites, sauce un peu piquante." } },
        { id: "croquetas", foto: "croquetas",       precio: "8,00",  nombre: { es: "Croquetas", en: "Croquettes", fr: "Croquettes" }, texto: { es: "Crujientes por fuera, cremosas por dentro.", en: "Crisp outside, creamy inside.", fr: "Croustillantes dehors, crémeuses dedans." } },
        { id: "calamares", foto: "calamares-cesta", precio: "10,50", nombre: { es: "Calamares a la andaluza", en: "Fried calamari", fr: "Calamars à l'andalouse" }, texto: { es: "Recién fritos y con limón.", en: "Freshly fried, with lemon.", fr: "Frits minute, avec citron." } },
        { id: "pinchos",   foto: "pintxos",         precio: "2,80",  nombre: { es: "Pincho de la barra", en: "Bar pintxo", fr: "Pintxo du comptoir" }, texto: { es: "Mira la barra y señala.", en: "Have a look at the bar and point.", fr: "Regardez le comptoir et choisissez." } },
        { id: "jamon",                              precio: "16,00", nombre: { es: "Jamón de bodega con tostadas", en: "Cured ham with toast", fr: "Jambon affiné et pain grillé" }, texto: { es: "Plato para compartir.", en: "A plate to share.", fr: "Assiette à partager." } },
        { id: "quesos",    foto: "quesos", redonda: true, precio: "14,00", nombre: { es: "Plato de quesos", en: "Cheese plate", fr: "Assiette de fromages" }, texto: { es: "Tête de Moine, cabra al pimentón y brie con membrillo y nueces.", en: "Tête de Moine, paprika goat's cheese, and brie with quince and walnuts.", fr: "Tête de Moine, chèvre au paprika et brie, coing et noix." } }
      ]
    },
    {
      id: "huevos",
      nombre: { es: "Ensaladas y huevos", en: "Salads and eggs", fr: "Salades et œufs" },
      platos: [
        { id: "ensalada-cabra", foto: "ensalada", precio: "10,50", nombre: { es: "Ensalada de queso de cabra", en: "Goat's cheese salad", fr: "Salade de chèvre chaud" }, texto: { es: "Queso a la plancha y fruta.", en: "Grilled cheese and fruit.", fr: "Fromage grillé et fruits." } },
        { id: "huevos-foie",  foto: "huevos-rotos", redonda: true, precio: "14,50", nombre: { es: "Huevos rotos con foie", en: "Broken eggs with foie gras", fr: "Œufs cassés au foie gras" }, texto: { es: "Uno de los platos estrella.", en: "One of our star dishes.", fr: "Un de nos plats phares." } },
        { id: "huevos-gulas",                     precio: "13,50", nombre: { es: "Huevos rotos con gulas y gambas", en: "Broken eggs with baby eels and prawns", fr: "Œufs cassés, civelles et crevettes" }, texto: { es: "El otro plato estrella.", en: "The other star dish.", fr: "L'autre plat phare." } },
        { id: "crepe",                            precio: "9,50",  nombre: { es: "Crepe de espinacas con ricotta", en: "Spinach and ricotta crêpe", fr: "Crêpe épinards et ricotta" }, texto: { es: "Gratinada al horno.", en: "Oven gratin.", fr: "Gratinée au four." } }
      ]
    },
    {
      id: "arroces",
      nombre: { es: "Arroces", en: "Rice", fr: "Riz" },
      nota: { es: "Precio por persona, mínimo dos.", en: "Price per person, minimum two.", fr: "Prix par personne, minimum deux." },
      platos: [
        { id: "paella",    foto: "paella", encargo: true, precio: "16,00", nombre: { es: "Paella de marisco", en: "Seafood paella", fr: "Paella aux fruits de mer" }, texto: { es: "Avísanos con tiempo y la tienes a tu hora.", en: "Let us know ahead and it will be ready for you.", fr: "Prévenez-nous à l'avance, elle sera prête." } },
        { id: "bogavante", foto: "arroz",  encargo: true, precio: "22,00", nombre: { es: "Arroz con bogavante", en: "Lobster rice", fr: "Riz au homard" }, texto: { es: "Para los días de celebrar.", en: "For days worth celebrating.", fr: "Pour les jours de fête." } }
      ]
    },
    {
      id: "brasa",
      nombre: { es: "Carnes y pescado", en: "Meat and fish", fr: "Viandes et poisson" },
      platos: [
        { id: "chuleton",  foto: "chuleton-c", redonda: true, precio: "48,00", nombre: { es: "Chuletón de vaca madurada, 1 kg", en: "Dry-aged beef chop, 1 kg", fr: "Côte de bœuf maturée, 1 kg" }, texto: { es: "Con patata asada y pimientos de Padrón.", en: "With baked potato and Padrón peppers.", fr: "Pomme de terre au four et piments de Padrón." } },
        { id: "solomillo",                         precio: "26,00", nombre: { es: "Solomillo de vaca madurada", en: "Dry-aged beef tenderloin", fr: "Filet de bœuf maturé" }, texto: { es: "Pieza de 350 a 400 g.", en: "350 to 400 g cut.", fr: "Pièce de 350 à 400 g." } },
        { id: "secreto",                           precio: "15,50", nombre: { es: "Secreto ibérico", en: "Iberian pork secreto", fr: "Secreto ibérique" }, texto: { es: "A la parrilla.", en: "Grilled.", fr: "Grillé." } },
        { id: "pechugas",                          precio: "10,50", nombre: { es: "Pechugas a la parrilla", en: "Grilled chicken breast", fr: "Blancs de poulet grillés" }, texto: { es: "Sencillas y jugosas.", en: "Simple and juicy.", fr: "Simples et juteux." } },
        { id: "bacalao",                           precio: "17,00", nombre: { es: "Bacalao en salsa verde", en: "Cod in green sauce", fr: "Cabillaud sauce verte" }, texto: { es: "Salsa de perejil para mojar pan.", en: "Parsley sauce, made for bread.", fr: "Sauce au persil, à saucer." } },
        { id: "patata",                            precio: "5,00",  nombre: { es: "Patata asada", en: "Baked potato", fr: "Pomme de terre au four" }, texto: { es: "Para acompañar.", en: "On the side.", fr: "En accompagnement." } }
      ]
    },
    {
      id: "postres",
      nombre: { es: "Postres", en: "Desserts", fr: "Desserts" },
      platos: [
        { id: "tiramisu", foto: "tiramisu", precio: "5,50", nombre: { es: "Tiramisú", en: "Tiramisu", fr: "Tiramisu" }, texto: { es: "Con su café y su cacao.", en: "Coffee and cocoa, as it should be.", fr: "Café et cacao, comme il faut." } },
        { id: "ferrero",  foto: "tarta",    precio: "5,50", nombre: { es: "Tarta Ferrero", en: "Ferrero cake", fr: "Gâteau Ferrero" }, texto: { es: "Chocolate y avellana.", en: "Chocolate and hazelnut.", fr: "Chocolat et noisette." } }
      ]
    },
    {
      id: "beber",
      nombre: { es: "Para beber", en: "Drinks", fr: "Boissons" },
      platos: [
        { id: "cana",     foto: "cana", precio: "2,20", nombre: { es: "Caña", en: "Draught beer", fr: "Bière pression" }, texto: { es: "Fría y bien tirada.", en: "Cold and properly poured.", fr: "Bien fraîche." } },
        { id: "vino",     foto: "vino", precio: "2,80", nombre: { es: "Copa de vino tinto", en: "Glass of red wine", fr: "Verre de vin rouge" }, texto: { es: "Pregunta qué hay abierto.", en: "Ask what is open today.", fr: "Demandez ce qui est ouvert." } },
        { id: "refresco",               precio: "2,40", nombre: { es: "Refresco", en: "Soft drink", fr: "Soda" }, texto: { es: "", en: "", fr: "" } },
        { id: "agua",                   precio: "1,60", nombre: { es: "Agua mineral", en: "Mineral water", fr: "Eau minérale" }, texto: { es: "Con gas o sin gas.", en: "Still or sparkling.", fr: "Plate ou gazeuse." } },
        { id: "cafe",                   precio: "1,40", nombre: { es: "Café", en: "Coffee", fr: "Café" }, texto: { es: "Solo, cortado o con leche.", en: "Black, or with milk.", fr: "Noir ou au lait." } }
      ]
    }
  ]
};
