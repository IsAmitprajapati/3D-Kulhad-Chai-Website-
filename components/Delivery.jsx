"use client";
import { useEffect, useMemo, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { seeded } from "@/lib/random";
import Person from "./Person";

function Wheel({ cx, cy }) {
  return (
    <g className="wheel">
      <circle cx={cx} cy={cy} r="38" fill="#1f1a17" />
      <circle cx={cx} cy={cy} r="24" fill="#9aa3ad" />
      <circle cx={cx} cy={cy} r="20" fill="#5f6870" />
      {[0, 60, 120].map((a) => (
        <path key={a} d={`M${cx - 20} ${cy} L${cx + 20} ${cy}`} stroke="#c9cfd5" strokeWidth="4" transform={`rotate(${a} ${cx} ${cy})`} />
      ))}
      <circle cx={cx} cy={cy} r="6" fill="#e2e8f0" />
    </g>
  );
}

function Scooter() {
  return (
    <svg viewBox="0 0 400 260">
      <defs>
        <linearGradient id="beamG" x1="0" x2="1">
          <stop offset="0" stopColor="#fff6c8" stopOpacity=".9" />
          <stop offset="1" stopColor="#fff6c8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path className="beam" d="M326 76 L700 20 L700 170Z" fill="url(#beamG)" opacity="0" />
      <g className="exhaust" fill="rgba(220,220,220,.7)">
        <circle cx="30" cy="206" r="8" />
        <circle cx="14" cy="200" r="11" />
        <circle cx="-6" cy="192" r="14" />
      </g>
      <g className="sc-body">
        {/* delivery box */}
        <g className="sc-box">
          <rect x="36" y="58" width="96" height="72" rx="6" fill="#c99a62" stroke="#7a4a22" strokeWidth="3" />
          <rect x="36" y="58" width="96" height="14" fill="#b5532a" />
          <path d="M70 88 L98 88 L94 116 L74 116Z" fill="#b5532a" />
          <ellipse cx="84" cy="88" rx="14" ry="3.5" fill="#c8925a" />
        </g>
        <rect x="44" y="128" width="96" height="8" rx="3" fill="#3a3f45" />
        {/* body */}
        <path d="M56 196 Q52 136 128 128 L232 128 Q254 130 258 152 L272 196 Z" fill="#f2a33a" />
        <path d="M70 180 Q90 150 140 146" stroke="#ffd18a" strokeWidth="5" fill="none" strokeLinecap="round" />
        <rect x="140" y="184" width="130" height="14" rx="5" fill="#3a3f45" />
        <path d="M258 152 L298 70 L316 76 L290 196 L270 196Z" fill="#e8932a" />
        <path d="M296 72 L338 56" stroke="#2d2420" strokeWidth="7" strokeLinecap="round" />
        <circle cx="318" cy="78" r="10" fill="#fff3b0" stroke="#2d2420" strokeWidth="3" />
        <path d="M300 196 Q320 160 346 196Z" fill="#e8932a" />
        <path d="M110 126 Q160 110 228 122 L226 132 L112 134Z" fill="#2d2420" />
        <Wheel cx={92} cy={214} />
        <Wheel cx={322} cy={214} />
        {/* rider */}
        <path d="M186 132 L246 142 L242 186" stroke="#2d3748" strokeWidth="18" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="252" cy="190" rx="16" ry="7" fill="#1a1a1a" />
        <path d="M168 126 L198 56 Q210 48 226 58 L228 120 Z" fill="#e53e3e" />
        <path d="M218 72 L300 70" stroke="#e53e3e" strokeWidth="14" strokeLinecap="round" />
        <circle cx="302" cy="70" r="7" fill="#8d5524" />
        <circle cx="214" cy="38" r="19" fill="#8d5524" />
        <path d="M193 42 Q192 14 216 14 Q240 16 236 42 L226 40 Q214 26 200 44Z" fill="#c53030" />
        <path d="M222 30 Q240 30 238 46 L224 44Z" fill="rgba(170,220,255,.8)" />
      </g>
    </svg>
  );
}

function Tree({ c }) {
  return (
    <svg viewBox="0 0 160 300">
      <rect x="72" y="160" width="16" height="140" fill="#5a3a24" />
      <circle cx="80" cy="110" r="58" fill={c} />
      <circle cx="46" cy="150" r="38" fill={c} />
      <circle cx="116" cy="146" r="40" fill={c} />
    </svg>
  );
}

export default function Delivery() {
  const section = useRef(null);

  const far = useMemo(() => {
    const r = seeded(99);
    const out = [];
    let x = -2;
    while (x < 220) {
      const w = 4 + r() * 7;
      out.push({ x: +x.toFixed(3), w: +w.toFixed(3), h: +(18 + r() * 40).toFixed(3), c: ["#c08f74", "#a97b66", "#b88a7a"][Math.floor(r() * 3)] });
      x += w + r() * 2;
    }
    return out;
  }, []);
  const trees = useMemo(() => {
    const r = seeded(5);
    return Array.from({ length: 22 }, (_, i) => ({ x: +(i * 13 + r() * 6).toFixed(3), s: +(0.7 + r() * 0.5).toFixed(3), c: ["#4f7d3a", "#3d6b2e", "#6a9a45"][i % 3] }));
  }, []);

  useEffect(() => {
    const root = section.current;
    const ctx = gsap.context(() => {
      const pin = root.querySelector(".dl-pin");
      const temp = root.querySelector("#dlTemp");
      gsap.set(".pc", { y: -300, opacity: 0 });
      gsap.set("#flapL", { rotation: -125, transformOrigin: "0% 50%" });
      gsap.set("#flapR", { rotation: 125, transformOrigin: "100% 50%" });
      gsap.set(".sc-box", { scale: 0, transformOrigin: "50% 100%" });
      gsap.set(".dl-customer", { x: "70vw" });
      gsap.to(".sc-body", { y: -3, duration: 0.18, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(".exhaust circle", { x: -30, opacity: 0, scale: 1.8, transformOrigin: "50% 50%", duration: 0.8, stagger: 0.25, repeat: -1, ease: "sine.out" });

      const state = { t: 82 };
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "+=500%",
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      // packing
      tl.to(".pc", { y: 70, opacity: 1, duration: 0.5, stagger: 0.12, ease: "bounce.out" }, 0.1)
        .to("#straw", { opacity: 1, duration: 0.15 }, 0.95)
        .to("#flapL", { rotation: 0, duration: 0.25, ease: "power2.in" }, 1.1)
        .to("#flapR", { rotation: 0, duration: 0.25, ease: "power2.in" }, 1.2)
        .to("#tape", { attr: { height: 80 }, duration: 0.15 }, 1.45)
        .fromTo("#stamp", { scale: 2.4, opacity: 0, transformOrigin: "50% 50%" }, { scale: 1, opacity: 1, duration: 0.12, ease: "power4.in" }, 1.62)
        .to(".pack-caption", { opacity: 0, duration: 0.1 }, 1.85)
        .to(".pack-svg", { scale: 0.18, x: "-8vw", y: "22vh", duration: 0.35, ease: "power2.in" }, 1.9)
        .to(".pack-bg", { opacity: 0, duration: 0.25 }, 1.9)
        .to(".pack-svg", { opacity: 0, duration: 0.05 }, 2.22)
        .to(".sc-box", { scale: 1, duration: 0.15, ease: "back.out(3)" }, 2.18)
        .set(".pack-stage", { display: "none" }, 2.3);

      // ride across town into the night
      const R0 = 2.3;
      const RL = 3;
      tl.from(".dl-copy", { y: 40, opacity: 0, duration: 0.25 }, R0)
        .to("#dlFar", { x: () => -(window.innerWidth * 0.9), duration: RL }, R0)
        .to("#dlMid", { x: () => -(window.innerWidth * 2.0), duration: RL }, R0)
        .to("#dlFront", { x: () => -(window.innerWidth * 3.4), duration: RL }, R0)
        .to(".dl-road i", { "--road": "-4200px", duration: RL }, R0)
        .to(".wheel", { rotation: 360 * 16, transformOrigin: "50% 50%", duration: RL }, R0)
        .to(".speedlines", { opacity: 1, duration: 0.3 }, R0)
        .to(pin, { "--night": 1, duration: RL * 0.8 }, R0 + 0.3)
        .to(".dl-moon", { opacity: 1, y: -30, duration: 1 }, R0 + 1.5)
        .to(".beam", { opacity: 0.85, duration: 0.6 }, R0 + 1.5)
        .to(
          state,
          {
            t: 71,
            duration: RL,
            onUpdate: () => (temp.textContent = `${Math.round(state.t)}°C`),
          },
          R0
        )
        .to(".dl-meter .bar i", { scaleX: 0.84, duration: RL }, R0)
        // arrival
        .to(".speedlines", { opacity: 0, duration: 0.3 }, R0 + RL - 0.3)
        .to(".dl-customer", { x: 0, duration: 0.7, ease: "power2.out" }, R0 + RL - 0.7)
        .to(".dl-copy", { opacity: 0, y: -30, duration: 0.2 }, R0 + RL)
        .to(".dl-arrive", { opacity: 1, y: 0, duration: 0.3 }, R0 + RL + 0.1)
        .call(() => root.querySelector(".dl-customer .bubble").classList.add("show"), null, R0 + RL + 0.15)
        .to({}, { duration: 0.4 });

      tl.eventCallback("onUpdate", () => {
        const b = root.querySelector(".dl-customer .bubble");
        if (tl.time() < R0 + RL + 0.1) b.classList.remove("show");
      });

      gsap.to(".dl-customer .arm-l", { rotation: 150, transformOrigin: "50% 0%", duration: 0.35, repeat: -1, yoyo: true, ease: "sine.inOut" });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="delivery" ref={section}>
      <div className="dl-pin">
        <div className="dl-sky" />
        <div className="dl-moon" />
        <div className="dl-layer dl-far" id="dlFar">
          {far.map((b, i) => (
            <div key={i} className="bld" style={{ left: `${b.x}vw`, width: `${b.w}vw`, height: `${b.h}vh`, background: b.c }} />
          ))}
        </div>
        <div className="dl-layer dl-mid" id="dlMid">
          {trees.map((t, i) => (
            <div key={i} className="tree-wrap" style={{ left: `${t.x}vw`, height: `${30 * t.s}vh` }}>
              <Tree c={t.c} />
            </div>
          ))}
        </div>
        <div className="dl-road">
          <i />
        </div>
        <div className="scooter">
          <Scooter />
        </div>
        <div className="dl-layer dl-front" id="dlFront">
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} className="front-item post-wrap" style={{ left: `${20 + i * 38}vw` }}>
              <svg viewBox="0 0 40 300">
                <rect x="16" y="20" width="8" height="280" fill="#2d2420" />
                <rect x="4" y="20" width="32" height="10" rx="3" fill="#f2a33a" />
                <text x="20" y="60" textAnchor="middle" fontSize="12" fill="#fff" transform="rotate(90 20 60)">
                  KM {i * 2}
                </text>
              </svg>
            </div>
          ))}
        </div>
        <div className="speedlines">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>

        <div className="dl-customer">
          <div className="bubble">Abhi bhi garam! 😍</div>
          <Person skin="#f1c27d" shirt="#3182ce" pants="#2d3748" style="long" hair="#2b1a10" cup={false} />
        </div>

        <div className="dl-copy">
          <p className="eyebrow">Chapter 5</p>
          <h2>Delivered Hot</h2>
          <p>Packed, sealed and out the door. From our tapri to your home in 20 minutes, still steaming.</p>
          <div className="dl-meter">
            <span>Chai temperature</span>
            <b id="dlTemp">82°C</b>
            <div className="bar">
              <i />
            </div>
          </div>
        </div>
        <div className="dl-arrive">
          <h3>Delivered! ✓</h3>
          <p>Still hot, kulhad intact, smile guaranteed.</p>
        </div>

        <div className="pack-stage">
          <div className="pack-bg" />
          <svg viewBox="0 0 600 420" className="pack-svg">
            <defs>
              <linearGradient id="clayP" x1="0" x2="1">
                <stop offset="0" stopColor="#8f3f1c" />
                <stop offset=".45" stopColor="#c8673a" />
                <stop offset="1" stopColor="#7d3517" />
              </linearGradient>
            </defs>
            <ellipse cx="300" cy="384" rx="200" ry="16" fill="#000" opacity=".18" />
            <rect x="150" y="200" width="300" height="180" fill="#b98852" />
            <g id="packCups">
              {[175, 240, 305, 370].map((x) => (
                <g key={x} className="pc">
                  <path d={`M${x} 120 L${x + 50} 120 L${x + 43} 180 L${x + 7} 180Z`} fill="url(#clayP)" />
                  <ellipse cx={x + 25} cy="120" rx="25" ry="5" fill="#7d3517" />
                </g>
              ))}
            </g>
            <g id="straw" opacity="0" stroke="#e8c36a" strokeWidth="3" fill="none">
              <path d="M156 198 q20 -14 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" />
              <path d="M156 202 q20 -10 40 2 t40 -2 t40 2 t40 -2 t40 2 t40 -2 t40 2" />
            </g>
            <rect x="150" y="200" width="300" height="180" fill="#d4a56b" />
            <path d="M150 200 L450 200" stroke="#a57a45" strokeWidth="3" />
            <text x="300" y="296" textAnchor="middle" className="svg-box">KULHAD CHAI</text>
            <text x="300" y="330" textAnchor="middle" className="svg-box-s">FRAGILE · HANDLE WITH LOVE</text>
            <rect id="flapL" x="150" y="188" width="152" height="14" rx="3" fill="#e2b679" stroke="#a57a45" strokeWidth="2" />
            <rect id="flapR" x="298" y="188" width="152" height="14" rx="3" fill="#dcae70" stroke="#a57a45" strokeWidth="2" />
            <rect id="tape" x="286" y="184" width="28" height="0" fill="#f0d9a8" opacity=".95" />
            <g id="stamp" opacity="0">
              <circle cx="430" cy="320" r="44" fill="rgba(255,255,255,.15)" stroke="#c0392b" strokeWidth="5" />
              <text x="430" y="316" textAnchor="middle" className="svg-stamp">HOT</text>
              <text x="430" y="338" textAnchor="middle" className="svg-stamp-s">&amp; FRESH</text>
            </g>
          </svg>
          <div className="pack-caption">
            <h3>Packed with care</h3>
            <p>Every kulhad is cushioned in straw, boxed and sealed.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
