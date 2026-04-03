# ARROWS-INSTRUCTIE.md

## Wat moet er gebeuren
Voeg decoratieve hand-drawn/sketchy pijlen toe tussen de tekst en de telefoon in de scroll-secties. De pijlen wijzen van de tekst NAAR de telefoon om de aandacht te sturen.

## Waar komen de pijlen
- **S1 (Bestel):** Tekst rechts, telefoon links → pijl wijst van tekst naar links (curving arrow)
- **S2 (WhatsApp):** Tekst links, telefoon rechts → pijl wijst van tekst naar rechts (curving arrow)
- **S3 (Zo werkt het):** Tekst rechts, telefoon links → pijl wijst van tekst naar links
- **S4 (Gift select):** Tekst boven, telefoon midden → pijl wijst van tekst naar beneden

## Stijl van de pijlen
- **Hand-drawn / sketchy look** — niet strak geometrisch, maar alsof het met de hand getekend is
- **Kleur:** wit, opacity 0.6-0.8
- **Dikte:** stroke-width 3-4px
- **Geen fill**, alleen stroke
- **stroke-linecap: round** en **stroke-linejoin: round** voor zachte hoeken
- **Eén of twee gebogen curves** (cubic bezier), eindigend met een pijlpunt
- Grootte: ongeveer 100-150px breed, 80-120px hoog

## Implementatie als React component

Maak een `<CurveArrow />` component:

```tsx
// src/components/ui/CurveArrow.tsx
"use client";

interface CurveArrowProps {
  direction: "left" | "right" | "down";
  className?: string;
}

export default function CurveArrow({ direction, className }: CurveArrowProps) {
  // Elke richting heeft een eigen SVG path
  // De path moet er "hand-drawn" uitzien: licht wobbly, niet perfect symmetrisch
  
  const paths: Record<string, { viewBox: string; d: string; arrow: string }> = {
    right: {
      // Curve van links naar rechts-beneden, met pijlpunt
      viewBox: "0 0 150 100",
      d: "M 10 20 C 40 5, 80 5, 110 30 C 125 42, 135 55, 138 70",
      arrow: "M 128 62 L 140 72 L 130 78", // pijlpunt
    },
    left: {
      // Curve van rechts naar links-beneden (gespiegeld)
      viewBox: "0 0 150 100",
      d: "M 140 20 C 110 5, 70 5, 40 30 C 25 42, 15 55, 12 70",
      arrow: "M 22 62 L 10 72 L 20 78",
    },
    down: {
      // Curve van boven naar beneden
      viewBox: "0 0 100 120",
      d: "M 50 10 C 55 30, 60 50, 55 70 C 52 82, 48 95, 50 105",
      arrow: "M 42 97 L 50 110 L 58 97",
    },
  };

  const p = paths[direction];

  return (
    <svg
      viewBox={p.viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ width: "100%", height: "100%" }}
    >
      <path
        d={p.d}
        stroke="white"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.7"
      />
      <path
        d={p.arrow}
        stroke="white"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.7"
      />
    </svg>
  );
}
```

## Plaatsing in de secties

De arrows worden NAAST de section-text gepositioneerd, absolute positioned:

### Desktop (tekst links, telefoon rechts — S2):
```tsx
<div className="section-text" style={{ position: "absolute", left: 0, ... }}>
  {/* tekst content */}
  
  {/* Arrow: rechts van de tekst, wijzend naar de telefoon */}
  <div style={{
    position: "absolute",
    right: -80,
    top: "40%",
    width: 120,
    height: 90,
    opacity: activeSection === 2 ? 0.7 : 0,
    transition: "opacity 0.6s 0.3s", // delayed fade-in na tekst
  }}>
    <CurveArrow direction="right" />
  </div>
</div>
```

### Desktop (tekst rechts, telefoon links — S1, S3):
```tsx
<div style={{
  position: "absolute",
  left: -80,
  top: "40%",
  width: 120,
  height: 90,
}}>
  <CurveArrow direction="left" />
</div>
```

### Desktop (tekst boven, telefoon midden — S4):
```tsx
<div style={{
  position: "absolute",
  bottom: -60,
  left: "50%",
  transform: "translateX(-50%)",
  width: 80,
  height: 100,
}}>
  <CurveArrow direction="down" />
</div>
```

## Mobiel
Op mobiel staan tekst en telefoon BOVEN elkaar (tekst boven, telefoon onder).
Gebruik altijd `direction="down"` op mobiel. Positie: onder de tekst-container, gecentreerd.

## Animatie (optioneel, nice-to-have)
Met GSAP kun je de arrow laten "tekenen" met `drawSVG`:
```js
gsap.from(".curve-arrow path", {
  drawSVG: "0%",
  duration: 0.8,
  ease: "power2.out",
  stagger: 0.1,
  scrollTrigger: { trigger: sectionRef, start: "top center" }
});
```

Zonder GSAP kun je CSS `stroke-dasharray` + `stroke-dashoffset` animation gebruiken:
```css
.arrow-draw path {
  stroke-dasharray: 300;
  stroke-dashoffset: 300;
  animation: drawArrow 0.8s ease-out forwards;
}
@keyframes drawArrow {
  to { stroke-dashoffset: 0; }
}
```