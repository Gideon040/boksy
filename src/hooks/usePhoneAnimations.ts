"use client";

import { useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";
import { PHONE_STATES_DESKTOP, PHONE_STATES_MOBILE } from "@/lib/constants";
import { DURATIONS, EASINGS } from "@/lib/animations";

interface UsePhoneAnimationsOptions {
  phoneRef: React.RefObject<HTMLDivElement | null>;
  perspectiveRef: React.RefObject<HTMLDivElement | null>;
  edgeRef: React.RefObject<HTMLDivElement | null>;
  activeSection: number;
  prevSection: number;
  mobile: boolean;
  onScreenSwitch: (screen: "bestel" | "wa" | "gift") => void;
}

export function usePhoneAnimations({
  phoneRef,
  perspectiveRef,
  edgeRef,
  activeSection,
  prevSection,
  mobile,
  onScreenSwitch,
}: UsePhoneAnimationsOptions) {
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const isAnimating = useRef(false);

  // Get correct states based on viewport
  const states = mobile ? PHONE_STATES_MOBILE : PHONE_STATES_DESKTOP;

  // Standard phone positioning (non-special transitions)
  const movePhoneToSection = useCallback(
    (section: number) => {
      const phone = phoneRef.current;
      if (!phone) return;
      const ps = states[Math.min(section, states.length - 1)];

      gsap.to(phone, {
        x: mobile ? 0 : `${ps.x}vw`,
        y: ps.y,
        scale: ps.scale,
        rotation: ps.rotate,
        opacity: ps.opacity,
        duration: DURATIONS.phoneMove,
        ease: EASINGS.phone,
        overwrite: true,
      });
    },
    [states, mobile, phoneRef]
  );

  // Card Flip: S1 → S2
  const playFlip = useCallback(
    (reverse = false) => {
      const phone = phoneRef.current;
      const perspective = perspectiveRef.current;
      const edge = edgeRef.current;
      if (!phone || !perspective) return;

      if (timelineRef.current) timelineRef.current.kill();
      isAnimating.current = true;

      // Enable 3D
      gsap.set(perspective, { perspective: 800 });
      gsap.set(phone, { transformStyle: "preserve-3d" });

      const s1 = states[1];
      const s2 = states[2];

      const tl = gsap.timeline({
        onComplete: () => {
          isAnimating.current = false;
          gsap.set(perspective, { perspective: "none" });
          gsap.set(phone, { transformStyle: "flat" });
          if (edge) gsap.set(edge, { display: "none" });
        },
      });

      if (!reverse) {
        // Forward: S1 → S2
        tl.set(phone, {
          x: mobile ? 0 : `${s1.x}vw`,
          y: s1.y,
          scale: s1.scale,
          rotation: s1.rotate,
          rotateY: 0,
        });
        if (edge) tl.set(edge, { display: "block" }, 0);
        tl.to(phone, {
          x: 0,
          rotateY: 80,
          scale: mobile ? 0.65 : 0.75,
          rotation: 0,
          duration: DURATIONS.flip * 0.4,
          ease: EASINGS.flipIn,
        });
        tl.add(() => onScreenSwitch("wa"));
        tl.to(phone, {
          x: mobile ? 0 : `${s2.x}vw`,
          y: s2.y,
          rotateY: 0,
          scale: s2.scale,
          rotation: s2.rotate,
          duration: DURATIONS.flip * 0.4,
          ease: EASINGS.flipOut,
        });
        if (edge) tl.set(edge, { display: "none" });
      } else {
        // Reverse: S2 → S1
        tl.set(phone, {
          x: mobile ? 0 : `${s2.x}vw`,
          y: s2.y,
          scale: s2.scale,
          rotation: s2.rotate,
          rotateY: 0,
        });
        if (edge) tl.set(edge, { display: "block" }, 0);
        tl.to(phone, {
          x: 0,
          rotateY: -80,
          scale: mobile ? 0.65 : 0.75,
          rotation: 0,
          duration: DURATIONS.flip * 0.4,
          ease: EASINGS.flipIn,
        });
        tl.add(() => onScreenSwitch("bestel"));
        tl.to(phone, {
          x: mobile ? 0 : `${s1.x}vw`,
          y: s1.y,
          rotateY: 0,
          scale: s1.scale,
          rotation: s1.rotate,
          duration: DURATIONS.flip * 0.4,
          ease: EASINGS.flipOut,
        });
        if (edge) tl.set(edge, { display: "none" });
      }

      timelineRef.current = tl;
    },
    [states, mobile, phoneRef, perspectiveRef, edgeRef, onScreenSwitch]
  );

  // Zoom Through: S2 → S3
  const playZoom = useCallback(
    (reverse = false) => {
      const phone = phoneRef.current;
      if (!phone) return;

      if (timelineRef.current) timelineRef.current.kill();
      isAnimating.current = true;

      const s2 = states[2];
      const s3 = states[3];

      const tl = gsap.timeline({
        onComplete: () => {
          isAnimating.current = false;
        },
      });

      if (!reverse) {
        // Forward: S2 → S3
        tl.set(phone, {
          x: mobile ? 0 : `${s2.x}vw`,
          y: s2.y,
          scale: s2.scale,
          rotation: s2.rotate,
          opacity: 1,
        });
        tl.to(phone, {
          x: 0,
          y: 0,
          scale: mobile ? 2.5 : 3,
          rotation: 0,
          opacity: 0,
          duration: DURATIONS.zoom * 0.45,
          ease: EASINGS.zoomIn,
        });
        tl.set(phone, {
          x: mobile ? 0 : `${s3.x * 0.5}vw`,
          y: mobile ? s3.y : 0,
          scale: mobile ? 1.0 : 1.3,
          rotation: mobile ? -1 : -2,
          opacity: 0.7,
        });
        tl.to(phone, {
          x: mobile ? 0 : `${s3.x}vw`,
          y: s3.y,
          scale: s3.scale,
          rotation: s3.rotate,
          opacity: 1,
          duration: DURATIONS.zoom * 0.35,
          ease: EASINGS.zoomOut,
        });
      } else {
        // Reverse: S3 → S2
        tl.set(phone, {
          x: mobile ? 0 : `${s3.x}vw`,
          y: s3.y,
          scale: s3.scale,
          rotation: s3.rotate,
          opacity: 1,
        });
        tl.to(phone, {
          x: 0,
          y: 0,
          scale: mobile ? 2.5 : 3,
          rotation: 0,
          opacity: 0,
          duration: DURATIONS.zoom * 0.45,
          ease: EASINGS.zoomIn,
        });
        tl.set(phone, {
          x: mobile ? 0 : `${s2.x * 0.5}vw`,
          y: mobile ? s2.y : 0,
          scale: mobile ? 1.0 : 1.3,
          rotation: mobile ? 1 : 2,
          opacity: 0.7,
        });
        tl.to(phone, {
          x: mobile ? 0 : `${s2.x}vw`,
          y: s2.y,
          scale: s2.scale,
          rotation: s2.rotate,
          opacity: 1,
          duration: DURATIONS.zoom * 0.35,
          ease: EASINGS.zoomOut,
        });
      }

      timelineRef.current = tl;
    },
    [states, mobile, phoneRef]
  );

  // Gravity Drop: S3 → S4
  const playDrop = useCallback(
    (reverse = false) => {
      const phone = phoneRef.current;
      if (!phone) return;

      if (timelineRef.current) timelineRef.current.kill();
      isAnimating.current = true;

      const s3 = states[3];
      const s4 = states[4];

      const tl = gsap.timeline({
        onComplete: () => {
          isAnimating.current = false;
        },
      });

      if (!reverse) {
        // Forward: S3 → S4
        tl.set(phone, {
          x: mobile ? 0 : `${s3.x}vw`,
          y: s3.y,
          scale: s3.scale,
          rotation: s3.rotate,
        });
        tl.add(() => onScreenSwitch("gift"));
        tl.to(phone, {
          x: mobile ? 0 : "-10vw",
          y: "110vh",
          scale: mobile ? 0.5 : 0.6,
          rotation: 12,
          duration: DURATIONS.drop * 0.25,
          ease: EASINGS.dropFall,
        });
        tl.set(phone, {
          x: 0,
          y: -20,
        });
        tl.to(phone, {
          y: s4.y,
          scale: s4.scale,
          rotation: s4.rotate,
          duration: DURATIONS.drop * 0.6,
          ease: EASINGS.dropBounce,
        });
      } else {
        // Reverse: S4 → S3
        tl.set(phone, {
          x: 0,
          y: s4.y,
          scale: s4.scale,
          rotation: s4.rotate,
        });
        tl.to(phone, {
          y: -20,
          scale: mobile ? 0.5 : 0.6,
          duration: 0.3,
          ease: "power2.in",
        });
        tl.add(() => onScreenSwitch("wa"));
        tl.set(phone, {
          x: mobile ? 0 : `${s3.x}vw`,
          y: "110vh",
          rotation: -12,
        });
        tl.to(phone, {
          y: s3.y,
          scale: s3.scale,
          rotation: s3.rotate,
          duration: DURATIONS.drop * 0.5,
          ease: "power2.out",
        });
      }

      timelineRef.current = tl;
    },
    [states, mobile, phoneRef, onScreenSwitch]
  );

  // React to section changes
  useEffect(() => {
    if (isAnimating.current) return;

    const key = `${prevSection}-${activeSection}`;

    switch (key) {
      case "1-2":
        playFlip(false);
        return;
      case "2-1":
        playFlip(true);
        return;
      case "2-3":
        playZoom(false);
        return;
      case "3-2":
        playZoom(true);
        return;
      case "3-4":
        playDrop(false);
        return;
      case "4-3":
        playDrop(true);
        return;
      default:
        // Standard transition
        movePhoneToSection(activeSection);

        // Update screen for non-special transitions
        if (activeSection <= 1) onScreenSwitch("bestel");
        else if (activeSection <= 3) onScreenSwitch("wa");
        else onScreenSwitch("gift");
    }
  }, [activeSection, prevSection, movePhoneToSection, playFlip, playZoom, playDrop, onScreenSwitch]);

  return { isAnimating: isAnimating.current };
}
