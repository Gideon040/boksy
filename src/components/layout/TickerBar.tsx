"use client";

import { Sparkle, Gift, WhatsappLogo, HeartStraight, RocketLaunch } from "@phosphor-icons/react";
import { COLORS } from "@/lib/constants";

interface TickerBarProps {
  mobile: boolean;
  visible: boolean;
}

const ITEMS = [
  { Icon: Sparkle, text: "Digitaal cadeau in 10 sec" },
  { Icon: Gift, text: "Vanaf €10" },
  { Icon: WhatsappLogo, text: "Via WhatsApp" },
  { Icon: HeartStraight, text: "Zij kiezen zelf" },
  { Icon: RocketLaunch, text: "Geen account nodig" },
];

export default function TickerBar({ mobile, visible }: TickerBarProps) {
  const iconSize = mobile ? 10 : 12;

  return (
    <div
      style={{
        position: "fixed",
        top: mobile ? 48 : 56,
        left: 0,
        right: 0,
        zIndex: 190,
        background: COLORS.gold,
        padding: mobile ? "4px 0" : "5px 0",
        overflow: "hidden",
        opacity: visible ? 1 : 0,
        transition: "opacity 0.6s",
      }}
    >
      <div className="marquee-track" style={{ whiteSpace: "nowrap" }}>
        {Array.from({ length: 4 }).map((_, k) => (
          <span
            key={k}
            style={{
              color: COLORS.dark,
              fontSize: mobile ? 9 : 11,
              fontWeight: 800,
              marginRight: 30,
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            {ITEMS.map((item, i) => (
              <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 3, marginRight: 16 }}>
                <item.Icon weight="duotone" size={iconSize} />
                {item.text}
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
