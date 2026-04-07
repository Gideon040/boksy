# CLAUDE.md — Boksy Project

## Project Overview
Boksy (voorheen Boksie) is een digitaal cadeauplatform waarmee je iemand een cadeau kunt sturen via WhatsApp. De ontvanger kiest zelf een cadeau uit een curated selectie. De primaire use case is "verjaardag vergeten" maar het werkt voor elke gelegenheid.

**Website:** boksie.nl (nog niet live)
**GitHub:** github.com/Gideon040/boksy
**Eigenaar:** Gideon via MIR Media Group
**Tech stack:** Next.js 14+ (App Router), GSAP + ScrollTrigger, Tailwind CSS

## Huidige status
Volledig werkend React prototype met nieuwe branding (april 2026 update):
- 7 scroll-snap secties met complete storytelling flow
- Telefoon mockup die tussen secties beweegt met GSAP animaties
- 3D card-flip, zoom-through en gravity-drop telefoon-transities
- WhatsApp chat met staggered message timers
- Bestel-screen, gift-select screen (met Unsplash product foto's), occasion cards
- Responsive: mobiel (<768px) en desktop
- Hero met twee mini-telefoons die samenvoegen
- Hand-drawn CurveArrow pijlen tussen tekst en telefoon (S1-S4)
- SparkleOverlay op alle secties (dots + animated glow orbs)

## Branding (april 2026)
Maximalistisch, feestelijk — "nachtclub cadeau-ervaring". Geïnspireerd door Nationale Bioscoopbon.

### Kleuren
```
purpleDeep:  #491C6F    (primaire achtergrond)
purpleMid:   #6B2D8B    (mid-tone cards/overlays)
magenta:     #A64B65    (gradient midden, warm accent)
gold:        #E3B603    (primaire accent, CTA's, tape labels)
goldLight:   #F5D547    (hover states, highlights)
dark:        #1A1035    (fallback/darkest)
white:       #FFFFFF    (typografie)
```

### Gradients
```
main:       linear-gradient(45deg, #491C6F 0%, #A64B65 50%, #E3B603 100%)  — hero
purpleOnly: linear-gradient(135deg, #491C6F 0%, #6B2D8B 50%, #3D1F99 100%) — secties + bestelflow
goldBtn:    linear-gradient(135deg, #E3B603 0%, #F5D547 100%)              — buttons
```

### Fonts
- **Headings:** Fredoka (400-700 weight, uppercase, rond/bubbly)
- **Body:** Nunito (400-900)
- Geladen via `<link>` in layout.tsx (niet @import in CSS)

### UI Patterns
- **Tape labels:** Gouden achtergrond, donkere tekst, licht schuin (rotate -2 tot 3deg), box-shadow
- **Buttons:** `cta-gold` (gouden gradient, border-radius 8px, uppercase Fredoka) en `cta-outline` (wit outline)
- **Alle achtergronden donker** — paarse gradient overal, witte tekst
- **Scroll dots:** Goud actief, wit inactief
- **Navbar:** Altijd donker paars bij scroll, gouden CTA
- **Icons:** Phosphor Icons (duotone style) — geen emoji in UI (behalve occasion cards en phone screens)

## Sectie-flow (7 secties)
1. **S0: Hero** — Main gradient, "IEMAND VERRASSEN?", twee mini-telefoons, gouden CTA + outline button
2. **S1: Stel je Boksie samen** — Telefoon links (bestel-screen), tekst rechts + CurveArrow
3. **S2: Verstuur via WhatsApp** — Telefoon rechts (WhatsApp chat), tekst links + CurveArrow
4. **S3: Zo werkt het** — Telefoon links (WhatsApp), 5 stappen rechts + CurveArrow
5. **S4: Zij kiezen zelf** — Telefoon midden (gift-select), tekst boven + CurveArrow down
6. **S5: Voor elke gelegenheid** — Occasion cards (6 stuks, paurs met gouden tape labels)
7. **S6: Nooit meer awkward** — Finale CTA, gouden gradient tekst

## Telefoon-posities per sectie
### Desktop
| Sectie | X | Y | Scale | Rotate | Opacity |
|--------|-----|-----|-------|--------|---------|
| S0 | 0 | 0 | 0 | 0 | 0 (hidden) |
| S1 | -38vw | 0 | 0.88 | -4° | 1 |
| S2 | 38vw | 0 | 0.88 | 4° | 1 |
| S3 | -38vw | 0 | 0.88 | -4° | 1 |
| S4 | 0 | 60 | 0.85 | 0° | 1 |
| S5 | 0 | -60 | 0.6 | 0° | 0 |
| S6 | 0 | -60 | 0.5 | 0° | 0 |

### Mobiel
| Sectie | X | Y | Scale | Rotate | Opacity |
|--------|-----|-----|-------|--------|---------|
| S0 | 0 | 0 | 0 | 0 | 0 |
| S1 | 0 | 80 | 0.75 | -2° | 1 |
| S2 | 0 | 80 | 0.75 | 2° | 1 |
| S3 | 0 | 80 | 0.75 | -2° | 1 |
| S4 | 0 | 50 | 0.9 | 0° | 1 |
| S5 | 0 | -40 | 0.5 | 0° | 0 |
| S6 | 0 | -40 | 0.5 | 0° | 0 |

## Bestelflow (`/bestellen`) — 5 stappen (Gever-flow)
1. **Kies** — 7 thema-kaarten (verjaardag, sorry, geslaagd, valentijn, bedankt, kerst, zomaar) met emoji, subtekst en thema-kleur. Grid: 3 kolommen desktop, 2 mobiel.
2. **Bedrag** — 6 bedragen (€10, €20, €25, €35, €50, €75) in 2x3 grid + ProductCarousel met placeholder producten per bedrag-tier.
3. **Persoonlijk** — Naam + bericht (max 250 chars) + voorgestelde berichten chips (per thema). Live telefoon-preview met BoksiePreview (thema-achtergrond, "LIEVE [naam]", bericht).
4. **Betalen** — Samenvatting card met "Wijzigen" links per item. Upsell toggles (kaartje +€2,95, ballon +€4,95, handgeschreven +€3,95). Email veld (verplicht). Totaal + iDEAL afrekenen (nep-betaling 1.5s delay).
5. **Klaar!** — "YES!" heading (goud), confetti burst, telefoon-preview, WhatsApp share deeplink, kopieer-link button, bevestiging email tekst.

Achtergrond: paarse gradient + SparkleOverlay. GSAP animaties voor stap-transities. Nav-buttons alleen op stap 1-3; stap 4 heeft eigen afrekenen-button; stap 5 heeft geen nav.

## TODO — Prioriteit hoog

### 1. GSAP + ScrollTrigger migratie (homepage)
Vervang scroll-snap door GSAP ScrollTrigger met `scrub: true` voor smooth animaties.

### 2. Sticky bottom nav (bestelflow, mobiel)
Nav-buttons sticky aan onderkant viewport op mobiel.

### 3. Backend integratie
- Mollie/Stripe voor iDEAL betalingen
- Headless Shopify of WooCommerce (keuze nog te maken)
- Supabase voor bestel-data + cadeau-links
- WhatsApp Business API of simpele share URL
- Product catalogus (curated selectie)

### 4. Pagina's toevoegen
- `/` — Homepage ✅
- `/bestellen` — Bestelflow ✅ (UI compleet, nep-betaling)
- `/cadeau/[id]` — Ontvanger-pagina (cadeau kiezen)
- `/over-ons` — Over Boksie
- `/hoe-werkt-het` — Uitgebreide uitleg

## TODO — Prioriteit medium

### 5. Performance optimalisatie
- `will-change` properties op geanimeerde elementen
- Lazy load secties
- Image optimization met `next/image`

### 6. SEO
- Meta tags, Open Graph, Structured data, Sitemap

### 7. Analytics
- Scroll depth tracking, CTA tracking, Conversie funnel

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
│   ├── layout.tsx              # Root layout met fonts (Fredoka + Nunito via <link>)
│   ├── page.tsx                # Homepage
│   ├── globals.css             # Tailwind + cta-gold, cta-outline, tape-label, orbFloat
│   └── bestellen/
│       └── page.tsx            # Bestelflow route wrapper
├── components/
│   ├── BoksieHomepage.tsx      # Landing page (alle secties + Phosphor icons)
│   ├── SparkleOverlay.tsx      # Herbruikbaar sparkle dots + glow orbs
│   ├── ui/
│   │   └── CurveArrow.tsx      # Hand-drawn SVG pijlen (left/right/down)
│   ├── bestellen/
│   │   ├── OrderWizard.tsx     # 5-stappen wizard container + state management
│   │   ├── ProgressBar.tsx     # Visuele voortgangsindicator (5 stappen)
│   │   ├── WizardNav.tsx       # Terug/Volgende knoppen (stap 1-3)
│   │   ├── ProductCarousel.tsx # Horizontale product scroll (stap 2)
│   │   └── steps/
│   │       ├── StepOccasion.tsx    # Stap 1: 7 thema-kaarten met emoji/subtekst/kleur
│   │       ├── StepAmount.tsx      # Stap 2: 6 bedragen + ProductCarousel
│   │       ├── StepPersonalize.tsx # Stap 3: Naam + bericht + suggesties + BoksiePreview
│   │       ├── StepPayment.tsx     # Stap 4: Samenvatting + upsells + email + iDEAL
│   │       └── StepThanks.tsx      # Stap 5: YES! + confetti + WhatsApp share
│   ├── phone/
│   │   ├── PhoneMockup.tsx     # Grote telefoon mockup
│   │   ├── MiniPhone.tsx       # Kleine telefoon (hero)
│   │   └── screens/
│   │       ├── BestelScreen.tsx    # Demo bestel-screen (tape labels + gold)
│   │       ├── WAScreen.tsx        # Demo WhatsApp chat (Boksie link preview)
│   │       ├── GiftScreen.tsx      # Demo cadeau-selectie (Unsplash foto's)
│   │       ├── SorryScreen.tsx     # Demo sorry screen (tape labels)
│   │       └── CongratsScreen.tsx  # Demo congrats screen (persoonlijk bericht)
│   ├── sections/
│   │   ├── HeroSection.tsx     # S0: Hero + SparkleOverlay
│   │   └── OccasionCard.tsx    # Paarse card met gouden tape label
│   └── layout/
│       ├── Navbar.tsx          # Fixed header, altijd donker, gouden CTA
│       ├── ScrollDots.tsx      # Goud/wit scroll dots
│       └── TickerBar.tsx       # Gouden marquee met Phosphor icons
├── hooks/
│   ├── useMediaQuery.ts        # Viewport detectie (<768px)
│   ├── useScrollSections.ts    # Scroll snap logica
│   └── usePhoneAnimations.ts   # GSAP telefoon transities (flip, zoom, drop)
└── lib/
    ├── constants.ts            # COLORS, GRADIENTS, THEMES, OCCASIONS, STEPS, WIZARD_STEPS, AMOUNTS, UPSELL_OPTIONS, SUGGESTED_MESSAGES, PRODUCTS_BY_TIER, phone states
    └── animations.ts           # GSAP timing/easing config
```

## Notities
- Hero achtergrond: main gradient (45deg purple→magenta→gold)
- Alle secties: purpleOnly gradient + SparkleOverlay
- Ticker bar: gouden achtergrond (#E3B603) met Phosphor duotone icons
- Scroll dots: altijd goud/wit (achtergrond is overal donker)
- Occasion cards: paarse achtergrond + gouden tape label + emoji
- GiftScreen: Unsplash placeholder foto's (sommige kunnen 404 geven)
- Font loading: via `<link>` in layout.tsx, NIET via CSS @import
- `@phosphor-icons/react` geïnstalleerd voor icons
