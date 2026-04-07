"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { gsap } from "gsap";
import { GRADIENTS, WIZARD_STEPS } from "@/lib/constants";
import { WIZARD_DURATIONS, WIZARD_EASINGS } from "@/lib/animations";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import Navbar from "@/components/layout/Navbar";
import SparkleOverlay from "@/components/SparkleOverlay";
import ProgressBar from "./ProgressBar";
import WizardNav from "./WizardNav";
import StepOccasion from "./steps/StepOccasion";
import StepAmount from "./steps/StepAmount";
import StepPersonalize from "./steps/StepPersonalize";
import StepPayment from "./steps/StepPayment";
import StepThanks from "./steps/StepThanks";

export interface WizardData {
  // Step 0
  occasion: string | null;
  occasionEmoji: string | null;
  occasionColor: string | null;
  // Step 1
  amount: number | null;
  // Step 2
  recipientName: string;
  message: string;
  // Step 3
  email: string;
  upsells: string[];
  // Step 4 (after payment)
  boksieId: string | null;
  boksieUrl: string | null;
  paid: boolean;
}

const TOTAL_STEPS = WIZARD_STEPS.length;

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function OrderWizard() {
  const { mobile } = useMediaQuery();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [data, setData] = useState<WizardData>({
    occasion: null,
    occasionEmoji: null,
    occasionColor: null,
    amount: null,
    recipientName: "",
    message: "",
    email: "",
    upsells: [],
    boksieId: null,
    boksieUrl: null,
    paid: false,
  });

  const stepsContainerRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Validation per step
  const canContinue = (() => {
    switch (step) {
      case 0: return data.occasion !== null;
      case 1: return data.amount !== null;
      case 2: return data.recipientName.trim().length >= 2;
      case 3: return isValidEmail(data.email);
      case 4: return true;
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
    if (!canContinue || isAnimating || step >= TOTAL_STEPS - 1) return;
    setDirection(1);
    animateStep(step, step + 1, 1);
  }, [step, canContinue, isAnimating, animateStep]);

  // Auto-advance (skips canContinue check — used after selection animations)
  const handleAutoNext = useCallback(() => {
    if (step >= TOTAL_STEPS - 1) return;
    setDirection(1);
    animateStep(step, step + 1, 1);
  }, [step, animateStep]);

  const handleBack = useCallback(() => {
    if (isAnimating || step <= 0) return;
    setDirection(-1);
    animateStep(step, step - 1, -1);
  }, [step, isAnimating, animateStep]);

  const handleGoToStep = useCallback((targetStep: number) => {
    if (isAnimating || targetStep === step) return;
    const dir = targetStep > step ? 1 : -1;
    setDirection(dir as 1 | -1);
    animateStep(step, targetStep, dir as 1 | -1);
  }, [step, isAnimating, animateStep]);

  // Mock payment: simulate, then go to step 4
  const handlePay = useCallback(() => {
    if (isAnimating) return;
    // Generate mock boksie data
    const mockId = Math.random().toString(36).substring(2, 8);
    setData((prev) => ({
      ...prev,
      boksieId: mockId,
      boksieUrl: `https://boksie.nl/cadeau/${mockId}`,
      paid: true,
    }));
    // Navigate to thanks step after brief delay
    setTimeout(() => {
      setDirection(1);
      animateStep(step, 4, 1);
    }, 100);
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

  // Calculate total with upsells
  const upsellTotal = data.upsells.reduce((sum, id) => {
    const opt = [
      { id: "kaartje", price: 2.95 },
      { id: "ballon", price: 4.95 },
      { id: "handgeschreven", price: 3.95 },
    ].find((o) => o.id === id);
    return sum + (opt?.price || 0);
  }, 0);
  const totalAmount = (data.amount || 0) + upsellTotal;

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
          maxWidth: step === 2 ? 800 : 680,
          width: "100%",
          margin: "0 auto",
          transition: "max-width 0.4s ease",
        }}
      >
        {/* Step 0: Occasion */}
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
          <StepOccasion
            selected={data.occasion}
            onSelect={(label, emoji, color) =>
              updateData({ occasion: label, occasionEmoji: emoji, occasionColor: color })
            }
            onAutoNext={handleAutoNext}
            mobile={mobile}
          />
        </div>

        {/* Step 1: Amount */}
        <div
          ref={(el) => { stepRefs.current[1] = el; }}
          style={{
            position: step === 1 ? "relative" : "absolute",
            top: step === 1 ? undefined : 0,
            left: step === 1 ? undefined : 0,
            right: step === 1 ? undefined : 0,
            width: "100%",
          }}
        >
          <StepAmount
            selected={data.amount}
            recipientName={data.recipientName}
            onSelect={(amount) => updateData({ amount })}
            mobile={mobile}
          />
        </div>

        {/* Step 2: Personalize */}
        <div
          ref={(el) => { stepRefs.current[2] = el; }}
          style={{
            position: step === 2 ? "relative" : "absolute",
            top: step === 2 ? undefined : 0,
            left: step === 2 ? undefined : 0,
            right: step === 2 ? undefined : 0,
            width: "100%",
          }}
        >
          <StepPersonalize
            recipientName={data.recipientName}
            message={data.message}
            occasion={data.occasion}
            occasionEmoji={data.occasionEmoji}
            occasionColor={data.occasionColor}
            amount={data.amount}
            onNameChange={(name) => updateData({ recipientName: name })}
            onMessageChange={(msg) => updateData({ message: msg })}
            mobile={mobile}
          />
        </div>

        {/* Step 3: Payment */}
        <div
          ref={(el) => { stepRefs.current[3] = el; }}
          style={{
            position: step === 3 ? "relative" : "absolute",
            top: step === 3 ? undefined : 0,
            left: step === 3 ? undefined : 0,
            right: step === 3 ? undefined : 0,
            width: "100%",
          }}
        >
          <StepPayment
            data={data}
            totalAmount={totalAmount}
            onUpdateData={updateData}
            onGoToStep={handleGoToStep}
            onPay={handlePay}
            mobile={mobile}
          />
        </div>

        {/* Step 4: Thanks */}
        <div
          ref={(el) => { stepRefs.current[4] = el; }}
          style={{
            position: step === 4 ? "relative" : "absolute",
            top: step === 4 ? undefined : 0,
            left: step === 4 ? undefined : 0,
            right: step === 4 ? undefined : 0,
            width: "100%",
          }}
        >
          <StepThanks
            data={data}
            mobile={mobile}
          />
        </div>
      </div>

      {/* Nav buttons — hidden on step 3 (payment has own button) and step 4 (thanks) */}
      {step < 3 && (
        <WizardNav
          currentStep={step}
          totalSteps={TOTAL_STEPS}
          canContinue={canContinue}
          isAnimating={isAnimating}
          mobile={mobile}
          amount={data.amount}
          onNext={handleNext}
          onBack={handleBack}
        />
      )}
    </div>
  );
}
