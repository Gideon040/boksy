// GSAP animation configuration — single source of truth

export const DURATIONS = {
  sectionSnap: 0.6,
  phoneMove: 0.8,
  screenSwitch: 0.5,
  textEntry: 0.6,
  flip: 1.0,
  zoom: 1.1,
  drop: 1.2,
  miniMerge: 0.9,
  waStagger: 0.4,
  waMessage: 0.5,
  occasionCard: 0.7,
} as const;

export const EASINGS = {
  section: "power3.inOut",
  phone: "expo.out",         // same feel as cubic-bezier(0.16, 1, 0.3, 1)
  textEntry: "expo.out",
  flipIn: "power2.inOut",
  flipOut: "power2.inOut",
  zoomIn: "power2.in",
  zoomOut: "power2.out",
  dropFall: "power2.in",
  dropBounce: "bounce.out",
  waMessage: "back.out(1.7)",
  card: "expo.out",
} as const;

export const SNAP_CONFIG = {
  snapTo: 1 / 6, // 7 sections = 6 intervals
  duration: { min: 0.3, max: 0.8 },
  ease: "power2.inOut",
  delay: 0,
} as const;

// Wizard step transitions
export const WIZARD_DURATIONS = {
  stepExit: 0.35,
  stepEnter: 0.5,
  childStagger: 0.06,
  cardSelect: 0.3,
} as const;

export const WIZARD_EASINGS = {
  stepExit: "power3.in",
  stepEnter: "expo.out",
  cardSelect: "back.out(1.7)",
} as const;
