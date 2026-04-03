"use client";

import { useState, useEffect, useRef } from "react";
import { COLORS, GRADIENTS, CHAT_MESSAGES } from "@/lib/constants";

interface WAScreenProps {
  active: boolean;
  mobile?: boolean;
}

export default function WAScreen({ active, mobile = false }: WAScreenProps) {
  const [visibleCount, setVisibleCount] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (active && visibleCount < CHAT_MESSAGES.length) {
      timerRef.current = setTimeout(
        () => setVisibleCount((c) => c + 1),
        visibleCount === 0 ? 400 : 500
      );
    }
    if (!active) {
      setVisibleCount(0);
      if (timerRef.current) clearTimeout(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [active, visibleCount]);

  const fs = mobile ? 9 : 11;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#0b141a" }}>
      {/* Header */}
      <div
        style={{
          background: "#1f2c34",
          padding: `${mobile ? 26 : 32}px ${mobile ? 8 : 10}px 6px`,
          display: "flex",
          alignItems: "center",
          gap: 6,
        }}
      >
        <span style={{ color: "#00a884", fontSize: 12 }}>‹</span>
        <div
          style={{
            width: mobile ? 22 : 28,
            height: mobile ? 22 : 28,
            borderRadius: 14,
            background: COLORS.purpleMid,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: mobile ? 10 : 12,
            color: "white",
            fontWeight: 700,
          }}
        >
          E
        </div>
        <div>
          <div style={{ color: "white", fontSize: mobile ? 10 : 12, fontWeight: 500 }}>Eline 🎂</div>
          <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 8 }}>online</div>
        </div>
      </div>
      {/* Messages */}
      <div
        style={{
          flex: 1,
          padding: `${mobile ? 6 : 10}px ${mobile ? 6 : 8}px`,
          display: "flex",
          flexDirection: "column",
          gap: 2,
          overflowY: "auto",
        }}
      >
        {CHAT_MESSAGES.map((msg, i) => (
          <div
            key={i}
            className="chat-msg"
            style={{
              alignSelf: msg.from === "me" ? "flex-end" : "flex-start",
              background: msg.from === "me" ? "#005c4b" : "#1f2c34",
              color: "white",
              padding: msg.link ? "4px 4px" : `4px ${mobile ? 7 : 9}px`,
              borderRadius: 7,
              maxWidth: "84%",
              fontSize: fs,
              lineHeight: 1.35,
              opacity: i < visibleCount ? 1 : 0,
              transform: i < visibleCount ? "translateY(0) scale(1)" : "translateY(12px) scale(0.9)",
              transition:
                "opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1), transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            {msg.link ? (
              <div style={{ background: "rgba(0,0,0,0.25)", borderRadius: 5, overflow: "hidden" }}>
                {/* Boksie link preview with purple gradient + gold */}
                <div
                  style={{
                    background: GRADIENTS.purpleOnly,
                    padding: `${mobile ? 8 : 12}px ${mobile ? 8 : 10}px`,
                    textAlign: "center",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {/* Mini sparkles inside link preview */}
                  {[0, 1, 2].map((j) => (
                    <div
                      key={j}
                      style={{
                        position: "absolute",
                        left: `${20 + j * 25}%`,
                        top: `${15 + j * 20}%`,
                        width: 2,
                        height: 2,
                        background: COLORS.gold,
                        borderRadius: "50%",
                        opacity: 0.4,
                      }}
                    />
                  ))}
                  <div style={{ fontSize: mobile ? 18 : 24, marginBottom: 2 }}>🎁</div>
                  <div style={{ fontSize: mobile ? 9 : 11, fontWeight: 700, color: "white" }}>
                    {msg.linkTitle}
                  </div>
                  <div
                    style={{
                      background: COLORS.gold,
                      color: COLORS.dark,
                      fontSize: mobile ? 7 : 8,
                      fontWeight: 800,
                      padding: "2px 8px",
                      display: "inline-block",
                      marginTop: 4,
                      fontFamily: "'Fredoka', sans-serif",
                      textTransform: "uppercase",
                    }}
                  >
                    OPEN BOKSIE
                  </div>
                </div>
                <div style={{ padding: "4px 8px" }}>
                  <div style={{ fontSize: mobile ? 8 : 10, color: COLORS.gold, fontWeight: 600 }}>
                    boksie.nl
                  </div>
                  <div style={{ fontSize: mobile ? 8 : 10, color: "rgba(255,255,255,0.5)", marginTop: 1 }}>
                    {msg.linkDesc}
                  </div>
                </div>
              </div>
            ) : (
              msg.text
            )}
            <div style={{ fontSize: 7, color: "rgba(255,255,255,0.3)", textAlign: "right", marginTop: 1 }}>
              {msg.from === "me" ? "09:42 ✓✓" : "09:43"}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
