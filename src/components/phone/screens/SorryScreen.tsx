"use client";

import { COLORS, GRADIENTS } from "@/lib/constants";

const SPARKLES = Array.from({ length: 6 }, (_, i) => ({
  left: `${15 + (i * 13) % 70}%`,
  top: `${10 + (i * 17) % 80}%`,
  size: 3 + (i % 3),
  opacity: 0.3 + (i % 4) * 0.1,
}));

export default function SorryScreen({ mobile = false }: { mobile?: boolean }) {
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
      {/* Big name */}
      <div
        style={{
          color: "white",
          fontFamily: "'Fredoka', sans-serif",
          fontSize: 24 * fs,
          fontWeight: 900,
          textAlign: "center",
          lineHeight: 1.1,
          textTransform: "uppercase",
          marginBottom: 10 * fs,
        }}
      >
        LIEVE
        <br />
        JUDITH
      </div>
      {/* Tape labels */}
      <div
        style={{
          background: COLORS.gold,
          color: COLORS.dark,
          padding: `${5 * fs}px ${14 * fs}px`,
          fontFamily: "'Fredoka', sans-serif",
          fontWeight: 800,
          fontSize: 8 * fs,
          textTransform: "uppercase",
          transform: "rotate(-2deg)",
          boxShadow: "2px 2px 0px rgba(0,0,0,0.15)",
          marginBottom: 6 * fs,
          textAlign: "center",
        }}
      >
        SJAAK IS WEER EEN BEETJE
        <br />
        STOM GEWEEST
      </div>
      <div
        style={{
          background: COLORS.gold,
          color: COLORS.dark,
          padding: `${6 * fs}px ${16 * fs}px`,
          fontFamily: "'Fredoka', sans-serif",
          fontWeight: 800,
          fontSize: 10 * fs,
          textTransform: "uppercase",
          transform: "rotate(1deg)",
          boxShadow: "2px 2px 0px rgba(0,0,0,0.15)",
          marginBottom: 8 * fs,
        }}
      >
        HET SPIJT HEM ENORM!
      </div>
      {/* Repeated sorry */}
      <div style={{ textAlign: "center", marginBottom: 10 * fs }}>
        {["SORRY", "SORRY", "SORRY"].map((text, i) => (
          <div
            key={i}
            style={{
              color: "rgba(255,255,255,0.5)",
              fontFamily: "'Fredoka', sans-serif",
              fontWeight: 800,
              fontSize: (10 - i * 2) * fs,
              textTransform: "uppercase",
              opacity: 0.7 - i * 0.15,
            }}
          >
            {text}
          </div>
        ))}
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
        NEXT →
      </div>
    </div>
  );
}
