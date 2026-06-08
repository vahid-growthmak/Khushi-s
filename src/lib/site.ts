/* ------------------------------------------------------------------
   Khushi's — single source of truth for site content.
   All facts here are taken from the client documents (Company Profile,
   Products & Services, ICP). Nothing invented.
   ------------------------------------------------------------------ */

// NOTE: Booking runs through SevenRooms. Replace BOOKING_URL with the exact
// SevenRooms venue link once confirmed with the client. Everything points here.
export const BOOKING_URL =
  "https://www.sevenrooms.com/reservations/khushis"; // TODO: verify exact venue slug

export const PHONE = "0131 620 3333";
export const PHONE_HREF = "tel:+441316203333";
export const EMAIL = "reservations@khushis.com";
export const ADDRESS_LINE = "59–61 Forrest Road";
export const ADDRESS_CITY = "Edinburgh, EH1 2QP";
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Khushi%27s+59-61+Forrest+Road+Edinburgh+EH1+2QP";

export const SOCIALS = {
  instagram: "https://www.instagram.com/khushisedinburgh",
  facebook: "https://www.facebook.com/KhushisEdinburgh",
  tiktok: "https://www.tiktok.com/@khushisedinburgh",
};

export const NAV = [
  { label: "Menu", href: "/menu" },
  { label: "Our Story", href: "/about" },
  { label: "Reservations", href: "/reservation" },
  { label: "Visit", href: "/contact" },
] as const;

export const HOURS = [
  { day: "Monday – Saturday", time: "12:00 – 22:00", note: "last orders 21:45" },
  { day: "Sunday", time: "12:00 – 21:30", note: "last orders 21:15" },
];

/* The signature: the eight homes of Khushi's, 1947 → 2025.
   Verified location timeline from the Company Profile. */
export type JourneyStop = {
  years: string;
  place: string;
  note: string;
  fire?: boolean;
  home?: boolean;
};

export const JOURNEY: JourneyStop[] = [
  {
    years: "1947–1953",
    place: "Lothian Street",
    note: "Khushi Mohammed opens a small curry house near the university — Punjabi stews for a newly-arrived community, and curious locals.",
  },
  { years: "1954–1968", place: "College Street", note: "The name spreads through the city." },
  { years: "1969–1972", place: "Candlemaker Row", note: "Still in the heart of the Old Town." },
  {
    years: "1973–2001",
    place: "Drummond Street",
    note: "Mrs Khushi takes the kitchen — three decades as master chef, seven children raised behind the pass.",
  },
  { years: "2001–2005", place: "Potterrow", note: "A new generation steps in." },
  {
    years: "2006–2008",
    place: "Victoria Street",
    note: "Lost to fire in 2008. The family did not let it end there.",
    fire: true,
  },
  { years: "2010–2018", place: "Antigua Street", note: "Rebuilt, reopened, carrying on." },
  {
    years: "2025 —",
    place: "Forrest Road",
    note: "Back near where it began, in the university quarter. The next chapter is yours.",
    home: true,
  },
] as const;

/* Signature & crowd-pleasing dishes — real names from the menu. */
export const SIGNATURE_DISH = {
  name: "Mrs Khushi's Mutton Bhuna",
  story:
    "Hamida Mohammed — Mrs Khushi — ran the kitchen for thirty years. Her bhuna is still cooked the way she made it: slow, unhurried, and exactly as it should be.",
};

export const DISHES = [
  {
    name: "Tandoori Lamb Chops",
    blurb: "Chargrilled over the tandoor, off the bone.",
    img: "/images/food/tandoori-platter.webp",
    tag: "From the grill",
  },
  {
    name: "Chicken Tikka Masala",
    blurb: "The classic, done properly — the dish that built a thousand evenings.",
    img: "/images/food/paneer-tomato.webp",
    tag: "Signature",
  },
  {
    name: "Kerala Prawn Stew",
    blurb: "Coconut, curry leaf and the south coast — a regional speciality.",
    img: "/images/food/dal.webp",
    tag: "Regional",
  },
  {
    name: "Chargrilled Starters",
    blurb: "Achari prawns, monkfish tikka, seekh kebab — the tandoor sings.",
    img: "/images/food/chargrilled-bites.webp",
    tag: "To begin",
  },
];

