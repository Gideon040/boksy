"use client";

import Link from "next/link";
import { Gift } from "@phosphor-icons/react";
import { COLORS, GRADIENTS } from "@/lib/constants";

interface NavbarProps {
  mobile: boolean;
  activeSection: number;
  navSolid: boolean;
}

export default function Navbar({ mobile, activeSection, navSolid }: NavbarProps) {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 200,
        padding: mobile ? "10px 16px" : "12px 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: navSolid
          ? "rgba(73, 28, 111, 0.92)"
          : "transparent",
        backdropFilter: !mobile && navSolid ? "blur(20px)" : "none",
        transition: "background 0.6s",
      }}
    >
      {/* Logo */}
      <div
        style={{
          fontFamily: "'Fredoka', sans-serif",
          fontWeight: 800,
          fontSize: mobile ? 20 : 24,
          color: "white",
          display: "flex",
          alignItems: "center",
          gap: 6,
        }}
      >
        <div
          style={{
            width: mobile ? 28 : 34,
            height: mobile ? 28 : 34,
            borderRadius: 8,
            background: GRADIENTS.goldBtn,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: mobile ? 13 : 16,
            boxShadow: `0 4px 12px rgba(227, 182, 3, 0.3)`,
          }}
        >
          <Gift weight="duotone" size={mobile ? 16 : 20} color={COLORS.dark} />
        </div>
        boksie
      </div>
      {/* CTA */}
      <Link
        href="/bestellen"
        className="cta-gold"
        style={{
          padding: mobile ? "7px 14px" : "8px 20px",
          fontSize: mobile ? 10 : 12,
          letterSpacing: 0.5,
          textDecoration: "none",
        }}
      >
        {mobile ? "Stuur Boksie" : "Stuur een Boksie"}
      </Link>
    </div>
  );
}
