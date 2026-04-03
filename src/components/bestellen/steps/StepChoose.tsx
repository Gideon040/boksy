"use client";

import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { OCCASIONS, AMOUNTS, COLORS, GRADIENTS } from "@/lib/constants";
import { WIZARD_EASINGS, WIZARD_DURATIONS } from "@/lib/animations";

interface StepChooseProps {
  selectedOccasion: string | null;
  selectedAmount: number | null;
  onSelectOccasion: (label: string, emoji: string) => void;
  onSelectAmount: (amount: number) => void;
  mobile: boolean;
}

const TAPE_ROTATIONS = [-2, 2, -3, 2, -2, 3];

export default function StepChoose({
  selectedOccasion,
  selectedAmount,
  onSelectOccasion,
  onSelectAmount,
  mobile,
}: StepChooseProps) {
  const labelsRef = useRef<(HTMLDivElement | null)[]>([]);
  const tilesRef = useRef<(HTMLDivElement | null)[]>([]);
  const [customValue, setCustomValue] = useState("");
  const isCustom = selectedAmount !== null && !AMOUNTS.includes(selectedAmount as typeof AMOUNTS[number]);

  useEffect(() => {
    const labels = labelsRef.current.filter(Boolean);
    gsap.fromTo(
      labels,
      { x: (i: number) => (i % 2 === 0 ? -40 : 40), opacity: 0 },
      {
        x: 0,
        opacity: 1,
        stagger: 0.06,
        duration: 0.5,
        ease: WIZARD_EASINGS.stepEnter,
        delay: 0.1,
      }
    );
    const tiles = tilesRef.current.filter(Boolean);
    gsap.fromTo(
      tiles,
      { scale: 0.7, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        stagger: WIZARD_DURATIONS.childStagger,
        duration: 0.5,
        ease: WIZARD_EASINGS.stepEnter,
        delay: 0.35,
      }
    );
  }, []);

  const handleOccasion = (occ: typeof OCCASIONS[number], index: number) => {
    onSelectOccasion(occ.label, occ.emoji);
    const el = labelsRef.current[index];
    if (el) {
      gsap.fromTo(el, { scale: 1 }, { scale: 1.08, duration: 0.25, ease: "back.out(1.7)" });
    }
  };

  const handleAmount = (amount: number, index: number) => {
    onSelectAmount(amount);
    setCustomValue("");
    const el = tilesRef.current[index];
    if (el) {
      gsap.fromTo(el, { scale: 1 }, { scale: 1.08, duration: 0.25, ease: "back.out(1.7)" });
    }
  };

  const handleCustom = (val: string) => {
    const cleaned = val.replace(/[^0-9]/g, "");
    setCustomValue(cleaned);
    const num = parseInt(cleaned, 10);
    if (num >= 5 && num <= 500) {
      onSelectAmount(num);
    }
  };

  return (
    <div>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: mobile ? 14 : 20 }}>
        <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, color: "white", textTransform: "uppercase" }}>
          <span style={{ display: "block", fontSize: mobile ? 30 : 48, lineHeight: 1 }}>KIES</span>
          <span style={{ display: "block", fontSize: mobile ? 15 : 22, fontWeight: 600, marginTop: 2, color: "rgba(255,255,255,0.6)" }}>JOUW BOKSIE</span>
        </div>
      </div>

      {/* Occasion tape labels */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: mobile ? 7 : 12,
          maxWidth: 500,
          margin: "0 auto",
          marginBottom: mobile ? 20 : 28,
        }}
      >
        {OCCASIONS.map((occ, i) => {
          const isSelected = selectedOccasion === occ.label;
          return (
            <div
              key={occ.label}
              ref={(el) => { labelsRef.current[i] = el; }}
              onClick={() => handleOccasion(occ, i)}
              style={{
                background: isSelected ? COLORS.gold : "rgba(255,255,255,0.08)",
                color: isSelected ? COLORS.dark : "white",
                padding: mobile ? "9px 18px" : "12px 28px",
                fontFamily: "'Fredoka', sans-serif",
                fontSize: mobile ? 14 : 18,
                fontWeight: 700,
                textTransform: "uppercase",
                transform: `rotate(${TAPE_ROTATIONS[i]}deg)`,
                boxShadow: isSelected ? "3px 3px 0px rgba(0,0,0,0.15)" : "none",
                cursor: "pointer",
                alignSelf: i % 2 === 0 ? "flex-start" : "flex-end",
                transition: "background 0.2s, color 0.2s, box-shadow 0.2s",
                border: isSelected ? "none" : "1px solid rgba(255,255,255,0.1)",
              }}
            >
              {occ.emoji} {occ.label}
            </div>
          );
        })}
      </div>

      {/* Divider */}
      <div style={{ textAlign: "center", marginBottom: mobile ? 12 : 18 }}>
        <span
          style={{
            fontFamily: "'Fredoka', sans-serif",
            fontSize: mobile ? 12 : 14,
            fontWeight: 600,
            color: "rgba(255,255,255,0.4)",
            textTransform: "uppercase",
            letterSpacing: 2,
          }}
        >
          Bedrag
        </span>
      </div>

      {/* Amount grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr 1fr",
          gap: mobile ? 8 : 12,
          maxWidth: mobile ? "100%" : 500,
          margin: "0 auto",
        }}
      >
        {AMOUNTS.map((amount, i) => {
          const isSelected = selectedAmount === amount && !isCustom;
          return (
            <div
              key={amount}
              ref={(el) => { tilesRef.current[i] = el; }}
              onClick={() => handleAmount(amount, i)}
              style={{
                background: isSelected ? GRADIENTS.goldBtn : "rgba(255,255,255,0.06)",
                borderRadius: 12,
                padding: mobile ? "14px 8px" : "18px 12px",
                cursor: "pointer",
                textAlign: "center",
                border: isSelected ? `2px solid ${COLORS.gold}` : "2px solid rgba(255,255,255,0.1)",
                boxShadow: isSelected ? "0 6px 20px rgba(227, 182, 3, 0.3)" : "none",
                transition: "all 0.2s",
              }}
            >
              <div
                style={{
                  fontFamily: "'Fredoka', sans-serif",
                  fontSize: mobile ? 18 : 26,
                  fontWeight: 700,
                  color: isSelected ? COLORS.dark : "white",
                }}
              >
                €{amount}
              </div>
            </div>
          );
        })}
      </div>

      {/* Custom amount */}
      <div style={{ maxWidth: mobile ? "100%" : 500, margin: "10px auto 0" }}>
        <div
          style={{
            background: isCustom ? "rgba(227, 182, 3, 0.1)" : "rgba(255,255,255,0.06)",
            borderRadius: 100,
            border: isCustom ? `2px solid ${COLORS.gold}` : "2px solid rgba(255,255,255,0.1)",
            padding: "4px 4px 4px 18px",
            display: "flex",
            alignItems: "center",
            gap: 8,
            transition: "all 0.25s",
          }}
        >
          <span
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: mobile ? 12 : 14,
              color: "rgba(255,255,255,0.5)",
              fontWeight: 600,
              whiteSpace: "nowrap",
            }}
          >
            Of kies zelf: €
          </span>
          <input
            type="text"
            inputMode="numeric"
            value={customValue}
            onChange={(e) => handleCustom(e.target.value)}
            placeholder="..."
            style={{
              flex: 1,
              border: "none",
              outline: "none",
              background: "transparent",
              fontFamily: "'Fredoka', sans-serif",
              fontSize: mobile ? 16 : 18,
              fontWeight: 700,
              color: "white",
              minWidth: 0,
            }}
          />
        </div>
        <p
          style={{
            fontFamily: "'Nunito', sans-serif",
            fontSize: 10,
            color: "rgba(255,255,255,0.3)",
            textAlign: "center",
            marginTop: 4,
            marginBottom: 0,
          }}
        >
          €5 — €500
        </p>
      </div>
    </div>
  );
}
