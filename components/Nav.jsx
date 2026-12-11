"use client";
import { useEffect, useRef } from "react";
import { DeveloperCredit } from "./developer-intro";

export default function Nav() {
  const ref = useRef(null);
  useEffect(() => {
    let last = 0;
    const onScroll = () => {
      const y = window.scrollY;
      const el = ref.current;
      if (!el) return;
      el.classList.toggle("scrolled", y > 60);
      el.classList.toggle("hidden", y > last && y > 400);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="nav" ref={ref}>
      <a href="#hero" className="logo">
        <span className="logo-mark" />
        <span className="logo-text">
          कुल्हड़ <em>Kulhad Chai</em>
        </span>
      </a>
      <nav>
        <a href="#kulhad-making">Kulhad</a>
        <a href="#chai-making">Chai</a>
        <a href="#tapri">Tapri</a>
        <a href="#reactions">Reactions</a>
        <a href="#delivery">Delivery</a>
        <DeveloperCredit variant="stacked" className="nav-dev" />
        <a href="#menu" className="nav-cta">Order</a>
      </nav>
    </header>
  );
}
