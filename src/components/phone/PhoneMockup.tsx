"use client";

import { forwardRef } from "react";

interface PhoneProps {
  children: React.ReactNode;
  mobile?: boolean;
}

const PhoneMockup = forwardRef<HTMLDivElement, PhoneProps>(
  function PhoneMockup({ children, mobile = false }, ref) {
    const w = mobile ? 200 : 260;
    const h = mobile ? 400 : 520;
    const r = mobile ? 28 : 36;

    return (
      <div
        ref={ref}
        style={{
          width: w,
          height: h,
          borderRadius: r,
          background: "#111",
          padding: 3,
          position: "relative",
          flexShrink: 0,
          boxShadow: mobile
            ? "0 10px 25px rgba(0,0,0,0.2)"
            : "0 30px 60px rgba(26,16,53,0.3), 0 0 0 1px rgba(255,255,255,0.08)",
        }}
      >
        {/* Notch */}
        <div
          style={{
            position: "absolute",
            top: 3,
            left: "50%",
            transform: "translateX(-50%)",
            width: mobile ? 60 : 80,
            height: mobile ? 18 : 24,
            background: "#111",
            borderRadius: "0 0 14px 14px",
            zIndex: 10,
          }}
        />
        {/* Screen */}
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
        {/* Home indicator */}
        <div
          style={{
            position: "absolute",
            bottom: 6,
            left: "50%",
            transform: "translateX(-50%)",
            width: mobile ? 60 : 80,
            height: 3,
            background: "rgba(255,255,255,0.2)",
            borderRadius: 2,
          }}
        />
      </div>
    );
  }
);

export default PhoneMockup;
