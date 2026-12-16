/*
  JASPER'S WINE STORE - MAIN EDIT FILE
  ------------------------------------
  Edit business details, phone number and products here.
  Everything on the website (WhatsApp buttons, footer, cards) reads from this file.
*/

const BUSINESS = {
  name: "Jasper's Wine Store",
  location: "Aku Road Market, same plaza as Kim Zee Pharmacy",
  // WhatsApp number in two formats:
  whatsappDisplay: "09134918227",
  whatsappNumber: "2349134918227", // country code + number, no "+" or spaces
  email: "ellamaria8055@gmail.com",
  hours: "Open daily, call or WhatsApp to confirm",
  // Google Maps link used for "Get directions" and the map on the Contact page
  mapQuery: "Aku Road Market",
  mapLink: "https://www.google.com/maps/search/?api=1&query=Aku+Road+Market",
  mapEmbed: "https://www.google.com/maps?q=Aku+Road+Market&output=embed"
};

/*
  PRODUCTS
  --------
  category: "red" | "white" | "rose" | "sparkling"
  price:    number in naira, no commas or symbol (e.g. 18500 shows as ₦18,500)
  image:    file name inside the images/ folder
  NOTE: These are PLACEHOLDER prices. Update them to your real prices.
*/
const PRODUCTS = [
  // ---------- RED ----------
  {
    name: "Bodega Carmesí Rioja Reserva",
    category: "red",
    size: "750 ml",
    price: 18500,
    description: "Smooth Spanish red with ripe cherry, vanilla and a warm oak finish. Good with grilled meat.",
    image: "images/rioja.jpg",
    badge: "Bestseller"
  },
  {
    name: "Château Valmont Bordeaux Supérieur",
    category: "red",
    size: "750 ml",
    price: 24000,
    description: "Classic French Bordeaux. Deep plum and blackcurrant notes with soft, fine tannins.",
    image: "images/bordeaux.jpg"
  },
  {
    name: "Casa Verde Cabernet Sauvignon",
    category: "red",
    size: "750 ml",
    price: 14500,
    description: "Full-bodied Chilean red with dark berry, pepper and a long, dry finish.",
    image: "images/cabernet.jpg"
  },

  // ---------- WHITE ----------
  {
    name: "Domaine Verlaine Chardonnay",
    category: "white",
    size: "750 ml",
    price: 15500,
    description: "Creamy French white with green apple, peach and a light buttery finish.",
    image: "images/chardonnay.jpg"
  },
  {
    name: "Riva Bianco Pinot Grigio",
    category: "white",
    size: "750 ml",
    price: 11500,
    description: "Crisp and light Italian white. Fresh citrus and pear. Easy drinking.",
    image: "images/pinot-grigio.jpg",
    badge: "Easy pick"
  },
  {
    name: "Selva Verde Sauvignon Blanc",
    category: "white",
    size: "750 ml",
    price: 13000,
    description: "Bright, zesty white with lime, green herb and a clean dry finish.",
    image: "images/sauvignon-blanc.jpg"
  },

  // ---------- ROSÉ ----------
  {
    name: "Côte Rose Provence Rosé",
    category: "rose",
    size: "750 ml",
    price: 16500,
    description: "Pale pink French rosé. Delicate strawberry and white peach. Serve chilled.",
    image: "images/provence-rose.jpg",
    badge: "Customer favourite"
  },
  {
    name: "Rosato di Toscana",
    category: "rose",
    size: "750 ml",
    price: 13500,
    description: "Dry Italian rosé with red berry, rose petal and a fresh mineral finish.",
    image: "images/rosato.jpg"
  },
  {
    name: "Pink Pearl White Zinfandel",
    category: "rose",
    size: "750 ml",
    price: 10500,
    description: "Soft, fruity and slightly sweet rosé with strawberry and watermelon notes.",
    image: "images/white-zinfandel.jpg"
  },

  // ---------- SPARKLING / CHAMPAGNE ----------
  {
    name: "Maison Étoile Brut Champagne",
    category: "sparkling",
    size: "750 ml",
    price: 45000,
    description: "Fine French Champagne. Crisp bubbles, brioche and green apple. For celebrations.",
    image: "images/champagne.jpg",
    badge: "Premium"
  },
  {
    name: "Villa Oro Prosecco Extra Dry",
    category: "sparkling",
    size: "750 ml",
    price: 19500,
    description: "Sparkling Italian white with lively bubbles, pear and a fresh, light finish.",
    image: "images/prosecco.jpg"
  },
  {
    name: "Torre Real Cava Brut",
    category: "sparkling",
    size: "750 ml",
    price: 15000,
    description: "Spanish sparkling wine made the traditional way. Dry, crisp and great value.",
    image: "images/cava.jpg"
  }
];

const CATEGORIES = [
  { id: "red", name: "Red Wine", note: "Bold, smooth and full of flavour" },
  { id: "white", name: "White Wine", note: "Crisp, fresh and easy to enjoy" },
  { id: "rose", name: "Rosé", note: "Light, chilled and refreshing" },
  { id: "sparkling", name: "Sparkling & Champagne", note: "For toasts and celebrations" }
];
