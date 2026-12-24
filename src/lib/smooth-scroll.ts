"use client";

import Lenis from "lenis";
import { ScrollTrigger } from "@/lib/gsap";

/**
 * One Lenis instance for the whole site. It eases the mouse wheel and scroll keys; touch and the scrollbar stay native.
 * The keys have to go through Lenis: left native, a key pressed while the wheel is still gliding is ignored.
 * `autoRaf` runs frames only while the page is moving.
 */
let lenis: Lenis | null = null;

export function createSmoothScroll() {
  const instance = (lenis = new Lenis({ autoRaf: true, smoothKeyboard: true }));
  // Scrubbed animations update in the same frame as the scroll position
  instance.on("scroll", ScrollTrigger.update);
  // Back/forward: Next restores the position, so drop any glide still under way
  const settle = () => instance.reset();
  window.addEventListener("popstate", settle);
  return () => {
    window.removeEventListener("popstate", settle);
    instance.destroy();
    if (lenis === instance) lenis = null;
  };
}

/** Holds the page still (open menu, page-transition curtain) and drops any glide under way */
export const pauseScroll = () => lenis?.stop();
/** Resumes from wherever the page is now */
export const resumeScroll = () => lenis?.start();
