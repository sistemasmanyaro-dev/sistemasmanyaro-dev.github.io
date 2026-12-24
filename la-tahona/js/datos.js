/* ------------------------------------------------------------------
   LA TAHONA DE LA ERA · datos de la web
   Este es el único archivo que hay que tocar para cambiar la carta,
   los precios, el horario o el teléfono.

   - precio: texto tal cual se enseña ("" = no se enseña precio)
   - agotado: true  → el producto sale tachado como "Hoy no queda"
   - foto: nombre del archivo de /img y /img/m (sin extensión)
------------------------------------------------------------------- */
window.TAHONA = {
  local: {
    telefono: "626 035 805",
    direccion: "Avenida del Ejército, 42",
    ciudad: "22600 Sabiñánigo (Huesca)",
    mapa: "https://share.google/Hse3eWuaDUyVgSXN8",
    instagram: "https://www.instagram.com/latahonadelaera",
    abre: "08:00",
    cierra: "14:00"
  },

  /* Pon esto en false cuando los precios sean los de verdad */
  preciosDeMuestra: true,

  /* Los ocho cafés que giran en la portada */
  rueda: [
    { id: "frappe",         a: "Frappé",     b: "de caramelo", texto: "Espresso, leche y hielo picado, con nata y caramelo por encima.", foto: "frappe",         alto: 1.00, dx: 4,  fondo: "#E7C48C" },
    { id: "cappuccino",     a: "Cappuccino", b: "cremoso",     texto: "Espresso y mucha leche espumada, dibujada a mano.",               foto: "cappuccino",     alto: 0.66, dx: 0,  fondo: "#DCCBB6" },
    { id: "latte-vainilla", a: "Latte",      b: "de vainilla", texto: "Café con leche en vaso alto y sirope de vainilla.",               foto: "vainilla",       alto: 0.80, dx: 0,  fondo: "#EBDFAE" },
    { id: "chocolate",      a: "Chocolate",  b: "con nata",    texto: "Chocolate a la taza, nata montada y sirope de cacao.",            foto: "chocolate",      alto: 0.82, dx: 0,  fondo: "#D6B7A2" },
    { id: "cafe-leche",     a: "Café",       b: "con leche",   texto: "El de todas las mañanas, hecho despacio.",                        foto: "cafe-con-leche", alto: 0.76, dx: 0,  fondo: "#CFD8B4" },
    { id: "caramelo-hielo", a: "Caramelo",   b: "con hielo",   texto: "Café frío con leche y caramelo, para los días de sol.",           foto: "caramelo-hielo", alto: 0.94, dx: 8,  fondo: "#C6D6CD" },
    { id: "cortado",        a: "Cortado",    b: "en vaso",     texto: "Corto de leche y con su crema.",                                  foto: "cortado",        alto: 0.74, dx: 0,  fondo: "#D3C4B3" },
    { id: "cafe-hielo",     a: "Café",       b: "con hielo",   texto: "Espresso recién hecho, vaso ancho y mucho hielo.",                foto: "cafe-hielo",     alto: 0.68, dx: 0,  fondo: "#BFD0D0" }
  ],

  vitrina: ["croissant", "tarta-queso", "magdalena", "tostada-jamon", "pan"],

  carta: [
    {
      id: "cafe",
      nombre: { es: "Café", en: "Coffee", fr: "Café" },
      productos: [
        { id: "espresso",   foto: "espresso",       precio: "1,30", nombre: { es: "Espresso", en: "Espresso", fr: "Expresso" }, texto: { es: "Corto e intenso.", en: "Short and intense.", fr: "Court et intense." } },
        { id: "cortado",    foto: "cortado",        precio: "1,50", nombre: { es: "Cortado", en: "Cortado", fr: "Noisette" }, texto: { es: "Corto de leche y con su crema.", en: "Espresso with a dash of milk.", fr: "Expresso avec une pointe de lait." } },
        { id: "americano",  foto: "americano",      precio: "1,60", nombre: { es: "Americano", en: "Americano", fr: "Café allongé" }, texto: { es: "Espresso alargado con agua.", en: "Espresso topped up with hot water.", fr: "Expresso allongé à l'eau." } },
        { id: "cafe-leche", foto: "cafe-con-leche", precio: "1,80", nombre: { es: "Café con leche", en: "Café con leche (white coffee)", fr: "Café au lait" }, texto: { es: "El de todas las mañanas.", en: "The everyday Spanish classic.", fr: "Le classique du matin." } },
        { id: "cappuccino", foto: "cappuccino",     precio: "2,20", nombre: { es: "Cappuccino", en: "Cappuccino", fr: "Cappuccino" }, texto: { es: "Con mucha leche espumada.", en: "With plenty of foamed milk.", fr: "Avec beaucoup de mousse de lait." } }
      ]
    },
    {
      id: "sabores",
      nombre: { es: "Con sabor", en: "Flavoured", fr: "Aromatisés" },
      productos: [
        { id: "latte-vainilla", foto: "vainilla",    precio: "3,20", nombre: { es: "Latte de vainilla", en: "Vanilla latte", fr: "Latte vanille" }, texto: { es: "Con sirope de vainilla.", en: "With vanilla syrup.", fr: "Avec sirop de vanille." } },
        { id: "latte-avellana",                      precio: "3,20", nombre: { es: "Latte de avellana", en: "Hazelnut latte", fr: "Latte noisette" }, texto: { es: "Con sirope de avellana.", en: "With hazelnut syrup.", fr: "Avec sirop de noisette." } },
        { id: "mocca",          foto: "chocolate-2", precio: "3,20", nombre: { es: "Café con chocolate", en: "Mocha", fr: "Café au chocolat" }, texto: { es: "Espresso, chocolate, leche y nata.", en: "Espresso, chocolate, milk and cream.", fr: "Expresso, chocolat, lait et crème." } },
        { id: "chocolate",      foto: "chocolate",   precio: "3,00", nombre: { es: "Chocolate con nata", en: "Hot chocolate with cream", fr: "Chocolat chaud et chantilly" }, texto: { es: "Chocolate a la taza y nata montada.", en: "Thick hot chocolate and whipped cream.", fr: "Chocolat chaud épais et chantilly." } }
      ]
    },
    {
      id: "frios",
      nombre: { es: "Fríos", en: "Iced", fr: "Glacés" },
      productos: [
        { id: "frappe",         foto: "frappe",         precio: "4,20", nombre: { es: "Frappé de caramelo", en: "Caramel frappé", fr: "Frappé caramel" }, texto: { es: "Hielo picado, nata y caramelo.", en: "Crushed ice, whipped cream and caramel.", fr: "Glace pilée, chantilly et caramel." } },
        { id: "caramelo-hielo", foto: "caramelo-hielo", precio: "3,80", nombre: { es: "Caramelo con hielo", en: "Iced caramel latte", fr: "Latte glacé caramel" }, texto: { es: "Café frío, leche y caramelo.", en: "Cold coffee, milk and caramel.", fr: "Café froid, lait et caramel." } },
        { id: "latte-hielo",    foto: "latte-hielo",    precio: "3,50", nombre: { es: "Latte con hielo", en: "Iced latte", fr: "Latte glacé" }, texto: { es: "Leche fría y espresso por encima.", en: "Cold milk with espresso poured on top.", fr: "Lait froid et expresso versé dessus." } },
        { id: "cafe-hielo",     foto: "cafe-hielo",     precio: "1,80", nombre: { es: "Café con hielo", en: "Coffee over ice", fr: "Café avec glaçons" }, texto: { es: "Espresso y vaso con hielo.", en: "Espresso and a glass of ice.", fr: "Expresso et un verre de glaçons." } }
      ]
    },
    {
      id: "obrador",
      nombre: { es: "Bollería y tartas", en: "Pastries and cakes", fr: "Viennoiseries et gâteaux" },
      productos: [
        { id: "tarta-queso", foto: "tarta-queso", precio: "4,50", nombre: { es: "Tarta de queso", en: "Baked cheesecake", fr: "Cheesecake au four" }, texto: { es: "La especialidad. Cremosa por dentro.", en: "The house speciality. Creamy inside.", fr: "La spécialité. Fondante à cœur." } },
        { id: "croissant",   foto: "croissant",   precio: "1,80", nombre: { es: "Croissant", en: "Croissant", fr: "Croissant" }, texto: { es: "Solo o relleno de chocolate.", en: "Plain or filled with chocolate.", fr: "Nature ou fourré au chocolat." } },
        { id: "magdalena",   foto: "magdalena",   precio: "2,80", nombre: { es: "Magdalena de chocolate", en: "Chocolate muffin", fr: "Muffin au chocolat" }, texto: { es: "Grande, tierna y con nueces.", en: "Big, soft and topped with walnuts.", fr: "Grand, moelleux et aux noix." } },
        { id: "tarta-dia",                        precio: "3,80", nombre: { es: "Tarta del día", en: "Cake of the day", fr: "Gâteau du jour" }, texto: { es: "Pregunta qué ha salido hoy.", en: "Ask what we baked today.", fr: "Demandez celui du jour." } }
      ]
    },
    {
      id: "salado",
      nombre: { es: "Tostadas y pan", en: "Toast and bread", fr: "Tartines et pain" },
      productos: [
        { id: "tostada-jamon", foto: "tostada-jamon", precio: "4,50", nombre: { es: "Tostada de jamón", en: "Toast with cured ham", fr: "Tartine au jambon" }, texto: { es: "Pan de la casa, tomate y jamón bien cortado.", en: "House bread, tomato and thinly sliced ham.", fr: "Pain maison, tomate et jambon finement tranché." } },
        { id: "tostada-brie",                         precio: "4,20", nombre: { es: "Tostada de brie", en: "Toast with brie", fr: "Tartine au brie" }, texto: { es: "Queso brie fundido.", en: "Melted brie cheese.", fr: "Brie fondu." } },
        { id: "pan",           foto: "pan",           precio: "3,50", nombre: { es: "Pan de hogaza", en: "Country loaf", fr: "Pain de campagne" }, texto: { es: "Pieza entera, para llevar.", en: "Whole loaf, to take away.", fr: "Pièce entière, à emporter." } },
        { id: "hogaza",        foto: "hogaza",        precio: "2,00", nombre: { es: "Media hogaza", en: "Half loaf", fr: "Demi-pain" }, texto: { es: "Miga abierta y corteza tostada.", en: "Open crumb, toasted crust.", fr: "Mie alvéolée, croûte dorée." } }
      ]
    }
  ]
};
