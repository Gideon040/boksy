"use client";

import { useState, useEffect, useRef } from "react";

const COLORS = {
  coral: "#FF6154",
  yellow: "#FFD23F",
  mint: "#3ECFA0",
  purple: "#7B61FF",
  blue: "#4DA1FF",
  pink: "#FF7EB3",
  dark: "#1A1035",
  cream: "#FFF9F0",
};

const OCCASIONS = [
  { emoji: "🎂", label: "Verjaardag", color: COLORS.coral, rotation: -4 },
  { emoji: "🙈", label: "Sorry!", color: COLORS.purple, rotation: 3 },
  { emoji: "🎓", label: "Geslaagd", color: COLORS.blue, rotation: -2 },
  { emoji: "❤️", label: "Valentijn", color: COLORS.pink, rotation: 5 },
  { emoji: "🙏", label: "Bedankt", color: COLORS.mint, rotation: -3 },
  { emoji: "🎄", label: "Kerst", color: COLORS.coral, rotation: 2 },
];

const CHAT_MESSAGES = [
  { from: "me", text: "Hey Eline!! 🎉" },
  { from: "me", text: "Ik ben je verjaardag helemaal vergeten 🙈" },
  { from: "me", text: "100x sorry!! Maar kijk..." },
  { from: "me", text: "🎁", link: true, linkTitle: "Boksie van Thomas", linkDesc: "Kies jouw cadeau t.w.v. €50" },
  { from: "them", text: "Hahaha geeft niet 😂" },
  { from: "them", text: "Omg wat leuk!! ❤️🎁" },
  { from: "them", text: "Ik ga shoppen! 🛍️" },
];

const STEPS = [
  { title: "Kies een gelegenheid", desc: "Verjaardag, bedankje, sorry — voor elk moment.", icon: "🎯" },
  { title: "Bepaal het bedrag", desc: "Vanaf €10. Jij kiest hoeveel.", icon: "💰" },
  { title: "Maak het persoonlijk", desc: "Naam, berichtje en thema. 30 sec klaar.", icon: "✨" },
  { title: "Reken af met iDEAL", desc: "Veilig betalen. Geen account nodig.", icon: "🔒" },
  { title: "Verstuur via WhatsApp", desc: "Deel de link. Zij kiezen zelf een cadeau.", icon: "📲" },
];

// Pre-computed sparkle positions (avoid Math.random in render)
const SPARKLES_SORRY = Array.from({length: 6}, (_, i) => ({
  left: `${15 + (i * 13) % 70}%`, top: `${10 + (i * 17) % 80}%`,
  size: 3 + (i % 3), opacity: 0.3 + (i % 4) * 0.1,
}));
const SPARKLES_CONGRATS = Array.from({length: 6}, (_, i) => ({
  left: `${20 + (i * 11) % 65}%`, top: `${15 + (i * 19) % 75}%`,
  size: 3 + ((i + 1) % 3), opacity: 0.3 + ((i + 2) % 4) * 0.1,
}));
const SPARKLES_BESTEL = Array.from({length: 5}, (_, i) => ({
  left: `${15 + (i * 14) % 70}%`, top: `${10 + (i * 18) % 80}%`,
  size: 3, opacity: 0.2 + (i % 3) * 0.15,
}));
const SPARKLES_HERO = Array.from({length: 8}, (_, i) => ({
  left: `${8 + (i * 12) % 84}%`, top: `${8 + (i * 13) % 84}%`,
  size: 2 + (i % 2), opacity: 0.15 + (i % 3) * 0.1,
}));

// ─── Mini phone for hero ───
function MiniPhone({ children, rotation, mobile, style }) {
  const w = mobile ? 140 : 220;
  const h = mobile ? 280 : 440;
  const r = mobile ? 22 : 32;
  return (
    <div style={{
      width: w, height: h, borderRadius: r, background: "#111", padding: 3,
      transform: `rotate(${rotation}deg)`,
      boxShadow: mobile ? "0 10px 20px rgba(0,0,0,0.25)" : "0 20px 50px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.06)",
      flexShrink: 0, position: "relative",
      ...style,
    }}>
      <div style={{
        position: "absolute", top: 3, left: "50%", transform: "translateX(-50%)",
        width: mobile ? 50 : 70, height: mobile ? 14 : 20,
        background: "#111", borderRadius: "0 0 12px 12px", zIndex: 10,
      }} />
      <div style={{
        width: "100%", height: "100%", borderRadius: r - 3, overflow: "hidden",
        background: "#0b141a", position: "relative",
      }}>{children}</div>
      <div style={{
        position: "absolute", bottom: 5, left: "50%", transform: "translateX(-50%)",
        width: mobile ? 50 : 70, height: 3, background: "rgba(255,255,255,0.15)", borderRadius: 2,
      }} />
    </div>
  );
}

// ─── Full phone for scroll sections ───
function Phone({ children, mobile }) {
  const w = mobile ? 200 : 260;
  const h = mobile ? 400 : 520;
  const r = mobile ? 28 : 36;
  return (
    <div style={{
      width: w, height: h, borderRadius: r, background: "#111", padding: 3,
      position: "relative", flexShrink: 0,
      boxShadow: mobile
        ? "0 10px 25px rgba(0,0,0,0.2)"
        : "0 30px 60px rgba(26,16,53,0.3), 0 0 0 1px rgba(255,255,255,0.08)",
    }}>
      <div style={{
        position: "absolute", top: 3, left: "50%", transform: "translateX(-50%)",
        width: mobile ? 60 : 80, height: mobile ? 18 : 24,
        background: "#111", borderRadius: "0 0 14px 14px", zIndex: 10,
      }} />
      <div style={{
        width: "100%", height: "100%", borderRadius: r - 3, overflow: "hidden",
        background: "#0b141a", position: "relative",
      }}>{children}</div>
      <div style={{
        position: "absolute", bottom: 6, left: "50%", transform: "translateX(-50%)",
        width: mobile ? 60 : 80, height: 3, background: "rgba(255,255,255,0.2)", borderRadius: 2,
      }} />
    </div>
  );
}

// ─── Sorry phone screen (left phone) ───
function SorryScreen({ mobile }) {
  const fs = mobile ? 0.7 : 1;
  return (
    <div style={{
      width: "100%", height: "100%",
      background: "linear-gradient(135deg, #7B61FF 0%, #5B3FCC 50%, #3D1F99 100%)",
      display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", padding: 16 * fs, position: "relative", overflow: "hidden",
    }}>
      {/* Sparkle effects */}
      {SPARKLES_SORRY.map((s, i) => (
        <div key={i} style={{
          position: "absolute", left: s.left, top: s.top,
          width: s.size, height: s.size,
          background: "white", borderRadius: "50%", opacity: s.opacity,
        }} />
      ))}
      <div style={{
        fontSize: 40 * fs, marginBottom: 8 * fs,
      }}>🙈</div>
      <div style={{
        color: "white", fontFamily: "'Bricolage Grotesque', sans-serif",
        fontSize: 28 * fs, fontWeight: 800, textAlign: "center", lineHeight: 1.1,
        textTransform: "uppercase", marginBottom: 6 * fs,
      }}>SORRY!</div>
      <div style={{
        color: "rgba(255,255,255,0.7)", fontSize: 11 * fs,
        textAlign: "center", marginBottom: 16 * fs,
      }}>Verjaardag vergeten?<br />Boksie doen!</div>
      <div style={{
        background: COLORS.yellow, color: COLORS.dark,
        padding: `${8 * fs}px ${20 * fs}px`, borderRadius: 100,
        fontWeight: 800, fontSize: 12 * fs,
        fontFamily: "'Bricolage Grotesque', sans-serif",
        textTransform: "uppercase",
      }}>Maak 'm persoonlijk</div>
    </div>
  );
}

