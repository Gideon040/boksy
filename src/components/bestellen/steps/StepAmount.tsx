"use client";

import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { AMOUNTS, COLORS, GRADIENTS } from "@/lib/constants";
import { WIZARD_EASINGS, WIZARD_DURATIONS } from "@/lib/animations";

interface StepAmountProps {
  selected: number | null;
  onSelect: (amount: number) => void;
  mobile: boolean;
}

export default function StepAmount({ selected, onSelect, mobile }: StepAmountProps) {
  const tilesRef = useRef<(HTMLDivElement | null)[]>([]);
  const customRef = useRef<HTMLDivElement | null>(null);
  const [customValue, setCustomValue] = useState("");
  const isCustom = selected !== null && !AMOUNTS.includes(selected as typeof AMOUNTS[number]);

  useEffect(() => {
    const tiles = [...tilesRef.current.filter(Boolean), customRef.current].filter(Boolean);
    gsap.fromTo(
      tiles,
      { scale: 0.7, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        stagger: WIZARD_DURATIONS.childStagger,
        duration: 0.5,
        ease: WIZARD_EASINGS.stepEnter,
        delay: 0.15,
      }
    );
  }, []);

  const handlePreset = (amount: number, index: number) => {
    onSelect(amount);
    setCustomValue("");
    const tile = tilesRef.current[index];
    if (tile) {
      gsap.fromTo(
        tile,
        { scale: 1 },
        { scale: 1.08, duration: WIZARD_DURATIONS.cardSelect, ease: WIZARD_EASINGS.cardSelect }
      );
    }
  };

  const handleCustom = (val: string) => {
    const cleaned = val.replace(/[^0-9]/g, "");
    setCustomValue(cleaned);
    const num = parseInt(cleaned, 10);
    if (num >= 5 && num <= 500) {
      onSelect(num);
    }
  };

  return (
    <div>
      <h2
        style={{
          fontFamily: "'Fredoka', sans-serif",
          fontSize: mobile ? 22 : 28,
          fontWeight: 800,
          color: "white",
          textAlign: "center",
          marginBottom: 8,
        }}
      >
        Kies een bedrag
      </h2>
      <p
        style={{
          fontFamily: "'Nunito', sans-serif",
          fontSize: mobile ? 14 : 15,
          color: "rgba(255,255,255,0.6)",
          textAlign: "center",
          marginBottom: mobile ? 24 : 32,
        }}
      >
        Hoeveel wil je uitgeven?
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: mobile ? 12 : 16,
          maxWidth: 360,
          margin: "0 auto",
        }}
      >
        {AMOUNTS.map((amount, i) => {
          const isSelected = selected === amount && !isCustom;
          return (
            <div
              key={amount}
              ref={(el) => { tilesRef.current[i] = el; }}
              onClick={() => handlePreset(amount, i)}
              style={{
                background: isSelected ? GRADIENTS.goldBtn : "rgba(255,255,255,0.06)",
                borderRadius: 16,
                padding: mobile ? "20px 12px" : "24px 16px",
                cursor: "pointer",
                textAlign: "center",
                border: isSelected ? `2px solid ${COLORS.gold}` : "2px solid rgba(255,255,255,0.1)",
                boxShadow: isSelected
                  ? `0 8px 24px rgba(227, 182, 3, 0.3)`
                  : "0 2px 8px rgba(0,0,0,0.1)",
                transition: "all 0.25s",
              }}
            >
              <div
                style={{
                  fontFamily: "'Fredoka', sans-serif",
                  fontSize: mobile ? 24 : 30,
                  fontWeight: 800,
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
      <div
        ref={customRef}
        style={{
          maxWidth: 360,
          margin: "16px auto 0",
        }}
      >
        <div
          style={{
            background: isCustom ? `rgba(227, 182, 3, 0.1)` : "rgba(255,255,255,0.06)",
            borderRadius: 100,
            border: isCustom ? `2px solid ${COLORS.gold}` : "2px solid rgba(255,255,255,0.1)",
            padding: "4px 4px 4px 20px",
            display: "flex",
            alignItems: "center",
            gap: 8,
            transition: "all 0.25s",
          }}
        >
          <span
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: 14,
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
              fontSize: 18,
              fontWeight: 800,
              color: "white",
              minWidth: 0,
            }}
          />
        </div>
        <p
          style={{
            fontFamily: "'Nunito', sans-serif",
            fontSize: 11,
            color: "rgba(255,255,255,0.4)",
            textAlign: "center",
            marginTop: 8,
          }}
        >
          Min. €5 — Max. €500
        </p>
      </div>
    </div>
  );
}
