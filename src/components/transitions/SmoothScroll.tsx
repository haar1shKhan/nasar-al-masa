"use client";

import { useEffect } from "react";
import { gsap } from "@/lib/gsap";
import { createSmoothScroll } from "@/lib/smooth-scroll";

/** Lenis smooth scrolling. Visitors who ask for reduced motion keep the browser's own scrolling. */
export default function SmoothScroll() {
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => createSmoothScroll());
    return () => mm.revert();
  }, []);

  return null;
}
