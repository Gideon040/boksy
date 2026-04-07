"use client";

import { useState, useRef, useCallback } from "react";
import Link from "next/link";
import { Gift, Target, CurrencyEur, Sparkle, Lock, WhatsappLogo, ChatCircleDots, EnvelopeSimple, LinkSimple, ShoppingBag } from "@phosphor-icons/react";
import { COLORS, GRADIENTS, OCCASIONS, STEPS, NUM_SECTIONS, CAROUSEL_PRODUCTS } from "@/lib/constants";
import CurveArrow from "@/components/ui/CurveArrow";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useScrollSections } from "@/hooks/useScrollSections";
import { usePhoneAnimations } from "@/hooks/usePhoneAnimations";

// Layout
import Navbar from "@/components/layout/Navbar";
import TickerBar from "@/components/layout/TickerBar";
import ScrollDots from "@/components/layout/ScrollDots";

// Sections
import HeroSection from "@/components/sections/HeroSection";
import OccasionCard from "@/components/sections/OccasionCard";
import SparkleOverlay from "@/components/SparkleOverlay";

// Phone
import PhoneMockup from "@/components/phone/PhoneMockup";
import MiniPhone from "@/components/phone/MiniPhone";

// Screens
import BestelScreen from "@/components/phone/screens/BestelScreen";
import WAScreen from "@/components/phone/screens/WAScreen";
import GiftScreen from "@/components/phone/screens/GiftScreen";
import SorryScreen from "@/components/phone/screens/SorryScreen";
import CongratsScreen from "@/components/phone/screens/CongratsScreen";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const STEP_ICONS: Record<string, any> = {
  target: Target,
  currency: CurrencyEur,
  sparkle: Sparkle,
  lock: Lock,
  whatsapp: WhatsappLogo,
};

