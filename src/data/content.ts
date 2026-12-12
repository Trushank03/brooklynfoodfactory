/* ───────────────────────── images ─────────────────────────
 * Stock photography stands in until you drop in the real BFF photos.
 * To swap: replace any URL below with an import from /src/assets, e.g.
 *   import pizza from "../assets/bff-pizza.jpg";  →  pizza: pizza
 */
const px = (id: number, w = 900) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

// These files live beside index.html, so Vite serves them without bundling the
// large originals into the single-file JavaScript output.
const local = (name: string) => `/${encodeURIComponent(name)}`;

export const IMG = {
  hero: px(9488191, 1800),
  rain: px(20894397, 1000),
  bulbs: px(40966294, 1400),
  bulbs2: px(7474124, 1000),
  cafe: px(12574294, 1200),
  pendant: px(8649348, 1000),
  windowGlow: px(4551158, 1000),
  graffiti: px(40908166, 1200),
  graffiti2: px(31133133, 1000),
  games: px(33683665, 1000),
  games2: px(8111365, 1000),
  pizza: px(33592985, 1000),
  pizza2: px(6493570, 1000),
  pizza3: px(33592997, 1000),
  burger: px(28828555, 1000),
  burger2: px(8743886, 1000),
  fries: px(6006599, 900),
  wings: px(36617209, 1000),
  wings2: px(7169617, 1000),
  pasta: px(39853054, 1000),
  pasta2: px(35981915, 1000),
  mojito: px(33129959, 900),
  mojito2: px(30591641, 900),
  shake: px(32469289, 900),
  shake2: px(36937762, 900),
  tacos: px(36498696, 1000),
  tacos2: px(18574186, 1000),
  bruschetta: px(38542033, 1000),
};

export const FACTORY_MEDIA = {
  crew: local("877621605_18004182852009742_1235245945988837789_n.jpg"),
  orderSlip: local("883300536_18004199997009742_1942532555222259963_n.jpg"),
  tableSpread: local("883300307_18004199961009742_6863536882674762988_n.jpg"),
  muralDinner: local("883300093_18004199829009742_8933296212262434104_n.jpg"),
  logoWall: local("883300049_18004199799009742_4766255703728007796_n.jpg"),
  wallArt: local("883375019_18004241718009742_6542911469647404316_n.jpg"),
  shake: local("623800271_18168415516393732_376219602074645564_n.webp"),
  mojito: local("627051648_18347004283229422_4758156161436092019_n.webp"),
  videos: [
    local("AQNQLrrV1Dnf7OgKnqOxfydop1u5F2Hxe_Hmy4s6PRyWpPwC6HZeYXiR6JXHHTEIgcwDTSoVJu5R07-o_JHfM2Rkg6cZfWztdODaSsU.mp4"),
    local("AQNwp6zfnym4_3wX5GD9Dnuc35-ZJsdzVlmXzzSpvnvvDQl80sGjWNelGeQLEcIYR2wBByPbF-hpdm7SwCrom4rOxvjeQmk0QqdVJ24.mp4"),
    local("AQMamgfG_9HZkgrdDSeKizjaZiD0afolL7wzzBhHxI2CmG8OT9CplQn9_7u9OhpsFbCzdbsrgJvcUOdNnBmFfX3D.mp4"),
    local("AQMMNuWbueqYZdpbdBJcUKU7FlVk6OLc_RTFjEhCgiAU986-w5z9IcxoYyjC8itXusbklYzM1iDeCSYC2kKtC4R63uDw9ytCWdoq-Ac.mp4"),
  ],
};

/* ───────────────────────── menu ─────────────────────────
 * Prices for the five signature dishes come from public listings.
 * The rest are indicative — confirm at your branch.
 */
export type Cat = "Pizza" | "Burgers & Dogs" | "Pasta" | "Bites" | "Sips";
export const CATS: Cat[] = ["Pizza", "Burgers & Dogs", "Pasta", "Bites", "Sips"];

export type Dish = {
  id: string;
  name: string;
  price: number;
  cat: Cat;
  veg: boolean;
  desc: string;
  img: string;
  cuisine: "Italian" | "Mexican" | "American" | "Drinks";
  signature?: boolean;
  note?: string;
};

