"use client";

interface CurveArrowProps {
  direction: "left" | "right" | "down";
  visible?: boolean;
}

export default function CurveArrow({ direction, visible = true }: CurveArrowProps) {
  // Each arrow is ONE continuous hand-drawn-style path with integrated arrowhead
  // The arrowhead branches off the end of the curve
  const arrows: Record<string, { viewBox: string; curve: string; head: string }> = {
    right: {
      // Sweeps from upper-left down to lower-right, arrowhead at the end
      viewBox: "0 0 200 140",
      curve: "M 12 30 C 50 10, 110 8, 150 50 S 180 100, 185 120",
      head: "M 172 108 L 188 122 M 188 122 L 178 132",
    },
    left: {
      // Sweeps from upper-right down to lower-left
      viewBox: "0 0 200 140",
      curve: "M 188 30 C 150 10, 90 8, 50 50 S 20 100, 15 120",
      head: "M 28 108 L 12 122 M 12 122 L 22 132",
    },
    down: {
      // Gentle S-curve going down, with arrowhead at bottom
      viewBox: "0 0 60 100",
      curve: "M 30 5 C 35 20, 40 40, 35 55 S 28 75, 30 90",
      head: "M 22 80 L 30 94 M 30 94 L 38 80",
    },
  };

  const a = arrows[direction];

  return (
    <svg
      viewBox={a.viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        width: "100%",
        height: "100%",
        opacity: visible ? 0.75 : 0,
        transition: "opacity 0.6s ease 0.3s",
      }}
    >
      {/* Main curve */}
      <path
        d={a.curve}
        stroke="white"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Arrowhead — connects to the end of the curve */}
      <path
        d={a.head}
        stroke="white"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