export default function BoksieLanding() {
  const { mobile, vh } = useMediaQuery();
  const containerRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const perspectiveRef = useRef<HTMLDivElement>(null);
  const edgeRef = useRef<HTMLDivElement>(null);

  const [activeScreen, setActiveScreen] = useState<"bestel" | "wa" | "gift">("bestel");

  const { activeSection, prevSection, navSolid, scrollTo } = useScrollSections({
    containerRef,
    numSections: NUM_SECTIONS,
    vh,
  });

  const onScreenSwitch = useCallback((screen: "bestel" | "wa" | "gift") => {
    setActiveScreen(screen);
  }, []);

  usePhoneAnimations({
    phoneRef,
    perspectiveRef,
    edgeRef,
    activeSection,
    prevSection,
    mobile,
    onScreenSwitch,
  });

  // Glow color based on active screen
  const glowColor = activeScreen === "wa" ? "#00a884" : COLORS.gold;

  // Mini phone merge target (S1 position)
  const target = mobile
    ? { x: 0, y: 80, scale: 0.75, rotate: -2 }
    : { x: -38, y: 0, scale: 0.88, rotate: -4 };
  const sizeRatio = mobile ? 200 / 200 : 260 / 220;
  const mergeScale = target.scale * sizeRatio * 0.5;

  return (
    <div
      ref={containerRef}
      style={{
        height: "100vh",
        overflow: "auto",
        background: COLORS.dark,
        fontFamily: "'Nunito', sans-serif",
        WebkitOverflowScrolling: "touch",
        scrollSnapType: "y mandatory",
      }}
    >
      {/* ═══ NAV + TICKER ═══ */}
      <Navbar mobile={mobile} activeSection={activeSection} navSolid={navSolid} />
      <TickerBar mobile={mobile} visible={activeSection < 7} />

      {/* ═══ S0: HERO ═══ */}
      <HeroSection mobile={mobile} vh={vh} containerRef={containerRef} />

      {/* ═══ MINI PHONES (Hero merge animation) ═══ */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: activeSection <= 1 ? 60 : -1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
          overflow: "hidden",
          opacity: activeSection <= 1 ? 1 : 0,
          transition: "opacity 0.4s",
        }}
      >
        {/* Left mini phone */}
        <div
          style={{
            position: "absolute",
            ...(activeSection === 0
              ? {
                  left: mobile ? -40 : -30,
                  top: "50%",
                  transform: "translateY(-50%) rotate(-6deg)",
                }
              : {
                  left: "50%",
                  top: "50%",
                  transform: `translate(calc(-50% + ${target.x}vw), calc(-50% + ${target.y}px)) rotate(${target.rotate}deg) scale(${mergeScale})`,
                }),
            opacity: activeSection === 0 ? 1 : 0,
            transition: "all 0.9s cubic-bezier(0.16, 1, 0.3, 1)",
            zIndex: 2,
          }}
        >
          <MiniPhone rotation={0} mobile={mobile}>
            <SorryScreen mobile={mobile} />
          </MiniPhone>
        </div>
        {/* Right mini phone */}
        <div
          style={{
            position: "absolute",
            ...(activeSection === 0
              ? {
                  right: mobile ? -40 : -30,
                  top: "50%",
                  transform: "translateY(-50%) rotate(6deg)",
                }
              : {
                  left: "50%",
                  top: "50%",
                  transform: `translate(calc(-50% + ${target.x}vw), calc(-50% + ${target.y}px)) rotate(${target.rotate}deg) scale(${mergeScale})`,
                }),
            opacity: activeSection === 0 ? 1 : 0,
            transition: "all 0.9s cubic-bezier(0.16, 1, 0.3, 1)",
            zIndex: 2,
          }}
        >
          <MiniPhone rotation={0} mobile={mobile}>
            <CongratsScreen mobile={mobile} />
          </MiniPhone>
        </div>
      </div>

      {/* ═══ SECTIONS 1-6 (empty snap targets) ═══ */}
      {Array.from({ length: NUM_SECTIONS - 1 }).map((_, i) => (
        <div key={i + 1} className="snap-section" />
      ))}

      {/* ═══ FIXED PHONE + SECTION OVERLAYS ═══ */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: activeSection === 0 ? -1 : 50,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
          overflow: "hidden",
          opacity: activeSection === 0 ? 0 : 1,
          transition: "opacity 0.6s",
        }}
      >
        {/* Sparkle overlay for sections 1-6 */}
        <SparkleOverlay />

        {/* Phone with perspective wrapper */}
        <div ref={perspectiveRef} style={{ zIndex: 10 }}>
          <div ref={phoneRef} style={{ willChange: "transform", position: "relative" }}>
            {/* Glow */}
            {!mobile && (
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: 300,
                  height: 300,
                  borderRadius: "50%",
                  pointerEvents: "none",
                  background: `radial-gradient(circle, ${glowColor}30 0%, transparent 70%)`,
                }}
              />
            )}
            {/* 3D edge (shown during flip) */}
            <div
              ref={edgeRef}
              style={{
                display: "none",
                position: "absolute",
                top: 4,
                bottom: 4,
                left: "50%",
                width: mobile ? 12 : 16,
                marginLeft: mobile ? -6 : -8,
                background: "linear-gradient(to right, #222, #111, #222)",
                borderRadius: 2,
                transform: "rotateY(90deg)",
              }}
            />
            {/* Phone mockup with screens */}
            <PhoneMockup mobile={mobile}>
              {/* Bestel screen */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  opacity: activeScreen === "bestel" ? 1 : 0,
                  transition: "opacity 0.5s",
                }}
              >
                <BestelScreen active={activeSection === 1} mobile={mobile} />
              </div>
              {/* WhatsApp screen */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  opacity: activeScreen === "wa" ? 1 : 0,
                  transition: "opacity 0.5s",
                }}
              >
                <WAScreen active={activeSection >= 2 && activeSection <= 3} mobile={mobile} />
              </div>
              {/* Gift screen */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  opacity: activeScreen === "gift" ? 1 : 0,
                  transition: "opacity 0.5s",
                }}
              >
                <GiftScreen active={activeSection === 4} mobile={mobile} />
              </div>
            </PhoneMockup>
          </div>
        </div>

        {/* ═══ SECTION TEXT OVERLAYS ═══ */}

        {/* S1: Bestel — phone left, text right */}
        {mobile ? (
          <div
            className="section-text"
            style={{
              position: "absolute",
              top: "8%",
              left: 0,
              right: 0,
              padding: "0 24px",
              paddingTop: 30,
              textAlign: "center",
              opacity: activeSection === 1 ? 1 : 0,
              transform: activeSection === 1 ? "translateY(0)" : "translateY(20px)",
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                background: COLORS.gold,
                color: COLORS.dark,
                padding: "3px 12px",
                fontSize: 10,
                fontWeight: 800,
                fontFamily: "'Fredoka', sans-serif",
                textTransform: "uppercase",
                display: "inline-block",
                transform: "rotate(-1deg)",
                marginBottom: 8,
              }}
            >
              STAP 1
            </div>
            <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 900, color: "white", lineHeight: 1.15, marginBottom: 6, textTransform: "uppercase" }}>
              <span style={{ display: "block", fontSize: 28 }}>STEL JE</span>
              <span style={{ display: "block", fontSize: 18 }}>BOKSY SAMEN</span>
            </div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", lineHeight: 1.5 }}>
              Kies een gelegenheid, bepaal het bedrag en reken veilig af met iDEAL.
            </div>
            {/* Arrow down to phone */}
            <div style={{ width: 60, height: 70, margin: "8px auto 0" }}>
              <CurveArrow direction="down" visible={activeSection === 1} />
            </div>
          </div>
        ) : (
          <div
            className="section-text"
            style={{
              position: "absolute",
              right: 0,
              top: "50%",
              transform: activeSection === 1 ? "translateY(-50%) translateX(0)" : "translateY(-50%) translateX(60px)",
              width: "42%",
              padding: "0 50px 0 30px",
              opacity: activeSection === 1 ? 1 : 0,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                background: COLORS.gold,
                color: COLORS.dark,
                padding: "4px 14px",
                fontSize: 11,
                fontWeight: 800,
                fontFamily: "'Fredoka', sans-serif",
                textTransform: "uppercase",
                display: "inline-block",
                transform: "rotate(-2deg)",
                boxShadow: "2px 2px 0px rgba(0,0,0,0.15)",
                marginBottom: 14,
              }}
            >
              STAP 1
            </div>
            <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 900, color: "white", lineHeight: 1.15, marginBottom: 14, textTransform: "uppercase" }}>
              <span style={{ display: "block", fontSize: "clamp(30px, 4vw, 48px)" }}>STEL JE</span>
              <span style={{ display: "block", fontSize: "clamp(20px, 2.5vw, 30px)" }}>BOKSY SAMEN</span>
            </div>
            <div style={{ fontSize: 15, color: "rgba(255,255,255,0.6)", lineHeight: 1.6, marginBottom: 16 }}>
              Kies een gelegenheid, bepaal het bedrag en voeg een persoonlijk berichtje toe. Reken veilig af met
              iDEAL — geen account nodig.
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {[
                { Icon: Target, label: "Gelegenheid" },
                { Icon: CurrencyEur, label: "Bedrag" },
                { Icon: Sparkle, label: "Persoonlijk" },
                { Icon: Lock, label: "iDEAL" },
              ].map(({ Icon, label }, i) => (
                <div
                  key={i}
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    borderRadius: 8,
                    padding: "5px 10px",
                    fontSize: 11,
                    fontWeight: 600,
                    color: "rgba(255,255,255,0.7)",
                    display: "flex",
                    alignItems: "center",
                    gap: 4,
                  }}
                >
                  <Icon weight="duotone" size={14} />
                  {label}
                </div>
              ))}
            </div>
            {/* Arrow left to phone */}
            <div style={{ position: "absolute", left: -320, top: "20%", width: 280, height: 200 }}>
              <CurveArrow direction="left" visible={activeSection === 1} />
            </div>
          </div>
        )}

        {/* S2: WhatsApp — phone right, text left */}
        {mobile ? (
          <div
            className="section-text"
            style={{
              position: "absolute",
              top: "8%",
              left: 0,
              right: 0,
              padding: "0 24px",
              paddingTop: 30,
              textAlign: "center",
              opacity: activeSection === 2 ? 1 : 0,
              transform: activeSection === 2 ? "translateY(0)" : "translateY(20px)",
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                background: COLORS.gold,
                color: COLORS.dark,
                padding: "3px 12px",
                fontSize: 10,
                fontWeight: 800,
                fontFamily: "'Fredoka', sans-serif",
                textTransform: "uppercase",
                display: "inline-block",
                transform: "rotate(1deg)",
                marginBottom: 8,
              }}
            >
              STAP 2
            </div>
            <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 900, color: "white", lineHeight: 1.15, marginBottom: 6, textTransform: "uppercase" }}>
              <span style={{ display: "block", fontSize: 28 }}>VERSTUUR</span>
              <span style={{ display: "block", fontSize: 18 }}>VIA WHATSAPP</span>
            </div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", lineHeight: 1.5 }}>
              Geen gedoe met adressen. Gewoon een link sturen en klaar.
            </div>
            {/* Arrow down to phone */}
            <div style={{ width: 60, height: 70, margin: "8px auto 0" }}>
              <CurveArrow direction="down" visible={activeSection === 2} />
            </div>
          </div>
        ) : (
          <div
            className="section-text"
            style={{
              position: "absolute",
              left: 0,
              top: "50%",
              transform: activeSection === 2 ? "translateY(-50%) translateX(0)" : "translateY(-50%) translateX(-60px)",
              width: "42%",
              padding: "0 30px 0 50px",
              opacity: activeSection === 2 ? 1 : 0,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                background: COLORS.gold,
                color: COLORS.dark,
                padding: "4px 14px",
                fontSize: 11,
                fontWeight: 800,
                fontFamily: "'Fredoka', sans-serif",
                textTransform: "uppercase",
                display: "inline-block",
                transform: "rotate(2deg)",
                boxShadow: "2px 2px 0px rgba(0,0,0,0.15)",
                marginBottom: 14,
              }}
            >
              STAP 2
            </div>
            <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 900, color: "white", lineHeight: 1.15, marginBottom: 14, textTransform: "uppercase" }}>
              <span style={{ display: "block", fontSize: "clamp(30px, 4vw, 48px)" }}>VERSTUUR</span>
              <span style={{ display: "block", fontSize: "clamp(20px, 2.5vw, 30px)" }}>VIA WHATSAPP</span>
            </div>
            <div style={{ fontSize: 15, color: "rgba(255,255,255,0.6)", lineHeight: 1.6 }}>
              Geen gedoe met adressen of bezorging. Stuur gewoon een link — zij krijgen direct een persoonlijk
              bericht van jou.
            </div>
            <div style={{ marginTop: 16, display: "flex", gap: 8 }}>
              {[
                { Icon: WhatsappLogo, label: "WhatsApp", active: true },
                { Icon: EnvelopeSimple, label: "E-mail", active: false },
                { Icon: LinkSimple, label: "Link kopiëren", active: false },
              ].map(({ Icon, label, active }, i) => (
                <div
                  key={i}
                  style={{
                    background: active ? "rgba(0, 168, 132, 0.15)" : "rgba(255,255,255,0.06)",
                    border: active ? "1px solid rgba(0, 168, 132, 0.3)" : "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 8,
                    padding: "6px 10px",
                    fontSize: 11,
                    fontWeight: 600,
                    color: active ? "#00a884" : "rgba(255,255,255,0.5)",
                    display: "flex",
                    alignItems: "center",
                    gap: 4,
                  }}
                >
                  <Icon weight="duotone" size={14} />
                  {label}
                </div>
              ))}
            </div>
            {/* Arrow right to phone */}
            <div style={{ position: "absolute", right: -320, top: "20%", width: 280, height: 200 }}>
              <CurveArrow direction="right" visible={activeSection === 2} />
            </div>
          </div>
        )}

        {/* S3: How it works — phone left, steps right */}
        {mobile ? (
          <div
            className="section-text"
            style={{
              position: "absolute",
              top: "6%",
              left: 0,
              right: 0,
              padding: "0 20px",
              paddingTop: 28,
              textAlign: "left",
              opacity: activeSection === 3 ? 1 : 0,
              transform: activeSection === 3 ? "translateY(0)" : "translateY(20px)",
              pointerEvents: "none",
            }}
          >
            <div style={{ textAlign: "center", marginBottom: 10 }}>
              <div
                style={{
                  background: COLORS.gold,
                  color: COLORS.dark,
                  padding: "3px 12px",
                  fontSize: 10,
                  fontWeight: 800,
                  fontFamily: "'Fredoka', sans-serif",
                  textTransform: "uppercase",
                  display: "inline-block",
                  transform: "rotate(-1deg)",
                  marginBottom: 8,
                }}
              >
                ZO WERKT HET
              </div>
              <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 900, color: "white", lineHeight: 1.15, textTransform: "uppercase" }}>
                <span style={{ display: "block", fontSize: 24 }}>SIMPELER</span>
                <span style={{ display: "block", fontSize: 16 }}>DAN BLOEMEN</span>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {STEPS.map((step, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: 8,
                    alignItems: "flex-start",
                    opacity: activeSection === 3 ? 1 : 0,
                    transform: activeSection === 3 ? "translateY(0)" : "translateY(12px)",
                    transition: `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${0.1 + i * 0.1}s`,
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 10,
                    padding: 8,
                  }}
                >
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 8,
                      flexShrink: 0,
                      background: COLORS.purpleMid,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {(() => { const I = STEP_ICONS[step.icon]; return I ? <I weight="duotone" size={14} color="white" /> : null; })()}
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, color: "white", fontSize: 11 }}>{step.title}</div>
                    <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 9, marginTop: 1, lineHeight: 1.3 }}>{step.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div
            className="section-text"
            style={{
              position: "absolute",
              right: 0,
              top: "50%",
              transform: activeSection === 3 ? "translateY(-50%) translateX(0)" : "translateY(-50%) translateX(60px)",
              width: "42%",
              padding: "0 50px 0 30px",
              opacity: activeSection === 3 ? 1 : 0,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                background: COLORS.gold,
                color: COLORS.dark,
                padding: "4px 14px",
                fontSize: 11,
                fontWeight: 800,
                fontFamily: "'Fredoka', sans-serif",
                textTransform: "uppercase",
                display: "inline-block",
                transform: "rotate(-2deg)",
                boxShadow: "2px 2px 0px rgba(0,0,0,0.15)",
                marginBottom: 14,
              }}
            >
              ZO WERKT HET
            </div>
            <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 900, color: "white", lineHeight: 1.15, marginBottom: 20, textTransform: "uppercase" }}>
              <span style={{ display: "block", fontSize: "clamp(30px, 4vw, 48px)" }}>SIMPELER</span>
              <span style={{ display: "block", fontSize: "clamp(20px, 2.5vw, 30px)" }}>DAN BLOEMEN BESTELLEN</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {STEPS.map((step, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: 12,
                    alignItems: "flex-start",
                    opacity: activeSection === 3 ? 1 : 0,
                    transform: activeSection === 3 ? "translateX(0)" : "translateX(25px)",
                    transition: `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${0.1 + i * 0.1}s`,
                  }}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      flexShrink: 0,
                      background: COLORS.purpleMid,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: `0 4px 12px rgba(107, 45, 139, 0.4)`,
                    }}
                  >
                    {(() => { const I = STEP_ICONS[step.icon]; return I ? <I weight="duotone" size={18} color="white" /> : null; })()}
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, color: "white", fontSize: 14 }}>{step.title}</div>
                    <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, marginTop: 2 }}>{step.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            {/* Arrow left to phone */}
            <div style={{ position: "absolute", left: -320, top: "20%", width: 280, height: 200 }}>
              <CurveArrow direction="left" visible={activeSection === 3} />
            </div>
          </div>
        )}

        {/* S4: Gift select — phone center, text top */}
        <div
          className="section-text"
          style={{
            position: "absolute",
            top: mobile ? "6%" : "6%",
            width: "100%",
            textAlign: "center",
            opacity: activeSection === 4 ? 1 : 0,
            transform: activeSection === 4 ? "translateY(0)" : "translateY(20px)",
            pointerEvents: "none",
            padding: mobile ? "0 16px" : "0 20px",
            paddingTop: mobile ? 26 : 40,
          }}
        >
          <div
            style={{
              background: COLORS.gold,
              color: COLORS.dark,
              padding: "4px 14px",
              fontSize: mobile ? 10 : 11,
              fontWeight: 800,
              fontFamily: "'Fredoka', sans-serif",
              textTransform: "uppercase",
              display: "inline-block",
              transform: "rotate(-1deg)",
              boxShadow: "2px 2px 0px rgba(0,0,0,0.15)",
              marginBottom: 8,
            }}
          >
            STAP 3 — VOOR DE ONTVANGER
          </div>
          <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 900, color: "white", lineHeight: 1.15, textTransform: "uppercase" }}>
            <span style={{ display: "block", fontSize: mobile ? 28 : "clamp(30px, 4.5vw, 48px)" }}>ZIJ KIEZEN</span>
            <span style={{ display: "block", fontSize: mobile ? 18 : "clamp(20px, 2.5vw, 30px)" }}>ZELF</span>
          </div>
          <div style={{ fontSize: mobile ? 12 : 14, color: "rgba(255,255,255,0.5)", maxWidth: mobile ? 260 : 380, margin: "6px auto 0" }}>
            Uit een curated selectie met de leukste merken. Altijd raak.
          </div>
          {/* Arrow down to phone */}
          <div style={{ width: mobile ? 50 : 100, height: mobile ? 60 : 120, margin: "4px auto 0" }}>
            <CurveArrow direction="down" visible={activeSection === 4} />
          </div>
        </div>

        {/* S5: Product Carousel — "Wat kan je kiezen?" */}
        <div
          className="section-text"
          style={{
            position: "absolute",
            top: "50%",
            width: "100%",
            transform: activeSection === 5 ? "translateY(-50%)" : "translateY(calc(-50% + 40px))",
            opacity: activeSection === 5 ? 1 : 0,
            pointerEvents: "none",
            textAlign: "center",
            padding: 0,
          }}
        >
          <div
            style={{
              background: COLORS.gold,
              color: COLORS.dark,
              padding: "4px 14px",
              fontSize: mobile ? 10 : 11,
              fontWeight: 800,
              fontFamily: "'Fredoka', sans-serif",
              textTransform: "uppercase",
              display: "inline-block",
              transform: "rotate(-1deg)",
              boxShadow: "2px 2px 0px rgba(0,0,0,0.15)",
              marginBottom: 10,
            }}
          >
            WAT KAN JE KIEZEN?
          </div>
          <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 900, color: "white", lineHeight: 1.15, marginBottom: mobile ? 16 : 24, textTransform: "uppercase" }}>
            <span style={{ display: "block", fontSize: mobile ? 30 : "clamp(32px, 5vw, 52px)" }}>DE LEUKSTE</span>
            <span style={{ display: "block", fontSize: mobile ? 20 : "clamp(22px, 3vw, 34px)" }}>
              <span style={{ color: COLORS.gold }}>CADEAUS</span>
            </span>
          </div>

          {/* Marquee row 1 — scrollt naar links */}
          <div style={{ overflow: "hidden", width: "100vw", marginLeft: "calc(-50vw + 50%)", marginBottom: mobile ? 10 : 14 }}>
            <div className="product-marquee-row">
              {[...CAROUSEL_PRODUCTS.slice(0, 8), ...CAROUSEL_PRODUCTS.slice(0, 8)].map((product, i) => (
                <div
                  key={`r1-${i}`}
                  style={{
                    flexShrink: 0,
                    width: mobile ? 110 : 150,
                    background: "rgba(255,255,255,0.08)",
                    borderRadius: 14,
                    overflow: "hidden",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: mobile ? 60 : 80,
                      background: "rgba(255,255,255,0.04)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: mobile ? 24 : 30,
                    }}
                  >
                    🎁
                  </div>
                  <div style={{ padding: mobile ? "6px 8px" : "8px 10px" }}>
                    <div style={{ fontFamily: "'Nunito', sans-serif", fontSize: mobile ? 10 : 12, fontWeight: 700, color: "white", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {product.name}
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 3 }}>
                      <span style={{ fontFamily: "'Fredoka', sans-serif", fontSize: mobile ? 11 : 12, fontWeight: 700, color: COLORS.gold }}>{product.price}</span>
                      <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 8, fontWeight: 700, color: "rgba(255,255,255,0.35)", background: "rgba(255,255,255,0.06)", borderRadius: 3, padding: "1px 5px", textTransform: "uppercase" }}>{product.category}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Marquee row 2 — scrollt naar rechts */}
          <div style={{ overflow: "hidden", width: "100vw", marginLeft: "calc(-50vw + 50%)" }}>
            <div className="product-marquee-row-reverse">
              {[...CAROUSEL_PRODUCTS.slice(8), ...CAROUSEL_PRODUCTS.slice(8)].map((product, i) => (
                <div
                  key={`r2-${i}`}
                  style={{
                    flexShrink: 0,
                    width: mobile ? 110 : 150,
                    background: "rgba(255,255,255,0.08)",
                    borderRadius: 14,
                    overflow: "hidden",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: mobile ? 60 : 80,
                      background: "rgba(255,255,255,0.04)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: mobile ? 24 : 30,
                    }}
                  >
                    🎁
                  </div>
                  <div style={{ padding: mobile ? "6px 8px" : "8px 10px" }}>
                    <div style={{ fontFamily: "'Nunito', sans-serif", fontSize: mobile ? 10 : 12, fontWeight: 700, color: "white", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {product.name}
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 3 }}>
                      <span style={{ fontFamily: "'Fredoka', sans-serif", fontSize: mobile ? 11 : 12, fontWeight: 700, color: COLORS.gold }}>{product.price}</span>
                      <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: 8, fontWeight: 700, color: "rgba(255,255,255,0.35)", background: "rgba(255,255,255,0.06)", borderRadius: 3, padding: "1px 5px", textTransform: "uppercase" }}>{product.category}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ fontSize: mobile ? 11 : 13, color: "rgba(255,255,255,0.4)", marginTop: mobile ? 14 : 20 }}>
            Altijd de leukste merken. Altijd gratis verzending.
          </div>
        </div>

        {/* S6: Het ontvangen is een unieke ervaring */}
        <div
          className="section-text"
          style={{
            position: "absolute",
            top: "50%",
            width: "100%",
            transform: activeSection === 6 ? "translateY(-50%)" : "translateY(calc(-50% + 40px))",
            opacity: activeSection === 6 ? 1 : 0,
            pointerEvents: "none",
            textAlign: "center",
            padding: mobile ? "0 20px" : "0 40px",
          }}
        >
          <div
            style={{
              background: COLORS.gold,
              color: COLORS.dark,
              padding: "4px 14px",
              fontSize: mobile ? 10 : 11,
              fontWeight: 800,
              fontFamily: "'Fredoka', sans-serif",
              textTransform: "uppercase",
              display: "inline-block",
              transform: "rotate(1deg)",
              boxShadow: "2px 2px 0px rgba(0,0,0,0.15)",
              marginBottom: 10,
            }}
          >
            VOOR DE ONTVANGER
          </div>
          <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 900, color: "white", lineHeight: 1.15, marginBottom: mobile ? 24 : 36, textTransform: "uppercase" }}>
            <span style={{ display: "block", fontSize: mobile ? 26 : "clamp(28px, 4vw, 44px)" }}>HET ONTVANGEN IS</span>
            <span style={{ display: "block", fontSize: mobile ? 26 : "clamp(28px, 4vw, 44px)" }}>
              EEN <span style={{ background: GRADIENTS.goldBtn, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>UNIEKE ERVARING</span>
            </span>
          </div>

          {/* 3 stappen */}
          <div
            style={{
              display: "flex",
              flexDirection: mobile ? "column" : "row",
              gap: mobile ? 16 : 24,
              justifyContent: "center",
              alignItems: mobile ? "center" : "flex-start",
              maxWidth: 700,
              margin: "0 auto",
            }}
          >
            {[
              { num: "1", emoji: "📱", title: "Open de link", desc: "Via WhatsApp ontvang je een persoonlijke Boksy" },
              { num: "2", emoji: "🎁", title: "Kies je cadeau", desc: "Uit een curated selectie met de leukste merken" },
              { num: "3", emoji: "📦", title: "Ontvang thuis", desc: "Gratis bezorgd, mooi verpakt" },
            ].map((step, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  flexDirection: mobile ? "row" : "column",
                  alignItems: mobile ? "center" : "center",
                  gap: mobile ? 14 : 10,
                  flex: 1,
                  opacity: activeSection === 6 ? 1 : 0,
                  transform: activeSection === 6 ? "translateY(0)" : "translateY(20px)",
                  transition: `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${0.15 + i * 0.12}s`,
                  textAlign: mobile ? "left" : "center",
                }}
              >
                {/* Number + emoji */}
                <div style={{ position: "relative", flexShrink: 0 }}>
                  <div
                    style={{
                      width: mobile ? 52 : 64,
                      height: mobile ? 52 : 64,
                      borderRadius: 16,
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: mobile ? 26 : 32,
                    }}
                  >
                    {step.emoji}
                  </div>
                  <div
                    style={{
                      position: "absolute",
                      top: -6,
                      right: -6,
                      width: 20,
                      height: 20,
                      borderRadius: "50%",
                      background: COLORS.gold,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "'Fredoka', sans-serif",
                      fontSize: 11,
                      fontWeight: 800,
                      color: COLORS.dark,
                    }}
                  >
                    {step.num}
                  </div>
                </div>
                {/* Text */}
                <div>
                  <div
                    style={{
                      fontFamily: "'Fredoka', sans-serif",
                      fontSize: mobile ? 15 : 16,
                      fontWeight: 700,
                      color: "white",
                      marginBottom: 4,
                    }}
                  >
                    {step.title}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Nunito', sans-serif",
                      fontSize: mobile ? 12 : 13,
                      color: "rgba(255,255,255,0.5)",
                      lineHeight: 1.4,
                      maxWidth: mobile ? 220 : 180,
                    }}
                  >
                    {step.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* S7: Occasions */}
        <div
          className="section-text"
          style={{
            position: "absolute",
            top: "50%",
            width: "100%",
            transform: activeSection === 7 ? "translateY(-50%)" : "translateY(calc(-50% + 40px))",
            opacity: activeSection === 7 ? 1 : 0,
            pointerEvents: "none",
            textAlign: "center",
            padding: mobile ? "0 10px" : 0,
          }}
        >
          <div
            style={{
              background: COLORS.gold,
              color: COLORS.dark,
              padding: "4px 14px",
              fontSize: mobile ? 10 : 11,
              fontWeight: 800,
              fontFamily: "'Fredoka', sans-serif",
              textTransform: "uppercase",
              display: "inline-block",
              transform: "rotate(2deg)",
              boxShadow: "2px 2px 0px rgba(0,0,0,0.15)",
              marginBottom: 10,
            }}
          >
            VOOR ELKE GELEGENHEID
          </div>
          <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 900, color: "white", lineHeight: 1.15, marginBottom: mobile ? 18 : 30, textTransform: "uppercase" }}>
            <span style={{ display: "block", fontSize: mobile ? 30 : "clamp(32px, 5vw, 52px)" }}>EEN BOKSY</span>
            <span style={{ display: "block", fontSize: mobile ? 20 : "clamp(22px, 3vw, 34px)" }}>
              VOOR <span style={{ color: COLORS.gold }}>ELK MOMENT</span>
            </span>
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: mobile ? 8 : 14, flexWrap: "wrap", padding: mobile ? "0 4px" : "0 20px" }}>
            {OCCASIONS.map((occ, i) => (
              <OccasionCard key={i} occasion={occ} index={i} visible={activeSection === 7} mobile={mobile} />
            ))}
          </div>
        </div>

        {/* S8: Final CTA */}
        <div
          className="section-text"
          style={{
            position: "absolute",
            top: "50%",
            width: "100%",
            textAlign: "center",
            transform: activeSection === 8 ? "translateY(-50%)" : "translateY(calc(-50% + 40px))",
            opacity: activeSection === 8 ? 1 : 0,
            pointerEvents: "none",
            padding: mobile ? "0 20px" : "0 20px",
          }}
        >
          <div style={{ marginBottom: mobile ? 10 : 16, display: "flex", justifyContent: "center" }}>
            <Gift weight="duotone" size={mobile ? 48 : 60} color={COLORS.gold} />
          </div>
          <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 900, color: "white", lineHeight: 1.1, marginBottom: mobile ? 10 : 14, textTransform: "uppercase" }}>
            <span style={{ display: "block", fontSize: mobile ? 36 : "clamp(36px, 6vw, 64px)" }}>NOOIT MEER</span>
            <span
              style={{
                display: "block",
                fontSize: mobile ? 36 : "clamp(36px, 6vw, 64px)",
                background: GRADIENTS.goldBtn,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              AWKWARD.
            </span>
          </div>
          <div style={{ fontSize: mobile ? 14 : 16, color: "rgba(255,255,255,0.5)", maxWidth: mobile ? 300 : 420, margin: `0 auto ${mobile ? 20 : 28}px` }}>
            Verjaardag vergeten? Bedankje sturen? Gewoon omdat het kan? Boksy regelt het in seconden.
          </div>
          <Link href="/bestellen" className="cta-gold" style={{ padding: mobile ? "14px 32px" : "16px 40px", fontSize: mobile ? 15 : 17, textDecoration: "none", pointerEvents: "auto" }}>
            Stuur een Boksy
          </Link>
          <div style={{ marginTop: mobile ? 10 : 14, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: mobile ? 8 : 16, fontSize: mobile ? 11 : 12, color: "rgba(255,255,255,0.35)" }}>
            <span>Vanaf €10</span>
            <span>·</span>
            <span>Geen account nodig</span>
            <span>·</span>
            <span>Gratis verzenden</span>
          </div>
        </div>
      </div>

      {/* ═══ SCROLL DOTS ═══ */}
      <ScrollDots mobile={mobile} activeSection={activeSection} onDotClick={scrollTo} />
    </div>
  );
}