// ─── Congrats phone screen (right phone) ───
function CongratsScreen({ mobile }) {
  const fs = mobile ? 0.7 : 1;
  return (
    <div style={{
      width: "100%", height: "100%",
      background: "linear-gradient(135deg, #FF6154 0%, #E8445A 50%, #CC2244 100%)",
      display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", padding: 16 * fs, position: "relative", overflow: "hidden",
    }}>
      {SPARKLES_CONGRATS.map((s, i) => (
        <div key={i} style={{
          position: "absolute", left: s.left, top: s.top,
          width: s.size, height: s.size,
          background: "white", borderRadius: "50%", opacity: s.opacity,
        }} />
      ))}
      <div style={{ fontSize: 40 * fs, marginBottom: 8 * fs }}>🎉</div>
      <div style={{
        color: "white", fontFamily: "'Bricolage Grotesque', sans-serif",
        fontSize: 24 * fs, fontWeight: 800, textAlign: "center", lineHeight: 1.1,
        textTransform: "uppercase", marginBottom: 6 * fs,
      }}>GEFELICI&shy;TEERD!</div>
      <div style={{
        color: "rgba(255,255,255,0.7)", fontSize: 11 * fs,
        textAlign: "center", marginBottom: 16 * fs,
      }}>Verras met een cadeau<br />dat altijd raak is</div>
      <div style={{
        background: COLORS.yellow, color: COLORS.dark,
        padding: `${8 * fs}px ${20 * fs}px`, borderRadius: 100,
        fontWeight: 800, fontSize: 12 * fs,
        fontFamily: "'Bricolage Grotesque', sans-serif",
        textTransform: "uppercase",
      }}>Stuur Boksie</div>
    </div>
  );
}

// ─── Bestel Screen (order flow) ───
function BestelScreen({ active, mobile }) {
  const fs = mobile ? 0.8 : 1;
  const amounts = ["€10", "€25", "€50", "€75"];
  return (
    <div style={{
      width: "100%", height: "100%", display: "flex", flexDirection: "column",
      background: "linear-gradient(135deg, #7B61FF 0%, #5B3FCC 50%, #3D1F99 100%)",
      position: "relative", overflow: "hidden",
    }}>
      {/* Sparkles */}
      {SPARKLES_BESTEL.map((s, i) => (
        <div key={i} style={{
          position: "absolute", left: s.left, top: s.top,
          width: s.size, height: s.size,
          background: "white", borderRadius: "50%", opacity: s.opacity,
        }} />
      ))}
      {/* Header */}
      <div style={{ padding: `${mobile ? 28 : 36}px ${14 * fs}px ${10 * fs}px`, textAlign: "center" }}>
        <div style={{
          fontFamily: "'Bricolage Grotesque', sans-serif",
          fontSize: 20 * fs, fontWeight: 800, color: "white", textTransform: "uppercase",
        }}>Kies jouw<br />Boksie</div>
      </div>
      {/* Occasion chips */}
      <div style={{ padding: `0 ${10 * fs}px`, display: "flex", flexDirection: "column", gap: 5 * fs }}>
        {["🎂 Verjaardag", "🙈 Sorry!", "🎓 Geslaagd", "❤️ Valentijn"].map((label, i) => (
          <div key={i} style={{
            background: i === 0 ? COLORS.yellow : "rgba(255,255,255,0.12)",
            color: i === 0 ? COLORS.dark : "white",
            padding: `${6 * fs}px ${12 * fs}px`, borderRadius: 8,
            fontSize: 11 * fs, fontWeight: 700,
            fontFamily: "'Bricolage Grotesque', sans-serif",
            textTransform: "uppercase",
            opacity: active ? 1 : 0,
            transform: active ? "translateX(0)" : `translateX(${i % 2 === 0 ? -20 : 20}px)`,
            transition: `all 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${0.2 + i * 0.1}s`,
            marginLeft: i % 2 === 0 ? 0 : "auto",
            marginRight: i % 2 === 0 ? "auto" : 0,
          }}>{label}</div>
        ))}
      </div>
      {/* Amount grid */}
      <div style={{ padding: `${10 * fs}px ${10 * fs}px`, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 5 * fs, marginTop: "auto" }}>
        {amounts.map((a, i) => (
          <div key={i} style={{
            background: i === 2 ? COLORS.yellow : "rgba(255,255,255,0.12)",
            color: i === 2 ? COLORS.dark : "white",
            padding: `${8 * fs}px`, borderRadius: 8, textAlign: "center",
            fontSize: 14 * fs, fontWeight: 800,
            fontFamily: "'Bricolage Grotesque', sans-serif",
            opacity: active ? 1 : 0,
            transform: active ? "scale(1)" : "scale(0.85)",
            transition: `all 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${0.4 + i * 0.08}s`,
          }}>{a}</div>
        ))}
      </div>
      {/* CTA */}
      <div style={{ padding: `${8 * fs}px ${10 * fs}px ${mobile ? 16 : 20}px`, marginTop: 4 * fs }}>
        <div style={{
          background: COLORS.yellow, color: COLORS.dark,
          padding: `${8 * fs}px`, borderRadius: 100, textAlign: "center",
          fontSize: 12 * fs, fontWeight: 800,
          fontFamily: "'Bricolage Grotesque', sans-serif",
          textTransform: "uppercase",
          opacity: active ? 1 : 0,
          transition: "opacity 0.5s 0.6s",
        }}>Afrekenen →</div>
      </div>
    </div>
  );
}