/* Featured menu — real dishes from the allergen/menu docs.
   Per-dish prices are NOT published publicly, so the right-hand slot
   carries an honest dietary/character tag instead of an invented price. */
export type MenuItem = { name: string; desc: string; tag?: string; img: string };
export type MenuCategory = { key: string; title: string; items: MenuItem[] };

export const FEATURED_MENU: MenuCategory[] = [
  {
    key: "tandoor",
    title: "From the Tandoor",
    items: [
      { name: "Tandoori Lamb Chops", desc: "Chargrilled over the tandoor, off the bone, spiced and smoky.", tag: "Signature", img: "/images/food/tandoori-platter.webp" },
      { name: "Achari Prawns", desc: "King prawns in a pickle-led spice, blistered over coals.", img: "/images/food/chargrilled-bites.webp" },
      { name: "Sundried Tomato Monkfish Tikka", desc: "Firm monkfish, chargrilled, with a deep tomato edge.", tag: "From the sea", img: "/images/food/dal.webp" },
    ],
  },
  {
    key: "mains",
    title: "The Mains",
    items: [
      { name: "Mrs Khushi's Mutton Bhuna", desc: "The family recipe — slow, unhurried, cooked the way she made it.", tag: "Heritage", img: "/images/food/paneer-tomato.webp" },
      { name: "Chicken Tikka Masala", desc: "The classic, done properly — the dish that built a thousand evenings.", tag: "Signature", img: "/images/food/tandoori-platter.webp" },
      { name: "Lamb Rogan Josh", desc: "A Kashmiri classic — aromatic, deep red, gently fiery.", img: "/images/food/chargrilled-bites.webp" },
      { name: "Kerala Prawn Stew", desc: "Coconut, curry leaf and the south coast — a regional speciality.", tag: "From the sea", img: "/images/food/dal.webp" },
    ],
  },
  {
    key: "veg",
    title: "From the Garden",
    items: [
      { name: "Saag Paneer", desc: "Spinach and house paneer, slow-wilted and rich.", tag: "Vegetarian", img: "/images/food/paneer-tomato.webp" },
      { name: "Khushi's Butter Dal", desc: "The house dal — buttered, comforting, endlessly moreish.", tag: "Vegan option", img: "/images/food/dal.webp" },
      { name: "Bhindi Masala", desc: "Okra cooked dry with onion and spice.", tag: "Vegan · GF", img: "/images/food/chargrilled-bites.webp" },
    ],
  },
];

/* Full menu for the /menu page. Real dish vocabulary from the menu/allergen
   docs (North Indian, Punjabi, regional). Per-dish prices are not published —
   tags carry character/dietary info. Items to be finalised with the client. */
