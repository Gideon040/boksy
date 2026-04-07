export const COLORS = {
  purpleDeep: "#491C6F",
  purpleMid: "#6B2D8B",
  magenta: "#A64B65",
  gold: "#E3B603",
  goldLight: "#F5D547",
  dark: "#1A1035",
  white: "#FFFFFF",
} as const;

export const GRADIENTS = {
  main: "linear-gradient(45deg, #491C6F 0%, #A64B65 50%, #E3B603 100%)",
  purpleOnly: "linear-gradient(135deg, #491C6F 0%, #6B2D8B 50%, #3D1F99 100%)",
  goldBtn: "linear-gradient(135deg, #E3B603 0%, #F5D547 100%)",
} as const;

export const OCCASIONS = [
  { emoji: "🎂", label: "Verjaardag", rotation: -4 },
  { emoji: "🙈", label: "Sorry!", rotation: 3 },
  { emoji: "🎓", label: "Geslaagd", rotation: -2 },
  { emoji: "❤️", label: "Valentijn", rotation: 5 },
  { emoji: "🙏", label: "Bedankt", rotation: -3 },
  { emoji: "🎄", label: "Kerst", rotation: 2 },
] as const;

export const THEMES = [
  { id: "verjaardag", emoji: "🎂", label: "Verjaardag", sub: "Hiep hiep!", color: "#E3B603" },
  { id: "sorry",     emoji: "🙈", label: "Sorry!",     sub: "Oeps...",    color: "#A64B65" },
  { id: "geslaagd",  emoji: "🎓", label: "Geslaagd",   sub: "Gefeliciteerd!", color: "#7B61FF" },
  { id: "valentijn", emoji: "❤️", label: "Valentijn",  sub: "Voor jou",   color: "#FF7EB3" },
  { id: "bedankt",   emoji: "🙏", label: "Bedankt",    sub: "Dankjewel!", color: "#3ECFA0" },
  { id: "kerst",     emoji: "🎄", label: "Kerst",      sub: "Ho ho ho!",  color: "#E3B603" },
] as const;

export const UPSELL_OPTIONS = [
  { id: "kaartje",       emoji: "🎴", label: "Kaartje erbij",        price: 2.95, desc: "Fysieke kaart verstuurd naar de ontvanger" },
  { id: "ballon",        emoji: "🎈", label: "Met ballon",           price: 4.95, desc: "Ballon bij het cadeau" },
  { id: "handgeschreven", emoji: "✍️", label: "Handgeschreven bericht", price: 3.95, desc: "Jouw bericht met de hand geschreven" },
] as const;

export const SUGGESTED_MESSAGES: Record<string, string[]> = {
  verjaardag: [
    "Van harte gefeliciteerd! 🎉",
    "Hiep hiep hoera! 🥳",
    "Geniet van je dag! 🎂",
  ],
  sorry: [
    "Ik ben weer stom geweest 🙈",
    "Sorry sorry sorry! 💐",
    "Maak het weer goed... 🥺",
  ],
  geslaagd: [
    "Zonder jou was het niet gelukt 🙏",
    "Gefeliciteerd met je diploma! 🎓",
    "Trots op je! 💪",
  ],
  valentijn: [
    "Ik hou van je ❤️",
    "Voor de liefste 💕",
    "Jij maakt me gelukkig 🥰",
  ],
  bedankt: [
    "Zonder jou was het niet gelukt 🙏",
    "Dankjewel voor alles! 💛",
    "Je bent een topper! ⭐",
  ],
  kerst: [
    "Fijne feestdagen! 🎄",
    "Ho ho ho! 🎅",
    "Geniet van de kerst! ❄️",
  ],
};

export interface Product {
  name: string;
  price: string;
  category: string;
  image: string;
}

