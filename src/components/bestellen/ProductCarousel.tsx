"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { COLORS } from "@/lib/constants";
import type { Product } from "@/lib/constants";

interface ProductCarouselProps {
  products: Product[];
  mobile: boolean;
}

export default function ProductCarousel({ products, mobile }: ProductCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const scrollStartX = useRef(0);

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (el) {
      el.addEventListener("scroll", checkScroll, { passive: true });
      return () => el.removeEventListener("scroll", checkScroll);
    }
  }, [checkScroll, products]);

  // Desktop drag-to-scroll
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStartX.current = e.clientX;
    scrollStartX.current = scrollRef.current?.scrollLeft || 0;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const dx = e.clientX - dragStartX.current;
    scrollRef.current.scrollLeft = scrollStartX.current - dx;
  };

  const handleMouseUp = () => setIsDragging(false);

  const scrollBy = (dir: number) => {
    scrollRef.current?.scrollBy({ left: dir * (mobile ? 140 : 170), behavior: "smooth" });
  };

  const cardWidth = mobile ? 130 : 150;
  const gap = mobile ? 10 : 14;

  return (
    <div style={{ position: "relative" }}>
      {/* Scroll container */}
      <div
        ref={scrollRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{
          display: "flex",
          gap,
          overflowX: "auto",
          paddingBottom: 12,
          paddingLeft: 4,
          paddingRight: 4,
          scrollSnapType: "x mandatory",
          WebkitOverflowScrolling: "touch",
          msOverflowStyle: "none",
          scrollbarWidth: "none",
          cursor: isDragging ? "grabbing" : "grab",
          userSelect: "none",
        }}
      >
        {products.map((product, i) => (
          <div
            key={i}
            style={{
              flexShrink: 0,
              width: cardWidth,
              background: "rgba(255,255,255,0.08)",
              borderRadius: 14,
              overflow: "hidden",
              scrollSnapAlign: "start",
              border: "1px solid rgba(255,255,255,0.1)",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
          >
            {/* Product image placeholder */}
            <div
              style={{
                width: "100%",
                height: mobile ? 85 : 105,
                background: "rgba(255,255,255,0.04)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: mobile ? 30 : 36,
              }}
            >
              🎁
            </div>
            {/* Product info */}
            <div style={{ padding: mobile ? "8px 10px" : "10px 12px" }}>
              <div
                style={{
                  fontFamily: "'Nunito', sans-serif",
                  fontSize: mobile ? 11 : 12,
                  fontWeight: 700,
                  color: "white",
                  lineHeight: 1.3,
                  marginBottom: 4,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {product.name}
              </div>
              <div
                style={{
                  fontFamily: "'Fredoka', sans-serif",
                  fontSize: mobile ? 12 : 13,
                  fontWeight: 700,
                  color: COLORS.gold,
                  marginBottom: 4,
                }}
              >
                {product.price}
              </div>
              <div
                style={{
                  fontFamily: "'Nunito', sans-serif",
                  fontSize: 9,
                  fontWeight: 700,
                  color: "rgba(255,255,255,0.4)",
                  background: "rgba(255,255,255,0.06)",
                  borderRadius: 4,
                  padding: "2px 6px",
                  display: "inline-block",
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                }}
              >
                {product.category}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Right fade — products appear from nothing */}
      {canScrollRight && (
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            bottom: 12,
            width: mobile ? 40 : 60,
            background: "linear-gradient(to left, rgba(73,28,111,1) 0%, rgba(73,28,111,0.6) 40%, transparent 100%)",
            pointerEvents: "none",
            zIndex: 2,
          }}
        />
      )}

      {/* Swipe hint */}
      <div
        style={{
          textAlign: "center",
          fontFamily: "'Nunito', sans-serif",
          fontSize: 10,
          color: "rgba(255,255,255,0.3)",
          marginTop: 2,
        }}
      >
        {mobile ? "← Swipe om meer te zien →" : "← Sleep of klik om meer te zien →"}
      </div>
    </div>
  );
}
