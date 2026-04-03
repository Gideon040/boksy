# BRANDING-UPDATE.md — Instructie voor Claude Code

## Context
De opdrachtgever heeft definitieve branding-designs aangeleverd. Het huidige prototype moet visueel worden bijgewerkt naar deze stijl. De structuur, secties en animaties blijven hetzelfde — alleen de visuele laag verandert.

## Referentie-designs
De designs zijn geïnspireerd door de Nationale Bioscoopbon (bioscoopbon.nl) en hebben een maximalistisch, feestelijk karakter. Denk aan: nachtclub-meets-cadeauwinkel.

---

## 1. KLEURENPALET — UPDATE

### Oud → Nieuw
```
OUDE WAARDEN (verwijderen):
coral:  #FF6154
cream:  #FFF9F0
mint:   #3ECFA0
blue:   #4DA1FF
pink:   #FF7EB3

NIEUWE WAARDEN:
purple-deep:   #491C6F    (primaire achtergrond, donkerste punt)
purple-mid:    #6B2D8B    (mid-tone voor cards/overlays)
gold-warm:     #E3B603    (primaire accent, CTA's, labels)
gold-light:    #F5D547    (hover states, highlights)
magenta:       #A64B65    (gradient midden, warm accent)
white:         #FFFFFF    (typografie)
off-white:     rgba(255,255,255,0.7)  (secundaire tekst)

BEHOUDEN:
yellow:  #FFD23F  → VERVANGEN door gold-warm #E3B603
purple:  #7B61FF  → VERVANGEN door purple-deep #491C6F
dark:    #1A1035  → BEHOUDEN als fallback/darkest

HOOFDGRADIENT (overal gebruiken als achtergrond):
linear-gradient(45deg, #491C6F 0%, #A64B65 50%, #E3B603 100%)
```

### Update constants.ts
```typescript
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
```

### Update tailwind.config.ts
```typescript
colors: {
  boksie: {
    'purple-deep': '#491C6F',
    'purple-mid': '#6B2D8B',
    'magenta': '#A64B65',
    'gold': '#E3B603',
    'gold-light': '#F5D547',
    'dark': '#1A1035',
  },
},
```

---

## 2. ACHTERGRONDEN — UPDATE

