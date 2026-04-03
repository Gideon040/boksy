"use client";

import { forwardRef, CSSProperties } from "react";

interface MiniPhoneProps {
  children: React.ReactNode;
  mobile?: boolean;
  rotation?: number;
  style?: CSSProperties;
}

const MiniPhone = forwardRef<HTMLDivElement, MiniPhoneProps>(
  function MiniPhone({ children, mobile = false, rotation = 0, style }, ref) {
    const w = mobile ? 140 : 220;
    const h = mobile ? 280 : 440;
    const r = mobile ? 22 : 32;

    return (
      <div
        ref={ref}
        style={{
          width: w,
          height: h,
          borderRadius: r,
          background: "#111",
          padding: 3,
          transform: rotation ? `rotate(${rotation}deg)` : undefined,
          boxShadow: mobile
            ? "0 10px 20px rgba(0,0,0,0.25)"
            : "0 20px 50px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.06)",
          flexShrink: 0,
          position: "relative",
          ...style,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 3,
            left: "50%",
            transform: "translateX(-50%)",
            width: mobile ? 50 : 70,
            height: mobile ? 14 : 20,
            background: "#111",
            borderRadius: "0 0 12px 12px",
            zIndex: 10,
          }}
        />
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: r - 3,
            overflow: "hidden",
            background: "#0b141a",
            position: "relative",
          }}
        >
          {children}
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 5,
            left: "50%",
            transform: "translateX(-50%)",
            width: mobile ? 50 : 70,
            height: 3,
            background: "rgba(255,255,255,0.15)",
            borderRadius: 2,
          }}
        />
      </div>
    );
  }
);

export default MiniPhone;
