# CLAUDE.md — Boksie Project

## Project Overview
Boksie is een digitaal cadeauplatform waarmee je iemand een cadeau kunt sturen via WhatsApp. De ontvanger kiest zelf een cadeau uit een curated selectie. De primaire use case is "verjaardag vergeten" maar het werkt voor elke gelegenheid.

**Website:** boksie.nl (nog niet live)
**Eigenaar:** Gideon via MIR Media Group
**Tech stack:** Next.js 14+ (App Router), GSAP + ScrollTrigger, Tailwind CSS

## Huidige status
Er is een volledig werkend React prototype gebouwd (zie `src/components/sections/` en `src/app/page.tsx`). Dit prototype bevat:
- 7 scroll-snap secties met een complete storytelling flow
- Telefoon mockup die tussen secties beweegt met CSS transitions
- 3D card-flip, zoom-through en gravity-drop animaties (nu CSS @keyframes, moet GSAP worden)
- WhatsApp chat met staggered message timers
- Bestel-screen, gift-select screen, occasion cards
- Responsive: mobiel (<768px) en desktop
- Bioscoopbon-geïnspireerde hero met twee telefoons die samenvoegen

## Sectie-flow (7 secties)
1. **S0: Hero** — Donkere paarse gradient, "IEMAND VERRASSEN?", twee mini-telefoons aan de zijkanten, gele CTA + outline "Hoe werkt dit?" button
2. **S1: Stel je Boksie samen** — Telefoon links (bestel-screen), tekst rechts. Gelegenheid kiezen, bedrag, iDEAL afrekenen
3. **S2: Verstuur via WhatsApp** — Telefoon rechts (WhatsApp chat), tekst links. Berichten komen staggered binnen
4. **S3: Zo werkt het** — Telefoon links (WhatsApp nog zichtbaar), 5 stappen rechts
5. **S4: Zij kiezen zelf** — Telefoon midden (gift-select screen), tekst boven
6. **S5: Voor elke gelegenheid** — Occasion cards (6 stuks), geen telefoon
7. **S6: Nooit meer awkward** — Finale CTA, donkere achtergrond

## Telefoon-transities (per sectie-overgang)
| Overgang | Animatie | Beschrijving |
|----------|----------|-------------|
| Hero → S1 | Mini-phones merge | Twee mini-telefoons vliegen van zijkanten naar exacte S1-positie, faden uit terwijl grote telefoon infadet |
| S1 → S2 | 3D Card Flip | Telefoon draait 180° om Y-as van links naar rechts. Screen-switch bij edge-on moment |
| S2 → S3 | Zoom Through | Telefoon zoomed naar kijker toe (3.5x), fadet uit, zoomed terug vanuit niets naar links |
| S3 → S4 | Gravity Drop | Telefoon valt naar beneden met rotatie, stuitert terug naar midden (bounce easing) |
| S4 → S5 | Fade out | Telefoon schaalt naar 0.6 en fadet uit |
| S5 → S6 | — | Geen telefoon, alleen tekst-transitie |

## Telefoon-posities per sectie
### Desktop
| Sectie | X | Y | Scale | Rotate | Opacity |
|--------|-----|-----|-------|--------|---------|
| S0 | 0 | 0 | 0 | 0 | 0 (hidden) |
| S1 | -38vw | 0 | 0.88 | -4° | 1 |
| S2 | 38vw | 0 | 0.88 | 4° | 1 |
| S3 | -38vw | 0 | 0.88 | -4° | 1 |
| S4 | 0 | 0 | 1 | 0° | 1 |
| S5 | 0 | -60 | 0.6 | 0° | 0 |
| S6 | 0 | -60 | 0.5 | 0° | 0 |

### Mobiel
| Sectie | X | Y | Scale | Rotate | Opacity |
|--------|-----|-----|-------|--------|---------|
| S0 | 0 | 0 | 0 | 0 | 0 |
| S1 | 0 | 80 | 0.75 | -2° | 1 |
| S2 | 0 | 80 | 0.75 | 2° | 1 |
| S3 | 0 | 80 | 0.75 | -2° | 1 |
| S4 | 0 | 60 | 0.85 | 0° | 1 |
| S5 | 0 | -40 | 0.5 | 0° | 0 |
| S6 | 0 | -40 | 0.5 | 0° | 0 |

## Design tokens

### Kleuren
```
coral:  #FF6154
yellow: #FFD23F
mint:   #3ECFA0
purple: #7B61FF
blue:   #4DA1FF
pink:   #FF7EB3
dark:   #1A1035
cream:  #FFF9F0
```

### Fonts
- **Headings:** Bricolage Grotesque (800 weight, uppercase voor hero)
- **Body:** Nunito (400-900)
- Import: `https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Bricolage+Grotesque:wght@400;600;700;800&display=swap`

### Spacing & sizing
- Phone desktop: 260×520px, border-radius 36px
- Phone mobiel: 200×400px, border-radius 28px
- MiniPhone desktop: 220×440px, border-radius 32px
- MiniPhone mobiel: 140×280px, border-radius 22px
- Breakpoint mobile: <768px

## TODO — Prioriteit hoog

### 1. GSAP + ScrollTrigger migratie
Vervang alle huidige scroll-logica door GSAP:
```bash
npm install gsap @gsap/react
```
- Gebruik `ScrollTrigger.create()` met `snap` config voor section snapping
- Gebruik `gsap.timeline()` per sectie-overgang voor de 3 speciale animaties
- Pin de telefoon met `ScrollTrigger.pin()` i.p.v. CSS `position: fixed`
- Gebruik `gsap.to()` voor telefoon-positie per sectie i.p.v. state lookup table
- `scrub: true` voor smooth scroll-gekoppelde animaties
- Registreer ScrollTrigger: `gsap.registerPlugin(ScrollTrigger)`

