"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { COLORS, GRADIENTS, SUGGESTED_MESSAGES } from "@/lib/constants";
import { WIZARD_EASINGS, WIZARD_DURATIONS } from "@/lib/animations";
import PhoneMockup from "@/components/phone/PhoneMockup";

interface StepPersonalizeProps {
  recipientName: string;
  message: string;
  occasion: string | null;
  occasionEmoji: string | null;
  occasionColor: string | null;
  amount: number | null;
  onNameChange: (name: string) => void;
  onMessageChange: (msg: string) => void;
  mobile: boolean;
}

const MAX_MESSAGE = 250;

export default function StepPersonalize({
  recipientName,
  message,
  occasion,
  occasionEmoji,
  occasionColor,
  amount,
  onNameChange,
  onMessageChange,
  mobile,
}: StepPersonalizeProps) {
  const fieldsRef = useRef<(HTMLDivElement | null)[]>([]);
  const previewRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const fields = fieldsRef.current.filter(Boolean);
    gsap.fromTo(
      fields,
      { x: -30, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        stagger: WIZARD_DURATIONS.childStagger * 2,
        duration: 0.5,
        ease: WIZARD_EASINGS.stepEnter,
        delay: 0.15,
      }
    );
    if (previewRef.current) {
      gsap.fromTo(
        previewRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: WIZARD_EASINGS.stepEnter, delay: 0.3 }
      );
    }
  }, []);

  const displayName = recipientName || "Ontvanger";
  const themeColor = occasionColor || COLORS.purpleMid;

  // Get suggested messages for the selected occasion
  const occasionId = occasion?.toLowerCase().replace("!", "") || "";
  const suggestions = SUGGESTED_MESSAGES[occasionId] || SUGGESTED_MESSAGES["zomaar"] || [];

  return (
    <div>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: mobile ? 14 : 20 }}>
        <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, color: "white", textTransform: "uppercase" }}>
          <span style={{ display: "block", fontSize: mobile ? 28 : 44, lineHeight: 1 }}>MAAK HET</span>
          <span style={{ display: "block", fontSize: mobile ? 15 : 20, fontWeight: 600, marginTop: 2, color: "rgba(255,255,255,0.6)" }}>PERSOONLIJK</span>
        </div>
      </div>

      {/* Two-column layout on desktop */}
      <div
        style={{
          display: "flex",
          flexDirection: mobile ? "column" : "row",
          gap: mobile ? 20 : 32,
          maxWidth: mobile ? 440 : 720,
          margin: "0 auto",
          alignItems: mobile ? "stretch" : "flex-start",
        }}
      >
        {/* Left: Form fields */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Name input */}
          <div ref={(el) => { fieldsRef.current[0] = el; }} style={{ marginBottom: 14 }}>
            <label
              style={{
                fontFamily: "'Fredoka', sans-serif",
                fontSize: mobile ? 11 : 13,
                fontWeight: 600,
                color: COLORS.gold,
                textTransform: "uppercase",
                letterSpacing: 1,
                marginBottom: 6,
                display: "block",
                paddingLeft: 4,
              }}
            >
              Naam ontvanger
            </label>
            <input
              type="text"
              value={recipientName}
              onChange={(e) => onNameChange(e.target.value)}
              placeholder="Bijv. Eline"
              style={{
                width: "100%",
                padding: mobile ? "12px 16px" : "14px 20px",
                borderRadius: 12,
                border: `2px solid ${recipientName.length >= 2 ? COLORS.gold : "rgba(255,255,255,0.15)"}`,
                outline: "none",
                fontFamily: "'Nunito', sans-serif",
                fontSize: 16,
                fontWeight: 600,
                color: "white",
                background: "rgba(255,255,255,0.08)",
                transition: "border-color 0.3s",
                boxSizing: "border-box",
              }}
              onFocus={(e) => { e.currentTarget.style.borderColor = COLORS.gold; e.currentTarget.style.boxShadow = `0 0 0 3px rgba(227, 182, 3, 0.15)`; }}
              onBlur={(e) => { if (recipientName.length < 2) { e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; } e.currentTarget.style.boxShadow = "none"; }}
            />
          </div>

          {/* Message textarea */}
          <div ref={(el) => { fieldsRef.current[1] = el; }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, paddingLeft: 4, paddingRight: 4 }}>
              <label
                style={{
                  fontFamily: "'Fredoka', sans-serif",
                  fontSize: mobile ? 11 : 13,
                  fontWeight: 600,
                  color: COLORS.gold,
                  textTransform: "uppercase",
                  letterSpacing: 1,
                }}
              >
                Persoonlijk bericht
              </label>
              <span
                style={{
                  fontFamily: "'Nunito', sans-serif",
                  fontSize: 11,
                  fontWeight: 600,
                  color: message.length > MAX_MESSAGE * 0.9 ? COLORS.magenta : "rgba(255,255,255,0.3)",
                }}
              >
                {message.length}/{MAX_MESSAGE}
              </span>
            </div>
            <textarea
              value={message}
              onChange={(e) => {
                if (e.target.value.length <= MAX_MESSAGE) {
                  onMessageChange(e.target.value);
                }
              }}
              placeholder="Typ hier jouw persoonlijke tekst..."
              rows={mobile ? 3 : 4}
              style={{
                width: "100%",
                padding: mobile ? "12px 16px" : "14px 20px",
                borderRadius: 12,
                border: `2px solid ${message ? COLORS.gold : "rgba(255,255,255,0.15)"}`,
                outline: "none",
                fontFamily: "'Nunito', sans-serif",
                fontSize: 16,
                fontWeight: 600,
                color: "white",
                background: "rgba(255,255,255,0.08)",
                resize: "none",
                transition: "border-color 0.3s",
                boxSizing: "border-box",
              }}
              onFocus={(e) => { e.currentTarget.style.borderColor = COLORS.gold; e.currentTarget.style.boxShadow = `0 0 0 3px rgba(227, 182, 3, 0.15)`; }}
              onBlur={(e) => { if (!message) { e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; } e.currentTarget.style.boxShadow = "none"; }}
            />
          </div>

          {/* Suggested messages */}
          {suggestions.length > 0 && (
            <div ref={(el) => { fieldsRef.current[2] = el; }} style={{ marginTop: 12 }}>
              <div
                style={{
                  fontFamily: "'Nunito', sans-serif",
                  fontSize: 11,
                  fontWeight: 600,
                  color: "rgba(255,255,255,0.35)",
                  marginBottom: 8,
                  paddingLeft: 4,
                }}
              >
                Of kies een suggestie:
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {suggestions.map((suggestion, i) => (
                  <button
                    key={i}
                    onClick={() => onMessageChange(suggestion)}
                    style={{
                      background: message === suggestion ? `rgba(227, 182, 3, 0.15)` : "rgba(255,255,255,0.06)",
                      border: message === suggestion ? `1px solid ${COLORS.gold}` : "1px solid rgba(255,255,255,0.12)",
                      borderRadius: 100,
                      padding: "6px 14px",
                      fontFamily: "'Nunito', sans-serif",
                      fontSize: mobile ? 12 : 13,
                      fontWeight: 600,
                      color: message === suggestion ? COLORS.gold : "rgba(255,255,255,0.6)",
                      cursor: "pointer",
                      transition: "all 0.2s",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Live Boksie preview in phone mockup */}
        <div
          ref={previewRef}
          style={{
            flexShrink: 0,
            display: "flex",
            justifyContent: "center",
            transform: mobile ? "scale(0.85)" : "scale(0.9)",
            transformOrigin: mobile ? "top center" : "top center",
            marginTop: mobile ? -10 : 0,
            marginBottom: mobile ? -30 : 0,
          }}
        >
          <PhoneMockup mobile={mobile}>
            <div
              style={{
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                background: `linear-gradient(180deg, ${themeColor} 0%, ${COLORS.purpleDeep} 100%)`,
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Sparkle dots */}
              {[0, 1, 2, 3, 4].map((j) => (
                <div
                  key={j}
                  style={{
                    position: "absolute",
                    left: `${15 + j * 18}%`,
                    top: `${10 + (j % 3) * 25}%`,
                    width: 3,
                    height: 3,
                    background: COLORS.gold,
                    borderRadius: "50%",
                    opacity: 0.3,
                  }}
                />
              ))}

              {/* Content */}
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: mobile ? "30px 16px 20px" : "40px 20px 24px",
                  textAlign: "center",
                }}
              >
                {/* Emoji */}
                <div style={{ fontSize: mobile ? 36 : 44, marginBottom: 12 }}>
                  {occasionEmoji || "🎁"}
                </div>

                {/* LIEVE [naam] */}
                <div
                  style={{
                    fontFamily: "'Fredoka', sans-serif",
                    fontSize: mobile ? 16 : 20,
                    fontWeight: 700,
                    color: "white",
                    textTransform: "uppercase",
                    marginBottom: 12,
                    opacity: recipientName ? 1 : 0.4,
                  }}
                >
                  LIEVE {displayName}
                </div>

                {/* Message */}
                <div
                  style={{
                    background: "rgba(255,255,255,0.12)",
                    borderRadius: 12,
                    padding: mobile ? "12px 14px" : "16px 18px",
                    maxWidth: "90%",
                    marginBottom: 16,
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Nunito', sans-serif",
                      fontSize: mobile ? 11 : 13,
                      fontWeight: 600,
                      color: "white",
                      lineHeight: 1.5,
                      opacity: message ? 1 : 0.35,
                      wordBreak: "break-word",
                    }}
                  >
                    {message || "Jouw bericht komt hier..."}
                  </div>
                </div>

                {/* CTA button */}
                <div
                  style={{
                    background: COLORS.gold,
                    color: COLORS.dark,
                    fontFamily: "'Fredoka', sans-serif",
                    fontSize: mobile ? 10 : 12,
                    fontWeight: 700,
                    padding: "8px 20px",
                    borderRadius: 8,
                    textTransform: "uppercase",
                  }}
                >
                  KIES JE CADEAU
                </div>
              </div>
            </div>
          </PhoneMockup>
        </div>
      </div>
    </div>
  );
}
