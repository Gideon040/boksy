"use client";

import { useState, useEffect } from "react";

export function useMediaQuery(breakpoint = 768) {
  const [mobile, setMobile] = useState(false);
  const [vw, setVw] = useState(1200);
  const [vh, setVh] = useState(800);

  useEffect(() => {
    const update = () => {
      setVw(window.innerWidth);
      setVh(window.innerHeight);
      setMobile(window.innerWidth < breakpoint);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [breakpoint]);

  return { mobile, vw, vh };
}
