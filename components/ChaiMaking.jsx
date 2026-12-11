"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

const CARDS = [
  ["Chulha Jalao", "Light the flame. Good chai needs patience."],
  ["Paani", "Fresh water: one cup for each kulhad, plus a little extra for the pot."],
  ["Adrak & Elaichi", "Ginger and green cardamom, crushed fresh in the khal-batta."],
  ["Chai Patti", "Strong Assam CTC leaves. Watch the water turn amber."],
  ["Doodh", "Full-cream milk, poured in a slow, steady stream."],
  ["Cheeni", "Just enough sugar to round off the spice."],
  ["Ubaal ×3", "Let it rise and settle three times. That is what makes it kadak."],
  ["Kulhad Mein", "Strain it into the kulhad, and the clay adds its own earthy aroma."],
];

export default function ChaiMaking() {
  const section = useRef(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const q = (s) => section.current.querySelector(s);
      gsap.set("#flames", { scale: 0, svgOrigin: "560 476" });
      gsap.set(["#waterStream", "#milkStream", "#chaiStream"], { attr: { height: 0 } });
      gsap.set("#leaves", { opacity: 0 });
      gsap.set("#sugar rect", { y: -240, opacity: 0 });
      gsap.set("#spices > *", { opacity: 0 });
      gsap.set("#kulhadCM", { x: 320 });

      let lastIdx = -1;
      const boilCount = q("#boilCount");
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: "+=720%",
          pin: true,
          scrub: 0.7,
          onUpdate: (s) => {
            const idx = Math.min(7, Math.floor(s.progress * 8.0001));
            if (idx !== lastIdx) {
              lastIdx = idx;
              setStep(idx);
            }
            const t = tl.time();
            boilCount.textContent = t < 6.35 ? "×1" : t < 6.65 ? "×2" : "×3";
          },
        },
      });

      // 0 — flame
      tl.to("#stoveLed", { opacity: 1, duration: 0.2 }, 0.05)
        .to("#flames", { scale: 1, duration: 0.5, ease: "back.out(2)" }, 0.15)
        .to("#stoveGlow", { opacity: 1, duration: 0.6 }, 0.15);

      // 1 — water
      tl.to("#jug", { opacity: 1, duration: 0.12 }, 1)
        .fromTo("#jug", { x: -120, y: -40 }, { x: 0, y: 0, duration: 0.2 }, 1)
        .to("#jug", { rotation: 55, svgOrigin: "430 226", duration: 0.2 }, 1.2)
        .to("#waterStream", { attr: { height: 230 }, duration: 0.12 }, 1.35)
        .to("#liquid", { attr: { y: 405 }, duration: 0.4 }, 1.4)
        .to("#liqTop", { attr: { cy: 405 }, duration: 0.4 }, 1.4)
        .to("#waterStream", { attr: { y: 466, height: 0 }, duration: 0.1 }, 1.8)
        .to("#jug", { rotation: 0, x: -120, opacity: 0, duration: 0.15 }, 1.85);

      // 2 — ginger & cardamom
      tl.to("#mortar", { opacity: 1, duration: 0.1 }, 2)
        .fromTo("#mortar", { y: 80 }, { y: 0, duration: 0.15, ease: "back.out(1.6)" }, 2)
        .to("#spices > *", { opacity: 1, duration: 0.05 }, 2.1)
        .to("#pestle", { y: -36, duration: 0.06, repeat: 5, yoyo: true, ease: "power1.inOut" }, 2.12)
        .to("#spices > *", { scale: 0.7, transformOrigin: "50% 50%", duration: 0.3 }, 2.12)
        .to("#spices > *", {
          keyframes: { x: [0, -190, -380], y: [0, -200, -80] },
          duration: 0.35,
          stagger: 0.03,
          ease: "power1.in",
        }, 2.5)
        .to("#spices > *", { opacity: 0, duration: 0.05 }, 2.92)
        .to("#liquid", { fill: "#b7d6a0", duration: 0.2 }, 2.8)
        .to("#liqTop", { fill: "#d8ecc0", duration: 0.2 }, 2.8)
        .to("#mortar", { opacity: 0, y: 80, duration: 0.1 }, 2.9);

      // 3 — tea leaves
      tl.to(["#tin", "#spoon"], { opacity: 1, duration: 0.1 }, 3)
        .fromTo("#tin", { x: -200 }, { x: 0, duration: 0.15 }, 3)
        .fromTo("#spoon", { rotation: -25, svgOrigin: "330 250" }, { rotation: 8, svgOrigin: "330 250", duration: 0.2 }, 3.1)
        .to("#leaves", { opacity: 1, duration: 0.02 }, 3.28)
        .to("#leaves ellipse", { y: () => 90 + Math.random() * 40, x: () => (Math.random() - 0.5) * 120, rotation: () => Math.random() * 360, duration: 0.25, stagger: 0.015 }, 3.3)
        .to("#leaves", { opacity: 0, duration: 0.05 }, 3.62)
        .to("#potLeaves", { opacity: 1, duration: 0.1 }, 3.55)
        .to("#liquid", { fill: "#9b5a2a", duration: 0.3 }, 3.55)
        .to("#liqTop", { fill: "#b8743e", duration: 0.3 }, 3.55)
        .to(["#tin", "#spoon"], { opacity: 0, duration: 0.1 }, 3.88);

      // 4 — milk
      tl.to("#milkPan", { opacity: 1, duration: 0.1 }, 4)
        .fromTo("#milkPan", { x: 200, y: -60 }, { x: 0, y: 0, duration: 0.2 }, 4)
        .to("#milkPan", { rotation: -60, svgOrigin: "646 172", duration: 0.2 }, 4.2)
        .to("#milkStream", { attr: { height: 260 }, duration: 0.12 }, 4.33)
        .to("#liquid", { fill: "#c8925a", attr: { y: 372 }, duration: 0.4 }, 4.4)
        .to("#liqTop", { fill: "#ddb07a", attr: { cy: 372 }, duration: 0.4 }, 4.4)
        .to("#potLeaves", { opacity: 0.4, y: -30, duration: 0.4 }, 4.4)
        .to("#milkStream", { attr: { y: 432, height: 0 }, duration: 0.1 }, 4.8)
        .to("#milkPan", { rotation: 0, x: 200, opacity: 0, duration: 0.15 }, 4.85);

      // 5 — sugar
      tl.to("#sugar rect", { opacity: 1, duration: 0.05 }, 5.05)
        .to("#sugar rect", { y: 240, rotation: () => Math.random() * 180, transformOrigin: "50% 50%", duration: 0.35, stagger: 0.06, ease: "power2.in" }, 5.1)
        .to("#sugar rect", { opacity: 0, duration: 0.08, stagger: 0.06 }, 5.42);

      // 6 — boil ×3
      tl.to("#flames", { scale: 1.3, duration: 0.2 }, 6)
        .to(["#bubbles", "#potSteam", "#boilBadge"], { opacity: 1, duration: 0.15 }, 6.02)
        .to("#foam", { opacity: 1, duration: 0.15 }, 6.1)
        .to("#liquid", { attr: { y: 336 }, duration: 0.2, ease: "power2.out" }, 6.1)
        .to("#liqTop", { attr: { cy: 336 }, duration: 0.2, ease: "power2.out" }, 6.1)
        .to("#liquid", { attr: { y: 372 }, duration: 0.12 }, 6.32)
        .to("#liqTop", { attr: { cy: 372 }, duration: 0.12 }, 6.32)
        .to("#liquid", { attr: { y: 334 }, duration: 0.15, ease: "power2.out" }, 6.46)
        .to("#liqTop", { attr: { cy: 334 }, duration: 0.15, ease: "power2.out" }, 6.46)
        .to("#liquid", { attr: { y: 372 }, duration: 0.1 }, 6.62)
        .to("#liqTop", { attr: { cy: 372 }, duration: 0.1 }, 6.62)
        .to("#liquid", { attr: { y: 332 }, duration: 0.15, ease: "power2.out" }, 6.74)
        .to("#liqTop", { attr: { cy: 332 }, duration: 0.15, ease: "power2.out" }, 6.74)
        .to("#liquid", { fill: "#b9814a", duration: 0.3 }, 6.6)
        .to("#boilBadge", { scale: 1.15, svgOrigin: "790 300", duration: 0.05, yoyo: true, repeat: 5 }, 6.3);

      // 7 — strain into kulhad
      tl.to(["#boilBadge", "#foam"], { opacity: 0, duration: 0.08 }, 7)
        .to("#flames", { scale: 0, duration: 0.15 }, 7)
        .to("#stoveGlow", { opacity: 0, duration: 0.15 }, 7)
        .to("#kulhadCM", { opacity: 1, x: 0, duration: 0.15, ease: "power2.out" }, 7)
        .to("#strainer", { opacity: 1, duration: 0.1 }, 7.1)
        .fromTo("#strainer", { y: -60 }, { y: 0, duration: 0.12 }, 7.1)
        .to("#potMove", { x: 235, y: -60, duration: 0.15, ease: "power2.inOut" }, 7.12)
        .to("#pot", { rotation: 52, svgOrigin: "670 330", duration: 0.12 }, 7.26)
        .to("#potSteam", { opacity: 0, duration: 0.1 }, 7.15)
        .to("#chaiStream", { attr: { height: 262 }, duration: 0.08 }, 7.36)
        .to("#kulFill", { attr: { y: 568 }, duration: 0.36 }, 7.4)
        .to("#liquid", { attr: { y: 440 }, duration: 0.36 }, 7.4)
        .to("#liqTop", { attr: { cy: 440 }, duration: 0.36 }, 7.4)
        .to("#chaiStream", { attr: { y: 538, height: 0 }, duration: 0.06 }, 7.76)
        .to("#pot", { rotation: 0, duration: 0.1 }, 7.8)
        .to("#potMove", { x: 0, y: 0, duration: 0.14 }, 7.84)
        .to(["#strainer", "#bubbles"], { opacity: 0, duration: 0.06 }, 7.8)
        .to("#kulSteam", { opacity: 1, duration: 0.1 }, 7.84)
        .to("#ready", { opacity: 1, duration: 0.08 }, 7.86)
        .fromTo("#ready text", { scale: 0.4, svgOrigin: "910 420" }, { scale: 1, svgOrigin: "910 420", duration: 0.1, ease: "back.out(2.5)" }, 7.86)
        .to({}, { duration: 0.06 });

      gsap.from(".cm-head > *", {
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: section.current, start: "top 75%" },
      });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section id="chai-making" ref={section}>
      <div className="cm-pin">
        <div className="cm-head">
          <p className="eyebrow">Chapter 2</p>
          <h2>Chai, Step by Step</h2>
        </div>

        <svg className="cm-svg" viewBox="150 80 920 600" preserveAspectRatio="xMidYMid meet" aria-label="Animated tea making">
          <defs>
            <clipPath id="potClip">
              <path d="M458 334 L662 334 L654 450 Q650 464 632 464 L488 464 Q470 464 466 450 Z" />
            </clipPath>
            <clipPath id="kulClip">
              <path d="M866 558 L954 558 L941 650 L879 650 Z" />
            </clipPath>
            <linearGradient id="steel" x1="0" x2="1">
              <stop offset="0" stopColor="#9aa3ad" />
              <stop offset=".35" stopColor="#eef1f4" />
              <stop offset=".6" stopColor="#b8c0c8" />
              <stop offset="1" stopColor="#7d868f" />
            </linearGradient>
            <linearGradient id="clayG" x1="0" x2="1">
              <stop offset="0" stopColor="#8f3f1c" />
              <stop offset=".45" stopColor="#c8673a" />
              <stop offset="1" stopColor="#7d3517" />
            </linearGradient>
            <linearGradient id="woodG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#7a4a2a" />
              <stop offset="1" stopColor="#4a2a17" />
            </linearGradient>
            <radialGradient id="glowG">
              <stop offset="0" stopColor="#ffb347" stopOpacity=".7" />
              <stop offset="1" stopColor="#ffb347" stopOpacity="0" />
            </radialGradient>
          </defs>

          <g opacity=".14">
            <path d="M0 80 H1200 M0 200 H1200 M0 320 H1200 M0 440 H1200 M150 0 V560 M350 0 V560 M550 0 V560 M750 0 V560 M950 0 V560 M1150 0 V560" stroke="#fff" strokeWidth="2" />
          </g>
          <ellipse id="stoveGlow" cx="560" cy="490" rx="240" ry="100" fill="url(#glowG)" opacity="0" />

          {/* counter */}
          <rect x="0" y="560" width="1200" height="140" fill="url(#woodG)" />
          <rect x="0" y="556" width="1200" height="10" fill="#9a6338" />

          {/* stove */}
          <g id="stove">
            <rect x="430" y="488" width="260" height="72" rx="10" fill="#2e211a" />
            <rect x="445" y="500" width="230" height="10" rx="5" fill="#4a372b" />
            <circle cx="660" cy="535" r="10" fill="#c9a227" />
            <circle id="stoveLed" cx="460" cy="535" r="6" fill="#ff5a1f" opacity=".2" />
            <rect x="470" y="474" width="180" height="14" rx="4" fill="#1d1511" />
          </g>
          <g id="flames">
            <path className="fl" d="M490 476 Q482 450 496 432 Q498 452 510 458 Q512 440 506 426 Q528 446 520 476Z" fill="#ff7a1a" />
            <path className="fl" d="M525 476 Q515 444 534 420 Q538 446 548 452 Q552 430 544 414 Q570 444 556 476Z" fill="#ffb020" />
            <path className="fl" d="M562 476 Q552 440 572 414 Q576 444 588 450 Q592 428 584 410 Q612 444 596 476Z" fill="#ff7a1a" />
            <path className="fl" d="M602 476 Q594 448 610 428 Q612 450 622 456 Q626 438 620 424 Q642 448 632 476Z" fill="#ffb020" />
            <path className="fl" d="M640 476 Q634 456 644 442 Q648 458 656 460 Q658 448 654 438 Q670 456 664 476Z" fill="#ff7a1a" />
          </g>

          {/* pot (patila) — x-ray style so you can watch the chai change */}
          <g id="potMove">
          <g id="pot">
            <g clipPath="url(#potClip)">
              <rect id="liquid" x="440" y="470" width="240" height="220" fill="#8fd0e8" opacity=".9" />
              <ellipse id="liqTop" cx="560" cy="470" rx="100" ry="7" fill="#c9ecf7" />
              <g id="bubbles" opacity="0">
                {[[490, 455, 5], [520, 458, 7], [555, 452, 4], [585, 457, 6], [615, 454, 5], [640, 458, 4], [505, 450, 3], [600, 449, 3]].map(([cx, cy, r], i) => (
                  <circle key={i} cx={cx} cy={cy} r={r} />
                ))}
              </g>
              <g id="potLeaves" opacity="0">
                <ellipse cx="500" cy="420" rx="6" ry="3" fill="#2f2a14" />
                <ellipse cx="540" cy="430" rx="5" ry="2" fill="#3b3318" />
                <ellipse cx="575" cy="418" rx="6" ry="3" fill="#2f2a14" />
                <ellipse cx="610" cy="428" rx="5" ry="2" fill="#3b3318" />
                <ellipse cx="635" cy="420" rx="4" ry="2" fill="#2f2a14" />
              </g>
              <rect id="foam" x="440" y="326" width="240" height="18" rx="8" fill="#f3dcb8" opacity="0" />
            </g>
            <path d="M452 330 L668 330 L660 452 Q656 470 634 470 L486 470 Q464 470 460 452 Z" fill="url(#steel)" opacity=".22" />
            <path d="M452 330 L668 330 L660 452 Q656 470 634 470 L486 470 Q464 470 460 452 Z" fill="none" stroke="#5f6870" strokeWidth="4" />
            <path d="M476 350 L470 440" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".5" />
            <rect x="444" y="324" width="232" height="12" rx="6" fill="url(#steel)" stroke="#5f6870" strokeWidth="2" />
            <path d="M444 340 Q414 340 410 356" stroke="#4a4f55" strokeWidth="9" fill="none" strokeLinecap="round" />
            <path d="M676 340 Q706 340 710 356" stroke="#4a4f55" strokeWidth="9" fill="none" strokeLinecap="round" />
          </g>
          </g>
          <g id="potSteam" opacity="0">
            <path className="steam s1" d="M510 310 q-18 -28 0 -56 q18 -28 0 -56" />
            <path className="steam s2" d="M560 300 q-18 -28 0 -56 q18 -28 0 -56" />
            <path className="steam s3" d="M610 310 q-18 -28 0 -56 q18 -28 0 -56" />
          </g>

          {/* water jug */}
          <g id="jug" opacity="0">
            <path d="M398 190 Q392 250 410 262 L452 262 Q470 250 462 190 Z" fill="url(#steel)" stroke="#5f6870" strokeWidth="3" />
            <path d="M462 196 L492 180 L486 192 L464 210Z" fill="#aeb6be" stroke="#5f6870" strokeWidth="2" />
            <path d="M398 205 Q372 210 380 238 Q384 250 402 246" stroke="#5f6870" strokeWidth="6" fill="none" />
            <ellipse cx="430" cy="190" rx="32" ry="6" fill="#dfe5ea" stroke="#5f6870" strokeWidth="2" />
          </g>
          <rect id="waterStream" x="484" y="236" width="10" height="230" rx="5" fill="#8fd0e8" opacity=".9" />

          {/* mortar & pestle */}
          <g id="mortar" opacity="0">
            <g id="pestle">
              <rect x="932" y="430" width="18" height="96" rx="9" fill="#6b5a4c" transform="rotate(18 940 480)" />
            </g>
            <path d="M880 500 Q880 560 940 562 Q1000 560 1000 500 Z" fill="#8b7b6b" />
            <ellipse cx="940" cy="500" rx="60" ry="10" fill="#6b5a4c" />
            <text x="940" y="604" textAnchor="middle" className="svg-label">Adrak · Elaichi</text>
          </g>
          <g id="spices">
            <path d="M920 492 l12 -6 l10 6 l-4 10 l-14 2Z" fill="#e5c07b" />
            <path d="M948 490 l10 -4 l8 8 l-8 6 l-10 -3Z" fill="#d9b26a" />
            <ellipse cx="935" cy="488" rx="7" ry="4" fill="#7fae4d" />
            <ellipse cx="958" cy="492" rx="7" ry="4" fill="#6c9b3e" />
            <path d="M968 494 l9 -5 l6 7 l-7 5Z" fill="#e5c07b" />
          </g>

          {/* tea tin + spoon + leaves */}
          <g id="tin" opacity="0">
            <rect x="200" y="380" width="120" height="176" rx="10" fill="#b3261e" />
            <rect x="200" y="380" width="120" height="22" rx="6" fill="#7d1912" />
            <rect x="212" y="430" width="96" height="70" rx="6" fill="#f2c14e" />
            <text x="260" y="460" textAnchor="middle" className="svg-tin">CHAI</text>
            <text x="260" y="486" textAnchor="middle" className="svg-tin">PATTI</text>
          </g>
          <g id="spoon" opacity="0">
            <path d="M330 250 L470 300" stroke="#9aa3ad" strokeWidth="7" strokeLinecap="round" />
            <ellipse cx="490" cy="306" rx="26" ry="12" fill="#b8c0c8" stroke="#5f6870" strokeWidth="2" />
          </g>
          <g id="leaves">
            {[[488, 306, 5], [496, 304, 4], [502, 308, 5], [490, 310, 4], [498, 300, 5], [484, 302, 3], [506, 303, 4], [494, 312, 5], [500, 298, 4], [486, 308, 4]].map(([cx, cy, rx], i) => (
              <ellipse key={i} cx={cx} cy={cy} rx={rx} ry="2.4" fill={i % 2 ? "#3b3318" : "#2f2a14"} />
            ))}
          </g>

          {/* milk pan */}
          <g id="milkPan" opacity="0">
            <path d="M650 170 L750 170 L744 236 Q740 248 726 248 L674 248 Q660 248 656 236 Z" fill="url(#steel)" stroke="#5f6870" strokeWidth="3" />
            <rect x="646" y="164" width="108" height="10" rx="5" fill="#dfe5ea" stroke="#5f6870" strokeWidth="2" />
            <rect x="750" y="182" width="90" height="12" rx="6" fill="#3a3f45" />
            <ellipse cx="700" cy="172" rx="48" ry="5" fill="#fffaf0" />
            <path d="M646 168 L634 160 L646 176Z" fill="#dfe5ea" stroke="#5f6870" strokeWidth="2" />
          </g>
          <rect id="milkStream" x="630" y="172" width="12" height="260" rx="6" fill="#fffaf0" />

          {/* sugar */}
          <g id="sugar">
            <rect x="530" y="150" width="16" height="16" rx="3" fill="#fff" stroke="#e6dccb" />
            <rect x="560" y="130" width="16" height="16" rx="3" fill="#fff" stroke="#e6dccb" />
            <rect x="590" y="160" width="16" height="16" rx="3" fill="#fff" stroke="#e6dccb" />
            <rect x="545" y="110" width="14" height="14" rx="3" fill="#fff" stroke="#e6dccb" />
            <rect x="578" y="95" width="14" height="14" rx="3" fill="#fff" stroke="#e6dccb" />
          </g>

          <g id="boilBadge" opacity="0">
            <circle cx="790" cy="300" r="46" fill="#3b1f12" stroke="#f2a33a" strokeWidth="3" />
            <text x="790" y="292" textAnchor="middle" className="svg-badge-s">UBAAL</text>
            <text x="790" y="324" textAnchor="middle" className="svg-badge" id="boilCount">×1</text>
          </g>

          {/* kulhad + strainer */}
          <g id="kulhadCM" opacity="0">
            <ellipse cx="910" cy="654" rx="46" ry="7" fill="#000" opacity=".25" />
            <path d="M864 556 L956 556 L943 652 Q910 660 877 652 Z" fill="url(#clayG)" />
            <g clipPath="url(#kulClip)">
              <rect id="kulFill" x="860" y="652" width="100" height="100" fill="#c8925a" />
            </g>
            <path d="M864 556 L956 556 L943 652 Q910 660 877 652 Z" fill="none" stroke="#6e2d12" strokeWidth="3" />
            <ellipse cx="910" cy="556" rx="46" ry="8" fill="none" stroke="#a54d25" strokeWidth="5" />
            <path d="M880 600 Q910 606 940 600" stroke="#e08a5a" strokeWidth="2" fill="none" opacity=".6" />
          </g>
          <g id="strainer" opacity="0">
            <ellipse cx="910" cy="540" rx="40" ry="10" fill="#c9cfd5" stroke="#5f6870" strokeWidth="3" />
            <path d="M872 540 Q910 580 948 540" fill="#9aa3ad" opacity=".7" />
            <path d="M950 536 L1010 512" stroke="#3a3f45" strokeWidth="8" strokeLinecap="round" />
          </g>
          <rect id="chaiStream" x="902" y="276" width="12" height="262" rx="6" fill="#c8925a" />
          <g id="kulSteam" opacity="0">
            <path className="steam s1" d="M890 540 q-14 -22 0 -44 q14 -22 0 -44" />
            <path className="steam s2" d="M912 536 q-14 -22 0 -44 q14 -22 0 -44" />
            <path className="steam s3" d="M934 540 q-14 -22 0 -44 q14 -22 0 -44" />
          </g>
          <g id="ready" opacity="0">
            <text x="910" y="420" textAnchor="middle" className="svg-ready">Taiyaar!</text>
            <g className="spark" fill="#ffcf4d">
              <path d="M800 470 l6 14 l14 6 l-14 6 l-6 14 l-6 -14 l-14 -6 l14 -6Z" />
              <path d="M1010 440 l5 11 l11 5 l-11 5 l-5 11 l-5 -11 l-11 -5 l11 -5Z" />
              <path d="M1020 570 l4 9 l9 4 l-9 4 l-4 9 l-4 -9 l-9 -4 l9 -4Z" />
            </g>
          </g>
        </svg>

        <div className="cm-cards">
          {CARDS.map(([h, p], i) => (
            <article key={h} className={`cm-card${i === step ? " active" : ""}`}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <h3>{h}</h3>
              <p>{p}</p>
            </article>
          ))}
        </div>
        <div className="cm-dots">
          {CARDS.map((c, i) => (
            <i key={i} className={i <= step ? "on" : ""} />
          ))}
        </div>
      </div>
    </section>
  );
}
