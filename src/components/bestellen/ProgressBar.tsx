"use client";

import { WIZARD_STEPS, COLORS } from "@/lib/constants";

interface ProgressBarProps {
  currentStep: number;
  mobile: boolean;
}

export default function ProgressBar({ currentStep, mobile }: ProgressBarProps) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: mobile ? "20px 16px 12px" : "28px 40px 16px",
        gap: 0,
      }}
    >
      {WIZARD_STEPS.map((step, i) => {
        const isCompleted = i < currentStep;
        const isActive = i === currentStep;
        const isFuture = i > currentStep;
        const size = mobile ? 18 : 24;

        return (
          <div key={i} style={{ display: "flex", alignItems: "center" }}>
            {/* Circle */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div
                style={{
                  width: size,
                  height: size,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: mobile ? 9 : 11,
                  fontWeight: 800,
                  fontFamily: "'Nunito', sans-serif",
                  color: isCompleted || isActive ? COLORS.dark : "rgba(255,255,255,0.3)",
                  background: isCompleted
                    ? "white"
                    : isActive
                    ? COLORS.gold
                    : "rgba(255,255,255,0.15)",
                  border: "none",
                  boxShadow: isActive ? `0 0 0 4px rgba(227,182,3,0.2), 0 2px 8px rgba(227,182,3,0.3)` : "none",
                  transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                  animation: isActive ? "progressPulse 2s ease-in-out infinite" : "none",
                }}
              >
                {isCompleted ? (
                  <svg width={mobile ? 9 : 12} height={mobile ? 9 : 12} viewBox="0 0 12 12" fill="none">
                    <path d="M2 6L5 9L10 3" stroke={COLORS.dark} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  i + 1
                )}
              </div>
              {/* Label — desktop only */}
              {!mobile && (
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: isActive ? 700 : 600,
                    color: isActive ? COLORS.gold : isFuture ? "rgba(255,255,255,0.3)" : "white",
                    fontFamily: "'Nunito', sans-serif",
                    transition: "color 0.4s",
                    whiteSpace: "nowrap",
                  }}
                >
                  {step.label}
                </span>
              )}
            </div>
            {/* Line between circles */}
            {i < WIZARD_STEPS.length - 1 && (
              <div
                style={{
                  width: mobile ? 24 : 56,
                  height: 2,
                  background: "rgba(255,255,255,0.15)",
                  borderRadius: 1,
                  position: "relative",
                  overflow: "hidden",
                  marginBottom: mobile ? 0 : 22,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    height: "100%",
                    width: i < currentStep ? "100%" : "0%",
                    background: COLORS.gold,
                    borderRadius: 1,
                    transition: "width 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
