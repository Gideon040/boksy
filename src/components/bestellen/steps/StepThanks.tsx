"use client";

import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { COLORS, GRADIENTS } from "@/lib/constants";
import { WIZARD_EASINGS } from "@/lib/animations";
import PhoneMockup from "@/components/phone/PhoneMockup";
import type { WizardData } from "../OrderWizard";

interface StepThanksProps {
  data: WizardData;
  mobile: boolean;
}

export default function StepThanks({ data, mobile }: StepThanksProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    // Confetti burst - gold sparkles
    const confettiCount = 30;
    const container = containerRef.current;
    const confettiEls: HTMLDivElement[] = [];

    for (let i = 0; i < confettiCount; i++) {
      const el = document.createElement("div");
      const size = 4 + Math.random() * 8;
      el.style.position = "absolute";
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
      el.style.background = [COLORS.gold, COLORS.goldLight, COLORS.magenta, "white", COLORS.purpleMid][Math.floor(Math.random() * 5)];
      el.style.left = "50%";
      el.style.top = "30%";
      el.style.pointerEvents = "none";
      el.style.zIndex = "10";
      container.appendChild(el);
      confettiEls.push(el);
    }

    gsap.fromTo(
      confettiEls,
      { x: 0, y: 0, opacity: 1, scale: 0 },
      {
        x: () => (Math.random() - 0.5) * 400,
        y: () => (Math.random() - 0.5) * 300,
        opacity: 0,
        scale: () => 0.5 + Math.random() * 1.5,
        rotation: () => Math.random() * 720,
        duration: 1.5,
        ease: "expo.out",
        stagger: 0.02,
        onComplete: () => {
          confettiEls.forEach((el) => el.remove());
        },
      }
    );

    // Animate content
    const textEls = container.querySelectorAll(".thanks-text");
    gsap.fromTo(
      textEls,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: WIZARD_EASINGS.stepEnter, delay: 0.3 }
    );
  }, []);

  const whatsappText = encodeURIComponent(
    `Hey ${data.recipientName || ""}! 🎁\n\nIk heb een Boksie voor je! Kies zelf een cadeau uit:\n👉 ${data.boksieUrl || "https://boksie.nl/cadeau/..."}\n\n${data.message || ""}`
  );
  const whatsappUrl = `https://wa.me/?text=${whatsappText}`;

  const handleCopy = () => {
    if (data.boksieUrl) {
      navigator.clipboard.writeText(data.boksieUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const themeColor = data.occasionColor || COLORS.purpleMid;

  return (
    <div
      ref={containerRef}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        padding: mobile ? "20px 16px 40px" : "40px 24px 60px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* YES! heading */}
      <h1
        className="thanks-text"
        style={{
          fontFamily: "'Fredoka', sans-serif",
          fontSize: mobile ? 56 : 80,
          fontWeight: 800,
          background: GRADIENTS.goldBtn,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          lineHeight: 1,
          marginBottom: 4,
        }}
      >
        YES!
      </h1>
      <p
        className="thanks-text"
        style={{
          fontFamily: "'Fredoka', sans-serif",
          fontSize: mobile ? 16 : 20,
          fontWeight: 700,
          color: "white",
          textTransform: "uppercase",
          marginBottom: mobile ? 24 : 32,
        }}
      >
        DAAR GAAT JOUW BOKSIE!
      </p>

      {/* Phone preview */}
      <div
        className="thanks-text"
        style={{
          transform: mobile ? "scale(0.75)" : "scale(0.8)",
          transformOrigin: "top center",
          marginBottom: mobile ? -20 : -10,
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
              alignItems: "center",
              justifyContent: "center",
              padding: "24px 16px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 36, marginBottom: 8 }}>{data.occasionEmoji || "🎁"}</div>
            <div
              style={{
                fontFamily: "'Fredoka', sans-serif",
                fontSize: 16,
                fontWeight: 700,
                color: "white",
                textTransform: "uppercase",
                marginBottom: 8,
              }}
            >
              LIEVE {data.recipientName || "Ontvanger"}
            </div>
            {data.message && (
              <div
                style={{
                  background: "rgba(255,255,255,0.12)",
                  borderRadius: 10,
                  padding: "10px 14px",
                  maxWidth: "85%",
                  fontFamily: "'Nunito', sans-serif",
                  fontSize: 11,
                  color: "white",
                  lineHeight: 1.4,
                  marginBottom: 12,
                  wordBreak: "break-word",
                }}
              >
                {data.message}
              </div>
            )}
            <div
              style={{
                background: COLORS.gold,
                color: COLORS.dark,
                fontFamily: "'Fredoka', sans-serif",
                fontSize: 10,
                fontWeight: 700,
                padding: "6px 16px",
                borderRadius: 6,
                textTransform: "uppercase",
              }}
            >
              KIES JE CADEAU
            </div>
          </div>
        </PhoneMockup>
      </div>

      {/* WhatsApp CTA */}
      <button
        className="thanks-text"
        onClick={() => window.open(whatsappUrl, "_blank")}
        style={{
          background: "#25D366",
          color: "white",
          border: "none",
          borderRadius: 12,
          padding: mobile ? "16px 36px" : "18px 48px",
          fontSize: mobile ? 16 : 18,
          fontWeight: 800,
          cursor: "pointer",
          fontFamily: "'Fredoka', sans-serif",
          textTransform: "uppercase",
          boxShadow: "0 8px 30px rgba(37, 211, 102, 0.35)",
          display: "flex",
          alignItems: "center",
          gap: 10,
          transition: "transform 0.2s",
        }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.05)"; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        Stuur via WhatsApp
      </button>

      {/* Copy link */}
      <div className="thanks-text" style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 8 }}>
        <span
          style={{
            fontFamily: "'Nunito', sans-serif",
            fontSize: mobile ? 12 : 13,
            color: "rgba(255,255,255,0.5)",
          }}
        >
          Of kopieer de link:
        </span>
        <button
          onClick={handleCopy}
          style={{
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.15)",
            borderRadius: 8,
            padding: "6px 14px",
            fontFamily: "'Nunito', sans-serif",
            fontSize: mobile ? 12 : 13,
            fontWeight: 700,
            color: copied ? COLORS.gold : "white",
            cursor: "pointer",
            transition: "all 0.2s",
          }}
        >
          {copied ? "Gekopieerd! ✓" : "📋 Kopieer link"}
        </button>
      </div>

      {/* Email confirmation */}
      {data.email && (
        <p
          className="thanks-text"
          style={{
            fontFamily: "'Nunito', sans-serif",
            fontSize: mobile ? 12 : 13,
            color: "rgba(255,255,255,0.4)",
            marginTop: 20,
          }}
        >
          We hebben een bevestiging gestuurd naar {data.email}
        </p>
      )}

      {/* Home button */}
      <button
        className="thanks-text"
        onClick={() => window.location.href = "/"}
        style={{
          background: "none",
          border: "2px solid rgba(255,255,255,0.2)",
          borderRadius: 8,
          padding: mobile ? "10px 24px" : "12px 32px",
          fontSize: mobile ? 13 : 14,
          fontWeight: 700,
          color: "white",
          cursor: "pointer",
          fontFamily: "'Nunito', sans-serif",
          marginTop: 16,
          transition: "all 0.2s",
        }}
      >
        Terug naar home
      </button>
    </div>
  );
}