export const MENU: Dish[] = [
  {
    id: "keema-pizza",
    name: "Chicken Keema Pizza",
    price: 369,
    cat: "Pizza",
    veg: false,
    cuisine: "Italian",
    signature: true,
    desc: "Spiced chicken keema, molten mozzarella, charred onions and a whisper of green chilli on a thin, blistered base.",
    img: IMG.pizza,
    note: "House favourite",
  },
  {
    id: "volcano-pizza",
    name: "Volcano Pizza",
    price: 399,
    cat: "Pizza",
    veg: false,
    cuisine: "Italian",
    desc: "Loaded with chicken, jalapeños and a fiery red-pepper drizzle that creeps up on you.",
    img: IMG.pizza2,
    note: "Hot",
  },
  {
    id: "paneer-pizza",
    name: "Paneer Tikka Pizza",
    price: 349,
    cat: "Pizza",
    veg: true,
    cuisine: "Italian",
    desc: "Tandoor-kissed paneer cubes, capsicum, parsley and a generous blanket of cheese.",
    img: IMG.pizza3,
  },
  {
    id: "margherita",
    name: "Classic Margherita",
    price: 259,
    cat: "Pizza",
    veg: true,
    cuisine: "Italian",
    desc: "San-Marzano-style tomato, fresh mozzarella, basil. Simple, honest, perfect with rain.",
    img: IMG.pizza2,
  },
  {
    id: "smash-burger",
    name: "Brooklyn Smash Burger",
    price: 289,
    cat: "Burgers & Dogs",
    veg: false,
    cuisine: "American",
    signature: true,
    desc: "Double-smashed chicken patty, melted cheddar, pickles and house sauce in a toasted brioche bun.",
    img: IMG.burger,
    note: "Crowd pick",
  },
  {
    id: "crispy-veg-burger",
    name: "Crispy Veg Burger",
    price: 219,
    cat: "Burgers & Dogs",
    veg: true,
    cuisine: "American",
    desc: "Golden crumb-fried veg patty, lettuce, tomato and a smoky mayo.",
    img: IMG.burger2,
  },
  {
    id: "sloppy-joe",
    name: "Sloppy Joe Hot Dog",
    price: 249,
    cat: "Burgers & Dogs",
    veg: false,
    cuisine: "American",
    desc: "Messy in the best way — saucy minced chicken piled on a soft toasted roll.",
    img: IMG.burger2,
  },
  {
    id: "arrabbiata",
    name: "Arrabbiata Pasta",
    price: 239,
    cat: "Pasta",
    veg: true,
    cuisine: "Italian",
    signature: true,
    desc: "Penne tossed in a garlicky, chilli-spiked tomato sauce finished with basil and olive oil.",
    img: IMG.pasta,
    note: "Angry, in a good way",
  },
  {
    id: "alfredo",
    name: "Chicken Alfredo",
    price: 319,
    cat: "Pasta",
    veg: false,
    cuisine: "Italian",
    desc: "Creamy white sauce, grilled chicken, cracked pepper and parmesan.",
    img: IMG.pasta2,
  },
  {
    id: "pink-sauce",
    name: "Pink Sauce Penne",
    price: 269,
    cat: "Pasta",
    veg: true,
    cuisine: "Italian",
    desc: "Half tomato, half cream — and all comfort. Charred veggies on the side.",
    img: IMG.pasta,
  },
  {
    id: "cheesy-wings",
    name: "Cheesy Flow Wings",
    price: 319,
    cat: "Bites",
    veg: false,
    cuisine: "American",
    signature: true,
    desc: "Crisp wings drenched in a slow river of molten cheese sauce. Bring napkins.",
    img: IMG.wings,
    note: "Messy & magnificent",
  },
  {
    id: "jalapeno-bruschetta",
    name: "Chicken Jalapeño Bruschetta",
    price: 279,
    cat: "Bites",
    veg: false,
    cuisine: "Italian",
    signature: true,
    desc: "Grilled sourdough crowned with seasoned chicken, jalapeño, tomato and herbs.",
    img: IMG.bruschetta,
  },
  {
    id: "salted-fries",
    name: "Classic Salted Fries",
    price: 159,
    cat: "Bites",
    veg: true,
    cuisine: "American",
    signature: true,
    desc: "Hot, crisp, salted. The table's first order and last survivor.",
    img: IMG.fries,
  },
  {
    id: "peri-tacos",
    name: "Peri Peri Chicken Tacos",
    price: 299,
    cat: "Bites",
    veg: false,
    cuisine: "Mexican",
    desc: "Soft shells, peri-peri chicken, onion, coriander and a squeeze of lime.",
    img: IMG.tacos,
    note: "10/10 per our guests",
  },
  {
    id: "summer-salad",
    name: "Chicken Summer Salad",
    price: 289,
    cat: "Bites",
    veg: false,
    cuisine: "American",
    desc: "Crisp greens, grilled chicken, citrus and crunchy bits. Fresh, for the monsoon guilt.",
    img: IMG.tacos2,
  },
  {
    id: "mint-mojito",
    name: "Virgin Mint Mojito",
    price: 169,
    cat: "Sips",
    veg: true,
    cuisine: "Drinks",
    signature: true,
    desc: "Muddled mint, lime and soda over ice. The most-mentioned drink in our reviews.",
    img: IMG.mojito,
    note: "Most loved",
  },
  {
    id: "choco-frappe",
    name: "Chocolate Frappé",
    price: 199,
    cat: "Sips",
    veg: true,
    cuisine: "Drinks",
    desc: "Thick, cold coffee-chocolate swirl, whipped cream and a wafer crown.",
    img: IMG.shake,
  },
  {
    id: "golden-shake",
    name: "Butterscotch Shake",
    price: 189,
    cat: "Sips",
    veg: true,
    cuisine: "Drinks",
    desc: "Golden, creamy, dusted with cocoa. Tastes like an old-school soda fountain.",
    img: IMG.shake2,
  },
  {
    id: "lime-cooler",
    name: "Lime Mint Cooler",
    price: 159,
    cat: "Sips",
    veg: true,
    cuisine: "Drinks",
    desc: "Sharp, bright and impossible to put down on a humid evening.",
    img: IMG.mojito2,
  },
];

