"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import Bust from "./Bust";

const PEOPLE = [
  { name: "Rohit", role: "College student", say: "Ekdum kadak! 🔥", quote: "Thirty rupees and my whole day is sorted.", fx: ["🔥", "⚡", "✨"], bg: ["#8f3f1c", "#4a1f0d"], p: { skin: "#c68642", shirt: "#2f855a", hair: "#1a1a1a", style: "curly" } },
  { name: "Meera Aunty", role: "Morning walker", say: "Waah! 😍", quote: "It tastes just like the chai at my maayka.", fx: ["❤️", "💕", "😍"], bg: ["#9b2c5a", "#4a0f26"], p: { skin: "#f1c27d", shirt: "#d53f8c", hair: "#1a1a1a", style: "bun", bindi: true } },
  { name: "Sharma ji", role: "Retired teacher", say: "Mitti ki khushboo!", quote: "The clay smells the same as it did in 1975.", fx: ["🌿", "✨", "☕"], bg: ["#2c5a4a", "#0f2a22"], p: { skin: "#e0ac69", shirt: "#f7fafc", hair: "#e8e8e8", style: "bald", mustache: true, glasses: true, grey: true } },
  { name: "Priya", role: "Software engineer", say: "Monday fixed ✅", quote: "Better than any café latte. Fight me.", fx: ["⭐", "✨", "💫"], bg: ["#2b4a8f", "#0f1f4a"], p: { skin: "#e0ac69", shirt: "#3182ce", hair: "#2b1a10", style: "long", glasses: true } },
  { name: "Kabir", role: "Delivery partner", say: "Thakaan gayab! 💪", quote: "One kulhad between orders and I'm back to full speed.", fx: ["💪", "⚡", "🛵"], bg: ["#8f6a1c", "#4a350d"], p: { skin: "#8d5524", shirt: "#e53e3e", hair: "#1a1a1a", style: "short", beard: true } },
  { name: "Dadi", role: "Everyone's grandma", say: "Jeete raho! 🙏", quote: "Back in our day it was always kulhad. Good to see it again.", fx: ["🙏", "🌸", "❤️"], bg: ["#6a2c8f", "#2e0f4a"], p: { skin: "#ffdbac", shirt: "#ed8936", hair: "#e8e8e8", style: "bun", bindi: true, grey: true } },
];

function sipTimeline(card) {
  const q = (s) => card.querySelector(s);
  const hand = q(".hand");
  const arm = q(".arm");
  const burst = q(".rx-burst");
  const fx = JSON.parse(card.dataset.fx);
  const tl = gsap.timeline({ paused: true });
  gsap.set(hand, { x: 152, y: 214, rotation: 0 });

  tl.to(hand, { x: 124, y: 150, rotation: -28, duration: 0.7, ease: "power2.inOut" })
    .to(arm, { attr: { x2: 128, y2: 160 }, duration: 0.7, ease: "power2.inOut" }, "<")
    .to(q(".m-neutral"), { opacity: 0, duration: 0.2 }, "<0.4")
    .to(q(".m-sip"), { opacity: 1, duration: 0.2 }, "<")
    .to(q(".eyes-open"), { scaleY: 0.1, transformOrigin: "50% 50%", duration: 0.15 }, "<0.1")
    .to(q(".eyes-closed"), { opacity: 1, duration: 0.1 }, "<0.1")
    .to(q(".cup-steam"), { opacity: 0, y: -10, duration: 0.6 }, "<")
    .to(q(".head-g"), { rotation: 4, transformOrigin: "50% 80%", duration: 0.6, ease: "sine.inOut" }, "<")
    .to({}, { duration: 0.6 })
    // the reaction
    .to(hand, { x: 152, y: 214, rotation: 0, duration: 0.6, ease: "power2.inOut" })
    .to(arm, { attr: { x2: 152, y2: 212 }, duration: 0.6, ease: "power2.inOut" }, "<")
    .to(q(".m-sip"), { opacity: 0, duration: 0.15 }, "<")
    .to(q(".m-happy"), { opacity: 1, duration: 0.2 }, "<")
    .to(q(".brows"), { y: -8, duration: 0.3, ease: "back.out(3)" }, "<")
    .to(card.querySelectorAll(".blush"), { opacity: 0.7, duration: 0.4 }, "<")
    .to(q(".head-g"), { rotation: -6, duration: 0.25, yoyo: true, repeat: 3, ease: "sine.inOut" }, "<")
    .to(q(".rx-bubble"), { scale: 1, rotation: 0, duration: 0.5, ease: "back.out(2.5)" }, "<0.1")
    .call(() => {
      for (let i = 0; i < 12; i++) {
        const s = document.createElement("span");
        s.textContent = fx[i % fx.length];
        burst.appendChild(s);
        const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
        const r = 90 + Math.random() * 90;
        gsap.fromTo(
          s,
          { x: 0, y: 0, scale: 0, opacity: 1 },
          {
            x: Math.cos(a) * r,
            y: Math.sin(a) * r,
            scale: 0.7 + Math.random() * 0.8,
            rotation: (Math.random() - 0.5) * 90,
            duration: 1.4 + Math.random() * 0.6,
            ease: "power3.out",
            onComplete: () => gsap.to(s, { opacity: 0, y: "-=30", duration: 0.5, onComplete: () => s.remove() }),
          }
        );
      }
    })
    .to(q(".eyes-closed"), { opacity: 0, duration: 0.1 }, "+=0.9")
    .to(q(".eyes-open"), { scaleY: 1, duration: 0.15 }, "<")
    .to(q(".cup-steam"), { opacity: 1, y: 0, duration: 0.4 }, "<");
  return tl;
}