### Elke sectie krijgt de paarse gradient
In de huidige versie zijn S1-S5 op een crème (#FFF9F0) achtergrond. Dit moet veranderen:

- **S0 (Hero):** `linear-gradient(45deg, #491C6F 0%, #A64B65 50%, #E3B603 100%)`
- **S1-S4:** `linear-gradient(135deg, #491C6F 0%, #6B2D8B 50%, #3D1F99 100%)` (paarse variant)
- **S5 (Occasions):** Zelfde paarse gradient
- **S6 (CTA):** Zelfde paarse gradient, iets donkerder

### Sparkle/glitter overlay op ELKE sectie
Maak een herbruikbaar `<SparkleOverlay />` component:
```tsx
// Vaste sparkle dots + subtiele animated glow orbs
// 15-20 kleine witte dots (2-4px), opacity 0.15-0.4
// 3-4 grotere glow orbs (blur 80-120px), opacity 0.1-0.2
// Kleuren voor orbs: magenta, gold, purple-mid
```

### Gevolg: alle tekst wordt WIT
Omdat de achtergrond nu overal donker is, moeten alle section-text elementen wit worden:
- Headings: `#FFFFFF`
- Body text: `rgba(255,255,255,0.7)`
- Labels/badges: gouden achtergrond met donkere tekst
- Step descriptions: `rgba(255,255,255,0.6)`

---

## 3. TYPOGRAFIE — UPDATE

### Font behouden: Bricolage Grotesque + Nunito
Maar de styling wordt extremer:

### Headings (Bricolage Grotesque)
- **Hero heading:** 60-80px desktop, 36-44px mobiel, `font-weight: 900`, `text-transform: uppercase`, wit
- **Sectie headings:** 36-48px desktop, 24-30px mobiel, `font-weight: 800`, uppercase
- **Eerste woord EXTRA groot** (zoals in designs: "LIEVE" groot, "JUDITH" groter, of "KIES" groot, "JOUW BOKSIE" kleiner)

### Pattern voor headings
```tsx
<h2>
  <span className="text-6xl font-black block">KIES</span>
  <span className="text-2xl font-bold block">JOUW BOKSIE</span>
</h2>
```

### Labels ("tape" style)
De gele labels in de designs zijn schuin geplaatst, als plakband/tape:
```css
.tape-label {
  background: #E3B603;
  color: #1A1035;
  font-family: 'Bricolage Grotesque', sans-serif;
  font-weight: 800;
  text-transform: uppercase;
  padding: 6px 20px;
  display: inline-block;
  transform: rotate(-2deg);  /* licht schuin */
  box-shadow: 2px 2px 0px rgba(0,0,0,0.2);
}
```
Sommige labels zijn groter/schuiner dan andere. Wissel af tussen -2deg, 2deg, -3deg.

---

## 4. BUTTONS — UPDATE

### Primaire CTA (goud)
```css
.cta-gold {
  background: linear-gradient(135deg, #E3B603 0%, #F5D547 100%);
  color: #1A1035;
  border: none;
  border-radius: 8px;  /* minder rond dan voorheen! */
  padding: 14px 32px;
  font-family: 'Bricolage Grotesque', sans-serif;
  font-weight: 800;
  font-size: 16px;
  text-transform: uppercase;
  box-shadow: 0 4px 20px rgba(227, 182, 3, 0.3);
  cursor: pointer;
}
```

**Let op:** De buttons in de designs zijn MINDER rond dan wat we hadden (border-radius: 8-12px, niet 100px). Ze zijn meer "card-achtig".

### Secundaire button (outline wit)
```css
.cta-outline {
  background: rgba(255,255,255,0.08);
  border: 2px solid rgba(255,255,255,0.3);
  color: white;
  border-radius: 8px;
  padding: 12px 28px;
  font-weight: 700;
}
```

---

## 5. PHONE SCREENS — UPDATE

### Alle phone screens krijgen de paarse gradient als achtergrond
In plaats van de huidige groene WhatsApp of witte gift-select achtergronden.

### BestelScreen
- Achtergrond: paarse gradient + sparkles
- "KIES" in enorm groot wit, "JOUW BOKSIE" kleiner eronder
- Gelegenheid-opties als gouden tape-labels (schuin, afwisselend links/rechts)
- Bedragen in gouden buttons (2x3 grid)
- "FINISH!" als gouden CTA onderaan

### WhatsApp Screen
- Kan grotendeels hetzelfde blijven (het IS WhatsApp, dat is groen/donker)
- Maar de Boksie-link preview IN de chat moet de paarse gradient + goud hebben

### GiftScreen (ontvanger-zijde)
- Achtergrond: paarse gradient
- Header: "OM DEZE WELGEMEENDE SPIJTBETUIGING EXTRA BIJZONDER TE MAKEN..." in wit
- "NAAR DE SHOP" als grote gouden CTA
- Product grid met echte product-achtige cards (witte achtergrond, product foto placeholder, gouden "KIES MIJ" label)

### SorryScreen (hero mini-phone links)
- Achtergrond: paarse gradient + sparkles
- "LIEVE JUDITH" groot wit
- "SJAAK IS WEER EEN BEETJE STOM GEWEEST" als gouden tape-labels
- "HET SPIJT HEM ENORM!" grotere tape-label
- "SORRY SORRY SORRY" herhaald, steeds kleiner
- "NEXT" als gouden CTA

### CongratsScreen (hero mini-phone rechts)
- Achtergrond: paarse gradient + sparkles  
- "EN DAAROM WIL SJAAK TEGEN JOU ZEGGEN:" wit
- Wit tekstvak met lorem ipsum (persoonlijk bericht preview)
- "VOLGENDE!" als gouden CTA

---

## 6. OCCASION CARDS — UPDATE

### Huidige stijl: gekleurde vlakken met emoji
### Nieuwe stijl: paarse cards met gouden tape-labels

```tsx
<div className="bg-boksie-purple-mid rounded-2xl p-6 relative overflow-hidden">
  {/* Sparkle overlay */}
  <div className="tape-label rotate-[-3deg] text-xl">
    🎂 VERJAARDAG
  </div>
</div>
```

Of maak ze als Bioscoopbon-achtige "bonnen" — verticale kaarten met de gradient achtergrond, gouden rand, en de gelegenheid als groot label.

---

## 7. NAV & TICKER — UPDATE

### Nav
- Achtergrond: transparant → bij scroll: `rgba(73, 28, 111, 0.92)` (altijd donker paars, want achtergrond is overal donker)
- Logo tekst: wit
- CTA button: gouden gradient, uppercase

### Ticker bar
- Achtergrond: `#E3B603` (goud) — dit is al correct
- Tekst: `#1A1035` (donker) — dit is al correct
- Behouden zoals het is

---

## 8. SCROLL DOTS — UPDATE
- Actieve dot: `#E3B603` (goud)
- Inactieve dot: `rgba(255,255,255,0.2)` (altijd, want achtergrond is altijd donker)

---

## 9. FLOATING SHAPES — VERVANGEN DOOR SPARKLES
Verwijder de huidige gekleurde geometrische vormen. Vervang door:
- Kleine witte/gouden sparkle dots (statisch, willekeurig gepositioneerd)
- 3-4 subtiele animated glow orbs (grote blurred cirkels die langzaam bewegen)
- Kleuren voor orbs: magenta (#A64B65), gold (#E3B603), purple-mid (#6B2D8B)

---

## 10. IMPLEMENTATIE-VOLGORDE

### Stap 1: Kleuren & gradient updaten
- `constants.ts` bijwerken
- `tailwind.config.ts` bijwerken
- `globals.css` button classes bijwerken

### Stap 2: Achtergronden donker maken
- Alle sectie-achtergronden → paarse gradient
- Alle tekst → wit/off-white
- Background transition logic verwijderen (is nu overal donker)

### Stap 3: SparkleOverlay component bouwen
- Herbruikbaar component met dots + glow orbs
- Op elke sectie plaatsen
- FloatingShapes component verwijderen

### Stap 4: Typografie + labels updaten
- Heading sizes vergroten
- Tape-label class toevoegen
- Uppercase overal doorvoeren

### Stap 5: Buttons updaten
- Minder rond (border-radius 8-12px)
- Gouden gradient i.p.v. solid geel
- Schaduw aanpassen

### Stap 6: Phone screens redesignen
- BestelScreen → paarse gradient + gouden tape labels
- SorryScreen → Bioscoopbon-achtige layout met tape labels
- CongratsScreen → persoonlijk bericht preview
- GiftScreen → paarse gradient + product cards

### Stap 7: Occasion cards + scroll dots + nav updaten

---

## Samenvatting van het gevoel
**Oud:** Clean, modern, licht — "fintech app"
**Nieuw:** Bold, feestelijk, maximalistisch — "nachtclub cadeau-ervaring"

De kern: ALLES is paars-goud-wit. Geen andere kleuren meer. De enige uitzondering is het WhatsApp scherm (dat moet herkenbaar WhatsApp blijven). Alle rest is gradient + sparkles + gouden tape labels + gigantische witte uppercase typografie.