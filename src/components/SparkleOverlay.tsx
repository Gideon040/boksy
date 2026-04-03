"use client";

const DOTS = Array.from({ length: 18 }, (_, i) => ({
  left: `${5 + ((i * 17 + 3) % 90)}%`,
  top: `${4 + ((i * 23 + 7) % 92)}%`,
  size: 2 + (i % 3),
  opacity: 0.15 + (i % 4) * 0.08,
}));

const ORBS = [
  { left: "15%", top: "20%", size: 200, color: "#A64B65", opacity: 0.12, delay: "0s" },
  { left: "75%", top: "60%", size: 250, color: "#E3B603", opacity: 0.1, delay: "2s" },
  { left: "50%", top: "80%", size: 180, color: "#6B2D8B", opacity: 0.15, delay: "4s" },
  { left: "85%", top: "15%", size: 160, color: "#A64B65", opacity: 0.08, delay: "6s" },
];

export default function SparkleOverlay() {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      {/* Sparkle dots */}
      {DOTS.map((d, i) => (
        <div
          key={`dot-${i}`}
          style={{
            position: "absolute",
            left: d.left,
            top: d.top,
            width: d.size,
            height: d.size,
            background: i % 3 === 0 ? "#E3B603" : "white",
            borderRadius: "50%",
            opacity: d.opacity,
          }}
        />
      ))}
      {/* Glow orbs */}
      {ORBS.map((orb, i) => (
        <div
          key={`orb-${i}`}
          style={{
            position: "absolute",
            left: orb.left,
            top: orb.top,
            width: orb.size,
            height: orb.size,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            opacity: orb.opacity,
            filter: `blur(${80 + i * 10}px)`,
            animation: `orbFloat 12s ease-in-out ${orb.delay} infinite`,
          }}
        />
      ))}
    </div>
  );
}