export default function Reactions() {
  const section = useRef(null);

  useEffect(() => {
    const root = section.current;
    const ctx = gsap.context(() => {
      gsap.from(".rx-head > *", { y: 50, opacity: 0, stagger: 0.1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 75%" } });

      const cards = gsap.utils.toArray(".rx-card", root);
      const offs = [];
      const on = (el, ev, fn) => {
        el.addEventListener(ev, fn);
        offs.push(() => el.removeEventListener(ev, fn));
      };
      cards.forEach((card, i) => {
        const tl = sipTimeline(card);
        gsap.fromTo(
          card,
          { y: 120, rotateX: -35, opacity: 0 },
          {
            y: 0,
            rotateX: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            delay: (i % 3) * 0.12,
            scrollTrigger: { trigger: card, start: "top 88%", onEnter: () => gsap.delayedCall(0.6 + (i % 3) * 0.3, () => tl.restart()) },
          }
        );
        const replay = () => {
          if (tl.isActive()) return;
          gsap.set(card.querySelector(".rx-bubble"), { scale: 0, rotation: -8 });
          card.querySelectorAll(".m-happy, .eyes-closed").forEach((el) => gsap.set(el, { opacity: 0 }));
          gsap.set(card.querySelector(".m-neutral"), { opacity: 1 });
          gsap.set(card.querySelector(".brows"), { y: 0 });
          gsap.set(card.querySelectorAll(".blush"), { opacity: 0.15 });
          tl.restart();
        };
        on(card, "mouseenter", replay);

        // 3D tilt
        const rx = gsap.quickTo(card, "rotationX", { duration: 0.5, ease: "power3" });
        const ry = gsap.quickTo(card, "rotationY", { duration: 0.5, ease: "power3" });
        on(card, "pointermove", (e) => {
          const r = card.getBoundingClientRect();
          ry(((e.clientX - r.left) / r.width - 0.5) * 16);
          rx(-((e.clientY - r.top) / r.height - 0.5) * 16);
        });
        on(card, "pointerleave", () => {
          rx(0);
          ry(0);
        });
      });

      // counters
      gsap.utils.toArray(".rx-stats b", root).forEach((b) => {
        const end = parseFloat(b.dataset.count);
        const dec = b.dataset.decimal ? 10 : 1;
        const suf = b.dataset.suffix || "";
        const o = { v: 0 };
        gsap.to(o, {
          v: end,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: { trigger: b, start: "top 90%" },
          onUpdate: () => {
            b.textContent = (dec > 1 ? (o.v / dec).toFixed(1) : Math.round(o.v).toLocaleString("en-IN")) + suf;
          },
        });
      });

      return () => offs.forEach((off) => off());
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="reactions" ref={section}>
      <div className="rx-head">
        <p className="eyebrow">Chapter 4</p>
        <h2>The First Sip</h2>
        <p>What happens when chai meets clay. Hover over a card to watch it again.</p>
      </div>
      <div className="rx-grid">
        {PEOPLE.map((d) => (
          <article key={d.name} className="rx-card" data-fx={JSON.stringify(d.fx)} style={{ "--bg1": d.bg[0], "--bg2": d.bg[1] }}>
            <div className="rx-face">
              <div className="rx-bubble">{d.say}</div>
              <div className="rx-burst" />
              <Bust {...d.p} />
            </div>
            <h3>{d.name}</h3>
            <p className="rx-role">{d.role}</p>
            <blockquote>“{d.quote}”</blockquote>
          </article>
        ))}
      </div>
      <div className="rx-stats">
        <div>
          <b data-count="120000" data-suffix="+">0</b>
          <span>Kulhads served</span>
        </div>
        <div>
          <b data-count="49" data-decimal="1" data-suffix="★">0</b>
          <span>Average rating</span>
        </div>
        <div>
          <b data-count="37">0</b>
          <span>Cities reached</span>
        </div>
        <div>
          <b data-count="100" data-suffix="%">0</b>
          <span>Biodegradable cups</span>
        </div>
      </div>
    </section>
  );
}