### 2. WhatsApp berichten met GSAP timeline
Vervang de `setTimeout` timer door een GSAP `staggered` timeline:
```js
gsap.from(".chat-msg", {
  y: 12, scale: 0.9, opacity: 0,
  stagger: 0.4, duration: 0.5,
  ease: "back.out(1.7)",
  scrollTrigger: { trigger: "#section-2", start: "top center" }
})
```

### 3. Mini-phone merge animatie → GSAP timeline
De twee mini-telefoons die samenvoegen moet een GSAP timeline worden met:
- Beide phones bewegen naar target positie
- Scale down + fade out
- Grote telefoon scale up + fade in
- Alles gesynchroniseerd via `.add()` in één timeline

### 4. Speciale transities → GSAP
De 3 CSS @keyframes animaties converteren:

**Card Flip (S1→S2):**
```js
const flipTl = gsap.timeline({ paused: true });
flipTl.to(phone, { x: "0vw", rotateY: 90, scale: 0.7, duration: 0.45 })
      .call(() => switchScreen("wa"))
      .to(phone, { x: "38vw", rotateY: 0, scale: 0.88, rotate: 4, duration: 0.45 });
```

**Zoom Through (S2→S3):**
```js
const zoomTl = gsap.timeline({ paused: true });
zoomTl.to(phone, { scale: 3.5, opacity: 0, x: 0, duration: 0.5 })
      .call(() => switchScreen("wa")) // reposition offscreen
      .set(phone, { x: "-38vw", scale: 0.3 })
      .to(phone, { scale: 0.88, opacity: 1, rotate: -4, duration: 0.6, ease: "power2.out" });
```

**Gravity Drop (S3→S4):**
```js
const dropTl = gsap.timeline({ paused: true });
dropTl.to(phone, { y: "110vh", rotate: 12, scale: 0.6, duration: 0.4, ease: "power2.in" })
      .call(() => { switchScreen("gift"); gsap.set(phone, { x: 0, y: -20 }); })
      .to(phone, { y: 0, scale: 1, rotate: 0, duration: 0.8, ease: "bounce.out" });
```

### 5. Lottie animaties (optioneel, nice-to-have)
- Confetti burst bij CTA klik
- Gift box open animatie op S4
- Sparkle effects op hero

### 6. Pagina's toevoegen
- `/` — Homepage (huidige landing)
- `/bestellen` — Bestelflow (gelegenheid → bedrag → personaliseren → betalen)
- `/cadeau/[id]` — Ontvanger-pagina (cadeau kiezen)
- `/over-ons` — Over Boksie
- `/hoe-werkt-het` — Uitgebreide uitleg

### 7. Backend integratie (later)
- Mollie/Stripe voor iDEAL betalingen
- Supabase voor bestel-data + cadeau-links
- WhatsApp Business API of simpele share URL
- Product catalogus (curated selectie)

## TODO — Prioriteit medium

### 8. Performance optimalisatie
- `will-change` properties op geanimeerde elementen
- Lazy load secties die niet in viewport zijn
- Font subsetting (alleen gebruikte weights)
- Image optimization met `next/image`

### 9. SEO
- Meta tags per pagina
- Open Graph voor WhatsApp link previews
- Structured data (Product schema)
- Sitemap + robots.txt

### 10. Analytics
- Scroll depth tracking per sectie
- CTA klik tracking
- Conversie funnel (hero → bestel → betaal → verstuur)

## Commando's
```bash
npm run dev      # Development server op localhost:3000
npm run build    # Production build
npm run start    # Production server
npm run lint     # ESLint check
```

## Bestandsstructuur
```
src/
├── app/
│   ├── layout.tsx          # Root layout met fonts
│   ├── page.tsx            # Homepage met alle secties
│   └── globals.css         # Tailwind + custom styles
├── components/
│   ├── phone/
│   │   ├── PhoneMockup.tsx     # Grote telefoon mockup
│   │   ├── MiniPhone.tsx       # Kleine telefoon (hero)
│   │   ├── NotifScreen.tsx     # (niet meer in gebruik, was S0 telefoon)
│   │   ├── BestelScreen.tsx    # Bestel-flow screen
│   │   ├── WhatsAppScreen.tsx  # WhatsApp chat screen
│   │   └── GiftScreen.tsx      # Cadeau-selectie screen
│   ├── sections/
│   │   ├── HeroSection.tsx     # S0: Hero met mini-phones
│   │   ├── OccasionCard.tsx    # Gelegenheid kaartje
│   │   └── (meer secties kunnen hier)
│   └── ui/
│       └── (shared UI componenten)
├── lib/
│   └── constants.ts        # Kleuren, data, phone states
└── styles/
    └── (extra CSS indien nodig)
```

## Notities
- Hero achtergrond: `linear-gradient(135deg, #1A1035 0%, #2D1B69 40%, #4A2599 100%)`
- Ticker bar: gele achtergrond (#FFD23F) met donkere tekst, marquee animatie
- Nav CTA: gele button, uppercase
- Scroll dots: rechts verticaal, klikbaar, geel op donkere secties / coral op lichte
- Mobiel: tekst boven telefoon, desktop: tekst links of rechts van telefoon (afwisselend)
- WhatsApp berichten: staggered met ~500ms interval, reset bij wegscrollen
- Occasion cards: 6 stuks met lichte rotatie en staggered entry
- Background transition: cream (#FFF9F0) → dark (#1A1035) bij S6
