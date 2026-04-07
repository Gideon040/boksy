"use client";

import { useRef, useEffect, useCallback, useState } from "react";
import { gsap } from "gsap";
import { THEMES, COLORS, GRADIENTS } from "@/lib/constants";
import { WIZARD_EASINGS } from "@/lib/animations";

interface StepOccasionProps {
  selected: string | null;
  onSelect: (label: string, emoji: string, color: string) => void;
  onAutoNext: () => void;
  mobile: boolean;
}

// Particles per theme
const THEME_PARTICLES: Record<string, string[]> = {
  verjaardag: ["🎂", "🎉", "🥳", "🎈", "🎁", "✨", "🎊"],
  sorry:     ["🙈", "💐", "🥺", "💜", "🫶", "💕"],
  geslaagd:  ["🎓", "🏆", "⭐", "💪", "🎉", "✨", "📚"],
  valentijn: ["❤️", "💕", "💘", "💗", "💖", "💝", "♥️", "💓", "💞", "🫶"],
  bedankt:   ["🙏", "💛", "⭐", "✨", "💐", "🌟", "💫"],
  kerst:     ["🎄", "🎅", "⭐", "❄️", "🎁", "✨", "🔔"],
};

export default function StepOccasion({ selected, onSelect, onAutoNext, mobile }: StepOccasionProps) {
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const cards = cardsRef.current.filter(Boolean);
    gsap.fromTo(
      cards,
      { y: 30, scale: 0.85, opacity: 0 },
      {
        y: 0,
        scale: 1,
        opacity: 1,
        stagger: 0.05,
        duration: 0.5,
        ease: WIZARD_EASINGS.stepEnter,
        delay: 0.15,
      }
    );
  }, []);

  const playExplosion = useCallback((card: HTMLDivElement, theme: typeof THEMES[number]) => {
    const container = containerRef.current;
    if (!container || isAnimating) return;
    setIsAnimating(true);

    const containerRect = container.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();

    // We want center of the VIEWPORT (not just the container)
    const vpCenterX = window.innerWidth / 2;
    const vpCenterY = window.innerHeight / 2;

    // Card center in viewport coords
    const cardVpCenterX = cardRect.left + cardRect.width / 2;
    const cardVpCenterY = cardRect.top + cardRect.height / 2;

    // Delta to move the card to viewport center
    const dx = vpCenterX - cardVpCenterX;
    const dy = vpCenterY - cardVpCenterY;

    // --- Fullscreen overlay (fixed, covers everything) ---
    const overlay = document.createElement("div");
    overlay.style.position = "fixed";
    overlay.style.inset = "0";
    overlay.style.background = GRADIENTS.purpleOnly;
    overlay.style.zIndex = "9998";
    overlay.style.pointerEvents = "none";
    document.body.appendChild(overlay);
    gsap.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.inOut" });

    // --- Particle container (fixed, fullscreen, above overlay) ---
    const particleLayer = document.createElement("div");
    particleLayer.style.position = "fixed";
    particleLayer.style.inset = "0";
    particleLayer.style.zIndex = "10000";
    particleLayer.style.pointerEvents = "none";
    particleLayer.style.overflow = "hidden";
    document.body.appendChild(particleLayer);

    // Bring card above everything
    const originalZIndex = card.style.zIndex;
    const originalPosition = card.style.position;
    card.style.zIndex = "9999";
    card.style.position = "relative";

    const tl = gsap.timeline();

    // 1. Fade out other cards
    const otherCards = cardsRef.current.filter((c) => c && c !== card);
    tl.to(otherCards, { opacity: 0, scale: 0.92, duration: 0.4, ease: "power2.inOut", stagger: 0.02 }, 0);

    // 2. Card glides to screen center
    tl.to(card, {
      x: dx,
      y: dy,
      scale: mobile ? 1.5 : 1.7,
      duration: 0.6,
      ease: "power2.inOut",
    }, 0);

    // 3. Wobble
    tl.to(card, { rotation: -3, duration: 0.07, ease: "power1.inOut" })
      .to(card, { rotation: 3, duration: 0.07, ease: "power1.inOut" })
      .to(card, { rotation: -2, duration: 0.06, ease: "power1.inOut" })
      .to(card, { rotation: 2, duration: 0.06, ease: "power1.inOut" })
      .to(card, { rotation: 0, duration: 0.05, ease: "power1.inOut" });

    // 4. Create fullscreen splash with theme color + emoji (appears behind card)
    const splash = document.createElement("div");
    splash.style.position = "fixed";
    splash.style.inset = "0";
    splash.style.zIndex = "9999";
    splash.style.pointerEvents = "none";
    splash.style.display = "flex";
    splash.style.flexDirection = "column";
    splash.style.alignItems = "center";
    splash.style.justifyContent = "center";
    splash.style.background = `linear-gradient(135deg, ${theme.color}cc 0%, ${COLORS.purpleDeep} 100%)`;
    splash.style.opacity = "0";
    splash.innerHTML = `
      <div class="splash-emoji" style="font-size:${mobile ? 80 : 120}px;line-height:1;margin-bottom:16px">${theme.emoji}</div>
      <div class="splash-label" style="font-family:'Fredoka',sans-serif;font-size:${mobile ? 32 : 44}px;font-weight:800;color:white;text-transform:uppercase;opacity:0">${theme.label}</div>
      <div class="splash-sub" style="font-family:'Nunito',sans-serif;font-size:${mobile ? 14 : 16}px;color:rgba(255,255,255,0.6);margin-top:8px;opacity:0">${theme.sub}</div>
    `;
    document.body.appendChild(splash);

    // 5. Card pops — splash takes over fullscreen
    tl.to(card, { scale: mobile ? 2.5 : 3.0, opacity: 0, duration: 0.35, ease: "power3.out" });
    tl.to(splash, { opacity: 1, duration: 0.3, ease: "power2.out" }, "<");

    // 6. Animate splash content in
    tl.fromTo(splash.querySelector(".splash-emoji")!,
      { scale: 0.3, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.4)" },
      "<+0.1"
    );
    tl.to(splash.querySelector(".splash-label")!, { opacity: 1, duration: 0.3 }, "<+0.2");
    tl.to(splash.querySelector(".splash-sub")!, { opacity: 1, duration: 0.3 }, "<+0.1");

    // 7. Particles burst from the emoji
    tl.call(() => {
      const particles = THEME_PARTICLES[theme.id] || THEME_PARTICLES["verjaardag"];
      const count = mobile ? 24 : 36;
      const els: HTMLDivElement[] = [];

      for (let i = 0; i < count; i++) {
        const el = document.createElement("div");
        const emoji = particles[Math.floor(Math.random() * particles.length)];
        el.textContent = emoji;
        el.style.position = "absolute";
        el.style.left = "50%";
        el.style.top = mobile ? "42%" : "45%";
        el.style.fontSize = `${mobile ? 18 + Math.random() * 18 : 24 + Math.random() * 24}px`;
        el.style.pointerEvents = "none";
        el.style.transform = "translate(-50%, -50%)";
        particleLayer.appendChild(el);
        els.push(el);
      }

      gsap.fromTo(
        els,
        { scale: 0, opacity: 1 },
        {
          x: () => (Math.random() - 0.5) * (mobile ? 350 : 600),
          y: () => (Math.random() - 0.5) * (mobile ? 500 : 600),
          scale: () => 0.4 + Math.random() * 1.3,
          rotation: () => (Math.random() - 0.5) * 500,
          opacity: 0,
          duration: 1.8,
          ease: "expo.out",
          stagger: 0.02,
          onComplete: () => els.forEach((el) => el.remove()),
        }
      );
    }, [], "-=0.3");

    // 8. Hold the splash visible, then select and advance
    tl.call(() => {
      onSelect(theme.label, theme.emoji, theme.color);

      // Reset card (hidden behind splash)
      card.style.zIndex = originalZIndex;
      card.style.position = originalPosition;
      gsap.set(card, { x: 0, y: 0, scale: 1, rotation: 0, opacity: 1 });
      cardsRef.current.filter(Boolean).forEach((c) => {
        gsap.set(c!, { opacity: 1, scale: 1 });
      });
    }, [], "+=0.6");

    // 9. Fade out splash and advance
    tl.to(splash, {
      opacity: 0,
      duration: 0.5,
      ease: "power2.inOut",
      onComplete: () => splash.remove(),
    }, "+=0.2");

    tl.call(() => {
      overlay.remove();
      particleLayer.remove();
      setIsAnimating(false);
      onAutoNext();
    });

  }, [mobile, isAnimating, onSelect, onAutoNext]);

  const handleSelect = (theme: typeof THEMES[number], index: number) => {
    if (isAnimating) return;
    const card = cardsRef.current[index];
    if (card) {
      playExplosion(card, theme);
    }
  };

  return (
    <div ref={containerRef} style={{ position: "relative", overflow: "visible", minHeight: mobile ? 400 : 440 }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: mobile ? 20 : 28 }}>
        <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, color: "white", textTransform: "uppercase" }}>
          <span style={{ display: "block", fontSize: mobile ? 32 : 48, lineHeight: 1 }}>KIES</span>
          <span style={{ display: "block", fontSize: mobile ? 16 : 22, fontWeight: 600, marginTop: 2, color: "rgba(255,255,255,0.6)" }}>JOUW BOKSY</span>
        </div>
      </div>

      {/* Theme cards grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: mobile ? "1fr 1fr" : "1fr 1fr 1fr",
          gap: mobile ? 12 : 16,
          maxWidth: 540,
          margin: "0 auto",
        }}
      >
        {THEMES.map((theme, i) => {
          const isSelected = selected === theme.label;
          return (
            <div
              key={theme.id}
              ref={(el) => { cardsRef.current[i] = el; }}
              onClick={() => handleSelect(theme, i)}
              style={{
                background: isSelected
                  ? `linear-gradient(135deg, ${theme.color}33, ${theme.color}18)`
                  : "rgba(255,255,255,0.06)",
                borderRadius: 18,
                padding: mobile ? "22px 12px 18px" : "28px 16px 22px",
                cursor: isAnimating ? "default" : "pointer",
                textAlign: "center",
                border: isSelected ? `2px solid ${COLORS.gold}` : "2px solid rgba(255,255,255,0.08)",
                boxShadow: isSelected
                  ? `0 8px 28px ${theme.color}40, 0 0 0 1px ${COLORS.gold}44`
                  : "0 2px 8px rgba(0,0,0,0.1)",
                transition: "background 0.25s, border-color 0.25s, box-shadow 0.25s",
                position: "relative",
                overflow: "visible",
              }}
            >
              {/* Checkmark */}
              {isSelected && !isAnimating && (
                <div
                  style={{
                    position: "absolute",
                    top: 8,
                    right: 8,
                    width: 22,
                    height: 22,
                    borderRadius: "50%",
                    background: COLORS.gold,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6L5 9L10 3" stroke={COLORS.dark} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )}
              {/* Emoji */}
              <div style={{ fontSize: mobile ? 40 : 52, marginBottom: 8, lineHeight: 1 }}>
                {theme.emoji}
              </div>
              {/* Label */}
              <div
                style={{
                  fontFamily: "'Fredoka', sans-serif",
                  fontSize: mobile ? 15 : 17,
                  fontWeight: 700,
                  color: "white",
                  marginBottom: 3,
                }}
              >
                {theme.label}
              </div>
              {/* Subtekst */}
              <div
                style={{
                  fontFamily: "'Nunito', sans-serif",
                  fontSize: mobile ? 11 : 12,
                  fontWeight: 600,
                  color: "rgba(255,255,255,0.4)",
                }}
              >
                {theme.sub}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
