/*
  JASPER'S WINE STORE - MAIN EDIT FILE
  ------------------------------------
  Edit business details, phone number and products here.
  Everything on the website (WhatsApp buttons, footer, cards, drinks list) reads from this file.

  There are no prices on the website. Each product button opens WhatsApp with a
  message asking for the item's price. Change products, names, sizes and photos below.
*/

const BUSINESS = {
  name: "Jasper's Wine Store",
  location: "Aku Road Market, Nsukka, Enugu State, Nigeria, same plaza as Kim Zee Pharmacy",
  // WhatsApp number in two formats:
  whatsappDisplay: "09134918227",
  whatsappNumber: "2349134918227", // country code + number, no "+" or spaces
  email: "ellamaria8055@gmail.com",
  hours: "Open daily, call or WhatsApp to confirm",
  // Google Maps link used for "Get directions" and the map on the Contact page
  mapQuery: "Aku Road Market, Nsukka, Enugu State",
  mapLink: "https://www.google.com/maps/search/?api=1&query=Aku+Road+Market%2C+Nsukka%2C+Enugu+State",
  mapEmbed: "https://www.google.com/maps?q=Aku+Road+Market,+Nsukka,+Enugu+State&output=embed",
  // Message used by the "Can't find your drink?" WhatsApp buttons
  askMessage: "Hello Jasper's Wine Store, I want to ask about a drink not on your website: "
};

