"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { gsap } from "gsap";
import { COLORS, GRADIENTS, WIZARD_STEPS } from "@/lib/constants";
import { WIZARD_DURATIONS, WIZARD_EASINGS } from "@/lib/animations";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import Navbar from "@/components/layout/Navbar";
import SparkleOverlay from "@/components/SparkleOverlay";
import ProgressBar from "./ProgressBar";
import WizardNav from "./WizardNav";
import StepChoose from "./steps/StepChoose";
import StepPersonalize from "./steps/StepPersonalize";
import StepPayment from "./steps/StepPayment";

interface WizardData {
  occasion: string | null;
  occasionEmoji: string | null;
  amount: number | null;
  recipientName: string;
  message: string;
}

export default function OrderWizard() {
  const { mobile } = useMediaQuery();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [data, setData] = useState<WizardData>({
    occasion: null,
    occasionEmoji: null,
    amount: null,
    recipientName: "",
    message: "",
  });

  const stepsContainerRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Validation per step
  const canContinue = (() => {
    switch (step) {
      case 0: return data.occasion !== null && data.amount !== null;
      case 1: return data.recipientName.trim().length > 0;
      case 2: return true;
      default: return false;
    }
  })();

  const animateStep = useCallback(
    (from: number, to: number, dir: 1 | -1) => {
      setIsAnimating(true);

      const fromEl = stepRefs.current[from];
      const toEl = stepRefs.current[to];

      if (!fromEl || !toEl) {
        setStep(to);
        setIsAnimating(false);
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          setIsAnimating(false);
        },
      });

      // Exit current step
      tl.to(fromEl, {
        x: dir === 1 ? -80 : 80,
        opacity: 0,
        duration: WIZARD_DURATIONS.stepExit,
        ease: WIZARD_EASINGS.stepExit,
        onComplete: () => {
          gsap.set(fromEl, { visibility: "hidden", x: 0, opacity: 0 });
        },
      });

      // Set new step state during exit
      tl.call(() => {
        setStep(to);
      }, [], WIZARD_DURATIONS.stepExit * 0.5);

      // Enter new step
      tl.fromTo(
        toEl,
        {
          visibility: "visible",
          x: dir === 1 ? 100 : -100,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: WIZARD_DURATIONS.stepEnter,
          ease: WIZARD_EASINGS.stepEnter,
        },
        `>-0.1`
      );

      // Stagger children
      const children = toEl.children;
      if (children.length > 0) {
        tl.fromTo(
          children,
          { y: 25, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: WIZARD_DURATIONS.childStagger,
            duration: 0.4,
            ease: WIZARD_EASINGS.stepEnter,
          },
          `<+0.1`
        );
      }
    },
    []
  );

  const handleNext = useCallback(() => {
    if (!canContinue || isAnimating || step >= WIZARD_STEPS.length - 1) return;
    setDirection(1);
    animateStep(step, step + 1, 1);
  }, [step, canContinue, isAnimating, animateStep]);

  const handleBack = useCallback(() => {
    if (isAnimating || step <= 0) return;
    setDirection(-1);
    animateStep(step, step - 1, -1);
  }, [step, isAnimating, animateStep]);

  // Initialize: show only the current step
  useEffect(() => {
    stepRefs.current.forEach((ref, i) => {
      if (ref) {
        gsap.set(ref, {
          visibility: i === 0 ? "visible" : "hidden",
          opacity: i === 0 ? 1 : 0,
          x: 0,
        });
      }
    });
  }, []);

  const updateData = useCallback((patch: Partial<WizardData>) => {
    setData((prev) => ({ ...prev, ...patch }));
  }, []);

  return (
    <div
      className="wizard-page"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background: GRADIENTS.purpleOnly,
        overflow: "auto",
        position: "relative",
      }}
    >
      <SparkleOverlay />
      <Navbar mobile={mobile} activeSection={1} navSolid={true} />

      {/* Spacer for fixed navbar */}
      <div style={{ height: mobile ? 50 : 56 }} />

      <ProgressBar currentStep={step} mobile={mobile} />

      {/* Steps container */}
      <div
        ref={stepsContainerRef}
        style={{
          flex: 1,
          position: "relative",
          overflow: "hidden",
          padding: mobile ? "16px 20px 0" : "24px 40px",
          maxWidth: 680,
          width: "100%",
          margin: "0 auto",
        }}
      >
        {/* Step 0: Choose (Occasion + Amount) */}
        <div
          ref={(el) => { stepRefs.current[0] = el; }}
          style={{
            position: step === 0 ? "relative" : "absolute",
            top: step === 0 ? undefined : 0,
            left: step === 0 ? undefined : 0,
            right: step === 0 ? undefined : 0,
            width: "100%",
          }}
        >
          <StepChoose
            selectedOccasion={data.occasion}
            selectedAmount={data.amount}
            onSelectOccasion={(label, emoji) =>
              updateData({ occasion: label, occasionEmoji: emoji })
            }
            onSelectAmount={(amount) => updateData({ amount })}
            mobile={mobile}
          />
        </div>

        {/* Step 1: Personalize */}
        <div
          ref={(el) => { stepRefs.current[1] = el; }}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            width: "100%",
          }}
        >
          <StepPersonalize
            recipientName={data.recipientName}
            message={data.message}
            occasionEmoji={data.occasionEmoji}
            amount={data.amount}
            onNameChange={(name) => updateData({ recipientName: name })}
            onMessageChange={(msg) => updateData({ message: msg })}
            mobile={mobile}
          />
        </div>

        {/* Step 2: Payment */}
        <div
          ref={(el) => { stepRefs.current[2] = el; }}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            width: "100%",
          }}
        >
          <StepPayment
            occasion={data.occasion}
            occasionEmoji={data.occasionEmoji}
            amount={data.amount}
            recipientName={data.recipientName}
            mobile={mobile}
          />
        </div>
      </div>

      {/* Nav buttons */}
      <WizardNav
        currentStep={step}
        canContinue={canContinue}
        isAnimating={isAnimating}
        mobile={mobile}
        amount={data.amount}
        onNext={handleNext}
        onBack={handleBack}
      />
    </div>
  );
}
