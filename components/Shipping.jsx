"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

const D = "M120 120 C220 60 320 200 420 160 S600 60 700 140 S900 260 860 360 S620 520 500 450 S260 520 180 420";
// Cities sit on the path's segment end-points.
const CITIES = [
  { x: 120, y: 120, name: "Our Tapri", dy: -26 },
  { x: 420, y: 160, name: "Lucknow", dy: 36 },
  { x: 700, y: 140, name: "Delhi", dy: -26 },
  { x: 860, y: 360, name: "Mumbai", dy: 38 },
  { x: 500, y: 450, name: "Bengaluru", dy: 40 },
  { x: 180, y: 420, name: "Kolkata", dy: 40 },
];
const TOTAL_KM = 4800;

export default function Shipping() {
  const section = useRef(null);

  useEffect(() => {
    const root = section.current;
    const ctx = gsap.context(() => {
      const path = root.querySelector("#routePath");
      const vehicle = root.querySelector("#vehicle");
      const icon = vehicle.querySelector("text");
      const km = root.querySelector("#shKm");
      const cityLabel = root.querySelector("#shCity");
      const cityEls = root.querySelectorAll(".city");
      const L = path.getTotalLength();

      // find each city's distance along the path
      const samples = 600;
      const cityLen = CITIES.map((c) => {
        let best = 0;
        let bd = Infinity;
        for (let i = 0; i <= samples; i++) {
          const pt = path.getPointAtLength((i / samples) * L);
          const d = (pt.x - c.x) ** 2 + (pt.y - c.y) ** 2;
          if (d < bd) {
            bd = d;
            best = (i / samples) * L;
          }
        }
        return best;
      });

      gsap.set(path, { strokeDasharray: L, strokeDashoffset: L });
      const st = { p: 0 };
      gsap.to(st, {
        p: 1,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "+=260%",
          pin: true,
          scrub: 0.6,
        },
        onUpdate: () => {
          const len = st.p * L;
          path.style.strokeDashoffset = L - len;
          const pt = path.getPointAtLength(len);
          vehicle.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
          icon.textContent = st.p < 0.4 ? "🚚" : st.p < 0.7 ? "🚆" : "✈️";
          km.textContent = Math.round(st.p * TOTAL_KM).toLocaleString("en-IN");
          let current = 0;
          cityEls.forEach((el, i) => {
            const on = len >= cityLen[i] - 2;
            el.classList.toggle("on", on);
            if (on) current = i;
          });
          cityLabel.textContent = CITIES[Math.min(CITIES.length - 1, current + (st.p < 1 ? 1 : 0))].name;
        },
      });

      gsap.from(".sh-head > *", { y: 50, opacity: 0, stagger: 0.1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 75%" } });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="shipping" ref={section}>
      <div className="sh-pin">
        <div className="sh-head">
          <p className="eyebrow">Chapter 6</p>
          <h2>Shipped Across the Country</h2>
          <p>Our handmade kulhads and chai premix go out by truck, train and plane to cafés and homes all over India.</p>
        </div>
        <div className="sh-map">
          <svg viewBox="0 0 1000 560">
            <defs>
              <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.6" fill="#e9c9a3" opacity=".3" />
              </pattern>
            </defs>
            <rect width="1000" height="560" fill="url(#dots)" />
            <path d={D} fill="none" stroke="#5a3424" strokeWidth="10" strokeLinecap="round" />
            <path d={D} fill="none" stroke="#7a4a32" strokeWidth="3" strokeDasharray="6 10" />
            <path id="routePath" d={D} fill="none" stroke="#f2a33a" strokeWidth="6" strokeLinecap="round" />
            {CITIES.map((c) => (
              <g key={c.name} className="city">
                <circle className="ping" cx={c.x} cy={c.y} r="12" />
                <circle className="city-dot" cx={c.x} cy={c.y} r="11" />
                <text x={c.x} y={c.y + c.dy} textAnchor="middle">{c.name}</text>
              </g>
            ))}
            <g id="vehicle" transform="translate(120 120)">
              <circle r="27" fill="#f2a33a" stroke="#fff3d6" strokeWidth="3" />
              <text y="9" textAnchor="middle" fontSize="26">🚚</text>
            </g>
          </svg>
          <div className="sh-legend">
            <div>
              <b id="shKm">0</b>
              <span>km travelled</span>
            </div>
            <div>
              <b id="shCity">Lucknow</b>
              <span>Next stop</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