export const byId = (id: string) => MENU.find((d) => d.id === id)!;

/* ───────────────────────── moods ───────────────────────── */
export const MOODS = [
  { key: "rain", label: "Rain on the glass", dish: "keema-pizza", line: "Grey sky, golden cheese. A pizza that pulls back when you pull away." },
  { key: "squad", label: "Squad night", dish: "cheesy-wings", line: "Order two. Pass the napkins. Settle who's winning the board game later." },
  { key: "date", label: "Slow dinner for two", dish: "arrabbiata", line: "Share a plate of this, clink two mojitos, let the bulbs do the flattering." },
  { key: "sweet", label: "Sweet tooth", dish: "choco-frappe", line: "Chocolate, coffee, cream and a wafer. Dessert you can sip." },
  { key: "fresh", label: "Light & fresh", dish: "mint-mojito", line: "Cold, minty, zesty. The monsoon's best excuse for a second glass." },
] as const;

/* ───────────────────────── branches ───────────────────────── */
export type Branch = {
  id: string;
  name: string;
  area: string;
  address: string;
  hours: string;
  open: number; // hour 0-24
  close: number;
  features: string[];
  mapQuery: string;
  img: string;
  links: { label: string; href: string }[];
  blurb: string;
};

export const BRANCHES: Branch[] = [
  {
    id: "airoli",
    name: "Airoli",
    area: "Navi Mumbai",
    address: "Shop #15, Plot D-1, Rainbow Tower, Sector 20, Airoli, Navi Mumbai 400708",
    hours: "11:00 AM – 12:00 AM · Daily",
    open: 11,
    close: 24,
    features: ["Indoor (AC) seating", "Outdoor seating", "Conveyor-belt ordering", "Board games", "Kid friendly"],
    mapQuery: "Brooklyn Food Factory, Rainbow Tower, Sector 20, Airoli, Navi Mumbai",
    img: IMG.windowGlow,
    blurb: "The one with the yellow-lit walls, graffiti brick and a ceiling belt that never stops. Busy at rush hours — come early.",
    links: [
      { label: "Instagram", href: "https://www.instagram.com/brooklynfoodfactory/" },
    ],
  },
  {
    id: "dombivli",
    name: "Dombivli East",
    area: "Thane",
    address:
      "Shop 4, 5 & 6, Plot RP-143, Ground Floor, Swarajya Business Park, Gharda Circle, Azde Gaon, Trimurti Nagar, Dombivli East, Thane 421202",
    hours: "11:00 AM – 12:00 AM · Daily",
    open: 11,
    close: 24,
    features: ["Glass-front dining hall", "Upper-deck seating", "Late-evening crowd", "Board games"],
    mapQuery: "Brooklyn Food Factory, Swarajya Business Park, Gharda Circle, Dombivli East",
    img: IMG.bulbs,
    blurb: "A glass-fronted factory floor with a mezzanine deck and neon-bright signage you can spot from the circle.",
    links: [
      { label: "Swiggy Dineout", href: "https://www.swiggy.com/restaurants/mumbai/dombivli-east/brooklyn-food-factory-944087/dineout" },
      { label: "EazyDiner", href: "https://www.eazydiner.com/mumbai/brooklyn-food-factory-dombivali-east-thane-region-694901/menu" },
    ],
  },
  {
    id: "kharghar",
    name: "Kharghar",
    area: "Navi Mumbai",
    address: "Sector 2, Kharghar, Navi Mumbai",
    hours: "Check with the branch before you head out",
    open: 11,
    close: 24,
    features: ["Indoor seating", "Industrial interiors", "Group-friendly tables"],
    mapQuery: "Brooklyn Food Factory, Sector 2, Kharghar, Navi Mumbai",
    img: IMG.cafe,
    blurb: "The newest corner of the factory — same grit, same glow, same belt-and-slip ritual.",
    links: [
      { label: "District", href: "https://www.district.in/dining/mumbai/brooklyn-food-factory-kharghar-navi-mumbai" },
    ],
  },
];