export const PRODUCTS_BY_TIER: Record<number, Product[]> = {
  10: [
    { name: "Chocoladereep Tony's", price: "€9,95", category: "Food", image: "/products/tonys.jpg" },
    { name: "Badbruisbal set", price: "€8,95", category: "Beauty", image: "/products/bath.jpg" },
    { name: "Theepakket", price: "€9,50", category: "Food", image: "/products/tea.jpg" },
    { name: "Sleutelhanger", price: "€7,95", category: "Accessoire", image: "/products/keychain.jpg" },
  ],
  20: [
    { name: "Geurkaars", price: "€18,95", category: "Home", image: "/products/candle.jpg" },
    { name: "Sokken set", price: "€16,95", category: "Fashion", image: "/products/socks.jpg" },
    { name: "Chocolade box", price: "€19,95", category: "Food", image: "/products/choco.jpg" },
    { name: "Notitieboek", price: "€15,95", category: "Office", image: "/products/notebook.jpg" },
    { name: "Gezichtsmasker set", price: "€17,50", category: "Beauty", image: "/products/mask.jpg" },
  ],
  25: [
    { name: "Geurkaars luxe", price: "€24,95", category: "Home", image: "/products/candle-luxe.jpg" },
    { name: "Wijn rood", price: "€22,50", category: "Drinks", image: "/products/wine.jpg" },
    { name: "Plantenset", price: "€23,95", category: "Home", image: "/products/plants.jpg" },
    { name: "Koffiepakket", price: "€24,50", category: "Food", image: "/products/coffee.jpg" },
    { name: "Badset deluxe", price: "€22,95", category: "Beauty", image: "/products/bathset.jpg" },
    { name: "Puzzel 500st", price: "€21,95", category: "Fun", image: "/products/puzzle.jpg" },
  ],
  35: [
    { name: "Parfum mini", price: "€34,95", category: "Beauty", image: "/products/perfume.jpg" },
    { name: "Boek + bladwijzer set", price: "€29,95", category: "Boeken", image: "/products/bookset.jpg" },
    { name: "Sieradenset", price: "€32,50", category: "Fashion", image: "/products/jewelry.jpg" },
    { name: "Borrelplank", price: "€34,50", category: "Home", image: "/products/board.jpg" },
    { name: "Gin tonic set", price: "€33,95", category: "Drinks", image: "/products/gin.jpg" },
    { name: "Skincare set", price: "€31,95", category: "Beauty", image: "/products/skincare.jpg" },
    { name: "Bluetooth speaker mini", price: "€34,95", category: "Tech", image: "/products/speaker.jpg" },
  ],
  50: [
    { name: "Parfum 50ml", price: "€49,95", category: "Beauty", image: "/products/perfume50.jpg" },
    { name: "Draadloze oordopjes", price: "€45,95", category: "Tech", image: "/products/earbuds.jpg" },
    { name: "Luxe diner voucher", price: "€50,00", category: "Ervaring", image: "/products/dinner.jpg" },
    { name: "Wellness pakket", price: "€47,50", category: "Beauty", image: "/products/wellness.jpg" },
    { name: "Cashmere sjaal", price: "€49,50", category: "Fashion", image: "/products/scarf.jpg" },
    { name: "Fotoboek voucher", price: "€44,95", category: "Persoonlijk", image: "/products/photobook.jpg" },
    { name: "Wijnpakket 3-pack", price: "€48,50", category: "Drinks", image: "/products/winepack.jpg" },
    { name: "Smart home lamp", price: "€45,95", category: "Tech", image: "/products/lamp.jpg" },
  ],
  75: [
    { name: "Koptelefoon", price: "€69,95", category: "Tech", image: "/products/headphones.jpg" },
    { name: "Weekend tas", price: "€74,50", category: "Fashion", image: "/products/bag.jpg" },
    { name: "Spa arrangement", price: "€75,00", category: "Ervaring", image: "/products/spa.jpg" },
    { name: "Horloge", price: "€69,95", category: "Fashion", image: "/products/watch.jpg" },
    { name: "Luxe kookset", price: "€72,50", category: "Home", image: "/products/cookset.jpg" },
    { name: "Drone mini", price: "€74,95", category: "Tech", image: "/products/drone.jpg" },
    { name: "Premium chocolade box", price: "€68,50", category: "Food", image: "/products/premiumchoco.jpg" },
    { name: "Sneaker cleaner kit", price: "€65,95", category: "Fashion", image: "/products/sneakerkit.jpg" },
    { name: "Platenspeler mini", price: "€74,95", category: "Tech", image: "/products/vinyl.jpg" },
  ],
};

export const CHAT_MESSAGES = [
  { from: "me" as const, text: "Hey Eline!! 🎉" },
  { from: "me" as const, text: "Ik ben je verjaardag helemaal vergeten 🙈" },
  { from: "me" as const, text: "100x sorry!! Maar kijk...", },
  { from: "me" as const, text: "🎁", link: true, linkTitle: "Boksie van Thomas", linkDesc: "Kies jouw cadeau t.w.v. €50" },
  { from: "them" as const, text: "Hahaha geeft niet 😂" },
  { from: "them" as const, text: "Omg wat leuk!! ❤️🎁" },
  { from: "them" as const, text: "Ik ga shoppen! 🛍️" },
];

export const STEPS = [
  { title: "Kies een gelegenheid", desc: "Verjaardag, bedankje, sorry — voor elk moment.", icon: "target" },
  { title: "Bepaal het bedrag", desc: "Vanaf €10. Jij kiest hoeveel.", icon: "currency" },
  { title: "Maak het persoonlijk", desc: "Naam, berichtje en thema. 30 sec klaar.", icon: "sparkle" },
  { title: "Reken af met iDEAL", desc: "Veilig betalen. Geen account nodig.", icon: "lock" },
  { title: "Verstuur via WhatsApp", desc: "Deel de link. Zij kiezen zelf een cadeau.", icon: "whatsapp" },
];

