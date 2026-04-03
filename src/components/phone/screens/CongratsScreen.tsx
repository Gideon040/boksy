"use client";

import { COLORS, GRADIENTS } from "@/lib/constants";

const SPARKLES = Array.from({ length: 6 }, (_, i) => ({
  left: `${20 + (i * 11) % 65}%`,
  top: `${15 + (i * 19) % 75}%`,
  size: 3 + ((i + 1) % 3),
  opacity: 0.3 + ((i + 2) % 4) * 0.1,
}));

export default function CongratsScreen({ mobile = false }: { mobile?: boolean }) {
  const fs = mobile ? 0.7 : 1;
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: GRADIENTS.purpleOnly,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 16 * fs,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {SPARKLES.map((s, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            background: i % 2 === 0 ? COLORS.gold : "white",
            borderRadius: "50%",
            opacity: s.opacity,
          }}
        />
      ))}
      {/* Intro text */}
      <div
        style={{
          color: "white",
          fontFamily: "'Fredoka', sans-serif",
          fontSize: 9 * fs,
          fontWeight: 700,
          textAlign: "center",
          lineHeight: 1.3,
          textTransform: "uppercase",
          marginBottom: 10 * fs,
          maxWidth: "85%",
        }}
      >
        EN DAAROM WIL SJAAK
        <br />
        TEGEN JOU ZEGGEN:
      </div>
      {/* Personal message box */}
      <div
        style={{
          background: "white",
          borderRadius: 10,
          padding: `${10 * fs}px ${12 * fs}px`,
          width: "85%",
          marginBottom: 12 * fs,
        }}
      >
        <div
          style={{
            color: COLORS.dark,
            fontSize: 8 * fs,
            lineHeight: 1.5,
            fontFamily: "'Nunito', sans-serif",
          }}
        >
          Lieve Judith, het spijt me echt ontzettend. Ik weet dat ik soms een beetje vergeetachtig ben,
          maar jij bent echt de allerliefste en verdient het allerbeste...
        </div>
      </div>
      {/* CTA */}
      <div
        style={{
          background: GRADIENTS.goldBtn,
          color: COLORS.dark,
          padding: `${7 * fs}px ${20 * fs}px`,
          borderRadius: 8,
          fontWeight: 800,
          fontSize: 11 * fs,
          fontFamily: "'Fredoka', sans-serif",
          textTransform: "uppercase",
          boxShadow: "0 4px 16px rgba(227, 182, 3, 0.3)",
        }}
      >
        VOLGENDE! →
      </div>
    </div>
  );
}
