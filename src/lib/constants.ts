export const COLORS = {
  coral: "#FF6154",
  yellow: "#FFD23F",
  mint: "#3ECFA0",
  purple: "#7B61FF",
  blue: "#4DA1FF",
  pink: "#FF7EB3",
  dark: "#1A1035",
  cream: "#FFF9F0",
} as const;

export const OCCASIONS = [
  { emoji: "🎂", label: "Verjaardag", color: COLORS.coral, rotation: -4 },
  { emoji: "🙈", label: "Sorry!", color: COLORS.purple, rotation: 3 },
  { emoji: "🎓", label: "Geslaagd", color: COLORS.blue, rotation: -2 },
  { emoji: "❤️", label: "Valentijn", color: COLORS.pink, rotation: 5 },
  { emoji: "🙏", label: "Bedankt", color: COLORS.mint, rotation: -3 },
  { emoji: "🎄", label: "Kerst", color: COLORS.coral, rotation: 2 },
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
  { title: "Kies een gelegenheid", desc: "Verjaardag, bedankje, sorry — voor elk moment.", icon: "🎯" },
  { title: "Bepaal het bedrag", desc: "Vanaf €10. Jij kiest hoeveel.", icon: "💰" },
  { title: "Maak het persoonlijk", desc: "Naam, berichtje en thema. 30 sec klaar.", icon: "✨" },
  { title: "Reken af met iDEAL", desc: "Veilig betalen. Geen account nodig.", icon: "🔒" },
  { title: "Verstuur via WhatsApp", desc: "Deel de link. Zij kiezen zelf een cadeau.", icon: "📲" },
];

export const STEP_COLORS = [COLORS.coral, COLORS.yellow, COLORS.purple, COLORS.blue, COLORS.mint];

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
  { x: 0,   y: 0,   scale: 1,    rotate: 0,  opacity: 1 },
  { x: 0,   y: -60, scale: 0.6,  rotate: 0,  opacity: 0 },
  { x: 0,   y: -60, scale: 0.5,  rotate: 0,  opacity: 0 },
];

export const PHONE_STATES_MOBILE: PhoneState[] = [
  { x: 0, y: 0,   scale: 0,    rotate: 0,  opacity: 0 },
  { x: 0, y: 80,  scale: 0.75, rotate: -2, opacity: 1 },
  { x: 0, y: 80,  scale: 0.75, rotate: 2,  opacity: 1 },
  { x: 0, y: 80,  scale: 0.75, rotate: -2, opacity: 1 },
  { x: 0, y: 60,  scale: 0.85, rotate: 0,  opacity: 1 },
  { x: 0, y: -40, scale: 0.5,  rotate: 0,  opacity: 0 },
  { x: 0, y: -40, scale: 0.5,  rotate: 0,  opacity: 0 },
];