export const WIZARD_STEPS = [
  { label: "Kies", color: COLORS.gold },
  { label: "Bedrag", color: COLORS.purpleMid },
  { label: "Persoonlijk", color: COLORS.magenta },
  { label: "Betalen", color: COLORS.gold },
  { label: "Klaar!", color: COLORS.goldLight },
] as const;

export const AMOUNTS = [10, 20, 25, 35, 50, 75] as const;

export const NUM_SECTIONS = 9;

// Flat product list for homepage carousel (deduplicated selection)
export const CAROUSEL_PRODUCTS: Product[] = [
  { name: "Tony's Chocolonely", price: "€9,95", category: "Food", image: "/products/tonys.jpg" },
  { name: "Geurkaars luxe", price: "€24,95", category: "Home", image: "/products/candle-luxe.jpg" },
  { name: "Draadloze oordopjes", price: "€45,95", category: "Tech", image: "/products/earbuds.jpg" },
  { name: "Cashmere sjaal", price: "€49,50", category: "Fashion", image: "/products/scarf.jpg" },
  { name: "Spa arrangement", price: "€75,00", category: "Ervaring", image: "/products/spa.jpg" },
  { name: "Koffiepakket", price: "€24,50", category: "Food", image: "/products/coffee.jpg" },
  { name: "Parfum 50ml", price: "€49,95", category: "Beauty", image: "/products/perfume50.jpg" },
  { name: "Bluetooth speaker", price: "€34,95", category: "Tech", image: "/products/speaker.jpg" },
  { name: "Wellness pakket", price: "€47,50", category: "Beauty", image: "/products/wellness.jpg" },
  { name: "Borrelplank", price: "€34,50", category: "Home", image: "/products/board.jpg" },
  { name: "Wijnpakket 3-pack", price: "€48,50", category: "Drinks", image: "/products/winepack.jpg" },
  { name: "Koptelefoon", price: "€69,95", category: "Tech", image: "/products/headphones.jpg" },
  { name: "Skincare set", price: "€31,95", category: "Beauty", image: "/products/skincare.jpg" },
  { name: "Weekend tas", price: "€74,50", category: "Fashion", image: "/products/bag.jpg" },
  { name: "Gin tonic set", price: "€33,95", category: "Drinks", image: "/products/gin.jpg" },
  { name: "Plantenset", price: "€23,95", category: "Home", image: "/products/plants.jpg" },
];

export type PhoneState = {
  x: number;
  y: number;
  scale: number;
  rotate: number;
  opacity: number;
};

// S0: Hero (hidden), S1: Bestel (left), S2: WhatsApp (right),
// S3: How it works (left), S4: Gift (center),
// S5: Products (hidden), S6: Experience (hidden),
// S7: Occasions (hidden), S8: CTA (hidden)
export const PHONE_STATES_DESKTOP: PhoneState[] = [
  { x: 0,   y: 0,   scale: 0,    rotate: 0,  opacity: 0 },
  { x: -38, y: 0,   scale: 0.88, rotate: -4, opacity: 1 },
  { x: 38,  y: 0,   scale: 0.88, rotate: 4,  opacity: 1 },
  { x: -38, y: 0,   scale: 0.88, rotate: -4, opacity: 1 },
  { x: 0,   y: 60,  scale: 0.85, rotate: 0,  opacity: 1 },
  { x: 0,   y: -60, scale: 0.6,  rotate: 0,  opacity: 0 },
  { x: 0,   y: -60, scale: 0.6,  rotate: 0,  opacity: 0 },
  { x: 0,   y: -60, scale: 0.6,  rotate: 0,  opacity: 0 },
  { x: 0,   y: -60, scale: 0.5,  rotate: 0,  opacity: 0 },
];

export const PHONE_STATES_MOBILE: PhoneState[] = [
  { x: 0, y: 0,   scale: 0,    rotate: 0,  opacity: 0 },
  { x: 0, y: 80,  scale: 0.75, rotate: -2, opacity: 1 },
  { x: 0, y: 80,  scale: 0.75, rotate: 2,  opacity: 1 },
  { x: 0, y: 80,  scale: 0.75, rotate: -2, opacity: 1 },
  { x: 0, y: 50,  scale: 0.9,  rotate: 0,  opacity: 1 },
  { x: 0, y: -40, scale: 0.5,  rotate: 0,  opacity: 0 },
  { x: 0, y: -40, scale: 0.5,  rotate: 0,  opacity: 0 },
  { x: 0, y: -40, scale: 0.5,  rotate: 0,  opacity: 0 },
  { x: 0, y: -40, scale: 0.5,  rotate: 0,  opacity: 0 },
];
