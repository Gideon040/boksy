"use client";

import { COLORS, GRADIENTS } from "@/lib/constants";

const SPARKLES = Array.from({ length: 5 }, (_, i) => ({
  left: `${15 + (i * 14) % 70}%`,
  top: `${10 + (i * 18) % 80}%`,
  size: 3,
  opacity: 0.2 + (i % 3) * 0.15,
}));

interface BestelScreenProps {
  active: boolean;
  mobile?: boolean;
}

export default function BestelScreen({ active, mobile = false }: BestelScreenProps) {
  const fs = mobile ? 0.8 : 1;
  const amounts = ["€10", "€25", "€50", "€75"];
  const occasions = [
    { label: "🎂 VERJAARDAG", rot: -2 },
    { label: "🙈 SORRY!", rot: 2 },
    { label: "🎓 GESLAAGD", rot: -3 },
    { label: "❤️ VALENTIJN", rot: 2 },
  ];

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: GRADIENTS.purpleOnly,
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
      {/* Header */}
      <div style={{ padding: `${mobile ? 28 : 36}px ${14 * fs}px ${8 * fs}px`, textAlign: "center" }}>
        <div
          style={{
            fontFamily: "'Fredoka', sans-serif",
            fontWeight: 900,
            color: "white",
            textTransform: "uppercase",
          }}
        >
          <span style={{ display: "block", fontSize: 28 * fs, lineHeight: 1 }}>KIES</span>
          <span style={{ display: "block", fontSize: 14 * fs, fontWeight: 700, marginTop: 2 }}>JOUW BOKSIE</span>
        </div>
      </div>
      {/* Occasion tape labels */}
      <div style={{ padding: `0 ${10 * fs}px`, display: "flex", flexDirection: "column", gap: 5 * fs, alignItems: "center" }}>
        {occasions.map((occ, i) => (
          <div
            key={i}
            style={{
              background: i === 0 ? COLORS.gold : "rgba(255,255,255,0.12)",
              color: i === 0 ? COLORS.dark : "white",
              padding: `${5 * fs}px ${14 * fs}px`,
              fontSize: 10 * fs,
              fontWeight: 800,
              fontFamily: "'Fredoka', sans-serif",
              textTransform: "uppercase",
              transform: `rotate(${occ.rot}deg)`,
              boxShadow: i === 0 ? "2px 2px 0px rgba(0,0,0,0.15)" : "none",
              opacity: active ? 1 : 0,
              transition: `all 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${0.2 + i * 0.1}s`,
              alignSelf: i % 2 === 0 ? "flex-start" : "flex-end",
            }}
          >
            {occ.label}
          </div>
        ))}
      </div>
      {/* Amount grid */}
      <div
        style={{
          padding: `${10 * fs}px ${10 * fs}px`,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 5 * fs,
          marginTop: "auto",
        }}
      >
        {amounts.map((a, i) => (
          <div
            key={i}
            style={{
              background: i === 2 ? GRADIENTS.goldBtn : "rgba(255,255,255,0.12)",
              color: i === 2 ? COLORS.dark : "white",
              padding: `${8 * fs}px`,
              borderRadius: 8,
              textAlign: "center",
              fontSize: 14 * fs,
              fontWeight: 800,
              fontFamily: "'Fredoka', sans-serif",
              opacity: active ? 1 : 0,
              transform: active ? "scale(1)" : "scale(0.85)",
              transition: `all 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${0.4 + i * 0.08}s`,
            }}
          >
            {a}
          </div>
        ))}
      </div>
      {/* CTA */}
      <div style={{ padding: `${8 * fs}px ${10 * fs}px ${mobile ? 16 : 20}px`, marginTop: 4 * fs }}>
        <div
          style={{
            background: GRADIENTS.goldBtn,
            color: COLORS.dark,
            padding: `${8 * fs}px`,
            borderRadius: 8,
            textAlign: "center",
            fontSize: 12 * fs,
            fontWeight: 800,
            fontFamily: "'Fredoka', sans-serif",
            textTransform: "uppercase",
            boxShadow: "0 4px 16px rgba(227, 182, 3, 0.3)",
            opacity: active ? 1 : 0,
            transition: "opacity 0.5s 0.6s",
          }}
        >
          FINISH! →
        </div>
      </div>
    </div>
  );
}
