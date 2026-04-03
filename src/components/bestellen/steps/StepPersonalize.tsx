"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { COLORS, GRADIENTS } from "@/lib/constants";
import { WIZARD_EASINGS, WIZARD_DURATIONS } from "@/lib/animations";
import PhoneMockup from "@/components/phone/PhoneMockup";

interface StepPersonalizeProps {
  recipientName: string;
  message: string;
  occasionEmoji: string | null;
  amount: number | null;
  onNameChange: (name: string) => void;
  onMessageChange: (msg: string) => void;
  mobile: boolean;
}

const MAX_MESSAGE = 150;

export default function StepPersonalize({
  recipientName,
  message,
  occasionEmoji,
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
  const displayInitial = recipientName ? recipientName[0].toUpperCase() : "?";
  const fs = mobile ? 9 : 11;

  // Build chat messages dynamically based on input
  const chatMessages = [
    { from: "me" as const, text: "🎁", link: true },
    { from: "them" as const, text: "Omg wat leuk!! ❤️🎁", link: false },
    { from: "them" as const, text: "Ik ga shoppen! 🛍️", link: false },
  ];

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
          maxWidth: mobile ? 440 : 680,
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
              placeholder="bijv. Eline"
              style={{
                width: "100%",
                padding: mobile ? "12px 16px" : "14px 20px",
                borderRadius: 12,
                border: `2px solid ${recipientName ? COLORS.gold : "rgba(255,255,255,0.15)"}`,
                outline: "none",
                fontFamily: "'Nunito', sans-serif",
                fontSize: mobile ? 14 : 16,
                fontWeight: 600,
                color: "white",
                background: "rgba(255,255,255,0.06)",
                transition: "border-color 0.3s",
                boxSizing: "border-box",
              }}
              onFocus={(e) => { e.currentTarget.style.borderColor = COLORS.gold; }}
              onBlur={(e) => { if (!recipientName) e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; }}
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
              placeholder="Schrijf een leuk berichtje..."
              rows={mobile ? 3 : 5}
              style={{
                width: "100%",
                padding: mobile ? "12px 16px" : "14px 20px",
                borderRadius: 12,
                border: `2px solid ${message ? COLORS.gold : "rgba(255,255,255,0.15)"}`,
                outline: "none",
                fontFamily: "'Nunito', sans-serif",
                fontSize: mobile ? 14 : 15,
                fontWeight: 600,
                color: "white",
                background: "rgba(255,255,255,0.06)",
                resize: "none",
                transition: "border-color 0.3s",
                boxSizing: "border-box",
              }}
              onFocus={(e) => { e.currentTarget.style.borderColor = COLORS.gold; }}
              onBlur={(e) => { if (!message) e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; }}
            />
          </div>
        </div>

        {/* Right: Live WhatsApp chat in phone mockup — same style as homepage */}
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
            <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#0b141a" }}>
            {/* Header */}
            <div
              style={{
                background: "#1f2c34",
                padding: `${mobile ? 8 : 10}px ${mobile ? 8 : 10}px`,
                paddingTop: mobile ? 24 : 30,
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
                {displayInitial}
              </div>
              <div>
                <div style={{ color: "white", fontSize: mobile ? 10 : 12, fontWeight: 500 }}>{displayName} {occasionEmoji || ""}</div>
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
                minHeight: mobile ? 180 : 240,
              }}
            >
              {chatMessages.map((msg, i) => (
                <div
                  key={i}
                  style={{
                    alignSelf: msg.from === "me" ? "flex-end" : "flex-start",
                    background: msg.from === "me" ? "#005c4b" : "#1f2c34",
                    color: "white",
                    padding: msg.link ? "4px 4px" : `4px ${mobile ? 7 : 9}px`,
                    borderRadius: 7,
                    maxWidth: "84%",
                    fontSize: fs,
                    lineHeight: 1.35,
                  }}
                >
                  {msg.link ? (
                    <>
                      <div style={{ background: "rgba(0,0,0,0.25)", borderRadius: 5, overflow: "hidden" }}>
                        <div
                          style={{
                            background: GRADIENTS.purpleOnly,
                            padding: `${mobile ? 8 : 12}px ${mobile ? 8 : 10}px`,
                            textAlign: "center",
                            position: "relative",
                            overflow: "hidden",
                          }}
                        >
                          {[0, 1, 2].map((j) => (
                            <div key={j} style={{ position: "absolute", left: `${20 + j * 25}%`, top: `${15 + j * 20}%`, width: 2, height: 2, background: COLORS.gold, borderRadius: "50%", opacity: 0.4 }} />
                          ))}
                          <div style={{ fontSize: mobile ? 18 : 24, marginBottom: 2 }}>🎁</div>
                          <div style={{ fontSize: mobile ? 9 : 11, fontWeight: 700, color: "white" }}>
                            Boksie {recipientName ? `voor ${recipientName}` : "cadeau"}
                          </div>
                          <div
                            style={{
                              background: COLORS.gold,
                              color: COLORS.dark,
                              fontSize: mobile ? 7 : 8,
                              fontWeight: 700,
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
                          <div style={{ fontSize: mobile ? 8 : 10, color: COLORS.gold, fontWeight: 600 }}>boksie.nl</div>
                          <div style={{ fontSize: mobile ? 8 : 10, color: "rgba(255,255,255,0.5)", marginTop: 1 }}>
                            Kies jouw cadeau{amount ? ` t.w.v. €${amount}` : ""}
                          </div>
                        </div>
                      </div>
                      {/* Name + personal message below the link preview */}
                      <div style={{ padding: `3px ${mobile ? 4 : 6}px`, fontSize: fs, lineHeight: 1.4, color: "white" }}>
                        <div style={{ opacity: recipientName ? 1 : 0.35 }}>
                          Hey {recipientName || "..."}! 🎉
                        </div>
                        <div style={{ opacity: message ? 1 : 0.35, marginTop: 1 }}>
                          {message || "Jouw bericht komt hier..."}
                        </div>
                      </div>
                    </>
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
          </PhoneMockup>
        </div>
      </div>
    </div>
  );
}
