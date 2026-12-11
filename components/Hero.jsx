"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

// Marigold toran (garland) hung across the top of the hero.
function Toran() {
  const W = 1440;
  const flowers = [];
  for (let i = 0; i <= 72; i++) {
    const x = (i / 72) * W;
    const y = 14 + Math.sin(((x % 360) / 360) * Math.PI) * 34;
    flowers.push({ x: +x.toFixed(2), y: +y.toFixed(2), c: i % 2 ? "#ffb020" : "#ff7a1a" });
  }
  const drops = [];
  for (let x = 180; x < W; x += 360) drops.push(x);
  return (
    <svg viewBox="0 0 1440 120" preserveAspectRatio="xMidYMin slice">
      {flowers.map((f, i) => (
        <circle key={i} cx={f.x} cy={f.y} r="10" fill={f.c} stroke="#e0601a" strokeWidth="1.5" />
      ))}
      {drops.map((x, i) => (
        <g key={i} className="drop" style={{ animationDelay: `${i * 0.4}s` }}>
          {[0, 1, 2, 3].map((k) => (
            <circle key={k} cx={x} cy={52 + k * 14} r="7" fill={k % 2 ? "#ff7a1a" : "#ffb020"} />
          ))}
          <path d={`M${x} 104 q-10 6 0 16 q10 -10 0 -16Z`} fill="#3f6b3a" />
        </g>
      ))}
    </svg>
  );
}

export default function Hero() {
  const section = useRef(null);
  const canvas = useRef(null);

  useEffect(() => {
    let scene3d;
    let cancelled = false;
    import("@/lib/three/heroScene").then(({ createHeroScene }) => {
      if (cancelled || !canvas.current) return;
      scene3d = createHeroScene(canvas.current);
    });

    const ctx = gsap.context(() => {
      // scroll parallax: each layer drifts at its own depth
      gsap.utils.toArray("[data-depth]").forEach((el) => {
        const depth = parseFloat(el.dataset.depth);
        gsap.to(el, {
          yPercent: depth * 45,
          ease: "none",
          scrollTrigger: { trigger: section.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
      gsap.to(".hero-copy", {
        yPercent: -40,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: section.current, start: "top top", end: "70% top", scrub: true },
      });
      gsap.to(".toran", {
        y: -120,
        ease: "none",
        scrollTrigger: { trigger: section.current, start: "top top", end: "40% top", scrub: true },
      });
      gsap.to({}, {
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
          onUpdate: (s) => scene3d?.setScroll(s.progress),
        },
      });

      // intro, once the loader lifts
      gsap.set(".h-line > span", { yPercent: 110 });
      gsap.set([".hero-copy .eyebrow", ".hero-sub", ".hero-btns", ".scroll-hint"], { opacity: 0, y: 30 });
      const intro = () =>
        gsap
          .timeline()
          .to(".h-line > span", { yPercent: 0, duration: 1.1, stagger: 0.12, ease: "power4.out" })
          .to([".hero-copy .eyebrow", ".hero-sub", ".hero-btns", ".scroll-hint"], { opacity: 1, y: 0, stagger: 0.1, duration: 0.8, ease: "power3.out" }, "-=.7")
          .fromTo("#hero3d", { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 1.4, ease: "power3.out" }, 0);
      window.addEventListener("kulhad:ready", intro, { once: true });
      return () => window.removeEventListener("kulhad:ready", intro);
    }, section);

    // pointer parallax for the backdrop layers
    const layers = gsap.utils.toArray("[data-depth]", section.current).map((el) => ({
      x: gsap.quickTo(el, "x", { duration: 1, ease: "power3" }),
      d: parseFloat(el.dataset.depth),
    }));
    const onMove = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      layers.forEach((l) => l.x(-nx * 60 * l.d));
    };
    window.addEventListener("pointermove", onMove);

    return () => {
      cancelled = true;
      window.removeEventListener("pointermove", onMove);
      ctx.revert();
      scene3d?.dispose();
    };
  }, []);

  return (
    <section id="hero" ref={section}>
      <div className="hero-sky" />
      <div className="hero-sun" data-depth="0.15" />
      <div className="hero-clouds" data-depth="0.3">
        <span className="cloud c1" />
        <span className="cloud c2" />
        <span className="cloud c3" />
        <span className="cloud c4" />
      </div>
      <svg className="hero-hills far" data-depth="0.45" viewBox="0 0 1440 400" preserveAspectRatio="none">
        <path d="M0 260 Q180 150 360 230 T720 210 T1080 230 T1440 190 V400 H0Z" fill="#e7a76b" />
      </svg>
      <svg className="hero-hills mid" data-depth="0.65" viewBox="0 0 1440 400" preserveAspectRatio="none">
        <path d="M0 300 Q240 210 480 290 T960 270 T1440 260 V400 H0Z" fill="#c9783f" />
      </svg>
      <svg className="hero-hills near" data-depth="0.9" viewBox="0 0 1440 400" preserveAspectRatio="none">
        <path d="M0 340 Q320 280 640 330 T1280 320 T1440 310 V400 H0Z" fill="#8f4723" />
      </svg>
      <div className="toran">
        <Toran />
      </div>

      <canvas id="hero3d" ref={canvas} />

      <div className="hero-copy">
        <p className="eyebrow">Fresh from the bhatti · Served since sunrise</p>
        <h1>
          <span className="h-line">
            <span>Mitti ki Khushboo,</span>
          </span>
          <span className="h-line accent">
            <span>Chai ka Jaadu.</span>
          </span>
        </h1>
        <p className="hero-sub">
          Hand-shaped clay kulhads and slow-boiled masala chai. Scroll to follow every step, from riverbank clay to the first “Waah!”
        </p>
        <div className="hero-btns">
          <a href="#kulhad-making" className="btn btn-primary">Begin the journey</a>
          <a href="#menu" className="btn btn-ghost">See the menu</a>
        </div>
      </div>

      <div className="scroll-hint">
        <span>Scroll</span>
        <i />
      </div>
    </section>
  );
}
