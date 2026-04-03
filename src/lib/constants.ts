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
  { label: "Persoonlijk", color: COLORS.purpleMid },
  { label: "Betalen", color: COLORS.magenta },
] as const;

export const AMOUNTS = [10, 25, 50, 75] as const;

export const NUM_SECTIONS = 7;

export type PhoneState = {
  x: number;
  y: number;
  scale: number;
  rotate: number;
  opacity: number;
};

// S0: Hero (hidden), S1: Bestel (left), S2: WhatsApp (right),
// S3: How it works (left), S4: Gift (center), S5: Occasions, S6: CTA
export const PHONE_STATES_DESKTOP: PhoneState[] = [
  { x: 0,   y: 0,   scale: 0,    rotate: 0,  opacity: 0 },
  { x: -38, y: 0,   scale: 0.88, rotate: -4, opacity: 1 },
  { x: 38,  y: 0,   scale: 0.88, rotate: 4,  opacity: 1 },
  { x: -38, y: 0,   scale: 0.88, rotate: -4, opacity: 1 },
  { x: 0,   y: 60,  scale: 0.85, rotate: 0,  opacity: 1 },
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
];
