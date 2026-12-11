"use client";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const STEPS = [
  ["Mitti: the clay", "Fine river clay, sieved and soaked overnight until it is soft."],
  ["Goondhna: kneading", "Kneaded by hand until smooth, pressing out every air bubble."],
  ["Chaak: the potter's wheel", "Centred on the spinning wheel and pulled up into a cup in seconds."],
  ["Sukhana: sun drying", "Set out in rows in the sun until the wet clay turns pale and firm."],
  ["Bhatti: kiln firing", "Fired at about 700°C. It goes in grey and comes out terracotta red."],
];
const BOUNDS = [0, 0.08, 0.2, 0.55, 0.75];

const range = (p, a, b) => Math.min(1, Math.max(0, (p - a) / (b - a)));

export default function KulhadMaking() {
  const section = useRef(null);
  const canvas = useRef(null);

  useEffect(() => {
    let scene3d;
    let cancelled = false;
    let latest = 0;
    import("@/lib/three/wheelScene").then(({ createWheelScene }) => {
      if (cancelled || !canvas.current) return;
      scene3d = createWheelScene(canvas.current);
      scene3d.setProgress(latest);
    });

    const root = section.current;
    const items = root.querySelectorAll(".km-steps li");
    const fire = root.querySelector(".km-fire");
    const rays = root.querySelector(".km-sunrays");
    const temp = root.querySelector(".km-temp");
    const tempN = root.querySelector("#kmTemp");
    const bar = root.querySelector(".km-progress span");
    let active = -1;

    const st = ScrollTrigger.create({
      trigger: root,
      start: "top top",
      end: "+=420%",
      pin: true,
      scrub: true,
      onUpdate: (s) => {
        const p = s.progress;
        latest = p;
        scene3d?.setProgress(p);
        let step = 0;
        BOUNDS.forEach((b, i) => p >= b && (step = i));
        if (step !== active) {
          active = step;
          items.forEach((li, i) => li.classList.toggle("active", i === step));
        }
        bar.style.transform = `scaleX(${p})`;
        const glow = Math.sin(Math.min(1, range(p, 0.76, 1) / 0.75) * Math.PI);
        fire.style.opacity = (p > 0.76 && p < 0.99 ? glow : 0).toFixed(3);
        rays.style.opacity = (range(p, 0.55, 0.62) * (1 - range(p, 0.72, 0.77))).toFixed(3);
        temp.style.opacity = range(p, 0.74, 0.78).toFixed(3);
        const f = range(p, 0.76, 1);
        const t = f < 0.55 ? 25 + (f / 0.55) * 675 : 700 - ((f - 0.55) / 0.45) * 640;
        tempN.textContent = Math.round(t);
      },
    });
    items[0].classList.add("active");

    const ctx = gsap.context(() => {
      gsap.from(".km-text > *", {
        y: 60,
        opacity: 0,
        stagger: 0.12,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: root, start: "top 70%" },
      });
      gsap.to(".km-bg-text", {
        xPercent: -30,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "+=420%", scrub: true },
      });
    }, root);

    return () => {
      cancelled = true;
      ctx.revert();
      st.kill();
      scene3d?.dispose();
    };
  }, []);

  return (
    <section id="kulhad-making" ref={section}>
      <div className="km-pin">
        <div className="km-bg-text">मिट्टी</div>
        <div className="km-text">
          <p className="eyebrow">Chapter 1</p>
          <h2>How a Kulhad is Born</h2>
          <ol className="km-steps">
            {STEPS.map(([h, p], i) => (
              <li key={h}>
                <b>{String(i + 1).padStart(2, "0")}</b>
                <div>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="km-stage">
          <canvas id="wheel3d" ref={canvas} />
          <div className="km-sunrays" />
          <div className="km-fire">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="km-temp">
            <span id="kmTemp">25</span>°C
          </div>
        </div>
        <div className="km-progress">
          <span />
        </div>
      </div>
    </section>
  );
}
