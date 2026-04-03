"use client";

import { COLORS } from "@/lib/constants";

interface OccasionCardProps {
  occasion: {
    emoji: string;
    label: string;
    rotation: number;
  };
  index: number;
  visible: boolean;
  mobile: boolean;
}

const TAPE_ROTATIONS = [-3, 2, -2, 3, -2, 2];

export default function OccasionCard({ occasion, index, visible, mobile }: OccasionCardProps) {
  const w = mobile ? 100 : 130;
  const h = mobile ? 140 : 190;

  return (
    <div
      style={{
        width: w,
        height: h,
        borderRadius: mobile ? 12 : 16,
        background: COLORS.purpleMid,
        padding: mobile ? 10 : 16,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        flexShrink: 0,
        transform: visible
          ? `rotate(${occasion.rotation}deg) translateY(0)`
          : `rotate(${occasion.rotation}deg) translateY(30px)`,
        opacity: visible ? 1 : 0,
        transition: `all 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.07}s`,
        boxShadow: `0 8px 24px rgba(73, 28, 111, 0.4)`,
        border: `1px solid rgba(227, 182, 3, 0.2)`,
      }}
    >
      {/* Sparkle dots */}
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${20 + i * 25}%`,
            top: `${15 + i * 20}%`,
            width: 2,
            height: 2,
            background: "white",
            borderRadius: "50%",
            opacity: 0.2,
          }}
        />
      ))}
      <div style={{ fontSize: mobile ? 26 : 36, marginBottom: 6, position: "relative", zIndex: 1 }}>
        {occasion.emoji}
      </div>
      <div
        style={{
          background: COLORS.gold,
          color: COLORS.dark,
          fontFamily: "'Fredoka', sans-serif",
          fontSize: mobile ? 9 : 11,
          fontWeight: 800,
          textTransform: "uppercase",
          padding: mobile ? "3px 10px" : "4px 14px",
          transform: `rotate(${TAPE_ROTATIONS[index]}deg)`,
          boxShadow: "2px 2px 0px rgba(0,0,0,0.15)",
          position: "relative",
          zIndex: 1,
          textAlign: "center",
        }}
      >
        {occasion.label}
      </div>
      <div
        style={{
          marginTop: mobile ? 8 : 12,
          background: "rgba(255,255,255,0.1)",
          border: "1px solid rgba(255,255,255,0.15)",
          borderRadius: 6,
          padding: mobile ? "3px 8px" : "4px 12px",
          fontSize: mobile ? 7 : 9,
          color: "rgba(255,255,255,0.7)",
          fontWeight: 600,
          position: "relative",
          zIndex: 1,
        }}
      >
        Stuur Boksie
      </div>
    </div>
  );
}
