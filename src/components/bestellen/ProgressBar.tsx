"use client";

import { WIZARD_STEPS } from "@/lib/constants";
import { COLORS } from "@/lib/constants";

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
        padding: mobile ? "20px 24px 12px" : "28px 40px 16px",
        gap: 0,
      }}
    >
      {WIZARD_STEPS.map((step, i) => {
        const isCompleted = i < currentStep;
        const isActive = i === currentStep;
        const isFuture = i > currentStep;
        const color = step.color;
        const size = mobile ? 20 : 24;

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
                  fontSize: mobile ? 10 : 11,
                  fontWeight: 800,
                  fontFamily: "'Nunito', sans-serif",
                  color: isCompleted || isActive ? "white" : "#999",
                  background: isCompleted || isActive ? color : "white",
                  border: isFuture ? "2px solid #ddd" : "2px solid transparent",
                  boxShadow: isActive ? `0 0 0 4px ${color}33, 0 2px 8px ${color}44` : "none",
                  transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                  animation: isActive ? "progressPulse 2s ease-in-out infinite" : "none",
                }}
              >
                {isCompleted ? (
                  <svg width={mobile ? 10 : 12} height={mobile ? 10 : 12} viewBox="0 0 12 12" fill="none">
                    <path d="M2 6L5 9L10 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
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
                    color: isActive ? color : isFuture ? "#999" : COLORS.dark,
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
                  width: mobile ? 40 : 80,
                  height: 2,
                  background: "#eee",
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
                    background: WIZARD_STEPS[i + 1]?.color || color,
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
