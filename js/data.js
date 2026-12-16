/*
  JASPER'S WINE STORE - MAIN EDIT FILE
  ------------------------------------
  Edit business details, phone number and products here.
  Everything on the website (WhatsApp buttons, footer, cards) reads from this file.

  IMPORTANT: The prices below are PLACEHOLDERS. Change them to your real prices.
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
  category: "red" | "white" | "rose" | "sparkling" | "soft"
  price:    number in naira, no commas or symbol (e.g. 9500 shows as ₦9,500)
  image:    optional. Use a real shop photo from the images/ folder.
            Leave it out (or set to "") for products with no photo yet;
            the card will show a clean label panel instead.
  badge:    optional short tag shown on the card.
  All prices are PLACEHOLDER prices. Update them to your real prices.
*/
const PRODUCTS = [
  // ---------- RED WINE ----------
  {
    name: "Four Cousins Natural Sweet Red Wine",
    category: "red",
    size: "75 cl",
    price: 9500,
    description: "Soft, fruity South African red with sweet berry notes. Easy to enjoy chilled or at room temperature.",
    image: "images/IMG-20261216-WA0104.jpg",
    alt: "Bottle of Four Cousins Natural Sweet Red Wine held in front of the shop shelves",
    badge: "Shop favourite"
  },
  {
    name: "4th Street Sweet Red Wine",
    category: "red",
    size: "75 cl",
    price: 8000,
    description: "Sweet, smooth red wine with ripe plum and berry flavour. A popular pick for parties.",
    image: "images/IMG-20261216-WA0107.jpg",
    alt: "Bottle of 4th Street Sweet Red Wine held up inside the shop",
    badge: "Great value"
  },
  {
    name: "Baron Romero Spanish Red Wine",
    category: "red",
    size: "75 cl",
    price: 8500,
    description: "Medium-bodied Spanish red with soft tannins and juicy red fruit.",
    image: "images/IMG-20261216-WA0098.jpg",
    alt: "Bottle of Baron Romero Spanish Red Wine held in front of the shop shelves"
  },
  {
    name: "Lamothe Parrot Classic Red",
    category: "red",
    size: "75 cl",
    price: 10500,
    description: "Smooth French red with dark fruit and a gentle spicy finish.",
    image: "images/IMG-20261216-WA0108.jpg",
    alt: "Bottle of Lamothe Parrot Classic Red wine held in the shop"
  },
  {
    name: "Asconi Agor Liqueur Red Wine",
    category: "red",
    size: "750 ml",
    price: 13500,
    description: "Rich Moldovan red liqueur wine with a deep, sweet grape taste. 16% vol.",
    image: "images/IMG-20261216-WA0109.jpg",
    alt: "Bottle of Asconi Agor Liqueur Red Wine with a dark gold label held in the shop"
  },
  {
    name: "Carlo Rossi California Red",
    category: "red",
    size: "75 cl",
    price: 12500,
    description: "Famous easy-drinking red with ripe berry flavour. A reliable table wine."
  },
  {
    name: "Escudo Rojo Reserva Cabernet Sauvignon",
    category: "red",
    size: "75 cl",
    price: 28000,
    description: "Chilean reserve red, full-bodied with blackcurrant and a long finish."
  },
  {
    name: "Two Oceans Cabernet Sauvignon",
    category: "red",
    size: "75 cl",
    price: 14500,
    description: "Smooth South African red with plum, cherry and a soft oak touch."
  },
  {
    name: "Nederburg The Winemasters Cabernet Sauvignon",
    category: "red",
    size: "75 cl",
    price: 19000,
    description: "Rich and rounded red with dark berries, spice and fine tannins."
  },
  {
    name: "Chamdor Red",
    category: "red",
    size: "75 cl",
    price: 7500,
    description: "Light, easy red for everyday meals and small gatherings."
  },

  // ---------- WHITE WINE ----------
  {
    name: "Carlo Rossi Chardonnay",
    category: "white",
    size: "75 cl",
    price: 12500,
    description: "Fresh, fruity white with apple and pear notes. Serve chilled."
  },
  {
    name: "Two Oceans Sauvignon Blanc",
    category: "white",
    size: "75 cl",
    price: 14500,
    description: "Crisp South African white with citrus and green fig."
  },
  {
    name: "Nederburg The Winemasters Sauvignon Blanc",
    category: "white",
    size: "75 cl",
    price: 19000,
    description: "Bright and dry white with passion fruit and lime."
  },
  {
    name: "Escudo Rojo Reserva Chardonnay",
    category: "white",
    size: "75 cl",
    price: 28000,
    description: "Elegant Chilean white with peach, vanilla and a creamy finish."
  },

  // ---------- ROSÉ ----------
  {
    name: "Carlo Rossi Rosé",
    category: "rose",
    size: "75 cl",
    price: 12500,
    description: "Light, fruity rosé with strawberry notes. Serve well chilled."
  },
  {
    name: "Two Oceans Rosé",
    category: "rose",
    size: "75 cl",
    price: 14500,
    description: "Fresh dry rosé with red berry and a clean finish."
  },
  {
    name: "Chamdor Rosé",
    category: "rose",
    size: "75 cl",
    price: 7500,
    description: "Easy, sweetish rosé for chilling and sharing."
  },
  {
    name: "Escudo Rojo Rosé",
    category: "rose",
    size: "75 cl",
    price: 25000,
    description: "Dry Chilean rosé with delicate red fruit and a crisp finish."
  },

  // ---------- SPARKLING & CHAMPAGNE ----------
  {
    name: "Moët & Chandon Impérial Brut",
    category: "sparkling",
    size: "75 cl",
    price: 95000,
    description: "Iconic French Champagne with fine bubbles, apple and brioche."
  },
  {
    name: "Veuve Clicquot Yellow Label Brut",
    category: "sparkling",
    size: "75 cl",
    price: 110000,
    description: "Full-bodied Champagne with crisp citrus and toasted notes."
  },
  {
    name: "Martini Asti",
    category: "sparkling",
    size: "75 cl",
    price: 32000,
    description: "Sweet, fragrant Italian sparkling wine with peach and honey."
  },
  {
    name: "André Rosé",
    category: "sparkling",
    size: "75 cl",
    price: 12000,
    description: "Sweet sparkling rosé, best served well chilled. A party classic.",
    image: "images/IMG-20261216-WA0113.jpg",
    alt: "Bottle of André Rosé sparkling wine held in front of the shop shelves",
    badge: "Party pick"
  },
  {
    name: "Belaire Rosé",
    category: "sparkling",
    size: "75 cl",
    price: 45000,
    description: "Elegant French sparkling rosé in the famous dark bottle.",
    image: "images/IMG-20261216-WA0099.jpg",
    alt: "Bottle of Belaire Rosé sparkling wine held up inside the shop",
    badge: "Celebration"
  },
  {
    name: "Muwel Summit Rosé",
    category: "sparkling",
    size: "75 cl",
    price: 9500,
    description: "Sweet sparkling rosé with ripe berry flavour. 10% vol.",
    image: "images/IMG-20261216-WA0114.jpg",
    alt: "Bottle of Muwel Summit sparkling rosé wine held in the shop"
  },
  {
    name: "Joven Capri Sparkling Rosé",
    category: "sparkling",
    size: "75 cl",
    price: 9000,
    description: "Light, sweet sparkling rosé for celebrations.",
    image: "images/IMG-20261216-WA0116.jpg",
    alt: "Bottle of Joven Capri sparkling rosé wine held in the shop"
  },
  {
    name: "Martinelli's Sparkling Apple Cider",
    category: "sparkling",
    size: "75 cl",
    price: 15000,
    description: "Sparkling apple cider, non-alcoholic. Good for the whole table.",
    image: "images/IMG-20261216-WA0102.jpg",
    alt: "Bottle of Martinelli's sparkling apple cider held in the shop"
  },

  // ---------- SOFT DRINKS & MALT ----------
  {
    name: "Coca-Cola",
    category: "soft",
    size: "50 cl PET",
    price: 600,
    description: "Ice-cold classic cola. Great with small chops and pepper soup."
  },
  {
    name: "Coca-Cola",
    category: "soft",
    size: "1.5 L PET",
    price: 1400,
    description: "The big bottle for family meals and get-togethers."
  },
  {
    name: "Pepsi",
    category: "soft",
    size: "50 cl PET",
    price: 600,
    description: "Chilled cola with a bold, sweet taste."
  },
  {
    name: "Fanta Orange",
    category: "soft",
    size: "50 cl PET",
    price: 600,
    description: "Fruity orange fizz, best served cold."
  },
  {
    name: "Sprite",
    category: "soft",
    size: "50 cl PET",
    price: 600,
    description: "Crisp lemon-lime refreshment."
  },
  {
    name: "Bigi Cola",
    category: "soft",
    size: "50 cl PET",
    price: 500,
    description: "Nigerian favourite cola at a friendly price."
  },
  {
    name: "Bigi Tropical",
    category: "soft",
    size: "50 cl PET",
    price: 500,
    description: "Sweet tropical fruit drink, chilled and refreshing."
  },
  {
    name: "Chapman (bottled)",
    category: "soft",
    size: "50 cl PET",
    price: 800,
    description: "The classic Nigerian Chapman drink, ready to chill and serve."
  },
  {
    name: "Maltina",
    category: "soft",
    size: "33 cl can",
    price: 750,
    description: "Rich, nourishing Nigerian malt drink."
  },
  {
    name: "Amstel Malta",
    category: "soft",
    size: "33 cl can",
    price: 750,
    description: "Smooth and refreshing malt. A Nigerian staple."
  },
  {
    name: "Fayrouz",
    category: "soft",
    size: "33 cl can",
    price: 800,
    description: "Sparkling fruit malt drink. Apple and peach flavours."
  },
  {
    name: "Schweppes Bitter Lemon",
    category: "soft",
    size: "33 cl can",
    price: 800,
    description: "Sharp, sparkling bitter lemon mixer."
  },
  {
    name: "Eva Table Water",
    category: "soft",
    size: "75 cl bottle",
    price: 400,
    description: "Clean bottled table water, chilled on request."
  }
];

const CATEGORIES = [
  { id: "red", name: "Red Wine", short: "Reds", note: "Bold, smooth and full of flavour" },
  { id: "white", name: "White Wine", short: "Whites", note: "Crisp, fresh and easy to enjoy" },
  { id: "rose", name: "Rosé", short: "Rosé", note: "Light, chilled and refreshing" },
  { id: "sparkling", name: "Sparkling & Champagne", short: "Sparkling", note: "Champagne and bubbly for celebrations" },
  { id: "soft", name: "Soft Drinks & Malt", short: "Soft drinks", note: "Chilled drinks for every table" }
];