/*
  PRODUCTS
  --------
  category: "red" | "white" | "rose" | "sparkling" | "soft"
  image:    product photo in the images/ folder.
            iPhone-style IMG-20261216-WAxxxx.jpg files are real shop photos.
            gen-*.jpg files are generated bottle images that match the real photos.
  badge:    optional short tag shown on the card.
*/
const PRODUCTS = [
  // ---------- RED WINE ----------
  {
    name: "Four Cousins Natural Sweet Red Wine",
    category: "red",
    size: "75 cl",
    description: "Soft, fruity South African red with sweet berry notes. Easy to enjoy chilled or at room temperature.",
    image: "images/IMG-20261216-WA0104.jpg",
    alt: "Bottle of Four Cousins Natural Sweet Red Wine held in front of the shop shelves",
    badge: "Shop favourite"
  },
  {
    name: "4th Street Sweet Red Wine",
    category: "red",
    size: "75 cl",
    description: "Sweet, smooth red wine with ripe plum and berry flavour. A popular pick for parties.",
    image: "images/IMG-20261216-WA0107.jpg",
    alt: "Bottle of 4th Street Sweet Red Wine held up inside the shop",
    badge: "Great value"
  },
  {
    name: "Baron Romero Spanish Red Wine",
    category: "red",
    size: "75 cl",
    description: "Medium-bodied Spanish red with soft tannins and juicy red fruit.",
    image: "images/IMG-20261216-WA0098.jpg",
    alt: "Bottle of Baron Romero Spanish Red Wine held in front of the shop shelves"
  },
  {
    name: "Lamothe Parrot Classic Red",
    category: "red",
    size: "75 cl",
    description: "Smooth French red with dark fruit and a gentle spicy finish.",
    image: "images/IMG-20261216-WA0108.jpg",
    alt: "Bottle of Lamothe Parrot Classic Red wine held in the shop"
  },
  {
    name: "Asconi Agor Liqueur Red Wine",
    category: "red",
    size: "750 ml",
    description: "Rich Moldovan red liqueur wine with a deep, sweet grape taste. 16% vol.",
    image: "images/IMG-20261216-WA0109.jpg",
    alt: "Bottle of Asconi Agor Liqueur Red Wine with a dark gold label held in the shop"
  },
  {
    name: "Carlo Rossi California Red",
    category: "red",
    size: "75 cl",
    description: "Famous easy-drinking red with ripe berry flavour. A reliable table wine.",
    image: "images/gen-carlo-rossi-red.jpg",
    alt: "Bottle of Carlo Rossi California Red wine standing on a dark counter"
  },
  {
    name: "Escudo Rojo Reserva Cabernet Sauvignon",
    category: "red",
    size: "75 cl",
    description: "Chilean reserve red, full-bodied with blackcurrant and a long finish.",
    image: "images/gen-escudo-rojo-red.jpg",
    alt: "Bottle of Escudo Rojo Reserva Cabernet Sauvignon standing on a dark counter"
  },
  {
    name: "Two Oceans Cabernet Sauvignon",
    category: "red",
    size: "75 cl",
    description: "Smooth South African red with plum, cherry and a soft oak touch.",
    image: "images/gen-two-oceans-red.jpg",
    alt: "Bottle of Two Oceans Cabernet Sauvignon standing on a dark counter"
  },
  {
    name: "Nederburg The Winemasters Cabernet Sauvignon",
    category: "red",
    size: "75 cl",
    description: "Rich and rounded red with dark berries, spice and fine tannins.",
    image: "images/gen-nederburg-red.jpg",
    alt: "Bottle of Nederburg Cabernet Sauvignon standing on a dark counter"
  },
  {
    name: "Chamdor Red",
    category: "red",
    size: "75 cl",
    description: "Light, easy red for everyday meals and small gatherings.",
    image: "images/gen-chamdor-red.jpg",
    alt: "Bottle of Chamdor Red wine standing on a dark counter"
  },

  // ---------- WHITE WINE ----------
  {
    name: "Carlo Rossi Chardonnay",
    category: "white",
    size: "75 cl",
    description: "Fresh, fruity white with apple and pear notes. Serve chilled.",
    image: "images/gen-carlo-rossi-chardonnay.jpg",
    alt: "Bottle of Carlo Rossi Chardonnay white wine standing on a dark counter"
  },
  {
    name: "Two Oceans Sauvignon Blanc",
    category: "white",
    size: "75 cl",
    description: "Crisp South African white with citrus and green fig.",
    image: "images/gen-two-oceans-white.jpg",
    alt: "Bottle of Two Oceans Sauvignon Blanc white wine standing on a dark counter"
  },
  {
    name: "Nederburg The Winemasters Sauvignon Blanc",
    category: "white",
    size: "75 cl",
    description: "Bright and dry white with passion fruit and lime.",
    image: "images/gen-nederburg-white.jpg",
    alt: "Bottle of Nederburg Sauvignon Blanc white wine standing on a dark counter"
  },
  {
    name: "Escudo Rojo Reserva Chardonnay",
    category: "white",
    size: "75 cl",
    description: "Elegant Chilean white with peach, vanilla and a creamy finish.",
    image: "images/gen-escudo-rojo-white.jpg",
    alt: "Bottle of Escudo Rojo Reserva Chardonnay standing on a dark counter"
  },

  // ---------- ROSÉ ----------
  {
    name: "Carlo Rossi Rosé",
    category: "rose",
    size: "75 cl",
    description: "Light, fruity rosé with strawberry notes. Serve well chilled.",
    image: "images/gen-carlo-rossi-rose.jpg",
    alt: "Bottle of Carlo Rossi Rosé wine standing on a dark counter"
  },
  {
    name: "Two Oceans Rosé",
    category: "rose",
    size: "75 cl",
    description: "Fresh dry rosé with red berry and a clean finish.",
    image: "images/gen-two-oceans-rose.jpg",
    alt: "Bottle of Two Oceans Rosé wine standing on a dark counter"
  },
  {
    name: "Chamdor Rosé",
    category: "rose",
    size: "75 cl",
    description: "Easy, sweetish rosé for chilling and sharing.",
    image: "images/gen-chamdor-rose.jpg",
    alt: "Bottle of Chamdor Rosé wine standing on a dark counter"
  },
  {
    name: "Escudo Rojo Rosé",
    category: "rose",
    size: "75 cl",
    description: "Dry Chilean rosé with delicate red fruit and a crisp finish.",
    image: "images/gen-escudo-rojo-rose.jpg",
    alt: "Bottle of Escudo Rojo Rosé wine standing on a dark counter"
  },

  // ---------- SPARKLING & CHAMPAGNE ----------
  {
    name: "Moët & Chandon Impérial Brut",
    category: "sparkling",
    size: "75 cl",
    description: "Iconic French Champagne with fine bubbles, apple and brioche.",
    image: "images/gen-moet.jpg",
    alt: "Bottle of Moët & Chandon Impérial Brut Champagne standing on a dark counter"
  },
  {
    name: "Veuve Clicquot Yellow Label Brut",
    category: "sparkling",
    size: "75 cl",
    description: "Full-bodied Champagne with crisp citrus and toasted notes.",
    image: "images/gen-veuve.jpg",
    alt: "Bottle of Veuve Clicquot Yellow Label Brut Champagne standing on a dark counter"
  },
  {
    name: "Martini Asti",
    category: "sparkling",
    size: "75 cl",
    description: "Sweet, fragrant Italian sparkling wine with peach and honey.",
    image: "images/gen-martini-asti.jpg",
    alt: "Bottle of Martini Asti sparkling wine standing on a dark counter"
  },
  {
    name: "André Rosé",
    category: "sparkling",
    size: "75 cl",
    description: "Sweet sparkling rosé, best served well chilled. A party classic.",
    image: "images/IMG-20261216-WA0113.jpg",
    alt: "Bottle of André Rosé sparkling wine held in front of the shop shelves",
    badge: "Party pick"
  },
  {
    name: "Belaire Rosé",
    category: "sparkling",
    size: "75 cl",
    description: "Elegant French sparkling rosé in the famous dark bottle.",
    image: "images/IMG-20261216-WA0099.jpg",
    alt: "Bottle of Belaire Rosé sparkling wine held up inside the shop",
    badge: "Celebration"
  },
  {
    name: "Muwel Summit Rosé",
    category: "sparkling",
    size: "75 cl",
    description: "Sweet sparkling rosé with ripe berry flavour. 10% vol.",
    image: "images/IMG-20261216-WA0114.jpg",
    alt: "Bottle of Muwel Summit sparkling rosé wine held in the shop"
  },
  {
    name: "Joven Capri Sparkling Rosé",
    category: "sparkling",
    size: "75 cl",
    description: "Light, sweet sparkling rosé for celebrations.",
    image: "images/IMG-20261216-WA0116.jpg",
    alt: "Bottle of Joven Capri sparkling rosé wine held in the shop"
  },
  {
    name: "Martinelli's Sparkling Apple Cider",
    category: "sparkling",
    size: "75 cl",
    description: "Sparkling apple cider, non-alcoholic. Good for the whole table.",
    image: "images/IMG-20261216-WA0102.jpg",
    alt: "Bottle of Martinelli's sparkling apple cider held in the shop"
  },

  // ---------- SOFT DRINKS & MALT ----------
  {
    name: "Coca-Cola",
    category: "soft",
    size: "50 cl PET",
    description: "Ice-cold classic cola. Great with small chops and pepper soup.",
    image: "images/gen-coke-50cl.jpg",
    alt: "50 cl bottle of Coca-Cola standing on a dark counter"
  },
  {
    name: "Coca-Cola",
    category: "soft",
    size: "1.5 L PET",
    description: "The big bottle for family meals and get-togethers.",
    image: "images/gen-coke-15l.jpg",
    alt: "1.5 litre bottle of Coca-Cola standing on a dark counter"
  },
  {
    name: "Pepsi",
    category: "soft",
    size: "50 cl PET",
    description: "Chilled cola with a bold, sweet taste.",
    image: "images/gen-pepsi.jpg",
    alt: "50 cl bottle of Pepsi standing on a dark counter"
  },
  {
    name: "Fanta Orange",
    category: "soft",
    size: "50 cl PET",
    description: "Fruity orange fizz, best served cold.",
    image: "images/gen-fanta.jpg",
    alt: "50 cl bottle of Fanta Orange standing on a dark counter"
  },
  {
    name: "Sprite",
    category: "soft",
    size: "50 cl PET",
    description: "Crisp lemon-lime refreshment.",
    image: "images/gen-sprite.jpg",
    alt: "50 cl bottle of Sprite standing on a dark counter"
  },
  {
    name: "Bigi Cola",
    category: "soft",
    size: "50 cl PET",
    description: "Nigerian favourite cola with a bold, sweet taste.",
    image: "images/gen-bigi-cola.jpg",
    alt: "50 cl bottle of Bigi Cola standing on a dark counter"
  },
  {
    name: "Bigi Tropical",
    category: "soft",
    size: "50 cl PET",
    description: "Sweet tropical fruit drink, chilled and refreshing.",
    image: "images/gen-bigi-tropical.jpg",
    alt: "50 cl bottle of Bigi Tropical standing on a dark counter"
  },
  {
    name: "Chapman (bottled)",
    category: "soft",
    size: "50 cl PET",
    description: "The classic Nigerian Chapman drink, ready to chill and serve.",
    image: "images/gen-chapman.jpg",
    alt: "50 cl bottle of Chapman drink standing on a dark counter"
  },
  {
    name: "Maltina",
    category: "soft",
    size: "33 cl can",
    description: "Rich, nourishing Nigerian malt drink.",
    image: "images/gen-maltina.jpg",
    alt: "33 cl can of Maltina standing on a dark counter"
  },
  {
    name: "Amstel Malta",
    category: "soft",
    size: "33 cl can",
    description: "Smooth and refreshing malt. A Nigerian staple.",
    image: "images/gen-amstel-malta.jpg",
    alt: "33 cl can of Amstel Malta standing on a dark counter"
  },
  {
    name: "Fayrouz",
    category: "soft",
    size: "33 cl can",
    description: "Sparkling fruit malt drink. Apple and peach flavours.",
    image: "images/gen-fayrouz.jpg",
    alt: "33 cl can of Fayrouz standing on a dark counter"
  },
  {
    name: "Schweppes Bitter Lemon",
    category: "soft",
    size: "33 cl can",
    description: "Sharp, sparkling bitter lemon mixer.",
    image: "images/gen-schweppes.jpg",
    alt: "33 cl can of Schweppes Bitter Lemon standing on a dark counter"
  },
  {
    name: "Eva Table Water",
    category: "soft",
    size: "75 cl bottle",
    description: "Clean bottled table water, chilled on request.",
    image: "images/gen-eva-water.jpg",
    alt: "75 cl bottle of Eva table water standing on a dark counter"
  }
];

const CATEGORIES = [
  { id: "red", name: "Red Wine", short: "Reds", note: "Bold, smooth and full of flavour" },
  { id: "white", name: "White Wine", short: "Whites", note: "Crisp, fresh and easy to enjoy" },
  { id: "rose", name: "Rosé", short: "Rosé", note: "Light, chilled and refreshing" },
  { id: "sparkling", name: "Sparkling & Champagne", short: "Sparkling", note: "Champagne and bubbly for celebrations" },
  { id: "soft", name: "Soft Drinks & Malt", short: "Soft drinks", note: "Chilled drinks for every table" }
];
