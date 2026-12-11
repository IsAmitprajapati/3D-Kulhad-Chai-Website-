/**
 * Full-body SVG character (viewBox 0 0 120 260).
 * Animated parts carry class names so GSAP can drive them:
 * .leg-l .leg-r .arm-l .arm-r .cup .head .body
 */
function HairBack({ style, color }) {
  if (style === "long") return <path d="M32 56 Q28 24 60 24 Q92 24 88 56 L94 118 Q60 128 26 118Z" fill={color} />;
  if (style === "braid")
    return (
      <g fill={color}>
        <path d="M34 56 Q30 26 60 26 Q90 26 86 56Z" />
        <path d="M80 70 q10 12 4 24 q-8 12 2 26 q6 10 -2 20" stroke={color} strokeWidth="9" fill="none" strokeLinecap="round" />
      </g>
    );
  return null;
}

function HairFront({ style, color }) {
  switch (style) {
    case "short":
      return <path d="M33 58 Q31 28 60 28 Q89 28 87 58 Q84 44 70 40 Q56 46 40 42 Q34 48 33 58Z" fill={color} />;
    case "long":
    case "braid":
      return <path d="M33 60 Q32 30 60 30 Q88 30 87 60 Q80 40 60 38 Q42 40 33 60Z" fill={color} />;
    case "bun":
      return (
        <g fill={color}>
          <circle cx="60" cy="27" r="11" />
          <path d="M33 58 Q32 30 60 30 Q88 30 87 58 Q78 40 60 40 Q42 40 33 58Z" />
        </g>
      );
    case "curly":
      return (
        <g fill={color}>
          {[[38, 44], [46, 34], [58, 30], [70, 32], [80, 40], [86, 52], [34, 54]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="10" />
          ))}
        </g>
      );
    case "topi":
      return (
        <g>
          <path d="M35 46 Q60 18 85 46 Z" fill="#fafafa" />
          <path d="M35 46 L85 46" stroke="#ddd" strokeWidth="3" />
        </g>
      );
    case "pagdi":
      return (
        <g>
          <path d="M32 50 Q30 22 60 20 Q92 22 88 50 Q60 40 32 50Z" fill={color} />
          <path d="M36 40 Q60 28 84 40" stroke="rgba(0,0,0,.2)" strokeWidth="3" fill="none" />
          <circle cx="60" cy="30" r="4" fill="#ffd54a" />
        </g>
      );
    case "bald":
      return <path d="M34 60 Q34 50 38 46 M86 60 Q86 50 82 46" stroke={color} strokeWidth="6" fill="none" strokeLinecap="round" />;
    case "cap":
      return (
        <g fill={color}>
          <path d="M34 50 Q34 26 60 26 Q86 26 86 50Z" />
          <path d="M60 46 L100 48 Q96 54 60 52Z" />
        </g>
      );
    default:
      return null;
  }
}

export default function Person({
  skin = "#e0ac69",
  shirt = "#2b6cb0",
  pants = "#2d3748",
  hair = "#1a1a1a",
  style = "short",
  dress = null,
  dupatta = null,
  apron = null,
  glasses = false,
  mustache = false,
  beard = false,
  bindi = false,
  cup = true,
  kettle = false,
  shoes = "#2a1a12",
  ...rest
}) {
  return (
    <svg viewBox="0 0 120 260" className="person" {...rest}>
      <ellipse cx="60" cy="254" rx="36" ry="5" fill="#000" opacity=".18" />
      <g className="body">
        <HairBack style={style} color={hair} />
        <g className="leg leg-l">
          <rect x="45" y="166" width="14" height="80" rx="6" fill={pants} />
          <ellipse cx="50" cy="248" rx="11" ry="6" fill={shoes} />
        </g>
        <g className="leg leg-r">
          <rect x="61" y="166" width="14" height="80" rx="6" fill={pants} />
          <ellipse cx="70" cy="248" rx="11" ry="6" fill={shoes} />
        </g>
        {dress && <path d="M34 150 L86 150 L100 226 Q60 236 20 226Z" fill={dress} />}
        <g className="arm arm-l">
          <rect x="22" y="96" width="14" height="58" rx="7" fill={shirt} />
          <circle cx="29" cy="156" r="7" fill={skin} />
        </g>
        <rect x="30" y="90" width="60" height="82" rx="18" fill={shirt} />
        {apron && <path d="M40 104 L80 104 L84 170 Q60 176 36 170Z" fill={apron} />}
        {dupatta && <path d="M34 94 Q60 140 88 100 L90 120 Q60 160 32 112Z" fill={dupatta} opacity=".95" />}
        <rect x="53" y="78" width="14" height="16" rx="4" fill={skin} />
        <g className="head">
          <circle cx="34" cy="60" r="5" fill={skin} />
          <circle cx="86" cy="60" r="5" fill={skin} />
          <circle cx="60" cy="58" r="26" fill={skin} />
          <HairFront style={style} color={hair} />
          <g className="eyes">
            <circle cx="50" cy="60" r="3" fill="#1d120b" />
            <circle cx="70" cy="60" r="3" fill="#1d120b" />
          </g>
          <path d="M45 52 Q50 49 55 52 M65 52 Q70 49 75 52" stroke="#2b1a10" strokeWidth="2" fill="none" strokeLinecap="round" />
          <ellipse cx="46" cy="68" rx="4" ry="2.4" fill="#e66" opacity=".25" />
          <ellipse cx="74" cy="68" rx="4" ry="2.4" fill="#e66" opacity=".25" />
          <path className="mouth" d="M52 71 Q60 77 68 71" stroke="#6b2a1a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          {bindi && <circle cx="60" cy="47" r="2.2" fill="#c0392b" />}
          {mustache && <path d="M49 69 Q60 62 71 69 Q60 67 49 69Z" fill={hair === "#e8e8e8" ? "#d8d8d8" : "#1a1a1a"} />}
          {beard && <path d="M36 62 Q38 90 60 92 Q82 90 84 62 Q78 80 60 80 Q42 80 36 62Z" fill={hair} />}
          {glasses && (
            <g stroke="#222" strokeWidth="2" fill="rgba(255,255,255,.25)">
              <circle cx="50" cy="60" r="7" />
              <circle cx="70" cy="60" r="7" />
              <path d="M57 60 L63 60" />
            </g>
          )}
        </g>
        <g className="arm arm-r">
          <rect x="84" y="96" width="14" height="52" rx="7" fill={shirt} />
          <circle cx="91" cy="150" r="7" fill={skin} />
          {cup && (
            <g className="cup">
              <path d="M82 132 L100 132 L97 150 L85 150Z" fill="#b5532a" />
              <ellipse cx="91" cy="132" rx="9" ry="2.6" fill="#c8925a" stroke="#8f3f1c" strokeWidth="1.2" />
            </g>
          )}
          {kettle && (
            <g className="kettle">
              <path d="M78 150 Q76 176 92 178 Q108 176 106 150Z" fill="#b8c0c8" stroke="#5f6870" strokeWidth="2" />
              <path d="M106 156 L118 146 L116 152 L106 164Z" fill="#9aa3ad" />
              <rect x="80" y="146" width="24" height="6" rx="3" fill="#5f6870" />
            </g>
          )}
        </g>
      </g>
    </svg>
  );
}
