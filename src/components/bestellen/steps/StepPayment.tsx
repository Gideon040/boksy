"use client";

import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { COLORS, GRADIENTS } from "@/lib/constants";
import { WIZARD_EASINGS, WIZARD_DURATIONS } from "@/lib/animations";

interface StepPaymentProps {
  occasion: string | null;
  occasionEmoji: string | null;
  amount: number | null;
  recipientName: string;
  mobile: boolean;
}

type PaymentState = "idle" | "loading" | "success";

export default function StepPayment({
  occasion,
  occasionEmoji,
  amount,
  recipientName,
  mobile,
}: StepPaymentProps) {
  const contentRef = useRef<HTMLDivElement | null>(null);
  const successRef = useRef<HTMLDivElement | null>(null);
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

  const handlePay = () => {
    if (paymentState !== "idle") return;
    setPaymentState("loading");

    setTimeout(() => {
      setPaymentState("success");
      // Animate success screen in
      setTimeout(() => {
        if (successRef.current) {
          gsap.fromTo(
            successRef.current,
            { scale: 0.8, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(1.7)" }
          );
          // Animate the checkmark
          const check = successRef.current.querySelector(".success-check");
          if (check) {
            gsap.fromTo(
              check,
              { scale: 0, rotation: -180 },
              { scale: 1, rotation: 0, duration: 0.8, ease: "elastic.out(1, 0.5)", delay: 0.2 }
            );
          }
          // Stagger text elements
          const texts = successRef.current.querySelectorAll(".success-text");
          gsap.fromTo(
            texts,
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.1, duration: 0.5, ease: WIZARD_EASINGS.stepEnter, delay: 0.4 }
          );
        }
      }, 50);
    }, 1500);
  };

  if (paymentState === "success") {
    return (
      <div
        ref={successRef}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: mobile ? "40px 24px" : "60px 40px",
          textAlign: "center",
        }}
      >
        <div
          className="success-check"
          style={{
            width: 80,
            height: 80,
            borderRadius: "50%",
            background: GRADIENTS.goldBtn,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 24,
            boxShadow: `0 12px 40px rgba(227, 182, 3, 0.3)`,
          }}
        >
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <path d="M8 18L15 25L28 11" stroke={COLORS.dark} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2
          className="success-text"
          style={{
            fontFamily: "'Fredoka', sans-serif",
            fontSize: mobile ? 24 : 30,
            fontWeight: 800,
            color: "white",
            marginBottom: 8,
          }}
        >
          Je Boksie is klaar!
        </h2>
        <p
          className="success-text"
          style={{
            fontFamily: "'Nunito', sans-serif",
            fontSize: mobile ? 14 : 16,
            color: "rgba(255,255,255,0.6)",
            marginBottom: 32,
            lineHeight: 1.5,
          }}
        >
          {recipientName
            ? `Stuur de link naar ${recipientName} via WhatsApp`
            : "Stuur de link via WhatsApp"}
        </p>
        <button
          className="success-text"
          style={{
            background: "#25D366",
            color: "white",
            border: "none",
            borderRadius: 8,
            padding: mobile ? "14px 32px" : "16px 40px",
            fontSize: mobile ? 15 : 16,
            fontWeight: 800,
            cursor: "pointer",
            fontFamily: "'Nunito', sans-serif",
            boxShadow: "0 8px 30px rgba(37, 211, 102, 0.35)",
            display: "flex",
            alignItems: "center",
            gap: 8,
            transition: "transform 0.2s",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.05)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Deel via WhatsApp
        </button>
        <button
          className="success-text"
          style={{
            background: "none",
            border: "2px solid rgba(255,255,255,0.2)",
            borderRadius: 8,
            padding: mobile ? "10px 24px" : "12px 32px",
            fontSize: mobile ? 13 : 14,
            fontWeight: 700,
            color: "white",
            cursor: "pointer",
            fontFamily: "'Nunito', sans-serif",
            marginTop: 12,
            transition: "transform 0.2s",
          }}
          onClick={() => window.location.href = "/"}
        >
          Terug naar home
        </button>
      </div>
    );
  }

  return (
    <div ref={contentRef}>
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
        Bijna klaar!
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
        Controleer je Boksie en reken af
      </p>

      {/* Summary card */}
      <div
        style={{
          maxWidth: 400,
          margin: "0 auto 24px",
          background: COLORS.purpleMid,
          borderRadius: 20,
          padding: mobile ? "20px" : "24px",
          boxShadow: "0 4px 16px rgba(73, 28, 111, 0.4)",
          border: `1px solid rgba(227, 182, 3, 0.15)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: `rgba(255,255,255,0.1)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
            }}
          >
            {occasionEmoji || "🎁"}
          </div>
          <div>
            <div
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontSize: 15,
                fontWeight: 800,
                color: "white",
              }}
            >
              {occasion || "Cadeau"}
            </div>
            <div
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontSize: 13,
                color: "rgba(255,255,255,0.5)",
              }}
            >
              {recipientName ? `Voor ${recipientName}` : "Boksie cadeau"}
            </div>
          </div>
          <div
            style={{
              marginLeft: "auto",
              fontFamily: "'Fredoka', sans-serif",
              fontSize: 22,
              fontWeight: 800,
              color: COLORS.gold,
            }}
          >
            €{amount || 0}
          </div>
        </div>
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: 12,
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "'Nunito', sans-serif",
            fontSize: 13,
            color: "rgba(255,255,255,0.5)",
          }}
        >
          <span>Totaal incl. servicekosten</span>
          <span style={{ fontWeight: 800, color: COLORS.gold }}>€{amount || 0}</span>
        </div>
      </div>

      {/* Payment methods */}
      <div style={{ maxWidth: 400, margin: "0 auto 24px" }}>
        <div
          style={{
            fontFamily: "'Nunito', sans-serif",
            fontSize: 12,
            fontWeight: 700,
            color: "rgba(255,255,255,0.7)",
            marginBottom: 10,
            paddingLeft: 4,
          }}
        >
          Betaalmethode
        </div>

        {/* iDEAL - selected */}
        <div
          style={{
            background: `rgba(227, 182, 3, 0.08)`,
            borderRadius: 14,
            padding: "14px 16px",
            border: `2px solid ${COLORS.gold}`,
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 8,
            cursor: "pointer",
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              background: "white",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
              fontSize: 11,
              color: "#CC0066",
              fontFamily: "'Nunito', sans-serif",
              border: "1px solid #eee",
            }}
          >
            iDEAL
          </div>
          <span
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: 14,
              fontWeight: 700,
              color: "white",
            }}
          >
            iDEAL
          </span>
          <div
            style={{
              marginLeft: "auto",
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
              <path d="M2 6L5 9L10 3" stroke={COLORS.dark} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        {/* Other methods - disabled */}
        {[
          { name: "Apple Pay", label: "Binnenkort" },
          { name: "Creditcard", label: "Binnenkort" },
        ].map((method) => (
          <div
            key={method.name}
            style={{
              background: "rgba(255,255,255,0.03)",
              borderRadius: 14,
              padding: "14px 16px",
              border: "2px solid rgba(255,255,255,0.08)",
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 8,
              opacity: 0.5,
              cursor: "not-allowed",
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 8,
                background: "rgba(255,255,255,0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 14,
              }}
            >
              💳
            </div>
            <span
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontSize: 14,
                fontWeight: 700,
                color: "rgba(255,255,255,0.5)",
              }}
            >
              {method.name}
            </span>
            <span
              style={{
                marginLeft: "auto",
                fontFamily: "'Nunito', sans-serif",
                fontSize: 11,
                fontWeight: 700,
                color: "rgba(255,255,255,0.4)",
                background: "rgba(255,255,255,0.08)",
                borderRadius: 100,
                padding: "3px 10px",
              }}
            >
              {method.label}
            </span>
          </div>
        ))}
      </div>

      {/* Pay button */}
      <div style={{ maxWidth: 400, margin: "0 auto" }}>
        <button
          onClick={handlePay}
          disabled={paymentState === "loading"}
          className="cta-gold"
          style={{
            width: "100%",
            padding: mobile ? "16px" : "18px",
            fontSize: mobile ? 16 : 17,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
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
            `Afrekenen — €${amount || 0}`
          )}
        </button>
      </div>
    </div>
  );
}