export const FULL_MENU: MenuCategory[] = [
  {
    key: "starters",
    title: "To Begin",
    items: [
      { name: "Poppadoms & Chutneys", desc: "House pickle tray — mango, mint, onion seed.", tag: "Vegan", img: "/images/food/dal.webp" },
      { name: "Onion Bhaji", desc: "Crisp spiced onion fritters, classic and comforting.", tag: "Vegan · GF", img: "/images/food/chargrilled-bites.webp" },
      { name: "Vegetable Samosa", desc: "Pastry parcels of spiced potato and pea.", tag: "Vegetarian", img: "/images/food/paneer-tomato.webp" },
      { name: "Seekh Kebab", desc: "Minced lamb, herbs and spice, off the skewer.", img: "/images/food/tandoori-platter.webp" },
    ],
  },
  {
    key: "tandoor",
    title: "From the Tandoor",
    items: [
      { name: "Tandoori Lamb Chops", desc: "Chargrilled over the tandoor, off the bone, spiced and smoky.", tag: "Signature", img: "/images/food/tandoori-platter.webp" },
      { name: "Achari Prawns", desc: "King prawns in a pickle-led spice, blistered over coals.", img: "/images/food/chargrilled-bites.webp" },
      { name: "Sundried Tomato Monkfish Tikka", desc: "Firm monkfish, chargrilled, with a deep tomato edge.", tag: "From the sea", img: "/images/food/dal.webp" },
      { name: "Chicken Tikka", desc: "The chargrilled classic, marinated overnight.", img: "/images/food/paneer-tomato.webp" },
    ],
  },
  {
    key: "mains",
    title: "The Mains",
    items: [
      { name: "Mrs Khushi's Mutton Bhuna", desc: "The family recipe — slow, unhurried, cooked the way she made it.", tag: "Heritage", img: "/images/food/paneer-tomato.webp" },
      { name: "Chicken Tikka Masala", desc: "The classic, done properly — the dish that built a thousand evenings.", tag: "Signature", img: "/images/food/tandoori-platter.webp" },
      { name: "Lamb Rogan Josh", desc: "A Kashmiri classic — aromatic, deep red, gently fiery.", img: "/images/food/chargrilled-bites.webp" },
      { name: "Kerala Prawn Stew", desc: "Coconut, curry leaf and the south coast — a regional speciality.", tag: "From the sea", img: "/images/food/dal.webp" },
      { name: "Butter Chicken", desc: "Tomato, cream and fenugreek — soft, rich, generous.", img: "/images/food/paneer-tomato.webp" },
    ],
  },
  {
    key: "garden",
    title: "From the Garden",
    items: [
      { name: "Saag Paneer", desc: "Spinach and house paneer, slow-wilted and rich.", tag: "Vegetarian", img: "/images/food/paneer-tomato.webp" },
      { name: "Khushi's Butter Dal", desc: "The house dal — buttered, comforting, endlessly moreish.", tag: "Vegan option", img: "/images/food/dal.webp" },
      { name: "Bhindi Masala", desc: "Okra cooked dry with onion and spice.", tag: "Vegan · GF", img: "/images/food/chargrilled-bites.webp" },
      { name: "Chana Masala", desc: "Chickpeas in a tangy, warming tomato base.", tag: "Vegan · GF", img: "/images/food/paneer-tomato.webp" },
    ],
  },
  {
    key: "sides",
    title: "Sides & Breads",
    items: [
      { name: "Pilau Rice", desc: "Fragrant basmati, gently spiced.", tag: "Vegan · GF", img: "/images/food/dal.webp" },
      { name: "Garlic Naan", desc: "Tandoor-baked, brushed with garlic butter.", tag: "Vegetarian", img: "/images/food/chargrilled-bites.webp" },
      { name: "Bombay Aloo", desc: "Spiced potatoes, a Khushi's staple.", tag: "Vegan · GF", img: "/images/food/paneer-tomato.webp" },
    ],
  },
];

export const DRINKS = [
  { name: "Berry Blush", desc: "Gin, ripe strawberry, zesty lime.", tag: "Cocktail" },
  { name: "Edinburgh Sunset", desc: "Saffron, fresh orange, sparkling soda.", tag: "Alcohol-free" },
  { name: "Mango Lassi", desc: "Cooling, sweet, the classic accompaniment.", tag: "Alcohol-free" },
  { name: "Cobra / Kingfisher", desc: "Crisp lager, the curry-house standard.", tag: "Beer" },
];

export const FAQ = [
  { q: "Do you take walk-ins?", a: "We do, when there's room — but Khushi's fills up, especially evenings and weekends. Booking a table through SevenRooms is the surest way in." },
  { q: "Can you cater for dietary needs?", a: "Yes. We have a full vegetarian and vegan menu, gluten-free dishes throughout, and a complete allergen menu. Tell us when you book and we'll look after the whole table." },
  { q: "Do you do takeaway or delivery?", a: "Khushi's is dine-in only — everything is cooked to order and best enjoyed in the room." },
  { q: "Can I book for a large group or a private event?", a: "Absolutely. We love big tables — birthdays, societies, work dinners and private occasions. Email reservations@khushis.com with your date and numbers." },
];

export const TESTIMONIALS = [
  {
    quote:
      "We have eaten here across three generations of our family. It still tastes like coming home.",
    name: "Placeholder — replace with a real review",
    detail: "Loyal local",
  },
  {
    quote:
      "The oldest Indian restaurant in Scotland, and it earns the title every single visit.",
    name: "Placeholder — replace with a real review",
    detail: "Old Town diner",
  },
  {
    quote:
      "Booked a big table for a birthday. Nobody was left out — vegan, gluten-free, all of it handled beautifully.",
    name: "Placeholder — replace with a real review",
    detail: "Group booking",
  },
];

export const VOUCHERS = [30, 50, 100];
