"use client";

import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { COLORS, GRADIENTS, UPSELL_OPTIONS } from "@/lib/constants";
import { WIZARD_EASINGS, WIZARD_DURATIONS } from "@/lib/animations";
import type { WizardData } from "../OrderWizard";

interface StepPaymentProps {
  data: WizardData;
  totalAmount: number;
  onUpdateData: (patch: Partial<WizardData>) => void;
  onGoToStep: (step: number) => void;
  onPay: () => void;
  mobile: boolean;
}

type PaymentState = "idle" | "loading";

export default function StepPayment({
  data,
  totalAmount,
  onUpdateData,
  onGoToStep,
  onPay,
  mobile,
}: StepPaymentProps) {
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [paymentState, setPaymentState] = useState<PaymentState>("idle");

  useEffect(() => {
    if (contentRef.current) {
      const children = contentRef.current.children;
      gsap.fromTo(
        children,
        { y: 25, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: WIZARD_DURATIONS.childStagger * 2,
          duration: 0.5,
          ease: WIZARD_EASINGS.stepEnter,
          delay: 0.15,
        }
      );
    }
  }, []);

  const toggleUpsell = (id: string) => {
    const current = data.upsells;
    const next = current.includes(id)
      ? current.filter((u) => u !== id)
      : [...current, id];
    onUpdateData({ upsells: next });
  };

  const handlePay = () => {
    if (paymentState !== "idle" || !data.email) return;
    setPaymentState("loading");
    // Mock payment delay
    setTimeout(() => {
      setPaymentState("idle");
      onPay();
    }, 1500);
  };

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email);

  return (
    <div ref={contentRef}>
      {/* Summary card */}
      <div
        style={{
          maxWidth: 440,
          margin: "0 auto 20px",
          background: "rgba(255,255,255,0.06)",
          borderRadius: 16,
          padding: mobile ? "16px" : "20px",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 14,
            fontFamily: "'Fredoka', sans-serif",
            fontSize: mobile ? 14 : 16,
            fontWeight: 700,
            color: "white",
          }}
        >
          <span style={{ fontSize: 18 }}>📋</span> Jouw Boksie samenvatting
        </div>

        {/* Summary rows */}
        {[
          { label: "Gelegenheid", value: `${data.occasionEmoji || ""} ${data.occasion || "-"}`, editStep: 0 },
          { label: "Bedrag", value: `€${data.amount || 0}`, editStep: 1 },
          { label: "Voor", value: data.recipientName || "-", editStep: 2 },
          { label: "Bericht", value: data.message ? `"${data.message.length > 40 ? data.message.slice(0, 40) + "..." : data.message}"` : "Geen bericht", editStep: 2 },
        ].map((row, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "8px 0",
              borderTop: i > 0 ? "1px solid rgba(255,255,255,0.06)" : "none",
            }}
          >
            <span
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontSize: mobile ? 12 : 13,
                color: "rgba(255,255,255,0.5)",
                fontWeight: 600,
              }}
            >
              {row.label}
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span
                style={{
                  fontFamily: "'Nunito', sans-serif",
                  fontSize: mobile ? 13 : 14,
                  fontWeight: 700,
                  color: "white",
                  maxWidth: 180,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {row.value}
              </span>
              <button
                onClick={() => onGoToStep(row.editStep)}
                style={{
                  background: "none",
                  border: "none",
                  color: COLORS.gold,
                  fontSize: 12,
                  cursor: "pointer",
                  fontFamily: "'Nunito', sans-serif",
                  fontWeight: 700,
                  padding: "2px 4px",
                }}
              >
                ✏️
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Upsells */}
      <div style={{ maxWidth: 440, margin: "0 auto 20px" }}>
        <div
          style={{
            fontFamily: "'Fredoka', sans-serif",
            fontSize: mobile ? 14 : 16,
            fontWeight: 700,
            color: "white",
            textAlign: "center",
            marginBottom: 12,
          }}
        >
          Maak het extra speciaal
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {UPSELL_OPTIONS.map((opt) => {
            const isActive = data.upsells.includes(opt.id);
            return (
              <div
                key={opt.id}
                onClick={() => toggleUpsell(opt.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: mobile ? "12px 14px" : "14px 16px",
                  borderRadius: 14,
                  background: isActive ? `rgba(227, 182, 3, 0.1)` : "rgba(255,255,255,0.04)",
                  border: isActive ? `2px solid ${COLORS.gold}` : "2px solid rgba(255,255,255,0.08)",
                  cursor: "pointer",
                  transition: "all 0.25s",
                }}
              >
                <span style={{ fontSize: 22 }}>{opt.emoji}</span>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: "'Nunito', sans-serif",
                      fontSize: mobile ? 13 : 14,
                      fontWeight: 700,
                      color: "white",
                    }}
                  >
                    {opt.label}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Nunito', sans-serif",
                      fontSize: 11,
                      color: "rgba(255,255,255,0.4)",
                    }}
                  >
                    {opt.desc}
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: "'Fredoka', sans-serif",
                    fontSize: mobile ? 13 : 14,
                    fontWeight: 700,
                    color: isActive ? COLORS.gold : "rgba(255,255,255,0.5)",
                    whiteSpace: "nowrap",
                  }}
                >
                  +€{opt.price.toFixed(2).replace(".", ",")}
                </div>
                {/* Toggle indicator */}
                <div
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: "50%",
                    background: isActive ? COLORS.gold : "rgba(255,255,255,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "all 0.2s",
                    flexShrink: 0,
                  }}
                >
                  {isActive && (
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M2 6L5 9L10 3" stroke={COLORS.dark} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Email + Total + Pay */}
      <div style={{ maxWidth: 440, margin: "0 auto" }}>
        {/* Email */}
        <div style={{ marginBottom: 16 }}>
          <label
            style={{
              fontFamily: "'Fredoka', sans-serif",
              fontSize: mobile ? 11 : 12,
              fontWeight: 600,
              color: COLORS.gold,
              textTransform: "uppercase",
              letterSpacing: 1,
              marginBottom: 6,
              display: "block",
              paddingLeft: 4,
            }}
          >
            E-mailadres (voor bevestiging)
          </label>
          <input
            type="email"
            value={data.email}
            onChange={(e) => onUpdateData({ email: e.target.value })}
            placeholder="jouw@email.nl"
            style={{
              width: "100%",
              padding: mobile ? "12px 16px" : "14px 20px",
              borderRadius: 12,
              border: `2px solid ${isEmailValid ? COLORS.gold : "rgba(255,255,255,0.15)"}`,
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
            onBlur={(e) => { if (!isEmailValid) { e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; } e.currentTarget.style.boxShadow = "none"; }}
          />
        </div>

        {/* Total */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "14px 0",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            marginBottom: 16,
          }}
        >
          <span
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: mobile ? 14 : 15,
              fontWeight: 700,
              color: "white",
            }}
          >
            Totaal
          </span>
          <span
            style={{
              fontFamily: "'Fredoka', sans-serif",
              fontSize: mobile ? 22 : 26,
              fontWeight: 800,
              color: COLORS.gold,
            }}
          >
            €{totalAmount.toFixed(2).replace(".", ",")}
          </span>
        </div>

        {/* Pay button */}
        <button
          onClick={handlePay}
          disabled={paymentState === "loading" || !isEmailValid}
          className="cta-gold"
          style={{
            width: "100%",
            padding: mobile ? "16px" : "18px",
            fontSize: mobile ? 16 : 17,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            opacity: !isEmailValid ? 0.5 : 1,
            cursor: !isEmailValid || paymentState === "loading" ? "not-allowed" : "pointer",
          }}
        >
          {paymentState === "loading" ? (
            <>
              <div
                style={{
                  width: 18,
                  height: 18,
                  border: `3px solid rgba(26,16,53,0.3)`,
                  borderTopColor: COLORS.dark,
                  borderRadius: "50%",
                  animation: "spin 0.8s linear infinite",
                }}
              />
              Even geduld...
            </>
          ) : (
            <>🔒 Afrekenen met iDEAL — €{totalAmount.toFixed(2).replace(".", ",")}</>
          )}
        </button>

        {/* Trust text */}
        <p
          style={{
            fontFamily: "'Nunito', sans-serif",
            fontSize: 11,
            color: "rgba(255,255,255,0.35)",
            textAlign: "center",
            marginTop: 10,
          }}
        >
          🔒 Veilig betalen · Geen account nodig
        </p>
      </div>
    </div>
  );
}
