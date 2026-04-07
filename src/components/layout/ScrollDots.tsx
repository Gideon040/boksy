"use client";

import { COLORS, NUM_SECTIONS } from "@/lib/constants";

interface ScrollDotsProps {
  mobile: boolean;
  activeSection: number;
  onDotClick: (index: number) => void;
}

export default function ScrollDots({ mobile, activeSection, onDotClick }: ScrollDotsProps) {
  return (
    <div
      style={{
        position: "fixed",
        right: mobile ? 8 : 16,
        top: "50%",
        transform: "translateY(-50%)",
        display: "flex",
        flexDirection: "column",
        gap: mobile ? 4 : 6,
        zIndex: 200,
        opacity: activeSection >= 8 ? 0 : mobile ? 0.4 : 0.5,
        transition: "opacity 0.6s",
      }}
    >
      {Array.from({ length: NUM_SECTIONS }).map((_, i) => (
        <div
          key={i}
          style={{
            width: mobile ? 4 : 6,
            height: activeSection === i ? (mobile ? 14 : 20) : mobile ? 4 : 6,
            borderRadius: 3,
            background: activeSection === i
              ? COLORS.gold
              : "rgba(255,255,255,0.2)",
            transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
            cursor: "pointer",
            pointerEvents: "auto",
          }}
          onClick={() => onDotClick(i)}
        />
      ))}
    </div>
  );
}
