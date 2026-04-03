"use client";

import { RefObject } from "react";
import Link from "next/link";
import { COLORS, GRADIENTS } from "@/lib/constants";
import SparkleOverlay from "@/components/SparkleOverlay";

interface HeroSectionProps {
  mobile: boolean;
  vh: number;
  containerRef: RefObject<HTMLDivElement | null>;
}

export default function HeroSection({ mobile, vh, containerRef }: HeroSectionProps) {
  const scrollDown = () => {
    containerRef.current?.scrollTo({ top: vh, behavior: "smooth" });
  };

  return (
    <div
      className="snap-section"
      style={{
        background: GRADIENTS.main,
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <SparkleOverlay />

      {mobile ? (
        /* Mobile Hero */
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "70px 20px 20px",
            textAlign: "center",
            width: "100%",
            height: "100%",
            justifyContent: "center",
            gap: 14,
            position: "relative",
            zIndex: 1,
          }}
        >
          <div
            style={{
              fontFamily: "'Fredoka', sans-serif",
              fontSize: 36,
              fontWeight: 900,
              color: "white",
              lineHeight: 1.05,
              textTransform: "uppercase",
            }}
          >
            <span style={{ display: "block", fontSize: 44 }}>IEMAND</span>
            <span style={{ color: COLORS.gold }}>VERRASSEN?</span>
          </div>
          <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, maxWidth: 220 }}>
            Stuur een digitaal cadeau in 10 seconden. Zij kiezen zelf!
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
              marginTop: 8,
              width: "100%",
              maxWidth: 260,
              zIndex: 10,
            }}
          >
            <Link href="/bestellen" className="cta-gold" style={{ padding: "13px 28px", fontSize: 14, width: "100%", textAlign: "center", textDecoration: "none" }}>
              Stuur een Boksie
            </Link>
            <button
              onClick={scrollDown}
              className="cta-outline"
              style={{
                padding: "11px 24px",
                fontSize: 12,
              }}
            >
              Bekijk hoe het werkt ↓
            </button>
          </div>
        </div>
      ) : (
        /* Desktop Hero */
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            height: "100%",
            position: "relative",
            padding: "80px 0 40px",
            zIndex: 1,
          }}
        >
          <div style={{ textAlign: "center", maxWidth: 520, zIndex: 5 }}>
            <div
              style={{
                fontFamily: "'Fredoka', sans-serif",
                fontWeight: 900,
                color: "white",
                lineHeight: 1.05,
                textTransform: "uppercase",
                marginBottom: 14,
              }}
            >
              <span style={{ display: "block", fontSize: "clamp(48px, 6vw, 80px)" }}>IEMAND</span>
              <span style={{ display: "block", fontSize: "clamp(48px, 6vw, 80px)", color: COLORS.gold }}>VERRASSEN?</span>
              <span
                style={{
                  display: "block",
                  fontSize: "clamp(18px, 2vw, 26px)",
                  fontWeight: 600,
                  textTransform: "none",
                  color: "rgba(255,255,255,0.6)",
                  marginTop: 8,
                }}
              >
                Boksie doen!
              </span>
            </div>
            <div
              style={{
                color: "rgba(255,255,255,0.5)",
                fontSize: 16,
                marginBottom: 28,
                lineHeight: 1.5,
              }}
            >
              Stuur een digitaal cadeau in 10 seconden via WhatsApp. Zij kiezen zelf wat ze willen — jij
              scoort punten.
            </div>
            <div style={{ display: "flex", justifyContent: "center", gap: 14 }}>
              <Link href="/bestellen" className="cta-gold" style={{ padding: "15px 36px", fontSize: 16, textDecoration: "none" }}>
                Stuur een Boksie
              </Link>
              <button
                onClick={scrollDown}
                className="cta-outline"
                style={{
                  padding: "13px 28px",
                  fontSize: 14,
                }}
              >
                Hoe werkt dit? ↓
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
