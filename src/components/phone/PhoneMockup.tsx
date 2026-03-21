"use client";

interface PhoneProps {
  children: React.ReactNode;
  mobile?: boolean;
}

export default function PhoneMockup({ children, mobile = false }: PhoneProps) {
  const w = mobile ? 200 : 260;
  const h = mobile ? 400 : 520;
  const r = mobile ? 28 : 36;

  return (
    <div
      style={{
        width: w,
        height: h,
        borderRadius: r,
        background: "#111",
        padding: 3,
        position: "relative",
        flexShrink: 0,
        boxShadow: mobile
          ? "0 20px 40px rgba(26,16,53,0.25), 0 0 0 1px rgba(255,255,255,0.08)"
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
      >
        <div
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: "#222",
            position: "absolute",
            right: 12,
            top: 6,
          }}
        />
      </div>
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
