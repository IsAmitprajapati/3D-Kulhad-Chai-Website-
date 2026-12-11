"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

const ITEMS = [
  ["Masala Kulhad Chai", "Ginger, cardamom, clove and black pepper.", "₹30", "#c8925a"],
  ["Adrak Chai", "Extra ginger, made for monsoon evenings.", "₹25", "#d6a46b"],
  ["Elaichi Chai", "Fragrant green cardamom and creamy milk.", "₹25", "#e0b97a"],
  ["Kesar Chai", "Saffron strands and a few crushed pistachios.", "₹50", "#e8a94a"],
  ["Tandoori Chai", "Poured into a red-hot kulhad, so it bubbles and turns smoky.", "₹40", "#9a5a32"],
];

export default function Menu() {
  const section = useRef(null);
  useEffect(() => {
    const root = section.current;
    const ctx = gsap.context(() => {
      gsap.from(".menu-head > *", { y: 40, opacity: 0, stagger: 0.1, duration: 0.8, scrollTrigger: { trigger: root, start: "top 75%" } });
      gsap.from(".m-card", { y: 100, opacity: 0, rotateY: -30, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".menu-grid", start: "top 85%" } });
      const offs = [];
      gsap.utils.toArray(".m-card", root).forEach((card) => {
        const move = (e) => {
          const r = card.getBoundingClientRect();
          gsap.to(card, {
            rotationY: ((e.clientX - r.left) / r.width - 0.5) * 22,
            rotationX: -((e.clientY - r.top) / r.height - 0.5) * 22,
            duration: 0.4,
            ease: "power3.out",
          });
        };
        const leave = () => gsap.to(card, { rotationX: 0, rotationY: 0, duration: 0.6, ease: "elastic.out(1, .5)" });
        card.addEventListener("pointermove", move);
        card.addEventListener("pointerleave", leave);
        offs.push(() => {
          card.removeEventListener("pointermove", move);
          card.removeEventListener("pointerleave", leave);
        });
      });
      return () => offs.forEach((f) => f());
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="menu" ref={section}>
      <div className="menu-head">
        <p className="eyebrow">The Menu</p>
        <h2>Choose Your Kulhad</h2>
      </div>
      <div className="menu-grid">
        {ITEMS.map(([name, desc, price, c]) => (
          <article key={name} className="m-card" style={{ "--c": c }}>
            <div className="m-cup">
              <i />
              <span className="m-steam" />
            </div>
            <h3>{name}</h3>
            <p>{desc}</p>
            <b>{price}</b>
          </article>
        ))}
      </div>
    </section>
  );
}
