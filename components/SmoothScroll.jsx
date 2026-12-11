"use client";
import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/** Lenis smooth scrolling wired into GSAP's ticker + ScrollTrigger, plus the top progress bar. */
export default function SmoothScroll() {
  const bar = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = reduce ? null : new Lenis({ lerp: 0.09, smoothWheel: true });
    const tick = (time) => lenis && lenis.raf(time * 1000);
    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      window.__lenis = lenis;
    }

    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href");
      const el = id.length > 1 && document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      // pinned sections: jump to the start of the pin spacer
      const top = el.parentElement?.classList.contains("pin-spacer") ? el.parentElement : el;
      if (lenis) lenis.scrollTo(top, { duration: 1.6 });
      else top.scrollIntoView();
    };
    document.addEventListener("click", onClick);

    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (s) => {
        if (bar.current) bar.current.style.transform = `scaleX(${s.progress})`;
      },
    });

    return () => {
      st.kill();
      document.removeEventListener("click", onClick);
      if (lenis) {
        gsap.ticker.remove(tick);
        lenis.destroy();
        delete window.__lenis;
      }
    };
  }, []);

  return (
    <div className="scroll-progress">
      <span ref={bar} />
    </div>
  );
}
