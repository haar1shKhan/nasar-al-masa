"use client";

import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { whenUncovered } from "@/lib/transition-state";
import { Arrow } from "@/components/ui/ArrowLink";
import { liftOutline, rig, type ShotName } from "./lobby-camera";
import { LOBBY_VERSION } from "./lobby-version";

const LobbyScene = dynamic(() => import("./LobbyScene"), { ssr: false });

/**
 * Hero: a lift in a hotel lobby. A rendered still paints first; on tablets and desktops the 3D room then loads over it
 * and follows the pointer. The headline is ordinary text: the lift's outline is cut out of it, so the lift overlaps the letters.
 */
export default function HeroSection() {
  const root = useRef<HTMLElement>(null);
  const cut = useRef<HTMLDivElement>(null);
  const active = useRef(true);
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);

  /** Cuts the lift out of the headline layer for the current view */
  const onView = useCallback((mx: number, my: number) => {
    const el = cut.current;
    if (!el) return;
    const w = el.clientWidth, h = el.clientHeight, shot: ShotName = w < 768 ? "phone" : "wide";
    const line = liftOutline(rig(mx, my, shot), w, h, shot).map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L");
    el.style.clipPath = `path(evenodd,"M0 0H${w}V${h}H0ZM${line}Z")`;
  }, []);
  const onReady = useCallback(() => setReady(true), []);
  const onLost = useCallback(() => { setReady(false); setLoad(false); onView(0, 0); }, [onView]); // back to the still

  useEffect(() => {
    const el = root.current!;
    /** The headline hangs from the top edge of the lift, whatever the screen shape */
    const place = () => {
      const w = el.clientWidth, h = el.clientHeight, shot: ShotName = w < 768 ? "phone" : "wide";
      el.style.setProperty("--lift-top", `${Math.min(...liftOutline(rig(0, 0, shot), w, h, shot).map((p) => p[1])).toFixed(1)}px`);
      onView(0, 0);
    };
    place();
    const size = new ResizeObserver(place);
    size.observe(el);

    // 3D only where it adds something: not on phones, not with reduced motion or data saving, not without WebGL 2
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const wanted = innerWidth >= 768 && !matchMedia("(prefers-reduced-motion: reduce)").matches && !saveData && "WebGL2RenderingContext" in window;
    let timer = 0;
    const start = () => {
      const probe = document.createElement("canvas").getContext("webgl2"); // null when the graphics card is blocked
      probe?.getExtension("WEBGL_lose_context")?.loseContext();
      if (probe) setLoad(true);
    };
    const seen = new IntersectionObserver(([e]) => {
      active.current = e.isIntersecting;
      if (e.isIntersecting && wanted && !timer) timer = window.setTimeout(start, 400); // after the first paint
    }, { rootMargin: "200px" });
    seen.observe(el);
    return () => { size.disconnect(); seen.disconnect(); clearTimeout(timer); };
  }, [onView]);

  useEffect(() => {
    const mm = gsap.matchMedia();
    let stop = () => {};

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      stop = whenUncovered(() => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
        tl.set(".hero-reveal", { clipPath: "inset(0 0 100% 0)" })
          .set(".hero-fade", { opacity: 0, y: 20 })
          .set(".hero-kicker", { opacity: 0, y: 12 })
          .to(".hero-kicker", { opacity: 1, y: 0, duration: 1, delay: 0.15 }, 0.1)
          .to(".hero-reveal", { clipPath: "inset(0 0 0% 0)", duration: 1.3, stagger: 0.12 }, 0.35)
          .to(".hero-fade", { opacity: 1, y: 0, duration: 1, stagger: 0.08 }, 0.9);
      });

      // Slow drift as the hero scrolls away — transform only
      const scrub = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to(".hero-stage", { yPercent: 8, ease: "none", scrollTrigger: scrub });
    });

    return () => {
      stop();
      mm.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <section
      ref={root}
      id="hero"
      className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-ink md:min-h-[540px]"
    >
      {/* The room: still first, then 3D */}
      <div className="hero-stage absolute inset-0 z-0">
        <picture>
          <source media="(max-width: 767px)" srcSet={`/hero/lobby/phone.webp?v=${LOBBY_VERSION}`} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/hero/lobby/still.webp?v=${LOBBY_VERSION}`}
            alt="A brushed steel lift in a hotel lobby with green panelled walls, a bronze chandelier and a marble floor"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </picture>
        {load && (
          <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
            <LobbyScene active={active} onView={onView} onReady={onReady} onLost={onLost} />
          </div>
        )}
      </div>
      {/* Shade only where text sits: the menu, the headline band, and behind the copy and buttons. The floor between stays bright. */}
      <div className="absolute inset-0 z-[1] bg-[linear-gradient(to_bottom,rgb(12_8_4/.66),rgb(12_8_4/.42)_7%,rgb(12_8_4/.24)_16%,rgb(12_8_4/.24)_36%,transparent_50%)]" />
      <div className="absolute inset-0 z-[1] hidden bg-[radial-gradient(ellipse_36%_30%_at_17%_100%,rgb(16_10_5/.8),rgb(16_10_5/.5)_45%,transparent),radial-gradient(ellipse_34%_30%_at_84%_100%,rgb(16_10_5/.75),rgb(16_10_5/.45)_45%,transparent)] lg:block" />
      <div className="absolute inset-x-0 bottom-0 z-[1] h-1/2 bg-gradient-to-t from-[rgb(12_8_4/.8)] to-transparent lg:hidden" />

      {/* Headline layer, with the lift cut out of it */}
      <div className="hero-stage pointer-events-none absolute inset-0 z-[5]">
        <div ref={cut} className="absolute inset-0">
          <div className="absolute inset-x-0 flex -translate-y-full flex-col items-center px-4 text-white" style={{ top: "calc(var(--lift-top, 35svh) + 0.27em)", fontSize: "clamp(3rem, min(7.6vw, 16svh), 13rem)" }}>
            <p className="hero-kicker eyebrow mb-4 text-center">Elevators &nbsp;·&nbsp; Escalators &nbsp;·&nbsp; HVAC</p>
            <h1 className="pointer-events-auto text-center font-medium uppercase leading-[0.9] tracking-[-0.03em] max-md:text-[14vw]">
              <span className="hero-reveal block md:inline-block">Built for</span>{" "}
              <span className="hero-reveal block md:inline-block">Tomorrow</span>
            </h1>
          </div>
        </div>
      </div>

      {/* One line of copy, two CTAs, on the open floor */}
      <div className="gutter absolute inset-x-0 bottom-[5vh] z-20 md:bottom-[4.5vh]">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-6 md:flex-row md:gap-8 md:items-center md:justify-between">
          <p className="hero-fade max-w-[20rem] lg:max-w-[25rem] text-[clamp(0.95rem,1.15vw,1.125rem)] leading-relaxed text-white">
            Supply, installation and maintenance of elevators, escalators and HVAC systems across the UAE.
          </p>

          <div className="hero-fade flex flex-wrap items-center gap-x-4 gap-y-4 sm:gap-x-8 md:shrink-0 md:flex-nowrap">
            <Link
              href="/services"
              className="group inline-flex min-h-12 items-center gap-3 border border-white/90 px-5 sm:px-6 text-[0.9375rem] font-medium text-white transition-colors duration-500 hover:bg-white hover:text-ink"
            >
              Explore Services
              <Arrow className="transition-transform duration-500 group-hover:translate-x-1.5" />
            </Link>
            <Link href="/projects" className="arrow-link min-h-12 text-[0.9375rem] font-medium text-white">
              <span className="arrow-link__label">View Projects</span>
              <Arrow />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
