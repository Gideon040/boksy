# GEVER-FLOW.md — Bestelflow Specificatie

## Overzicht
De bestelflow leeft op `/bestellen` als één pagina met 5 stappen. De gebruiker doorloopt de stappen sequentieel met animaties tussen elke stap. State wordt in-memory bijgehouden (React state), pas bij betaling wordt het naar de backend gestuurd.

**Route:** `/bestellen`
**Techniek:** Één Next.js pagina, multi-step wizard, client-side state
**Navigatie:** Volgende/Vorige buttons, progress indicator bovenaan

---

## Globale UI-elementen

### Progress bar
Bovenaan elke stap een visuele indicator:
```
[●━━━●━━━○━━━○━━━○]  Stap 2 van 5
```
- Bolletjes of genummerde stappen (1-5)
- Actieve stap: goud (#E3B603)
- Voltooide stappen: wit
- Toekomstige stappen: rgba(255,255,255,0.3)
- Lijn ertussen die vult naarmate je vordert

### Achtergrond
Alle stappen: paarse gradient `linear-gradient(135deg, #491C6F 0%, #6B2D8B 50%, #3D1F99 100%)` + sparkle overlay

### Navigatie-buttons
- **Volgende:** Gouden button, rechterkant, alleen actief als stap-validatie slaagt
- **Vorige:** Outline wit button, linkerkant (niet zichtbaar op stap 1)
- **Transitie tussen stappen:** slide-left animatie (huidige stap schuift naar links uit beeld, nieuwe stap komt van rechts binnen)

### Mobiel
- Alle stappen fullscreen
- Buttons fixed aan onderkant (sticky footer)
- Content scrollbaar indien nodig

---

## State Model

```typescript
interface BoksieOrder {
  // Stap 1
  occasion: string | null;           // "verjaardag" | "sorry" | "geslaagd" | "valentijn" | "bedankt" | "kerst" | "zomaar"

  // Stap 2
  amount: number | null;             // 10 | 20 | 25 | 35 | 50 | 75

  // Stap 3
  recipientName: string;             // "Eline"
  message: string;                   // "Sorry dat ik je verjaardag vergeten ben!"

  // Stap 4
  email: string;                     // "sjaak@email.nl" (voor bevestiging)
  upsells: string[];                 // ["kaartje", "ballon"]

  // Stap 5 (na betaling)
  boksieId: string | null;           // gegenereerde unieke ID
  boksieUrl: string | null;          // "https://boksie.nl/cadeau/abc123"
  paid: boolean;
}
```

---

## Stap 1 — Kies je gelegenheid

### Wat de gebruiker ziet
- Heading: **"KIES"** (groot) + **"JOUW BOKSIE"** (kleiner)
- Grid met 7 thema-kaarten (3 kolommen desktop, 2 kolommen mobiel)
- Elke kaart bevat:
  - Emoji of icoon
  - Naam van de gelegenheid
  - Korte subtekst
  - Achtergrondkleur of thema-preview

### Thema's
```typescript
const THEMES = [
  { id: "verjaardag", emoji: "🎂", label: "Verjaardag", sub: "Hiep hiep!", color: "#E3B603" },
  { id: "sorry",     emoji: "🙈", label: "Sorry!",     sub: "Oeps...",    color: "#A64B65" },
  { id: "geslaagd",  emoji: "🎓", label: "Geslaagd",   sub: "Gefeliciteerd!", color: "#7B61FF" },
  { id: "valentijn", emoji: "❤️", label: "Valentijn",  sub: "Voor jou",   color: "#FF7EB3" },
  { id: "bedankt",   emoji: "🙏", label: "Bedankt",    sub: "Dankjewel!", color: "#3ECFA0" },
  { id: "kerst",     emoji: "🎄", label: "Kerst",      sub: "Ho ho ho!",  color: "#E3B603" },
  { id: "zomaar",    emoji: "💝", label: "Zomaar",     sub: "Gewoon omdat het kan", color: "#4DA1FF" },
];
```

### Gedrag
- Klik op kaart → kaart krijgt gouden border + checkmark
- `occasion` wordt gezet in state
- "Volgende" button wordt actief

### Animatie
- Kaarten komen staggered binnen (0.05s interval per kaart)
- Geselecteerde kaart: lichte scale-up (1.03) + gouden glow

---

## Stap 2 — Kies je bedrag

### Wat de gebruiker ziet
- Heading: **"KIES"** (groot) + **"HET BEDRAG"** (kleiner)
- Subtekst: "Waarvoor [naam ontvanger, als al ingevuld, anders "de ontvanger"] iets uit mag zoeken in de Boksie-shop!"
- 6 bedrag-buttons in een 2x3 grid:
  - €10, €20, €25, €35, €50, €75
  - Actief geselecteerd: gouden achtergrond
  - Niet geselecteerd: rgba(255,255,255,0.12) achtergrond
- Eronder: **Product preview sectie**

### Product preview
Wanneer een bedrag geselecteerd is, verschijnt een horizontale scrollbare rij met productkaarten:
```
┌──────────────────────────────────────────────────┐
│  "Bij €25 kan de ontvanger kiezen uit 12 cadeaus"│
│                                                  │
│  [🕯️ Kaars]  [🍫 Tony's]  [📖 Boek]  [→ meer] │
└──────────────────────────────────────────────────┘
```

Elke productkaart:
- Witte achtergrond, border-radius 12px
- Product afbeelding (placeholder voor nu)
- Productnaam
- Prijs
- Klein label: categorie (Home, Food, Beauty, etc.)

### Data structuur (placeholder, later uit backend)
```typescript
const PRODUCTS_BY_TIER: Record<number, Product[]> = {
  10: [
    { name: "Chocoladereep Tony's", price: "€9,95", category: "Food", image: "/products/tonys.jpg" },
    { name: "Badbruisbal set", price: "€8,95", category: "Beauty", image: "/products/bath.jpg" },
    // ...
  ],
  25: [ /* ... */ ],
  50: [ /* ... */ ],
  // etc.
};
```

### Gedrag
- Klik op bedrag → button wordt goud, product preview fade-in met slide-up animatie
- Bedrag wisselen → product preview crossfade naar nieuwe producten
- "Volgende" button actief zodra bedrag geselecteerd

---

## Stap 3 — Maak het persoonlijk

### Wat de gebruiker ziet

**Linker/boven helft (formulier):**
- Heading: **"MAAK"** (groot) + **"HET PERSOONLIJK"** (kleiner)
- Veld 1: **Naam ontvanger** (text input, placeholder "Bijv. Eline")
- Veld 2: **Persoonlijk bericht** (textarea, placeholder "Typ hier jouw persoonlijke tekst...")
  - Onder de textarea: karakter-teller "0/250"
  - Optioneel: voorgestelde berichten als chips die je kunt aanklikken:
    - "Ik ben weer stom geweest 🙈"
    - "Van harte gefeliciteerd! 🎉"
    - "Zonder jou was het niet gelukt 🙏"
    - (afhankelijk van gekozen thema in stap 1)

**Rechter/onder helft (live preview):**
- Telefoon-mockup die toont hoe de ontvanger het straks ziet
- De preview update LIVE terwijl je typt
- In de preview:
  - Het gekozen thema als achtergrond
  - "LIEVE [naam]" bovenaan
  - Het bericht in een wit tekstvak
  - Gouden "VOLGENDE!" button

### Input styling
```css
/* Inputs op donkere achtergrond */
input, textarea {
  background: rgba(255, 255, 255, 0.08);
  border: 2px solid rgba(255, 255, 255, 0.15);
  border-radius: 12px;
  color: white;
  padding: 14px 16px;
  font-size: 16px; /* voorkomt zoom op iOS */
  font-family: 'Nunito', sans-serif;
}
input:focus, textarea:focus {
  border-color: #E3B603;
  outline: none;
  box-shadow: 0 0 0 3px rgba(227, 182, 3, 0.15);
}
input::placeholder, textarea::placeholder {
  color: rgba(255, 255, 255, 0.3);
}
```

### Gedrag
- Naam is verplicht (minimaal 2 karakters)
- Bericht is optioneel maar aangeraden
- Live preview update met debounce (150ms)
- "Volgende" actief zodra naam ingevuld

### Layout
- Desktop: formulier links (50%), telefoon-preview rechts (50%)
- Mobiel: formulier boven, telefoon-preview onder (kleinere versie)

---

## Stap 4 — Betalen

### Wat de gebruiker ziet

**Samenvatting (bovenkant):**
```
┌─────────────────────────────────────────┐
│  📋 Jouw Boksie samenvatting            │
│                                         │
│  Gelegenheid:  🎂 Verjaardag            │
│  Bedrag:       €25                      │
│  Voor:         Eline                    │
│  Bericht:      "Sorry dat ik je..."     │
│                                         │
│  [✏️ Wijzigen]                          │
└─────────────────────────────────────────┘
```
- "Wijzigen" brengt je terug naar de relevante stap

**Upsell sectie (midden):**
- Heading: "Maak het extra speciaal" of "WOW! GEEN VERZENDKOSTEN!"
- Opties als toggle-cards:
  - 🎴 **Kaartje erbij** (+€2,95) — fysieke kaart verstuurd naar de ontvanger
  - 🎈 **Met ballon** (+€4,95) — ballon bij het cadeau
  - ✍️ **Handgeschreven bericht** (+€3,95) — jouw bericht met de hand geschreven
- Elke optie: toggle aan/uit, prijs wordt bij totaal opgeteld

**Totaal + betaling (onderkant):**
```
┌─────────────────────────────────────────┐
│  E-mailadres (voor bevestiging)         │
│  [sjaak@email.nl                    ]   │
│                                         │
│  Totaal: €25,00  (of €27,95 met ups.)   │
│                                         │
│  [🔒 AFREKENEN MET iDEAL — €25,00]     │
│                                         │
│  🔒 Veilig betalen · Geen account nodig │
└─────────────────────────────────────────┘
```

### Gedrag
- E-mail is verplicht (basis e-mail validatie)
- Totaal update live bij aan/uitzetten upsells
- "Afrekenen" button → Mollie/Stripe iDEAL redirect
- Na succesvolle betaling → redirect naar stap 5 met `?payment=success&id=xxx`
- Bij mislukte betaling → terug naar stap 4 met foutmelding

### Betaal-integratie (later)
```
POST /api/boksie/create
Body: { occasion, amount, recipientName, message, email, upsells }
Response: { boksieId, paymentUrl }
→ Redirect naar paymentUrl (Mollie)
→ Mollie redirect terug naar /bestellen?payment=success&id={boksieId}
```

---

## Stap 5 — Bedankt + Delen

### Wat de gebruiker ziet
- Heading: **"YES!"** (enorm groot, goud) + **"DAAR GAAT JOUW BOKSIE!"** (wit)
- Animatie: confetti/sparkle burst
- Preview van de Boksie: telefoon-mockup met het thema + naam + bericht
- Grote gouden CTA: **"STUUR VIA WHATSAPP"**
- Kleine tekst: "Of kopieer de link: boksie.nl/cadeau/abc123" met copy-button

### WhatsApp share
De button opent een `whatsapp://send?text=...` URL met voorgeformateerd bericht:

```
Hey [naam]! 🎁

Ik heb een Boksie voor je! Kies zelf een cadeau uit:
👉 https://boksie.nl/cadeau/abc123

[persoonlijk bericht van de gever]
```

### Gedrag
- WhatsApp button: `window.open()` met whatsapp deeplink
- Copy-link button: `navigator.clipboard.writeText()` met "Gekopieerd!" feedback
- Pagina toont ook: "We hebben een bevestiging gestuurd naar [email]"

---

## Transitie-animaties tussen stappen

### Standaard transitie
```css
/* Huidige stap gaat naar links */
.step-exit {
  animation: slideOutLeft 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
/* Nieuwe stap komt van rechts */
.step-enter {
  animation: slideInRight 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
/* Vorige stap (terug): omgekeerde richting */
.step-exit-back {
  animation: slideOutRight 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
.step-enter-back {
  animation: slideInLeft 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes slideOutLeft {
  to { transform: translateX(-100%); opacity: 0; }
}
@keyframes slideInRight {
  from { transform: translateX(100%); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}
@keyframes slideOutRight {
  to { transform: translateX(100%); opacity: 0; }
}
@keyframes slideInLeft {
  from { transform: translateX(-100%); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}
```

### Speciale transitie: Stap 4 → Stap 5
Na betaling: een "loading" state met pulserende Boksie-icoon, gevolgd door confetti burst wanneer stap 5 verschijnt.

---

## Validatie per stap

| Stap | Vereist | Validatie |
|------|---------|-----------|
| 1 | `occasion` | Niet null |
| 2 | `amount` | Niet null |
| 3 | `recipientName` | Min 2 karakters, geen lege string |
| 3 | `message` | Optioneel, max 250 karakters |
| 4 | `email` | Geldig e-mailformaat |
| 4 | `upsells` | Optioneel, array |

"Volgende" button is disabled (visueel gedempt) totdat validatie slaagt.

---

## Bestandsstructuur

```
src/app/bestellen/
├── page.tsx                    # Multi-step wizard container
├── components/
│   ├── StepProgress.tsx        # Progress bar bovenaan
│   ├── StepNavigation.tsx      # Volgende/Vorige buttons (sticky footer)
│   ├── Step1Occasion.tsx       # Thema kiezen
│   ├── Step2Amount.tsx         # Bedrag + product preview
│   ├── Step3Personal.tsx       # Naam + bericht + live preview
│   ├── Step4Payment.tsx        # Samenvatting + upsell + betalen
│   ├── Step5Thanks.tsx         # Bedankt + WhatsApp delen
│   ├── BoksiePreview.tsx       # Telefoon-mockup met live preview
│   └── ProductCarousel.tsx     # Horizontale product scroll
├── hooks/
│   └── useBoksieOrder.ts       # State management hook
└── lib/
    ├── themes.ts               # Thema data
    ├── products.ts             # Product data (placeholder)
    └── validation.ts           # Stap-validatie functies
```

---

## Implementatie-volgorde

1. **Wizard container** — `/bestellen/page.tsx` met step state, animaties, progress bar
2. **Stap 1** — Thema grid, selectie, basis styling
3. **Stap 2** — Bedrag buttons + product preview (hardcoded data)
4. **Stap 3** — Formulier + live telefoon-preview
5. **Stap 4** — Samenvatting + upsell toggles + betaalbutton (mock, geen echte betaling)
6. **Stap 5** — Bedankt pagina + WhatsApp share link
7. **Validatie** — Per stap, disabled states
8. **Animaties** — Stap-transities, stagger effecten, confetti op stap 5
9. **Backend koppeling** — API route, Mollie integratie, Supabase opslag (later)
