"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { OCCASIONS, COLORS } from "@/lib/constants";
import { WIZARD_EASINGS, WIZARD_DURATIONS } from "@/lib/animations";

interface StepOccasionProps {
  selected: string | null;
  onSelect: (occasion: string, emoji: string, color: string) => void;
  mobile: boolean;
}

export default function StepOccasion({ selected, onSelect, mobile }: StepOccasionProps) {
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const cards = cardsRef.current.filter(Boolean);
    gsap.fromTo(
      cards,
      { y: 30, scale: 0.85, opacity: 0 },
      {
        y: 0,
        scale: 1,
        opacity: 1,
        stagger: WIZARD_DURATIONS.childStagger,
        duration: 0.5,
        ease: WIZARD_EASINGS.stepEnter,
        delay: 0.15,
      }
    );
  }, []);

  const handleSelect = (occasion: typeof OCCASIONS[number], index: number) => {
    onSelect(occasion.label, occasion.emoji, COLORS.purpleMid);
    const card = cardsRef.current[index];
    if (card) {
      gsap.fromTo(
        card,
        { scale: 1 },
        { scale: 1.05, duration: WIZARD_DURATIONS.cardSelect, ease: WIZARD_EASINGS.cardSelect }
      );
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
        Kies een gelegenheid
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
        Waarvoor is het cadeau?
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: mobile ? "1fr 1fr" : "1fr 1fr 1fr",
          gap: mobile ? 12 : 16,
          maxWidth: 500,
          margin: "0 auto",
        }}
      >
        {OCCASIONS.map((occ, i) => {
          const isSelected = selected === occ.label;
          return (
            <div
              key={occ.label}
              ref={(el) => { cardsRef.current[i] = el; }}
              onClick={() => handleSelect(occ, i)}
              style={{
                background: isSelected ? COLORS.purpleMid : "rgba(255,255,255,0.06)",
                borderRadius: 16,
                padding: mobile ? "20px 12px" : "24px 16px",
                cursor: "pointer",
                textAlign: "center",
                border: isSelected ? `2px solid ${COLORS.gold}` : "2px solid rgba(255,255,255,0.1)",
                boxShadow: isSelected
                  ? `0 8px 24px rgba(73, 28, 111, 0.5)`
                  : "0 2px 8px rgba(0,0,0,0.1)",
                transition: "background 0.25s, border-color 0.25s, box-shadow 0.25s",
                position: "relative",
              }}
            >
              {isSelected && (
                <div
                  style={{
                    position: "absolute",
                    top: 8,
                    right: 8,
                    width: 18,
                    height: 18,
                    borderRadius: "50%",
                    background: COLORS.gold,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6L5 9L10 3" stroke={COLORS.dark} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )}
              <div style={{ fontSize: mobile ? 32 : 40, marginBottom: 8 }}>
                {occ.emoji}
              </div>
              <div
                style={{
                  fontFamily: "'Nunito', sans-serif",
                  fontSize: mobile ? 13 : 14,
                  fontWeight: 700,
                  color: "white",
                  transition: "color 0.25s",
                }}
              >
                {occ.label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
