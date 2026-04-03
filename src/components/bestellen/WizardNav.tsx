"use client";

import { WIZARD_STEPS } from "@/lib/constants";
import { COLORS, GRADIENTS } from "@/lib/constants";

interface WizardNavProps {
  currentStep: number;
  canContinue: boolean;
  isAnimating: boolean;
  mobile: boolean;
  amount: number | null;
  onNext: () => void;
  onBack: () => void;
}

export default function WizardNav({
  currentStep,
  canContinue,
  isAnimating,
  mobile,
  amount,
  onNext,
  onBack,
}: WizardNavProps) {
  const isFirst = currentStep === 0;
  const isLast = currentStep === WIZARD_STEPS.length - 1;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: mobile && isFirst ? "column" : "row",
        justifyContent: isFirst ? "flex-end" : "space-between",
        alignItems: mobile && isFirst ? "stretch" : "center",
        padding: mobile ? "8px 20px 24px" : "20px 40px 32px",
        maxWidth: 680,
        width: "100%",
        margin: "0 auto",
        gap: mobile ? 8 : 0,
      }}
    >
      {/* Back button */}
      {!isFirst && (
        <button
          onClick={onBack}
          disabled={isAnimating}
          style={{
            background: "none",
            border: "2px solid rgba(255,255,255,0.2)",
            borderRadius: 8,
            padding: mobile ? "10px 20px" : "12px 28px",
            fontSize: mobile ? 13 : 14,
            fontWeight: 700,
            color: "white",
            cursor: isAnimating ? "not-allowed" : "pointer",
            fontFamily: "'Nunito', sans-serif",
            opacity: isAnimating ? 0.5 : 1,
            transition: "all 0.2s",
          }}
        >
          ← Terug
        </button>
      )}

      {/* Next / Pay button */}
      <button
        onClick={onNext}
        disabled={!canContinue || isAnimating}
        style={{
          background: canContinue
            ? GRADIENTS.goldBtn
            : "rgba(255,255,255,0.1)",
          color: canContinue
            ? COLORS.dark
            : "rgba(255,255,255,0.3)",
          border: "none",
          borderRadius: 8,
          padding: mobile ? "14px 28px" : "14px 36px",
          fontSize: mobile ? 15 : 15,
          fontWeight: 800,
          cursor: canContinue && !isAnimating ? "pointer" : "not-allowed",
          fontFamily: "'Fredoka', sans-serif",
          textTransform: "uppercase",
          boxShadow: canContinue
            ? "0 4px 20px rgba(227, 182, 3, 0.3)"
            : "none",
          transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
          transform: canContinue ? "scale(1)" : "scale(0.95)",
          opacity: isAnimating ? 0.7 : 1,
          width: mobile && isFirst ? "100%" : "auto",
        }}
      >
        {isLast
          ? `Afrekenen — €${amount || 0}`
          : "Volgende →"}
      </button>
    </div>
  );
}