// ─── WhatsApp Screen ───
function WAScreen({ active, mobile }) {
  const [visibleCount, setVisibleCount] = useState(0);
  const timerRef = useRef(null);
  useEffect(() => {
    if (active && visibleCount < CHAT_MESSAGES.length) {
      timerRef.current = setTimeout(() => setVisibleCount(c => c + 1), visibleCount === 0 ? 400 : 500);
    }
    if (!active) { setVisibleCount(0); if (timerRef.current) clearTimeout(timerRef.current); }
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [active, visibleCount]);
  const fs = mobile ? 9 : 11;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#0b141a" }}>
      <div style={{ background: "#1f2c34", padding: `${mobile ? 26 : 32}px ${mobile ? 8 : 10}px 6px`, display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ color: "#00a884", fontSize: 12 }}>‹</span>
        <div style={{ width: mobile ? 22 : 28, height: mobile ? 22 : 28, borderRadius: 14, background: COLORS.coral, display: "flex", alignItems: "center", justifyContent: "center", fontSize: mobile ? 10 : 12, color: "white", fontWeight: 700 }}>E</div>
        <div>
          <div style={{ color: "white", fontSize: mobile ? 10 : 12, fontWeight: 500 }}>Eline 🎂</div>
          <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 8 }}>online</div>
        </div>
      </div>
      <div style={{ flex: 1, padding: `${mobile ? 6 : 10}px ${mobile ? 6 : 8}px`, display: "flex", flexDirection: "column", gap: 2, overflowY: "auto" }}>
        {CHAT_MESSAGES.map((msg, i) => (
          <div key={i} style={{
            alignSelf: msg.from === "me" ? "flex-end" : "flex-start",
            background: msg.from === "me" ? "#005c4b" : "#1f2c34",
            color: "white", padding: msg.link ? "4px 4px" : `4px ${mobile ? 7 : 9}px`,
            borderRadius: 7, maxWidth: "84%", fontSize: fs, lineHeight: 1.35,
            opacity: i < visibleCount ? 1 : 0,
            transform: i < visibleCount ? "translateY(0) scale(1)" : "translateY(12px) scale(0.9)",
            transition: "opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1), transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
          }}>
            {msg.link ? (
              <div style={{ background: "rgba(0,0,0,0.25)", borderRadius: 5, overflow: "hidden" }}>
                <div style={{ background: `linear-gradient(135deg, ${COLORS.coral}, ${COLORS.pink})`, padding: `${mobile ? 8 : 12}px ${mobile ? 8 : 10}px`, textAlign: "center" }}>
                  <div style={{ fontSize: mobile ? 18 : 24, marginBottom: 2 }}>🎁</div>
                  <div style={{ fontSize: mobile ? 9 : 11, fontWeight: 700, color: "white" }}>{msg.linkTitle}</div>
                </div>
                <div style={{ padding: "4px 8px" }}>
                  <div style={{ fontSize: mobile ? 8 : 10, color: COLORS.coral, fontWeight: 600 }}>boksie.nl</div>
                  <div style={{ fontSize: mobile ? 8 : 10, color: "rgba(255,255,255,0.5)", marginTop: 1 }}>{msg.linkDesc}</div>
                </div>
              </div>
            ) : msg.text}
            <div style={{ fontSize: 7, color: "rgba(255,255,255,0.3)", textAlign: "right", marginTop: 1 }}>
              {msg.from === "me" ? "09:42 ✓✓" : "09:43"}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Gift Screen ───
function GiftScreen({ active, mobile }) {
  const gifts = [
    { emoji: "🕯️", name: "Geurkaars set", price: "€24,95", cat: "Home" },
    { emoji: "🍫", name: "Tony's box", price: "€19,95", cat: "Food" },
    { emoji: "🧖‍♀️", name: "Wellness", price: "€34,95", cat: "Beauty" },
    { emoji: "📖", name: "Bestseller", price: "€22,50", cat: "Lezen" },
    { emoji: "🌸", name: "Bloemen", price: "€29,95", cat: "Bloemen" },
    { emoji: "☕", name: "Koffie pakket", price: "€27,50", cat: "Food" },
  ];
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: COLORS.cream }}>
      <div style={{ background: `linear-gradient(135deg, ${COLORS.coral}, ${COLORS.pink})`, padding: `${mobile ? 28 : 36}px ${mobile ? 10 : 14}px ${mobile ? 10 : 14}px`, textAlign: "center" }}>
        <div style={{ fontSize: mobile ? 8 : 10, color: "rgba(255,255,255,0.8)" }}>🎁 Boksie van Thomas</div>
        <div style={{ fontSize: mobile ? 13 : 16, color: "white", fontWeight: 800, marginTop: 2 }}>Happy Birthday Eline!</div>
        <div style={{ fontSize: mobile ? 9 : 11, color: "rgba(255,255,255,0.8)", marginTop: 2 }}>Kies een cadeau t.w.v. €50</div>
      </div>
      <div style={{ flex: 1, padding: mobile ? 5 : 8, display: "grid", gridTemplateColumns: "1fr 1fr", gap: mobile ? 4 : 6, alignContent: "start", overflowY: "auto" }}>
        {gifts.map((g, i) => (
          <div key={i} style={{
            background: "white", borderRadius: mobile ? 8 : 10, padding: mobile ? 7 : 10, textAlign: "center",
            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
            border: i === 2 ? `2px solid ${COLORS.coral}` : "2px solid transparent",
            opacity: active ? 1 : 0, transform: active ? "scale(1)" : "scale(0.85)",
            transition: `all 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${0.15 + i * 0.08}s`,
          }}>
            <div style={{ fontSize: mobile ? 18 : 24, marginBottom: 2 }}>{g.emoji}</div>
            <div style={{ fontSize: mobile ? 8 : 10, fontWeight: 700, color: COLORS.dark }}>{g.name}</div>
            <div style={{ fontSize: mobile ? 7 : 8, color: "#999", marginTop: 1 }}>{g.cat}</div>
            <div style={{ fontSize: mobile ? 8 : 10, color: COLORS.coral, fontWeight: 700, marginTop: 2 }}>{g.price}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Occasion Card ───
function OccasionCard({ occasion, index, visible, mobile }) {
  const w = mobile ? 100 : 130;
  const h = mobile ? 140 : 190;
  return (
    <div style={{
      width: w, height: h, borderRadius: mobile ? 12 : 16, background: occasion.color,
      padding: mobile ? 10 : 16, display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", position: "relative", overflow: "hidden", flexShrink: 0,
      transform: visible ? `rotate(${occasion.rotation}deg) translateY(0)` : `rotate(${occasion.rotation}deg) translateY(30px)`,
      opacity: visible ? 1 : 0,
      transition: `all 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.07}s`,
      boxShadow: `0 8px 24px ${occasion.color}44`,
    }}>
      <div style={{ position: "absolute", top: -15, right: -15, width: 40, height: 40, borderRadius: "50%", background: "rgba(255,255,255,0.15)" }} />
      <div style={{ fontSize: mobile ? 26 : 36, marginBottom: 6, position: "relative", zIndex: 1 }}>{occasion.emoji}</div>
      <div style={{ color: "white", fontSize: mobile ? 11 : 13, fontWeight: 800, textAlign: "center", position: "relative", zIndex: 1 }}>{occasion.label}</div>
      <div style={{ marginTop: mobile ? 6 : 10, background: "rgba(255,255,255,0.25)", borderRadius: 100, padding: mobile ? "3px 8px" : "4px 12px", fontSize: mobile ? 7 : 9, color: "white", fontWeight: 600, position: "relative", zIndex: 1 }}>Stuur Boksie</div>
    </div>
  );
}


// ─── Phone state tables (7 sections) ───
// S0: Hero (hidden), S1: Bestel (left), S2: WhatsApp (right), S3: How it works (left), S4: Gift (center), S5: Occasions (hidden), S6: CTA (hidden)
const PHONE_STATES_DESKTOP = [
  { x: 0,   y: 0,   scale: 0,    rotate: 0,  opacity: 0 },  // S0: Hidden
  { x: -38, y: 0,   scale: 0.88, rotate: -4, opacity: 1 },  // S1: Bestel — left
  { x: 38,  y: 0,   scale: 0.88, rotate: 4,  opacity: 1 },  // S2: WhatsApp — right
  { x: -38, y: 0,   scale: 0.88, rotate: -4, opacity: 1 },  // S3: How it works — left
  { x: 0,   y: 0,   scale: 1,    rotate: 0,  opacity: 1 },  // S4: Gift — center
  { x: 0,   y: -60, scale: 0.6,  rotate: 0,  opacity: 0 },  // S5: Occasions
  { x: 0,   y: -60, scale: 0.5,  rotate: 0,  opacity: 0 },  // S6: CTA
];

const PHONE_STATES_MOBILE = [
  { x: 0, y: 0,   scale: 0,    rotate: 0,  opacity: 0 },  // S0
  { x: 0, y: 80,  scale: 0.75, rotate: -2, opacity: 1 },  // S1: Bestel
  { x: 0, y: 80,  scale: 0.75, rotate: 2,  opacity: 1 },  // S2: WhatsApp
  { x: 0, y: 80,  scale: 0.75, rotate: -2, opacity: 1 },  // S3: How it works
  { x: 0, y: 60,  scale: 0.85, rotate: 0,  opacity: 1 },  // S4: Gift
  { x: 0, y: -40, scale: 0.5,  rotate: 0,  opacity: 0 },  // S5
  { x: 0, y: -40, scale: 0.5,  rotate: 0,  opacity: 0 },  // S6
];


// ============================================================
// MAIN
// ============================================================
export default function BoksieLanding() {
  const [vh, setVh] = useState(800);
  const [vw, setVw] = useState(1200);
  const [activeSection, setActiveSection] = useState(0);
  const [prevSection, setPrevSection] = useState(0);
  const [animClass, setAnimClass] = useState("");
  const [navSolid, setNavSolid] = useState(false);
  const containerRef = useRef(null);
  const animTimer = useRef(null);
  const rafRef = useRef(null);

  const mobile = vw < 768;
  const NUM_SECTIONS = 7;

  useEffect(() => {
    setVh(window.innerHeight);
    setVw(window.innerWidth);
    const c = containerRef.current;
    if (!c) return;
    const onScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const y = c.scrollTop;
        const next = Math.round(y / window.innerHeight);
        setNavSolid(y > 60);
        setActiveSection(prev => {
          if (next !== prev) setPrevSection(prev);
          return next;
        });
      });
    };
    const onResize = () => { setVh(window.innerHeight); setVw(window.innerWidth); };
    c.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      c.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Trigger special animations on specific forward transitions
  useEffect(() => {
    if (animTimer.current) clearTimeout(animTimer.current);
    const key = `${prevSection}-${activeSection}`;
    const m = mobile ? "m" : "d";
    let anim = "";
    let dur = 900;
    if (key === "1-2") { anim = `phoneFlip${m}`; dur = 1000; }
    if (key === "2-3") { anim = `phoneZoom${m}`; dur = 1100; }
    if (key === "3-4") { anim = `phoneDrop${m}`; dur = 1200; }
    if (anim) {
      setAnimClass(anim);
      animTimer.current = setTimeout(() => setAnimClass(""), dur);
    } else {
      setAnimClass("");
    }
  }, [activeSection, prevSection, mobile]);

  const states = mobile ? PHONE_STATES_MOBILE : PHONE_STATES_DESKTOP;
  const ps = states[Math.min(activeSection, states.length - 1)];

  // S0: hero, S1: bestel, S2: wa, S3: how, S4: gift, S5: occasions, S6: cta
  let activeScreen = "bestel";
  if (activeSection >= 2) activeScreen = "wa";
  if (activeSection >= 4) activeScreen = "gift";

  let bgColor = COLORS.cream;
  if (activeSection >= 6) bgColor = COLORS.dark;

  const glowColor = activeScreen === "wa" ? COLORS.mint : activeScreen === "bestel" ? COLORS.purple : COLORS.coral;

  return (
    <div ref={containerRef} style={{
      height: "100vh", overflow: "auto", background: bgColor,
      fontFamily: "'Nunito', sans-serif",
      transition: "background 0.8s ease",
      WebkitOverflowScrolling: "touch",
      scrollSnapType: "y mandatory",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Bricolage+Grotesque:wght@400;600;700;800&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { overflow: hidden; }
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        @keyframes pulse { 0%,100% { opacity:0.4; } 50% { opacity:1; } }
        .marquee-track { display: flex; animation: marquee 20s linear infinite; }
        .snap-section { height: 100vh; scroll-snap-align: start; scroll-snap-stop: always; }
        .section-text { transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1); }

        /* ── 3D CARD FLIP: S1→S2 (desktop) ── */
        @keyframes phoneFlipd {
          0%   { transform: translateX(-38vw) scale(0.88) rotateZ(-4deg) rotateY(0deg); }
          40%  { transform: translateX(0vw) scale(0.75) rotateZ(0deg) rotateY(80deg); }
          60%  { transform: translateX(0vw) scale(0.75) rotateZ(0deg) rotateY(-80deg); }
          100% { transform: translateX(38vw) scale(0.88) rotateZ(4deg) rotateY(0deg); }
        }
        @keyframes phoneFlipm {
          0%   { transform: translateY(80px) scale(0.75) rotateZ(-2deg) rotateY(0deg); }
          40%  { transform: translateY(80px) scale(0.65) rotateZ(0deg) rotateY(80deg); }
          60%  { transform: translateY(80px) scale(0.65) rotateZ(0deg) rotateY(-80deg); }
          100% { transform: translateY(80px) scale(0.75) rotateZ(2deg) rotateY(0deg); }
        }

        /* ── ZOOM THROUGH: S2→S3 (desktop) ── */
        @keyframes phoneZoomd {
          0%   { transform: translateX(38vw) scale(0.88) rotateZ(4deg); opacity: 1; }
          30%  { transform: translateX(0vw) scale(2.5) rotateZ(0deg); opacity: 0.5; }
          50%  { transform: translateX(0vw) scale(3) rotateZ(0deg); opacity: 0; }
          70%  { transform: translateX(0vw) scale(2.5) rotateZ(0deg); opacity: 0; }
          85%  { transform: translateX(-20vw) scale(1.3) rotateZ(-2deg); opacity: 0.7; }
          100% { transform: translateX(-38vw) scale(0.88) rotateZ(-4deg); opacity: 1; }
        }
        @keyframes phoneZoomm {
          0%   { transform: translateY(80px) scale(0.75) rotateZ(2deg); opacity: 1; }
          30%  { transform: translateY(0px) scale(2) rotateZ(0deg); opacity: 0.5; }
          50%  { transform: translateY(0px) scale(2.5) rotateZ(0deg); opacity: 0; }
          70%  { transform: translateY(0px) scale(2) rotateZ(0deg); opacity: 0; }
          85%  { transform: translateY(40px) scale(1) rotateZ(-1deg); opacity: 0.7; }
          100% { transform: translateY(80px) scale(0.75) rotateZ(-2deg); opacity: 1; }
        }

        /* ── GRAVITY DROP: S3→S4 (desktop) ── */
        @keyframes phoneDropd {
          0%   { transform: translateX(-38vw) translateY(0px) scale(0.88) rotateZ(-4deg); }
          25%  { transform: translateX(-10vw) translateY(110vh) scale(0.6) rotateZ(12deg); }
          55%  { transform: translateX(2vw) translateY(-15px) scale(1.05) rotateZ(-2deg); }
          72%  { transform: translateX(-1vw) translateY(6px) scale(0.98) rotateZ(0.5deg); }
          88%  { transform: translateX(0vw) translateY(-2px) scale(1.01) rotateZ(0deg); }
          100% { transform: translateX(0vw) translateY(0px) scale(1) rotateZ(0deg); }
        }
        @keyframes phoneDropm {
          0%   { transform: translateY(80px) scale(0.75) rotateZ(-2deg); }
          25%  { transform: translateY(110vh) scale(0.5) rotateZ(10deg); }
          55%  { transform: translateY(48px) scale(0.88) rotateZ(-1deg); }
          72%  { transform: translateY(65px) scale(0.84) rotateZ(0.3deg); }
          88%  { transform: translateY(58px) scale(0.86) rotateZ(0deg); }
          100% { transform: translateY(60px) scale(0.85) rotateZ(0deg); }
        }
        .cta-btn {
          background: linear-gradient(135deg, ${COLORS.coral}, ${COLORS.pink});
          color: white; border: none; border-radius: 100px;
          font-weight: 800; cursor: pointer; font-family: 'Nunito', sans-serif;
          box-shadow: 0 8px 30px rgba(255,97,84,0.35);
          transition: transform 0.2s, box-shadow 0.2s;
          -webkit-tap-highlight-color: transparent;
        }
        .cta-btn:hover { transform: scale(1.05); box-shadow: 0 12px 40px rgba(255,97,84,0.5); }
        .cta-btn:active { transform: scale(0.97); }
        .cta-yellow {
          background: ${COLORS.yellow}; color: ${COLORS.dark}; border: none; border-radius: 100px;
          font-weight: 800; cursor: pointer; font-family: "'Bricolage Grotesque', sans-serif";
          box-shadow: 0 8px 30px rgba(255,210,63,0.3);
          transition: transform 0.2s; text-transform: uppercase;
          -webkit-tap-highlight-color: transparent;
        }
        .cta-yellow:hover { transform: scale(1.05); }
        .cta-yellow:active { transform: scale(0.97); }
        .cta-btn-dark {
          background: white; color: ${COLORS.dark}; border: none; border-radius: 100px;
          font-weight: 800; cursor: pointer; font-family: 'Nunito', sans-serif;
          box-shadow: 0 8px 30px rgba(255,255,255,0.15);
          transition: transform 0.2s; -webkit-tap-highlight-color: transparent;
        }
        .cta-btn-dark:hover { transform: scale(1.05); }
        .cta-btn-dark:active { transform: scale(0.97); }
      `}</style>

      {/* ══════ NAV ══════ */}
      <div style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
        padding: mobile ? "10px 16px" : "12px 24px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        background: navSolid
          ? (activeSection >= 6 ? "rgba(26,16,53,0.95)" : activeSection === 0 ? "rgba(26,16,53,0.95)" : "rgba(255,249,240,0.96)")
          : "transparent",
        backdropFilter: !mobile && navSolid ? "blur(20px)" : "none",
        transition: "background 0.6s",
      }}>
        <div style={{
          fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 800,
          fontSize: mobile ? 20 : 24,
          color: activeSection === 0 || activeSection >= 6 ? "white" : COLORS.dark,
          display: "flex", alignItems: "center", gap: 6, transition: "color 0.6s",
        }}>
          <div style={{
            width: mobile ? 28 : 34, height: mobile ? 28 : 34, borderRadius: 8,
            background: `linear-gradient(135deg, ${COLORS.coral}, ${COLORS.pink})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: mobile ? 13 : 16, boxShadow: `0 4px 12px ${COLORS.coral}44`,
          }}>🎁</div>
          boksie
        </div>
        <button className="cta-yellow" style={{
          padding: mobile ? "7px 14px" : "8px 20px",
          fontSize: mobile ? 10 : 12, letterSpacing: 0.5,
        }}>
          {mobile ? "Stuur Boksie" : "Stuur een Boksie"}
        </button>
      </div>

      {/* ══════ TICKER ══════ */}
      <div style={{
        position: "fixed", top: mobile ? 48 : 56, left: 0, right: 0, zIndex: 190,
        background: COLORS.yellow, padding: mobile ? "4px 0" : "5px 0", overflow: "hidden",
        opacity: activeSection < 5 ? 1 : 0, transition: "opacity 0.6s",
      }}>
        <div className="marquee-track" style={{ whiteSpace: "nowrap" }}>
          {Array.from({ length: 4 }).map((_, k) => (
            <span key={k} style={{ color: COLORS.dark, fontSize: mobile ? 9 : 11, fontWeight: 800, marginRight: 30 }}>
              ✨ Digitaal cadeau in 10 sec &nbsp;&nbsp; 🎁 Vanaf €10 &nbsp;&nbsp; 📲 Via WhatsApp &nbsp;&nbsp; 💝 Zij kiezen zelf &nbsp;&nbsp; 🚀 Geen account nodig &nbsp;&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* ════════════════════════════════════════════════════════
          SECTION 0: HERO — Bold, Bioscoopbon-inspired
          Two phones flanking center text, dark purple bg
          ════════════════════════════════════════════════════════ */}
      <div className="snap-section" style={{
        background: `linear-gradient(135deg, ${COLORS.dark} 0%, #2D1B69 40%, #4A2599 100%)`,
        position: "relative", overflow: "hidden",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        {/* Ambient glow — radial gradients instead of blur for performance */}
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none",
          background: `
            radial-gradient(ellipse 50% 50% at 20% 20%, ${COLORS.purple}33 0%, transparent 70%),
            radial-gradient(ellipse 40% 40% at 80% 80%, ${COLORS.coral}25 0%, transparent 70%),
            radial-gradient(ellipse 30% 30% at 50% 50%, ${COLORS.pink}18 0%, transparent 70%)
          `,
        }} />

        {/* Sparkle dots */}
        {SPARKLES_HERO.map((s, i) => (
          <div key={i} style={{
            position: "absolute", left: s.left, top: s.top,
            width: s.size, height: s.size,
            background: "white", borderRadius: "50%", opacity: s.opacity,
          }} />
        ))}

        {mobile ? (
          /* ─── MOBILE HERO ─── */
          <div style={{
            display: "flex", flexDirection: "column", alignItems: "center",
            padding: "70px 20px 20px", textAlign: "center", width: "100%", height: "100%",
            justifyContent: "center", gap: 14, position: "relative",
          }}>
            {/* Center content */}
            <div style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontSize: 30, fontWeight: 800, color: "white",
              lineHeight: 1.05, textTransform: "uppercase",
            }}>
              Iemand<br />
              <span style={{ color: COLORS.yellow }}>verrassen?</span>
            </div>
            <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, maxWidth: 220 }}>
              Stuur een digitaal cadeau in 10 seconden. Zij kiezen zelf!
            </div>

            {/* CTAs */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8, width: "100%", maxWidth: 260, zIndex: 10 }}>
              <button className="cta-yellow" style={{ padding: "13px 28px", fontSize: 14, width: "100%" }}>
                Stuur een Boksie 🎁
              </button>
              <button onClick={() => containerRef.current?.scrollTo({ top: vh, behavior: "smooth" })}
                style={{
                  background: "rgba(255,255,255,0.1)", border: "2px solid rgba(255,255,255,0.2)",
                  borderRadius: 100, padding: "11px 24px", fontSize: 12, fontWeight: 700,
                  color: "white", cursor: "pointer", fontFamily: "'Nunito', sans-serif",
                  WebkitTapHighlightColor: "transparent", transition: "all 0.2s",
                }}>
                Bekijk hoe het werkt ↓
              </button>
            </div>
          </div>
        ) : (
          /* ─── DESKTOP HERO ─── */
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "center",
            width: "100%", height: "100%", position: "relative",
            padding: "80px 0 40px",
          }}>
            {/* Center text */}
            <div style={{ textAlign: "center", maxWidth: 480, zIndex: 5 }}>
              <div style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 800, color: "white",
                lineHeight: 1.05, textTransform: "uppercase", marginBottom: 14,
              }}>
                Iemand<br />
                <span style={{ color: COLORS.yellow }}>verrassen?</span><br />
                <span style={{ fontSize: "0.45em", fontWeight: 600, textTransform: "none", color: "rgba(255,255,255,0.6)" }}>
                  Boksie doen!
                </span>
              </div>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 16, marginBottom: 28, lineHeight: 1.5 }}>
                Stuur een digitaal cadeau in 10 seconden via WhatsApp. Zij kiezen zelf wat ze willen — jij scoort punten.
              </div>
              <div style={{ display: "flex", justifyContent: "center", gap: 14 }}>
                <button className="cta-yellow" style={{ padding: "15px 36px", fontSize: 16 }}>
                  Stuur een Boksie 🎁
                </button>
                <button onClick={() => containerRef.current?.scrollTo({ top: vh, behavior: "smooth" })}
                  style={{
                    background: "rgba(255,255,255,0.08)", border: "2px solid rgba(255,255,255,0.2)",
                    borderRadius: 100, padding: "13px 28px", fontSize: 14, fontWeight: 700,
                    color: "white", cursor: "pointer", fontFamily: "'Nunito', sans-serif",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={e => { e.target.style.background = "rgba(255,255,255,0.14)"; }}
                  onMouseLeave={e => { e.target.style.background = "rgba(255,255,255,0.08)"; }}
                >
                  Hoe werkt dit? ↓
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ════════════════════════════════════════════════════════
          FIXED MINI PHONES — fly from hero sides → merge at S1 phone position
          ════════════════════════════════════════════════════════ */}
      {(() => {
        // S1 phone target position (must match PHONE_STATES)
        const target = mobile
          ? { x: 0, y: 80, scale: 0.75, rotate: -2 }
          : { x: -38, y: 0, scale: 0.88, rotate: -4 };
        // Scale factor: mini phone → big phone size ratio
        const sizeRatio = mobile ? (200 / 200) : (260 / 220); // Phone width / MiniPhone width
        const mergeScale = target.scale * sizeRatio * 0.5;

        return (
          <div style={{
            position: "fixed", inset: 0, zIndex: activeSection <= 1 ? 60 : -1,
            display: "flex", alignItems: "center", justifyContent: "center",
            pointerEvents: "none", overflow: "hidden",
            opacity: activeSection <= 1 ? 1 : 0,
            transition: "opacity 0.4s",
          }}>
            {/* Left phone */}
            <div style={{
              position: "absolute",
              ...(activeSection === 0 ? {
                left: mobile ? -40 : -30,
                top: "50%",
                transform: "translateY(-50%) rotate(-6deg)",
              } : {
                left: "50%",
                top: "50%",
                transform: `translate(calc(-50% + ${target.x}vw), calc(-50% + ${target.y}px)) rotate(${target.rotate}deg) scale(${mergeScale})`,
              }),
              opacity: activeSection === 0 ? 1 : 0,
              transition: "all 0.9s cubic-bezier(0.16, 1, 0.3, 1)",
              zIndex: 2,
            }}>
              <MiniPhone rotation={0} mobile={mobile}>
                <SorryScreen mobile={mobile} />
              </MiniPhone>
            </div>
            {/* Right phone */}
            <div style={{
              position: "absolute",
              ...(activeSection === 0 ? {
                right: mobile ? -40 : -30,
                top: "50%",
                transform: "translateY(-50%) rotate(6deg)",
              } : {
                left: "50%",
                top: "50%",
                transform: `translate(calc(-50% + ${target.x}vw), calc(-50% + ${target.y}px)) rotate(${target.rotate}deg) scale(${mergeScale})`,
              }),
              opacity: activeSection === 0 ? 1 : 0,
              transition: "all 0.9s cubic-bezier(0.16, 1, 0.3, 1)",
              zIndex: 2,
            }}>
              <MiniPhone rotation={0} mobile={mobile}>
                <CongratsScreen mobile={mobile} />
              </MiniPhone>
            </div>
          </div>
        );
      })()}

      {/* ════════════════════════════════════════════════════════
          SECTIONS 1-6: Scroll-snap with fixed phone overlay
          ════════════════════════════════════════════════════════ */}
      {Array.from({ length: NUM_SECTIONS - 1 }).map((_, i) => (
        <div key={i + 1} className="snap-section" />
      ))}

      {/* ═══ FIXED PHONE + OVERLAYS for S1-S6 ═══ */}
      <div style={{
        position: "fixed", inset: 0, zIndex: activeSection === 0 ? -1 : 50,
        display: "flex", alignItems: "center", justifyContent: "center",
        pointerEvents: "none", overflow: "hidden",
        opacity: activeSection === 0 ? 0 : 1,
        transition: "opacity 0.6s",
      }}>
        {/* Phone — 3D only during flip */}
        <div style={{
          perspective: animClass.includes("Flip") ? 800 : "none",
          zIndex: 10,
        }}>
          <div style={{
            ...(animClass ? {
              animation: `${animClass} ${animClass.includes("Flip") ? "1s" : animClass.includes("Zoom") ? "1.1s" : "1.2s"} ease-in-out forwards`,
            } : {
              transform: `translateX(${ps.x}vw) translateY(${ps.y}px) scale(${ps.scale}) rotateZ(${ps.rotate}deg)`,
              transition: "transform 0.8s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
            }),
            opacity: animClass ? undefined : ps.opacity,
            willChange: "transform",
            transformStyle: animClass.includes("Flip") ? "preserve-3d" : "flat",
            position: "relative",
          }}>
            {/* Glow — no blur, radial gradient */}
            {!mobile && <div style={{
              position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)",
              width: 300, height: 300, borderRadius: "50%", pointerEvents: "none",
              background: `radial-gradient(circle, ${glowColor}30 0%, transparent 70%)`,
            }} />}
            {/* 3D edge — only rendered during flip */}
            {animClass.includes("Flip") && (
              <div style={{
                position: "absolute", top: 4, bottom: 4, left: "50%",
                width: mobile ? 12 : 16, marginLeft: mobile ? -6 : -8,
                background: "linear-gradient(to right, #222, #111, #222)",
                borderRadius: 2, transform: "rotateY(90deg)",
              }} />
            )}
            <div style={{ backfaceVisibility: animClass.includes("Flip") ? "hidden" : "visible" }}>
              <Phone mobile={mobile}>
                {(activeScreen === "bestel" || activeSection <= 2) && (
                  <div style={{ position: "absolute", inset: 0, opacity: activeScreen === "bestel" ? 1 : 0, transition: "opacity 0.5s" }}>
                    <BestelScreen active={activeSection === 1} mobile={mobile} />
                  </div>
                )}
                {(activeScreen === "wa" || (activeSection >= 1 && activeSection <= 4)) && (
                  <div style={{ position: "absolute", inset: 0, opacity: activeScreen === "wa" ? 1 : 0, transition: "opacity 0.5s" }}>
                    <WAScreen active={activeSection >= 2 && activeSection <= 3} mobile={mobile} />
                  </div>
                )}
                {(activeScreen === "gift" || activeSection >= 3) && (
                  <div style={{ position: "absolute", inset: 0, opacity: activeScreen === "gift" ? 1 : 0, transition: "opacity 0.5s" }}>
                    <GiftScreen active={activeSection === 4} mobile={mobile} />
                  </div>
                )}
              </Phone>
            </div>
          </div>
        </div>

        {/* S1: Bestel — phone left, text right */}
        {mobile ? (
          <div className="section-text" style={{
            position: "absolute", top: "8%", left: 0, right: 0,
            padding: "0 24px", paddingTop: 30, textAlign: "center",
            opacity: activeSection === 1 ? 1 : 0,
            transform: activeSection === 1 ? "translateY(0)" : "translateY(20px)",
            pointerEvents: "none",
          }}>
            <div style={{ display: "inline-block", background: `${COLORS.purple}22`, color: COLORS.purple, padding: "3px 10px", borderRadius: 6, fontSize: 10, fontWeight: 800, marginBottom: 6 }}>STAP 1</div>
            <div style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: 22, fontWeight: 800, color: COLORS.dark, lineHeight: 1.15, marginBottom: 6 }}>
              Stel je Boksie samen 🎁
            </div>
            <div style={{ fontSize: 13, color: "#777", lineHeight: 1.5 }}>
              Kies een gelegenheid, bepaal het bedrag en reken veilig af met iDEAL.
            </div>
          </div>
        ) : (
          <div className="section-text" style={{
            position: "absolute", right: 0, top: "50%",
            transform: activeSection === 1 ? "translateY(-50%) translateX(0)" : "translateY(-50%) translateX(60px)",
            width: "42%", padding: "0 50px 0 30px",
            opacity: activeSection === 1 ? 1 : 0, pointerEvents: "none",
          }}>
            <div style={{ display: "inline-block", background: `${COLORS.purple}22`, color: COLORS.purple, padding: "3px 10px", borderRadius: 6, fontSize: 11, fontWeight: 800, marginBottom: 10 }}>STAP 1</div>
            <div style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: "clamp(24px, 3vw, 38px)", fontWeight: 800, color: COLORS.dark, lineHeight: 1.15, marginBottom: 14 }}>
              Stel je Boksie<br />samen 🎁
            </div>
            <div style={{ fontSize: 15, color: "#777", lineHeight: 1.6, marginBottom: 16 }}>
              Kies een gelegenheid, bepaal het bedrag en voeg een persoonlijk berichtje toe. Reken veilig af met iDEAL — geen account nodig.
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {["🎯 Gelegenheid", "💰 Bedrag", "✨ Persoonlijk", "🔒 iDEAL"].map((t, i) => (
                <div key={i} style={{
                  background: `${COLORS.purple}12`, border: `1px solid ${COLORS.purple}25`,
                  borderRadius: 8, padding: "5px 10px", fontSize: 11, fontWeight: 600, color: COLORS.purple,
                }}>{t}</div>
              ))}
            </div>
          </div>
        )}

        {/* S2: WhatsApp — phone right, text left */}
        {mobile ? (
          <div className="section-text" style={{
            position: "absolute", top: "8%", left: 0, right: 0,
            padding: "0 24px", paddingTop: 30, textAlign: "center",
            opacity: activeSection === 2 ? 1 : 0,
            transform: activeSection === 2 ? "translateY(0)" : "translateY(20px)",
            pointerEvents: "none",
          }}>
            <div style={{ display: "inline-block", background: `${COLORS.mint}22`, color: COLORS.mint, padding: "3px 10px", borderRadius: 6, fontSize: 10, fontWeight: 800, marginBottom: 6 }}>STAP 2</div>
            <div style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: 22, fontWeight: 800, color: COLORS.dark, lineHeight: 1.15, marginBottom: 6 }}>
              Verstuur via WhatsApp 💬
            </div>
            <div style={{ fontSize: 13, color: "#777", lineHeight: 1.5 }}>
              Geen gedoe met adressen. Gewoon een link sturen en klaar.
            </div>
          </div>
        ) : (
          <div className="section-text" style={{
            position: "absolute", left: 0, top: "50%",
            transform: activeSection === 2 ? "translateY(-50%) translateX(0)" : "translateY(-50%) translateX(-60px)",
            width: "42%", padding: "0 30px 0 50px",
            opacity: activeSection === 2 ? 1 : 0, pointerEvents: "none",
          }}>
            <div style={{ display: "inline-block", background: `${COLORS.mint}22`, color: COLORS.mint, padding: "3px 10px", borderRadius: 6, fontSize: 11, fontWeight: 800, marginBottom: 10 }}>STAP 2</div>
            <div style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: "clamp(24px, 3vw, 38px)", fontWeight: 800, color: COLORS.dark, lineHeight: 1.15, marginBottom: 14 }}>
              Verstuur via<br />WhatsApp 💬
            </div>
            <div style={{ fontSize: 15, color: "#777", lineHeight: 1.6 }}>
              Geen gedoe met adressen of bezorging. Stuur gewoon een link — zij krijgen direct een persoonlijk bericht van jou.
            </div>
            <div style={{ marginTop: 16, display: "flex", gap: 8 }}>
              {["📲 WhatsApp", "💌 E-mail", "🔗 Link kopiëren"].map((t, i) => (
                <div key={i} style={{
                  background: i === 0 ? `${COLORS.mint}15` : "rgba(0,0,0,0.04)",
                  border: i === 0 ? `1px solid ${COLORS.mint}33` : "1px solid rgba(0,0,0,0.06)",
                  borderRadius: 8, padding: "6px 10px", fontSize: 11, fontWeight: 600,
                  color: i === 0 ? COLORS.mint : "#999",
                }}>{t}</div>
              ))}
            </div>
          </div>
        )}

        {/* S3: How it works — phone left, text right */}
        {mobile ? (
          <div className="section-text" style={{
            position: "absolute", top: "6%", left: 0, right: 0,
            padding: "0 20px", paddingTop: 28, textAlign: "left",
            opacity: activeSection === 3 ? 1 : 0,
            transform: activeSection === 3 ? "translateY(0)" : "translateY(20px)",
            pointerEvents: "none",
          }}>
            <div style={{ textAlign: "center", marginBottom: 10 }}>
              <div style={{ display: "inline-block", background: `${COLORS.purple}22`, color: COLORS.purple, padding: "3px 10px", borderRadius: 6, fontSize: 10, fontWeight: 800, marginBottom: 6 }}>ZO WERKT HET</div>
              <div style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: 20, fontWeight: 800, color: COLORS.dark, lineHeight: 1.15 }}>
                Simpeler dan bloemen 💐
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {STEPS.map((step, i) => (
                <div key={i} style={{
                  display: "flex", gap: 8, alignItems: "flex-start",
                  opacity: activeSection === 3 ? 1 : 0,
                  transform: activeSection === 3 ? "translateY(0)" : "translateY(12px)",
                  transition: `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${0.1 + i * 0.1}s`,
                  background: "rgba(255,255,255,0.6)", borderRadius: 10, padding: 8,
                }}>
                  <div style={{ width: 28, height: 28, borderRadius: 8, flexShrink: 0, background: [COLORS.coral, COLORS.yellow, COLORS.purple, COLORS.blue, COLORS.mint][i], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12 }}>{step.icon}</div>
                  <div>
                    <div style={{ fontWeight: 800, color: COLORS.dark, fontSize: 11 }}>{step.title}</div>
                    <div style={{ color: "#999", fontSize: 9, marginTop: 1, lineHeight: 1.3 }}>{step.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="section-text" style={{
            position: "absolute", right: 0, top: "50%",
            transform: activeSection === 3 ? "translateY(-50%) translateX(0)" : "translateY(-50%) translateX(60px)",
            width: "42%", padding: "0 50px 0 30px",
            opacity: activeSection === 3 ? 1 : 0, pointerEvents: "none",
          }}>
            <div style={{ display: "inline-block", background: `${COLORS.purple}22`, color: COLORS.purple, padding: "3px 10px", borderRadius: 6, fontSize: 11, fontWeight: 800, marginBottom: 10 }}>ZO WERKT HET</div>
            <div style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: "clamp(24px, 3vw, 38px)", fontWeight: 800, color: COLORS.dark, lineHeight: 1.15, marginBottom: 20 }}>
              Simpeler dan<br />bloemen bestellen 💐
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {STEPS.map((step, i) => (
                <div key={i} style={{
                  display: "flex", gap: 12, alignItems: "flex-start",
                  opacity: activeSection === 3 ? 1 : 0,
                  transform: activeSection === 3 ? "translateX(0)" : "translateX(25px)",
                  transition: `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${0.1 + i * 0.1}s`,
                }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, flexShrink: 0, background: [COLORS.coral, COLORS.yellow, COLORS.purple, COLORS.blue, COLORS.mint][i], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, boxShadow: `0 4px 12px ${[COLORS.coral, COLORS.yellow, COLORS.purple, COLORS.blue, COLORS.mint][i]}33` }}>{step.icon}</div>
                  <div>
                    <div style={{ fontWeight: 800, color: COLORS.dark, fontSize: 14 }}>{step.title}</div>
                    <div style={{ color: "#999", fontSize: 12, marginTop: 2 }}>{step.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* S4: Gift select — phone center, text top */}
        <div className="section-text" style={{
          position: "absolute", top: mobile ? "6%" : "6%", width: "100%", textAlign: "center",
          opacity: activeSection === 4 ? 1 : 0,
          transform: activeSection === 4 ? "translateY(0)" : "translateY(20px)",
          pointerEvents: "none", padding: mobile ? "0 16px" : "0 20px", paddingTop: mobile ? 26 : 40,
        }}>
          <div style={{ display: "inline-block", background: `${COLORS.coral}22`, color: COLORS.coral, padding: "3px 10px", borderRadius: 6, fontSize: mobile ? 10 : 11, fontWeight: 800, marginBottom: 6 }}>STAP 3 — VOOR DE ONTVANGER</div>
          <div style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: mobile ? 22 : "clamp(24px, 3.5vw, 40px)", fontWeight: 800, color: COLORS.dark, lineHeight: 1.15 }}>
            Zij kiezen zelf 🛍️
          </div>
          <div style={{ fontSize: mobile ? 12 : 14, color: "#888", maxWidth: mobile ? 260 : 380, margin: "6px auto 0" }}>
            Uit een curated selectie met de leukste merken. Altijd raak.
          </div>
        </div>

        {/* S5: Occasions */}
        <div className="section-text" style={{
          position: "absolute", top: "50%", width: "100%",
          transform: activeSection === 5 ? "translateY(-50%)" : "translateY(calc(-50% + 40px))",
          opacity: activeSection === 5 ? 1 : 0,
          pointerEvents: "none", textAlign: "center", padding: mobile ? "0 10px" : 0,
        }}>
          <div style={{ display: "inline-block", background: `${COLORS.yellow}22`, color: COLORS.yellow, padding: "3px 10px", borderRadius: 6, fontSize: mobile ? 10 : 11, fontWeight: 800, marginBottom: 8 }}>VOOR ELKE GELEGENHEID</div>
          <div style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: mobile ? 24 : "clamp(26px, 4vw, 44px)", fontWeight: 800, color: COLORS.dark, lineHeight: 1.15, marginBottom: mobile ? 18 : 30 }}>
            Een Boksie voor<br /><span style={{ color: COLORS.coral }}>elk moment</span> ✨
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: mobile ? 8 : 14, flexWrap: "wrap", padding: mobile ? "0 4px" : "0 20px" }}>
            {OCCASIONS.map((occ, i) => (
              <OccasionCard key={i} occasion={occ} index={i} visible={activeSection === 5} mobile={mobile} />
            ))}
          </div>
        </div>

        {/* S6: Final CTA */}
        <div className="section-text" style={{
          position: "absolute", top: "50%", width: "100%", textAlign: "center",
          transform: activeSection === 6 ? "translateY(-50%)" : "translateY(calc(-50% + 40px))",
          opacity: activeSection === 6 ? 1 : 0,
          pointerEvents: activeSection === 6 ? "auto" : "none",
          padding: mobile ? "0 20px" : "0 20px",
        }}>
          <div style={{ fontSize: mobile ? 40 : 50, marginBottom: mobile ? 10 : 16 }}>🎁</div>
          <div style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: mobile ? 30 : "clamp(30px, 5vw, 54px)", fontWeight: 800, color: "white", lineHeight: 1.1, marginBottom: mobile ? 10 : 14 }}>
            Nooit meer<br />
            <span style={{ background: `linear-gradient(135deg, ${COLORS.coral}, ${COLORS.yellow})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>awkward.</span>
          </div>
          <div style={{ fontSize: mobile ? 14 : 16, color: "rgba(255,255,255,0.5)", maxWidth: mobile ? 300 : 420, margin: `0 auto ${mobile ? 20 : 28}px` }}>
            Verjaardag vergeten? Bedankje sturen? Gewoon omdat het kan? Boksie regelt het in seconden.
          </div>
          <button className="cta-yellow" style={{ padding: mobile ? "14px 32px" : "16px 40px", fontSize: mobile ? 15 : 17 }}>
            Stuur een Boksie 🎁
          </button>
          <div style={{ marginTop: mobile ? 10 : 14, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: mobile ? 8 : 16, fontSize: mobile ? 11 : 12, color: "rgba(255,255,255,0.35)" }}>
            <span>Vanaf €10</span><span>·</span><span>Geen account nodig</span><span>·</span><span>Gratis verzenden</span>
          </div>
        </div>
      </div>

      {/* ══════ SCROLL DOTS ══════ */}
      <div style={{
        position: "fixed", right: mobile ? 8 : 16,
        top: "50%", transform: "translateY(-50%)",
        display: "flex", flexDirection: "column", gap: mobile ? 4 : 6, zIndex: 200,
        opacity: activeSection >= 6 ? 0 : mobile ? 0.4 : 0.5,
        transition: "opacity 0.6s",
      }}>
        {Array.from({ length: NUM_SECTIONS }).map((_, i) => (
          <div key={i} style={{
            width: mobile ? 4 : 6,
            height: activeSection === i ? (mobile ? 14 : 20) : (mobile ? 4 : 6),
            borderRadius: 3,
            background: activeSection === 0 || activeSection >= 6
              ? (activeSection === i ? COLORS.yellow : "rgba(255,255,255,0.2)")
              : (activeSection === i ? COLORS.coral : "#ddd"),
            transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
            cursor: "pointer", pointerEvents: "auto",
          }}
          onClick={() => containerRef.current?.scrollTo({ top: vh * i, behavior: "smooth" })}
          />
        ))}
      </div>
    </div>
  );
}
