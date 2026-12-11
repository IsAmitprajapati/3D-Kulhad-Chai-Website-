"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { DEVELOPER, OPEN_EVENT } from "./developer";
import { ArrowUpRightIcon, GlobeIcon, InfoIcon, LinkedInIcon, MailIcon, PhoneIcon, WhatsAppIcon, XIcon } from "./icons";

const LINKS = [
  { label: "Website", value: "amitprajapati.co.in", href: DEVELOPER.website, external: true, icon: <GlobeIcon /> },
  { label: "LinkedIn", value: "in/itsamitprajapati", href: DEVELOPER.linkedin, external: true, icon: <LinkedInIcon style={{ color: "#0A66C2" }} /> },
  { label: "Email", value: DEVELOPER.email, href: `mailto:${DEVELOPER.email}`, icon: <MailIcon /> },
];

const SEEN_KEY = "kulhad:dev-intro-seen";

/** Developer popup. Opens once per session after the loader, and whenever a credit chip is clicked. */
export default function DeveloperIntro() {
  const [open, setOpen] = useState(false);
  const overlay = useRef(null);
  const card = useRef(null);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, show);
    const onReady = () => {
      if (sessionStorage.getItem(SEEN_KEY)) return;
      sessionStorage.setItem(SEEN_KEY, "1");
      setTimeout(show, 900);
    };
    window.addEventListener("kulhad:ready", onReady);
    return () => {
      window.removeEventListener(OPEN_EVENT, show);
      window.removeEventListener("kulhad:ready", onReady);
    };
  }, []);

  // entrance animation + pause smooth scroll while open
  useEffect(() => {
    if (!open) return;
    window.__lenis?.stop();
    const tl = gsap
      .timeline()
      .fromTo(overlay.current, { opacity: 0 }, { opacity: 1, duration: 0.3 })
      .fromTo(card.current, { opacity: 0, y: 30, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "back.out(1.6)" }, "<0.05")
      .from(card.current.querySelectorAll(".dev-identity > *, .dev-row, .dev-note, .dev-buttons"), { opacity: 0, y: 14, stagger: 0.05, duration: 0.35, ease: "power2.out" }, "<0.2");
    const onKey = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      tl.kill();
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
    };
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  function close() {
    if (!card.current) return setOpen(false);
    gsap
      .timeline({ onComplete: () => setOpen(false) })
      .to(card.current, { opacity: 0, y: 20, scale: 0.96, duration: 0.22, ease: "power2.in" })
      .to(overlay.current, { opacity: 0, duration: 0.2 }, "<0.05");
  }

  if (!open) return null;
  return (
    <div className="dev-overlay" ref={overlay} onClick={close}>
      <div ref={card} role="dialog" aria-modal="true" aria-labelledby="developer-intro-title" className="dev-card" onClick={(e) => e.stopPropagation()} data-lenis-prevent>
        <div className="dev-cover">
          <span className="dev-badge">Demo project</span>
          <span className="dev-cover-cups" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <button className="dev-close" onClick={close} aria-label="Close">
            <XIcon />
          </button>
        </div>

        <div className="dev-content">
          <div className="dev-identity">
            <img src={DEVELOPER.photo} alt={DEVELOPER.name} width={96} height={96} />
            <p className="dev-eyebrow">Designed &amp; developed by</p>
            <h2 id="developer-intro-title">{DEVELOPER.name}</h2>
            <p className="dev-lead">Thanks for stopping by. I&apos;m open to new projects and opportunities, so let&apos;s connect.</p>
          </div>

          <div className="dev-list">
            {LINKS.map((l) => (
              <a key={l.label} href={l.href} className="dev-row dev-link" {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                <span className="dev-icon">{l.icon}</span>
                <span className="dev-text">
                  <small>{l.label}</small>
                  <span>{l.value}</span>
                </span>
                <ArrowUpRightIcon className="dev-arrow" />
              </a>
            ))}
            <div className="dev-row">
              <span className="dev-icon">
                <PhoneIcon />
              </span>
              <span className="dev-text">
                <small>Phone &amp; WhatsApp</small>
                <span className="nowrap">{DEVELOPER.phoneLabel}</span>
              </span>
              <span className="dev-actions">
                <a href={`tel:+91${DEVELOPER.phone}`} aria-label="Call" title="Call" className="dev-round">
                  <PhoneIcon />
                </a>
                <a href={`https://wa.me/${DEVELOPER.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" title="Chat on WhatsApp" className="dev-round">
                  <WhatsAppIcon style={{ color: "#25D366" }} />
                </a>
              </span>
            </div>
          </div>

          <p className="dev-note">
            <InfoIcon />
            This Kulhad Chai site is a demo showcase project. The brand, prices, stats and reviews are placeholders.
          </p>

          <div className="dev-buttons">
            <button className="dev-btn" onClick={close}>
              Continue
            </button>
            <a href={DEVELOPER.linkedin} target="_blank" rel="noopener noreferrer" className="dev-btn dev-btn-dark">
              <LinkedInIcon /> Connect
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
