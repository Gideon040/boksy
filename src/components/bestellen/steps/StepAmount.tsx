"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { AMOUNTS, COLORS, GRADIENTS, PRODUCTS_BY_TIER } from "@/lib/constants";
import { WIZARD_EASINGS, WIZARD_DURATIONS } from "@/lib/animations";
import ProductCarousel from "../ProductCarousel";

interface StepAmountProps {
  selected: number | null;
  recipientName: string;
  onSelect: (amount: number) => void;
  mobile: boolean;
}

export default function StepAmount({ selected, recipientName, onSelect, mobile }: StepAmountProps) {
  const tilesRef = useRef<(HTMLDivElement | null)[]>([]);
  const previewRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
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
        delay: 0.15,
      }
    );
  }, []);

  // Animate product preview when amount changes
  useEffect(() => {
    if (selected && previewRef.current) {
      gsap.fromTo(
        previewRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: WIZARD_EASINGS.stepEnter }
      );
    }
  }, [selected]);

  const handlePreset = (amount: number, index: number) => {
    onSelect(amount);
    const tile = tilesRef.current[index];
    if (tile) {
      gsap.fromTo(
        tile,
        { scale: 1 },
        { scale: 1.08, duration: WIZARD_DURATIONS.cardSelect, ease: WIZARD_EASINGS.cardSelect }
      );
    }
  };

  const products = selected ? PRODUCTS_BY_TIER[selected] || [] : [];
  const displayName = recipientName || "de ontvanger";

  return (
    <div>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: mobile ? 8 : 12 }}>
        <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, color: "white", textTransform: "uppercase" }}>
          <span style={{ display: "block", fontSize: mobile ? 32 : 48, lineHeight: 1 }}>KIES</span>
          <span style={{ display: "block", fontSize: mobile ? 16 : 22, fontWeight: 600, marginTop: 2, color: "rgba(255,255,255,0.6)" }}>HET BEDRAG</span>
        </div>
      </div>

      {/* Subtitle */}
      <p
        style={{
          fontFamily: "'Nunito', sans-serif",
          fontSize: mobile ? 13 : 15,
          color: "rgba(255,255,255,0.5)",
          textAlign: "center",
          marginBottom: mobile ? 20 : 28,
        }}
      >
        Waarvoor {displayName} iets uit mag zoeken in de Boksie-shop!
      </p>

      {/* Amount grid: 2x3 */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: mobile ? "1fr 1fr 1fr" : "1fr 1fr 1fr",
          gap: mobile ? 10 : 14,
          maxWidth: 420,
          margin: "0 auto",
        }}
      >
        {AMOUNTS.map((amount, i) => {
          const isSelected = selected === amount;
          return (
            <div
              key={amount}
              ref={(el) => { tilesRef.current[i] = el; }}
              onClick={() => handlePreset(amount, i)}
              style={{
                background: isSelected ? GRADIENTS.goldBtn : "rgba(255,255,255,0.08)",
                borderRadius: 14,
                padding: mobile ? "16px 8px" : "20px 12px",
                cursor: "pointer",
                textAlign: "center",
                border: isSelected ? `2px solid ${COLORS.gold}` : "2px solid rgba(255,255,255,0.08)",
                boxShadow: isSelected
                  ? `0 8px 24px rgba(227, 182, 3, 0.3)`
                  : "0 2px 8px rgba(0,0,0,0.1)",
                transition: "all 0.25s",
              }}
            >
              <div
                style={{
                  fontFamily: "'Fredoka', sans-serif",
                  fontSize: mobile ? 22 : 28,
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

      {/* Product preview */}
      {selected && products.length > 0 && (
        <div ref={previewRef} style={{ marginTop: mobile ? 24 : 32 }}>
          <p
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: mobile ? 13 : 14,
              fontWeight: 700,
              color: "rgba(255,255,255,0.6)",
              textAlign: "center",
              marginBottom: mobile ? 12 : 16,
            }}
          >
            Bij €{selected} kan {displayName} kiezen uit {products.length} cadeaus
          </p>
          <ProductCarousel products={products} mobile={mobile} />
        </div>
      )}
    </div>
  );
}
