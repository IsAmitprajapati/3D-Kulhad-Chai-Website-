"use client";
import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/** A kulhad that fills with chai while the page warms up. */
export default function Loader() {
  const [pct, setPct] = useState(0);
  const [gone, setGone] = useState(false);
  const root = useRef(null);

  useEffect(() => {
    document.body.classList.add("is-loading");
    window.__lenis?.stop();
    const state = { v: 0 };
    const tw = gsap.to(state, {
      v: 100,
      duration: 2,
      ease: "power2.inOut",
      onUpdate: () => setPct(Math.round(state.v)),
      onComplete: () => {
        gsap.to(root.current, {
          yPercent: -100,
          duration: 0.9,
          ease: "power4.inOut",
          delay: 0.2,
          onComplete: () => {
            setGone(true);
            document.body.classList.remove("is-loading");
            window.__lenis?.start();
            ScrollTrigger.refresh();
            window.dispatchEvent(new Event("kulhad:ready"));
          },
        });
      },
    });
    return () => {
      tw.kill();
      document.body.classList.remove("is-loading");
    };
  }, []);

  if (gone) return null;
  return (
    <div className="loader" ref={root}>
      <div className="loader-wrap">
        <div className="loader-steam">
          <span />
          <span />
          <span />
        </div>
        <div className="loader-kulhad">
          <div className="loader-fill" style={{ height: `${pct * 0.85}%` }} />
          <div className="loader-ring" />
        </div>
      </div>
      <p className="loader-text">
        Chai ban rahi hai… <b>{pct}</b>%
      </p>
    </div>
  );
}
