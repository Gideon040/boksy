"use client";

import { COLORS, GRADIENTS } from "@/lib/constants";

const GIFTS = [
  {
    name: "Geurkaars set",
    price: "€24,95",
    cat: "Home",
    img: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=200&h=150&fit=crop&crop=center",
  },
  {
    name: "Tony's box",
    price: "€19,95",
    cat: "Food",
    img: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=200&h=150&fit=crop&crop=center",
  },
  {
    name: "Wellness pakket",
    price: "€34,95",
    cat: "Beauty",
    img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=200&h=150&fit=crop&crop=center",
  },
  {
    name: "Bestseller boek",
    price: "€22,50",
    cat: "Lezen",
    img: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=200&h=150&fit=crop&crop=center",
  },
  {
    name: "Bloemen boeket",
    price: "€29,95",
    cat: "Bloemen",
    img: "https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=200&h=150&fit=crop&crop=center",
  },
  {
    name: "Koffie pakket",
    price: "€27,50",
    cat: "Food",
    img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=200&h=150&fit=crop&crop=center",
  },
];

interface GiftScreenProps {
  active: boolean;
  mobile?: boolean;
}

export default function GiftScreen({ active, mobile = false }: GiftScreenProps) {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: GRADIENTS.purpleOnly }}>
      {/* Header */}
      <div
        style={{
          padding: `${mobile ? 28 : 36}px ${mobile ? 8 : 12}px ${mobile ? 8 : 12}px`,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: mobile ? 7 : 8, color: "rgba(255,255,255,0.6)", textTransform: "uppercase", fontWeight: 700, letterSpacing: 0.5 }}>
          OM DEZE WELGEMEENDE SPIJTBETUIGING
        </div>
        <div style={{ fontSize: mobile ? 7 : 8, color: "rgba(255,255,255,0.6)", textTransform: "uppercase", fontWeight: 700, marginBottom: 6 }}>
          EXTRA BIJZONDER TE MAKEN...
        </div>
        <div
          style={{
            background: GRADIENTS.goldBtn,
            color: COLORS.dark,
            padding: `${mobile ? 5 : 6}px ${mobile ? 14 : 18}px`,
            borderRadius: 6,
            fontWeight: 700,
            fontSize: mobile ? 10 : 12,
            fontFamily: "'Fredoka', sans-serif",
            textTransform: "uppercase",
            display: "inline-block",
            boxShadow: "0 2px 8px rgba(227, 182, 3, 0.3)",
          }}
        >
          NAAR DE SHOP
        </div>
      </div>
      {/* Gift grid */}
      <div
        style={{
          flex: 1,
          padding: mobile ? 5 : 8,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: mobile ? 4 : 6,
          alignContent: "start",
          overflowY: "auto",
        }}
      >
        {GIFTS.map((g, i) => (
          <div
            key={i}
            style={{
              background: "white",
              borderRadius: mobile ? 8 : 10,
              overflow: "hidden",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              border: i === 2 ? `2px solid ${COLORS.gold}` : "2px solid transparent",
              opacity: active ? 1 : 0,
              transform: active ? "scale(1)" : "scale(0.85)",
              transition: `all 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${0.15 + i * 0.08}s`,
              position: "relative",
            }}
          >
            {/* Product image */}
            <img
              src={g.img}
              alt={g.name}
              style={{
                width: "100%",
                height: mobile ? 40 : 52,
                objectFit: "cover",
                display: "block",
              }}
            />
            <div style={{ padding: mobile ? "4px 6px 6px" : "6px 8px 8px", textAlign: "center" }}>
              <div style={{ fontSize: mobile ? 8 : 9, fontWeight: 700, color: COLORS.dark }}>{g.name}</div>
              <div style={{ fontSize: mobile ? 6 : 7, color: "#999", marginTop: 1 }}>{g.cat}</div>
              <div
                style={{
                  background: COLORS.gold,
                  color: COLORS.dark,
                  fontSize: mobile ? 6 : 7,
                  fontWeight: 700,
                  fontFamily: "'Fredoka', sans-serif",
                  textTransform: "uppercase",
                  padding: "2px 6px",
                  marginTop: 3,
                  display: "inline-block",
                  transform: "rotate(-1deg)",
                }}
              >
                KIES MIJ
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
