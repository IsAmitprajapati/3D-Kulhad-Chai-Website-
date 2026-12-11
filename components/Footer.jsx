import { DeveloperCredit, DEVELOPER } from "./developer-intro";

const EXPLORE = [
  ["How a Kulhad is Born", "#kulhad-making"],
  ["Chai, Step by Step", "#chai-making"],
  ["At the Tapri", "#tapri"],
  ["The First Sip", "#reactions"],
  ["Delivered Hot", "#delivery"],
  ["Menu", "#menu"],
];

function CupRow() {
  // a row of kulhad silhouettes of different sizes, steaming
  const cups = Array.from({ length: 22 }, (_, i) => {
    const s = 0.6 + ((i * 37) % 10) / 18;
    return { x: i * 66 + ((i * 13) % 20), s: +s.toFixed(2) };
  });
  return (
    <svg className="ft-cups" viewBox="0 0 1460 140" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {cups.map((c, i) => (
        <g key={i} transform={`translate(${c.x} ${140 - 80 * c.s}) scale(${c.s})`}>
          <path className="ft-steam" d="M20 -6 q-8 -12 0 -24 q8 -12 0 -24 M34 -6 q-8 -12 0 -24 q8 -12 0 -24" style={{ animationDelay: `${(i % 5) * 0.5}s` }} />
          <path d="M0 0 L54 0 L46 80 L8 80Z" />
          <rect x="-3" y="-4" width="60" height="8" rx="4" />
        </g>
      ))}
    </svg>
  );
}

export default function Footer() {
  return (
    <footer>
      <div className="ft-wave" />
      <div className="ft-cta">
        <h2>Ek Cutting Ho Jaaye?</h2>
        <p>Come by the tapri or order online. Your kulhad is waiting.</p>
        <a href="#menu" className="btn btn-primary">Order Now</a>
      </div>

      <div className="ft-grid">
        <div className="ft-brand">
          <a href="#hero" className="logo">
            <span className="logo-mark" />
            <span className="logo-text">
              कुल्हड़ <em>Kulhad Chai</em>
            </span>
          </a>
          <p className="ft-tag">Har sip, ek kahani</p>
          <p>Slow-boiled masala chai served in hand-thrown clay kulhads. Made from mitti, served with pyaar.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>
            {EXPLORE.map(([label, href]) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Say Hello</h4>
          <ul>
            <li>
              <a href={`tel:+91${DEVELOPER.phone}`}>{DEVELOPER.phoneLabel}</a>
            </li>
            <li>
              <a href={`mailto:${DEVELOPER.email}`}>{DEVELOPER.email}</a>
            </li>
            <li>
              <a href={`https://wa.me/${DEVELOPER.whatsapp}`} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="ft-giant" aria-hidden="true">कुल्हड़</div>
      <CupRow />

      <div className="ft-bar">
        <a href="#hero" className="logo">
          <span className="logo-mark" />
          <span className="logo-text">Kulhad Chai</span>
        </a>
        <p>
          © {new Date().getFullYear()} · <DeveloperCredit />
        </p>
      </div>
    </footer>
  );
}