/* ───────────────────────── reviews (from Google) ───────────────────────── */
export const REVIEWS = [
  {
    name: "Harshada Lokare",
    tag: "Local Guide · Brunch · ₹400–600",
    text: "Good place to visit with your friends and family. Food quality is good. Like their yellow light theme — it gives peaceful vibes. Seating available both outside and inside (AC).",
    reply: "We're delighted you enjoyed the food, ambience and overall experience at BFF. Your support means a lot to us! ❤️",
  },
  {
    name: "Mayur Redkar",
    tag: "Local Guide · Dinner · ₹800–1,000",
    text: "We had an amazing experience at Brooklyn Food Factory! The peri peri chicken tacos were delicious and bursting with flavour. Definitely a 10/10. The chicken summer salad was fresh and good too.",
    reply: "Thank you for choosing BFF! We're thrilled you enjoyed your visit. 😊",
  },
  {
    name: "Jyoti M",
    tag: "Dinner · ₹400–600",
    text: "The food was amazing and the ambience of this café is also nice. We tried several dishes and liked all of them. The service is also quick.",
    reply: "It means a lot to know that every dish met your expectations. See you again soon! 🍕",
  },
  {
    name: "Pratap Chalke",
    tag: "Brunch · ₹400–600",
    text: "Always a go-to place. Had a good time with friends and great food. Ajay was taking our orders and was very polite and professional.",
    reply: null,
  },
  {
    name: "Pawan Hiwrale",
    tag: "New · ₹400–600",
    text: "Had a wonderful experience at BFF! The service was excellent, the chef prepared delicious food, and our server Dev was especially polite, attentive and helpful.",
    reply: "We'll definitely share your appreciation with Dev and the entire team. 😊",
  },
  {
    name: "Jay Jadhav",
    tag: "Local Guide · Lunch · ₹400–600",
    text: "Very good food 👌. Service is also good. Staff is nice and polite. Kid-friendly too.",
    reply: null,
  },
];

export const LINKS = {
  instagram: "https://www.instagram.com/brooklynfoodfactory/",
};

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/story", label: "The Factory" },
  { to: "/gallery", label: "Gallery" },
  { to: "/locations", label: "Locations" },
  { to: "/reserve", label: "Reserve" },
];
