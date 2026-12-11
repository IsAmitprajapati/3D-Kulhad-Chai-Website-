"use client";
import { useEffect, useMemo, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { seeded } from "@/lib/random";
import Person from "./Person";

const MAIN_VW = 400;
const TRAVEL = MAIN_VW - 100;

// x = left position in vw on the main track. walk = [fromOffsetVw, startP, endP]
const PEOPLE = [
  { x: 44, pose: "walk", walk: [-40, 0.0, 0.1], say: "Bhaiya, ek cutting!", p: { skin: "#c68642", shirt: "#2f855a", pants: "#2d3748", style: "short" } },
  { x: 63, pose: "sip", say: "Kadak hai!", p: { skin: "#e0ac69", shirt: "#d69e2e", pants: "#4a5568", hair: "#2b1a10", mustache: true } },
  { x: 75, pose: "sip", p: { skin: "#f1c27d", shirt: "#b83280", dress: "#b83280", pants: "#b83280", style: "long", bindi: true, dupatta: "#f6ad55" } },
  { x: 90, pose: "chat", say: "Ek aur please!", p: { skin: "#8d5524", shirt: "#3182ce", pants: "#1a202c", style: "curly", glasses: true } },
  { x: 112, pose: "walk", walk: [-35, 0.08, 0.2], say: "Do chai, bhaiya!", p: { skin: "#e0ac69", shirt: "#e53e3e", pants: "#2d3748", style: "cap", hair: "#2c5282" } },
  { x: 140, pose: "sip", say: "Mitti ki khushboo…", p: { skin: "#ffdbac", shirt: "#f7fafc", pants: "#f7fafc", style: "pagdi", hair: "#dd6b20", beard: true, mustache: true } },
  { x: 150, pose: "sip", p: { skin: "#c68642", shirt: "#805ad5", dress: "#805ad5", pants: "#805ad5", style: "braid", bindi: true, dupatta: "#faf089" } },
  { x: 182, pose: "chat", say: "Exam ki tension gayab!", p: { skin: "#e0ac69", shirt: "#38b2ac", pants: "#2b6cb0", style: "short" } },
  { x: 191, pose: "sip", p: { skin: "#f1c27d", shirt: "#ed8936", pants: "#2d3748", style: "bun" } },
  { x: 200, pose: "sip", kid: false, p: { skin: "#8d5524", shirt: "#48bb78", pants: "#1a202c", style: "curly" } },
  { x: 228, pose: "chat", say: "Meeting baad mein, chai pehle", p: { skin: "#e0ac69", shirt: "#e2e8f0", pants: "#1a365d", style: "short", glasses: true } },
  { x: 238, pose: "sip", p: { skin: "#ffdbac", shirt: "#4a5568", pants: "#1a202c", style: "bald", hair: "#2d3748", mustache: true } },
  { x: 266, pose: "sip", say: "Bilkul ghar jaisi!", p: { skin: "#c68642", shirt: "#d53f8c", dress: "#d53f8c", pants: "#d53f8c", style: "long", bindi: true, dupatta: "#68d391" } },
  { x: 275, pose: "chat", kid: true, say: "Mujhe bhi!", p: { skin: "#c68642", shirt: "#f6e05e", pants: "#3182ce", style: "short", cup: false } },
  { x: 300, pose: "sip", say: "Purani yaadein…", p: { skin: "#e0ac69", shirt: "#f7fafc", pants: "#f7fafc", style: "bald", hair: "#e8e8e8", mustache: true, glasses: true } },
];

function useCity(seed, count, opts) {
  return useMemo(() => {
    const r = seeded(seed);
    const out = [];
    let x = -2;
    for (let i = 0; i < count; i++) {
      const w = opts.w[0] + r() * (opts.w[1] - opts.w[0]);
      out.push({ x: +x.toFixed(3), w: +w.toFixed(3), h: +(opts.h[0] + r() * (opts.h[1] - opts.h[0])).toFixed(3), c: opts.colors[Math.floor(r() * opts.colors.length)], r: r() });
      x += w + opts.gap[0] + r() * (opts.gap[1] - opts.gap[0]);
    }
    return out;
  }, [seed, count]); // eslint-disable-line react-hooks/exhaustive-deps
}

const SIGNS = ["Kirana Store", "Paan Bhandar", "Mithai Ghar", "Tailors", "Mobile Repair", "Chemist", "Sweets", "Cycle Works", "Book Depot", "Bangles", "Dhaba", "Photo Studio"];

function Stall() {
  const kulhads = [];
  [4, 3, 2, 1].forEach((n, row) => {
    for (let i = 0; i < n; i++) kulhads.push([440 + row * 14 + i * 28, 290 - row * 26]);
  });
  return (
    <svg viewBox="0 0 600 520">
      <defs>
        <pattern id="awning" width="60" height="70" patternUnits="userSpaceOnUse">
          <rect width="30" height="70" fill="#c0392b" />
          <rect x="30" width="30" height="70" fill="#fff3e0" />
        </pattern>
      </defs>
      <rect x="40" y="120" width="520" height="200" fill="#6b3d22" />
      {[160, 200, 240, 280].map((y) => (
        <path key={y} d={`M40 ${y} H560`} stroke="#5a321b" strokeWidth="3" />
      ))}
      {/* shelf of kulhads */}
      <rect x="380" y="168" width="160" height="8" fill="#3b1f12" />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${392 + i * 30} 146 L${412 + i * 30} 146 L${409 + i * 30} 168 L${395 + i * 30} 168Z`} fill="#b5532a" />
      ))}
      {/* chaiwala */}
      <svg x="215" y="130" width="150" height="325" viewBox="0 0 120 260" className="chaiwala">
        <Person skin="#c68642" shirt="#fff8e1" pants="#3b1f12" style="topi" apron="#c0392b" mustache cup={false} kettle />
      </svg>
      {/* counter */}
      <rect x="10" y="300" width="580" height="200" rx="6" fill="#8a4b25" />
      <rect x="10" y="300" width="580" height="18" fill="#5a2c16" />
      <rect x="40" y="340" width="520" height="120" rx="10" fill="#f2a33a" />
      <rect x="52" y="352" width="496" height="96" rx="8" fill="none" stroke="#7d3517" strokeWidth="3" strokeDasharray="10 6" />
      <text x="300" y="402" textAnchor="middle" style={{ fontFamily: "var(--fd)", fontSize: 44, fill: "#7d1912" }}>कुल्हड़ चाय</text>
      <text x="300" y="436" textAnchor="middle" style={{ font: "700 20px var(--fb)", fill: "#7d1912", letterSpacing: ".18em" }}>KULHAD CHAI · ₹20</text>
      {/* big patila on stove */}
      <rect x="60" y="282" width="110" height="20" rx="4" fill="#2e211a" />
      <path d="M66 220 L164 220 L160 282 L70 282Z" fill="#c9cfd5" stroke="#5f6870" strokeWidth="3" />
      <ellipse cx="115" cy="220" rx="49" ry="7" fill="#c8925a" />
      <g className="stall-steam" stroke="rgba(255,255,255,.75)" strokeWidth="6" fill="none" strokeLinecap="round">
        <path className="ss" d="M95 205 q-12 -20 0 -40 q12 -20 0 -40" />
        <path className="ss" d="M120 200 q-12 -20 0 -40 q12 -20 0 -40" />
        <path className="ss" d="M140 205 q-12 -20 0 -40 q12 -20 0 -40" />
      </g>
      {/* rusk jar */}
      <rect x="320" y="250" width="56" height="52" rx="10" fill="rgba(255,255,255,.35)" stroke="#fff" strokeWidth="2" />
      <rect x="326" y="270" width="44" height="28" rx="4" fill="#e0a95f" />
      <rect x="318" y="244" width="60" height="10" rx="4" fill="#c0392b" />
      {/* kulhad pyramid */}
      {kulhads.map(([x, y], i) => (
        <g key={i}>
          <path d={`M${x} ${y - 24} L${x + 24} ${y - 24} L${x + 20} ${y} L${x + 4} ${y}Z`} fill="#b5532a" stroke="#7d3517" strokeWidth="1.5" />
          <ellipse cx={x + 12} cy={y - 24} rx="12" ry="3" fill="#7d3517" />
        </g>
      ))}
      {/* poles + awning */}
      <rect x="18" y="80" width="14" height="420" fill="#4a2a17" />
      <rect x="568" y="80" width="14" height="420" fill="#4a2a17" />
      <path d="M-10 70 L610 70 L610 120 Q595 140 580 120 Q565 140 550 120 Q535 140 520 120 Q505 140 490 120 Q475 140 460 120 Q445 140 430 120 Q415 140 400 120 Q385 140 370 120 Q355 140 340 120 Q325 140 310 120 Q295 140 280 120 Q265 140 250 120 Q235 140 220 120 Q205 140 190 120 Q175 140 160 120 Q145 140 130 120 Q115 140 100 120 Q85 140 70 120 Q55 140 40 120 Q25 140 10 120 Q0 135 -10 120Z" fill="url(#awning)" stroke="#8e2a1f" strokeWidth="2" />
      <path d="M0 146 Q75 166 150 146 T300 146 T450 146 T600 146" stroke="#333" strokeWidth="1.5" fill="none" />
      {Array.from({ length: 13 }, (_, i) => (
        <circle key={i} className="bulb" cx={i * 50} cy={(146 + Math.sin((i / 3) * Math.PI) * 9 + 6).toFixed(2)} r="6" fill="#ffe082" />
      ))}
      {/* sign board */}
      <rect x="130" y="0" width="340" height="66" rx="10" fill="#fff3d6" stroke="#7d3517" strokeWidth="4" />
      <text x="300" y="42" textAnchor="middle" style={{ fontFamily: "var(--fd)", fontSize: 32, fill: "#b5532a" }}>Kulhad Chai Tapri</text>
      {Array.from({ length: 15 }, (_, i) => (
        <circle key={i} cx={140 + i * 23} cy={(66 + Math.sin((i / 14) * Math.PI) * 10).toFixed(2)} r="7" fill={i % 2 ? "#ff7a1a" : "#ffb020"} />
      ))}
    </svg>
  );
}

function LampPost() {
  return (
    <svg viewBox="0 0 80 600" className="lamp">
      <rect x="36" y="80" width="8" height="520" fill="#2d2420" />
      <path d="M40 90 Q40 60 70 60" stroke="#2d2420" strokeWidth="6" fill="none" />
      <path d="M58 58 L82 58 L76 74 L64 74Z" fill="#2d2420" />
      <circle cx="70" cy="80" r="9" fill="#ffe8a3" className="lamp-bulb" />
    </svg>
  );
}

function Plant({ c = "#3f6b3a" }) {
  return (
    <svg viewBox="0 0 120 160">
      <path d="M30 100 L90 100 L82 160 L38 160Z" fill="#b5532a" />
      <rect x="26" y="94" width="68" height="12" rx="4" fill="#8f3f1c" />
      {[[-40, 60], [-15, 30], [10, 20], [35, 40], [55, 70], [-55, 85]].map(([dx, h], i) => (
        <path key={i} d={`M60 96 Q${60 + dx * 0.4} ${96 - h} ${60 + dx} ${96 - h - 10} Q${60 + dx * 0.7} ${96 - h * 0.6} 60 96`} fill={c} />
      ))}
    </svg>
  );
}

export default function Tapri() {
  const section = useRef(null);

  const far = useCity(7, 34, { w: [5, 10], h: [22, 58], gap: [-1, 2], colors: ["#d7a98a", "#c99878", "#e2b99c", "#bf8f73"] });
  const mid = useCity(21, 18, { w: [13, 19], h: [30, 46], gap: [1, 4], colors: ["#e76f51", "#2a9d8f", "#e9c46a", "#f4a261", "#8ab17d", "#d4a5a5", "#6d97c9", "#b5838d"] });

  useEffect(() => {
    const root = section.current;
    const ctx = gsap.context(() => {
      const main = root.querySelector("#tMain");
      const sky = root.querySelector(".tapri-pin");
      const sun = root.querySelector(".t-sun");
      const clock = root.querySelector("#tClock");
      const ampm = root.querySelector("#tAmPm");
      const people = gsap.utils.toArray(".t-person", root);
      const bubbles = people.map((el) => el.querySelector(".bubble"));
      const walkers = people
        .map((el, i) => ({ el, d: PEOPLE[i] }))
        .filter((w) => w.d.walk)
        .map((w) => ({ ...w, legL: w.el.querySelector(".leg-l"), legR: w.el.querySelector(".leg-r"), armL: w.el.querySelector(".arm-l"), body: w.el.querySelector(".body") }));

      const dist = () => main.offsetWidth - window.innerWidth;
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "+=450%",
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (s) => {
            const p = s.progress;
            // time of day
            const hours = 6 + p * 17;
            const h = Math.floor(hours);
            const m = Math.floor((hours - h) * 60 / 15) * 15;
            clock.textContent = `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")}`;
            ampm.textContent = h < 12 ? "AM" : "PM";
            const day = Math.min(1, p / 0.25) * (1 - Math.max(0, (p - 0.55) / 0.15));
            const night = Math.max(0, Math.min(1, (p - 0.62) / 0.25));
            sky.style.setProperty("--day", Math.max(0, day).toFixed(3));
            sky.style.setProperty("--night", night.toFixed(3));
            sun.style.left = `${8 + p * 80}%`;
            sun.style.top = `${62 - Math.sin(Math.min(1, p / 0.75) * Math.PI) * 50 + night * 30}%`;
            sun.style.opacity = (1 - night).toFixed(3);
            // speech bubbles when on screen
            const offset = p * TRAVEL;
            people.forEach((el, i) => {
              const sx = PEOPLE[i].x - offset;
              bubbles[i]?.classList.toggle("show", sx > 8 && sx < 80);
            });
            // walkers
            walkers.forEach((w) => {
              const [from, a, b] = w.d.walk;
              const lp = Math.min(1, Math.max(0, (p - a) / (b - a)));
              const swing = lp > 0 && lp < 1 ? Math.sin(lp * 26) * 24 : 0;
              gsap.set(w.el, { x: `${from * (1 - lp)}vw` });
              gsap.set(w.legL, { rotation: swing, transformOrigin: "50% 0%" });
              gsap.set(w.legR, { rotation: -swing, transformOrigin: "50% 0%" });
              gsap.set(w.armL, { rotation: -swing * 0.7, transformOrigin: "50% 0%" });
              gsap.set(w.body, { y: Math.abs(swing) * 0.12 });
            });
          },
        },
      });
      tl.to(main, { x: () => -dist() }, 0)
        .to("#tFar", { x: () => -dist() * 0.3 }, 0)
        .to("#tMid", { x: () => -dist() * 0.6 }, 0)
        .to("#tFront", { x: () => -dist() * 1.3 }, 0);

      // idle loops for characters
      people.forEach((el, i) => {
        const pose = PEOPLE[i].pose;
        const arm = el.querySelector(".arm-r");
        const cup = el.querySelector(".cup");
        const head = el.querySelector(".head");
        if ((pose === "sip" || pose === "walk") && cup) {
          gsap
            .timeline({ repeat: -1, repeatDelay: 1.5 + (i % 4) * 0.7, delay: (i % 5) * 0.6 })
            .to(arm, { rotation: 138, transformOrigin: "50% 0%", duration: 0.8, ease: "power2.inOut" })
            .to(cup, { rotation: -112, transformOrigin: "50% 100%", duration: 0.8, ease: "power2.inOut" }, "<")
            .to(head, { rotation: -6, transformOrigin: "50% 100%", duration: 0.4 }, "<0.4")
            .to({}, { duration: 0.9 })
            .to(arm, { rotation: 0, duration: 0.7, ease: "power2.inOut" })
            .to(cup, { rotation: 0, duration: 0.7, ease: "power2.inOut" }, "<")
            .to(head, { rotation: 0, duration: 0.5 }, "<");
        } else {
          gsap.to(head, { rotation: 5, transformOrigin: "50% 100%", duration: 0.5 + (i % 3) * 0.15, repeat: -1, yoyo: true, ease: "sine.inOut" });
          gsap.to(el.querySelector(".arm-l"), { rotation: 25, transformOrigin: "50% 0%", duration: 0.6, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 0.2 });
        }
      });

      // chaiwala's "high pour"
      const cw = root.querySelector(".chaiwala");
      gsap
        .timeline({ repeat: -1, repeatDelay: 0.6 })
        .to(cw.querySelector(".arm-r"), { rotation: -110, transformOrigin: "50% 0%", duration: 0.9, ease: "power2.inOut" })
        .to(cw.querySelector(".kettle"), { rotation: 70, transformOrigin: "50% 20%", duration: 0.9, ease: "power2.inOut" }, "<")
        .to({}, { duration: 0.6 })
        .to(cw.querySelector(".arm-r"), { rotation: 0, duration: 0.8, ease: "power2.inOut" })
        .to(cw.querySelector(".kettle"), { rotation: 0, duration: 0.8, ease: "power2.inOut" }, "<");
      gsap.to(cw.querySelector(".head"), { rotation: -4, transformOrigin: "50% 100%", duration: 1.2, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(root.querySelectorAll(".ss"), { y: -30, opacity: 0, duration: 2, stagger: 0.6, repeat: -1, ease: "sine.out" });
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("kulhad:ready", refresh, { once: true });
    return () => {
      window.removeEventListener("kulhad:ready", refresh);
      ctx.revert();
    };
  }, []);

  return (
    <section id="tapri" ref={section}>
      <div className="tapri-pin">
        <div className="t-sky" />
        <div className="t-sun" />

        <div className="t-layer t-far" id="tFar">
          {far.map((b, i) => (
            <div key={i} className="bld" style={{ left: `${b.x}vw`, width: `${b.w}vw`, height: `${b.h}vh`, background: b.c }} />
          ))}
        </div>

        <div className="t-layer t-mid" id="tMid">
          {mid.map((b, i) => (
            <div key={i} className="house" style={{ left: `${b.x}vw`, width: `${b.w}vw`, height: `${b.h}vh`, "--hc": b.c }}>
              <div className="house-sign">{SIGNS[i % SIGNS.length]}</div>
              <div className="house-shutter" />
              {b.r > 0.5 && <div className="house-balcony" />}
            </div>
          ))}
        </div>

        <div className="t-layer t-main" id="tMain">
          <div className="t-road" />
          <div className="t-title">
            <p className="eyebrow">Chapter 3</p>
            <h2>At the Tapri</h2>
            <p>From morning till midnight, everyone stops by for a cutting chai.</p>
          </div>
          <div className="stall">
            <Stall />
          </div>
          <div className="t-people">
            {PEOPLE.map((d, i) => (
              <div key={i} className={`t-person ${d.pose}${d.kid ? " kid" : ""}`} style={{ left: `${d.x}vw` }}>
                {d.say && <div className="bubble">{d.say}</div>}
                <Person {...d.p} />
              </div>
            ))}
          </div>
          <div className="bench" style={{ left: "134vw" }} />
          <div className="t-end">
            <h2>
              Har Sip,
              <br />
              Ek Kahani.
            </h2>
            <p>Every sip has a story.</p>
          </div>
        </div>

        <div className="t-layer t-front" id="tFront">
          {Array.from({ length: 11 }, (_, i) => (
            <div key={`l${i}`} className="front-item lamp-wrap" style={{ left: `${30 + i * 46}vw` }}>
              <LampPost />
            </div>
          ))}
          {Array.from({ length: 9 }, (_, i) => (
            <div key={`p${i}`} className="front-item plant-wrap" style={{ left: `${10 + i * 57}vw` }}>
              <Plant c={i % 2 ? "#4f7d3a" : "#2f5d2a"} />
            </div>
          ))}
        </div>

        <div className="t-clock">
          <span id="tClock">6:00</span> <em id="tAmPm">AM</em>
        </div>
      </div>
    </section>
  );
}
