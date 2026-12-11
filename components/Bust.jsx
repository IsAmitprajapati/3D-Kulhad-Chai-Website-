/**
 * Large bust for the reaction cards (viewBox 0 0 200 230).
 * Expression parts (.eyes-open, .eyes-closed, .m-neutral, .m-sip, .m-happy, .blush, .brows)
 * and the hand/arm are animated with GSAP.
 */
export default function Bust({ skin, shirt, hair, style = "short", glasses, mustache, bindi, beard, grey }) {
  const hairCol = grey ? "#dcdcdc" : hair;
  return (
    <svg viewBox="0 0 200 230" className="bust">
      {style === "long" && <path d="M48 96 Q44 36 100 36 Q156 36 152 96 L160 190 Q100 204 40 190Z" fill={hairCol} />}
      <path d="M26 230 Q28 168 100 158 Q172 168 174 230Z" fill={shirt} />
      <path d="M84 158 Q100 176 116 158" stroke="rgba(0,0,0,.15)" strokeWidth="4" fill="none" />
      <rect x="86" y="132" width="28" height="30" rx="8" fill={skin} />
      <g className="head-g">
        <circle cx="50" cy="100" r="10" fill={skin} />
        <circle cx="150" cy="100" r="10" fill={skin} />
        <circle cx="100" cy="96" r="52" fill={skin} />
        {style === "short" && <path d="M48 96 Q44 40 100 40 Q156 40 152 96 Q146 66 122 60 Q100 72 72 64 Q52 74 48 96Z" fill={hairCol} />}
        {style === "long" && <path d="M48 104 Q46 44 100 44 Q154 44 152 104 Q140 66 100 64 Q60 66 48 104Z" fill={hairCol} />}
        {style === "bun" && (
          <g fill={hairCol}>
            <circle cx="100" cy="40" r="18" />
            <path d="M48 100 Q46 46 100 46 Q154 46 152 100 Q138 66 100 64 Q62 66 48 100Z" />
          </g>
        )}
        {style === "curly" && (
          <g fill={hairCol}>
            {[[56, 74], [66, 56], [84, 46], [104, 42], [124, 48], [140, 60], [148, 80], [52, 92]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="17" />
            ))}
          </g>
        )}
        {style === "bald" && <path d="M50 100 Q50 80 58 70 M150 100 Q150 80 142 70" stroke={hairCol} strokeWidth="12" fill="none" strokeLinecap="round" />}

        <g className="brows" stroke="#2b1a10" strokeWidth="4" strokeLinecap="round" fill="none">
          <path d="M72 80 Q82 74 92 80" />
          <path d="M108 80 Q118 74 128 80" />
        </g>
        <g className="eyes-open">
          <ellipse cx="82" cy="96" rx="6" ry="7" fill="#1d120b" />
          <ellipse cx="118" cy="96" rx="6" ry="7" fill="#1d120b" />
          <circle cx="84" cy="93" r="2" fill="#fff" />
          <circle cx="120" cy="93" r="2" fill="#fff" />
        </g>
        <g className="eyes-closed" stroke="#1d120b" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0">
          <path d="M74 98 Q82 90 90 98" />
          <path d="M110 98 Q118 90 126 98" />
        </g>
        <ellipse className="blush" cx="70" cy="114" rx="10" ry="6" fill="#ff6b6b" opacity=".15" />
        <ellipse className="blush" cx="130" cy="114" rx="10" ry="6" fill="#ff6b6b" opacity=".15" />
        <path d="M100 100 Q96 112 100 114" stroke="rgba(0,0,0,.25)" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path className="m-neutral" d="M90 126 Q100 130 110 126" stroke="#6b2a1a" strokeWidth="4" fill="none" strokeLinecap="round" />
        <ellipse className="m-sip" cx="100" cy="127" rx="6" ry="5" fill="#6b2a1a" opacity="0" />
        <g className="m-happy" opacity="0">
          <path d="M82 120 Q100 146 118 120Z" fill="#6b2a1a" />
          <path d="M90 132 Q100 140 110 132 Q100 128 90 132Z" fill="#ff7b7b" />
        </g>
        {mustache && <path d="M84 121 Q100 110 116 121 Q100 117 84 121Z" fill={grey ? "#cfcfcf" : "#1a1a1a"} />}
        {beard && <path d="M52 104 Q56 150 100 152 Q144 150 148 104 Q136 134 100 136 Q64 134 52 104Z" fill={hairCol} />}
        {bindi && <circle cx="100" cy="70" r="3.5" fill="#c0392b" />}
        {glasses && (
          <g stroke="#222" strokeWidth="3" fill="rgba(255,255,255,.18)">
            <circle cx="82" cy="96" r="13" />
            <circle cx="118" cy="96" r="13" />
            <path d="M95 96 L105 96" />
          </g>
        )}
      </g>

      <line className="arm" x1="150" y1="178" x2="152" y2="212" stroke={shirt} strokeWidth="22" strokeLinecap="round" />
      <g className="hand">
        <g className="cup-steam" stroke="rgba(255,255,255,.7)" strokeWidth="3" fill="none" strokeLinecap="round">
          <path d="M-6 -38 q-5 -8 0 -16 q5 -8 0 -16" />
          <path d="M6 -38 q-5 -8 0 -16 q5 -8 0 -16" />
        </g>
        <path d="M-17 -34 L17 -34 L12 0 L-12 0Z" fill="#b5532a" />
        <ellipse cx="0" cy="-34" rx="17" ry="4.5" fill="#c8925a" stroke="#8f3f1c" strokeWidth="2" />
        <path d="M-12 -18 Q0 -14 12 -18" stroke="#e08a5a" strokeWidth="1.5" fill="none" opacity=".7" />
        <ellipse cx="0" cy="2" rx="13" ry="9" fill={skin} />
      </g>
    </svg>
  );
}
