export function SvgDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <linearGradient id="isi-g1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#dfe6ff" />
        </linearGradient>
        <linearGradient id="isi-g2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3d56ff" />
          <stop offset="1" stopColor="#0b1f5c" />
        </linearGradient>
        <pattern
          id="isi-p1"
          width="14"
          height="14"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(40)"
        >
          <path d="M0 0h14" stroke="#0b1f5c" strokeWidth=".6" opacity=".18" />
        </pattern>
      </defs>
    </svg>
  );
}

export function ShieldEmblem() {
  return (
    <svg
      viewBox="0 0 400 400"
      className="w-full h-full block"
      role="img"
      aria-label="Emblema de seguridad ISI"
    >
      <rect width="100%" height="100%" fill="url(#isi-g1)" />
      <rect width="100%" height="100%" fill="url(#isi-p1)" />
      <path
        d="M200 40 L340 92 V204 C340 282 282 330 200 362 C118 330 60 282 60 204 V92 Z"
        fill="none"
        stroke="#0b1f5c"
        strokeWidth="1.5"
        opacity=".35"
        transform="translate(200 200) scale(1.12) translate(-200 -200)"
      />
      <path
        d="M200 40 L340 92 V204 C340 282 282 330 200 362 C118 330 60 282 60 204 V92 Z"
        fill="url(#isi-g2)"
      />
      <path
        d="M200 40 L340 92 V204 C340 282 282 330 200 362 C118 330 60 282 60 204 V92 Z"
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        transform="translate(200 200) scale(.86) translate(-200 -200)"
        opacity=".7"
      />
      <text
        x="200"
        y="232"
        textAnchor="middle"
        fontFamily="Barlow Condensed, sans-serif"
        fontWeight="700"
        fontSize="104"
        fill="#fff"
        letterSpacing="6"
      >
        ISI
      </text>
    </svg>
  );
}

export function MisionIllustration() {
  return (
    <svg
      viewBox="0 0 600 400"
      className="w-full h-auto block"
      role="img"
      aria-label="Diana y flecha: misión"
    >
      <rect width="100%" height="100%" fill="url(#isi-g1)" />
      <rect width="100%" height="100%" fill="url(#isi-p1)" />
      <circle cx="300" cy="210" r="150" fill="none" stroke="#0b1f5c" strokeWidth="1.5" opacity=".3" />
      <circle cx="300" cy="210" r="105" fill="none" stroke="#0b1f5c" strokeWidth="2" opacity=".5" />
      <circle cx="300" cy="210" r="62" fill="url(#isi-g2)" opacity=".9" />
      <circle cx="300" cy="210" r="20" fill="#fff" />
      <path d="M520 50L306 204" stroke="#0b1f5c" strokeWidth="5" strokeLinecap="round" />
      <path
        d="M520 50l-6 30m6-30l-30 8m36 4l-8 26m8-26l-28 12"
        stroke="#0a1ee0"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function VisionIllustration() {
  return (
    <svg
      viewBox="0 0 600 400"
      className="w-full h-auto block"
      role="img"
      aria-label="Horizonte: visión"
    >
      <rect width="100%" height="100%" fill="url(#isi-g1)" />
      <rect width="100%" height="100%" fill="url(#isi-p1)" />
      <circle cx="300" cy="170" r="84" fill="url(#isi-g2)" />
      <path d="M0 300 L120 210 L200 270 L320 170 L440 262 L520 220 L600 280V400H0z" fill="#0b1f5c" opacity=".2" />
      <path d="M0 330 L150 250 L260 310 L380 230 L500 300 L600 260V400H0z" fill="#0b1f5c" opacity=".45" />
      <path d="M0 370 L200 320 L400 360 L600 320V400H0z" fill="#0b1f5c" />
    </svg>
  );
}

export function CompromisoIllustration() {
  return (
    <svg
      viewBox="0 0 600 400"
      className="w-full h-auto block"
      role="img"
      aria-label="Anillos entrelazados: compromiso"
    >
      <rect width="100%" height="100%" fill="url(#isi-g1)" />
      <rect width="100%" height="100%" fill="url(#isi-p1)" />
      <circle cx="250" cy="200" r="100" fill="none" stroke="#0a1ee0" strokeWidth="8" />
      <circle cx="350" cy="200" r="100" fill="none" stroke="#0b1f5c" strokeWidth="8" />
      <circle cx="300" cy="200" r="48" fill="url(#isi-g2)" />
      <path
        d="M276 200l18 18 32-36"
        fill="none"
        stroke="#fff"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function VigilanteIllustration() {
  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full h-auto block"
      role="img"
      aria-label="Vigilante controlando un acceso"
    >
      <rect width="400" height="300" fill="url(#isi-g1)" />
      <circle cx="310" cy="105" r="118" fill="#0a1ee0" opacity=".07" />
      <rect y="262" width="400" height="38" fill="#0b1f5c" opacity=".09" />
      <rect x="318" y="128" width="64" height="134" fill="#fff" stroke="#0b1f5c" strokeWidth="3" />
      <rect x="330" y="146" width="40" height="34" fill="#dfe6ff" stroke="#0b1f5c" strokeWidth="2" />
      <rect x="296" y="172" width="12" height="90" fill="#0b1f5c" />
      <rect x="110" y="176" width="196" height="10" fill="#fff" stroke="#0b1f5c" strokeWidth="2" />
      <rect x="130" y="176" width="20" height="10" fill="#0a1ee0" />
      <rect x="170" y="176" width="20" height="10" fill="#0a1ee0" />
      <rect x="210" y="176" width="20" height="10" fill="#0a1ee0" />
      <rect x="250" y="176" width="20" height="10" fill="#0a1ee0" />
      <g transform="translate(80 262) scale(1.05)">
        <rect x="-22" y="-92" width="18" height="92" fill="#0b1f5c" />
        <rect x="4" y="-92" width="18" height="92" fill="#0b1f5c" />
        <rect x="-26" y="-4" width="24" height="8" rx="3" fill="#1b1b2a" />
        <rect x="2" y="-4" width="24" height="8" rx="3" fill="#1b1b2a" />
        <path d="M-40 -158 L-46 -98" stroke="#1b2f7a" strokeWidth="15" strokeLinecap="round" />
        <path d="M40 -158 L46 -98" stroke="#1b2f7a" strokeWidth="15" strokeLinecap="round" />
        <circle cx="-46" cy="-94" r="7" fill="#d9a982" />
        <circle cx="46" cy="-94" r="7" fill="#d9a982" />
        <rect x="-34" y="-172" width="68" height="86" rx="14" fill="#1b2f7a" />
        <rect x="-7" y="-186" width="14" height="16" fill="#d9a982" />
        <ellipse cx="0" cy="-202" rx="18" ry="21" fill="#d9a982" />
        <path d="M-21 -206 a21 20 0 0 1 42 0z" fill="#0b1f5c" />
        <rect x="-22" y="-207" width="44" height="5" rx="2" fill="#0b1f5c" />
        <rect x="-5" y="-216" width="10" height="7" rx="2" fill="#fff" />
        <path d="M19 -200 q6 8 2 16" fill="none" stroke="#6b7bff" strokeWidth="3" />
      </g>
    </svg>
  );
}

export function EscoltaIllustration() {
  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full h-auto block"
      role="img"
      aria-label="Escolta junto a un vehículo"
    >
      <rect width="400" height="300" fill="url(#isi-g1)" />
      <circle cx="310" cy="105" r="118" fill="#0a1ee0" opacity=".07" />
      <rect y="262" width="400" height="38" fill="#0b1f5c" opacity=".09" />
      <path
        d="M165 262h215v-46q0-14-14-20l-38-12q-14-18-34-18h-58q-20 0-34 18l-14 12q-14 6-14 20z"
        fill="#0b1f5c"
      />
      <path
        d="M215 188l12-14q6-8 18-8h40v22zM292 166h30q10 2 16 10l8 12h-54z"
        fill="#dfe6ff"
      />
      <circle cx="212" cy="262" r="20" fill="#1b1b2a" />
      <circle cx="212" cy="262" r="7" fill="#fff" />
      <circle cx="338" cy="262" r="20" fill="#1b1b2a" />
      <circle cx="338" cy="262" r="7" fill="#fff" />
      <g transform="translate(150 262) scale(0.85)">
        <rect x="-22" y="-92" width="18" height="92" fill="#5c6fd1" />
        <rect x="4" y="-92" width="18" height="92" fill="#5c6fd1" />
        <rect x="-26" y="-4" width="24" height="8" rx="3" fill="#1b1b2a" />
        <rect x="2" y="-4" width="24" height="8" rx="3" fill="#1b1b2a" />
        <path d="M-40 -158 L-46 -98" stroke="#8da2ff" strokeWidth="15" strokeLinecap="round" />
        <path d="M40 -158 L46 -98" stroke="#8da2ff" strokeWidth="15" strokeLinecap="round" />
        <circle cx="-46" cy="-94" r="7" fill="#d9a982" />
        <circle cx="46" cy="-94" r="7" fill="#d9a982" />
        <rect x="-34" y="-172" width="68" height="86" rx="14" fill="#8da2ff" />
        <rect x="-7" y="-186" width="14" height="16" fill="#d9a982" />
        <ellipse cx="0" cy="-202" rx="18" ry="21" fill="#d9a982" />
        <path d="M-18 -204 a18 19 0 0 1 36 0 q-18 -9 -36 0z" fill="#1b1b2a" />
        <path d="M19 -200 q6 8 2 16" fill="none" stroke="#6b7bff" strokeWidth="3" />
      </g>
      <g transform="translate(80 262) scale(1.08)">
        <rect x="-22" y="-92" width="18" height="92" fill="#08123a" />
        <rect x="4" y="-92" width="18" height="92" fill="#08123a" />
        <rect x="-26" y="-4" width="24" height="8" rx="3" fill="#1b1b2a" />
        <rect x="2" y="-4" width="24" height="8" rx="3" fill="#1b1b2a" />
        <path d="M-40 -158 L-46 -98" stroke="#0b1f5c" strokeWidth="15" strokeLinecap="round" />
        <path d="M40 -158 L46 -98" stroke="#0b1f5c" strokeWidth="15" strokeLinecap="round" />
        <circle cx="-46" cy="-94" r="7" fill="#d9a982" />
        <circle cx="46" cy="-94" r="7" fill="#d9a982" />
        <rect x="-34" y="-172" width="68" height="86" rx="14" fill="#0b1f5c" />
        <rect x="-7" y="-186" width="14" height="16" fill="#d9a982" />
        <path d="M-12 -172 L0 -150 L12 -172z" fill="#fff" />
        <path d="M-4 -158 h8 l4 44 l-8 8 l-8 -8z" fill="#0a1ee0" />
        <ellipse cx="0" cy="-202" rx="18" ry="21" fill="#d9a982" />
        <path d="M-18 -204 a18 19 0 0 1 36 0 q-18 -9 -36 0z" fill="#1b1b2a" />
        <path d="M19 -200 q6 8 2 16" fill="none" stroke="#6b7bff" strokeWidth="3" />
      </g>
    </svg>
  );
}

export function SupervisorIllustration() {
  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full h-auto block"
      role="img"
      aria-label="Supervisor coordinando al personal"
    >
      <rect width="400" height="300" fill="url(#isi-g1)" />
      <circle cx="310" cy="105" r="118" fill="#0a1ee0" opacity=".07" />
      <rect y="262" width="400" height="38" fill="#0b1f5c" opacity=".09" />
      <rect x="300" y="70" width="26" height="22" fill="#fff" stroke="#0b1f5c" strokeWidth="2" />
      <rect x="300" y="110" width="26" height="22" fill="#fff" stroke="#0b1f5c" strokeWidth="2" />
      <rect x="300" y="150" width="26" height="22" fill="#fff" stroke="#0b1f5c" strokeWidth="2" />
      <rect x="300" y="190" width="26" height="22" fill="#fff" stroke="#0b1f5c" strokeWidth="2" />
      <rect x="340" y="70" width="26" height="22" fill="#fff" stroke="#0b1f5c" strokeWidth="2" />
      <rect x="340" y="110" width="26" height="22" fill="#fff" stroke="#0b1f5c" strokeWidth="2" />
      <rect x="340" y="150" width="26" height="22" fill="#fff" stroke="#0b1f5c" strokeWidth="2" />
      <rect x="340" y="190" width="26" height="22" fill="#fff" stroke="#0b1f5c" strokeWidth="2" />
      <g transform="translate(260 262) scale(0.88)">
        <rect x="-22" y="-92" width="18" height="92" fill="#0b1f5c" />
        <rect x="4" y="-92" width="18" height="92" fill="#0b1f5c" />
        <rect x="-26" y="-4" width="24" height="8" rx="3" fill="#1b1b2a" />
        <rect x="2" y="-4" width="24" height="8" rx="3" fill="#1b1b2a" />
        <path d="M-40 -158 L-46 -98" stroke="#1b2f7a" strokeWidth="15" strokeLinecap="round" />
        <path d="M40 -158 L46 -98" stroke="#1b2f7a" strokeWidth="15" strokeLinecap="round" />
        <circle cx="-46" cy="-94" r="7" fill="#d9a982" />
        <circle cx="46" cy="-94" r="7" fill="#d9a982" />
        <rect x="-34" y="-172" width="68" height="86" rx="14" fill="#1b2f7a" />
        <rect x="-7" y="-186" width="14" height="16" fill="#d9a982" />
        <ellipse cx="0" cy="-202" rx="18" ry="21" fill="#d9a982" />
        <path d="M-21 -206 a21 20 0 0 1 42 0z" fill="#0b1f5c" />
        <rect x="-22" y="-207" width="44" height="5" rx="2" fill="#0b1f5c" />
        <rect x="-5" y="-216" width="10" height="7" rx="2" fill="#fff" />
        <path d="M19 -200 q6 8 2 16" fill="none" stroke="#6b7bff" strokeWidth="3" />
      </g>
      <g transform="translate(130 262) scale(1.08)">
        <rect x="-22" y="-92" width="18" height="92" fill="#08123a" />
        <rect x="4" y="-92" width="18" height="92" fill="#08123a" />
        <rect x="-26" y="-4" width="24" height="8" rx="3" fill="#1b1b2a" />
        <rect x="2" y="-4" width="24" height="8" rx="3" fill="#1b1b2a" />
        <path d="M-40 -158 L-46 -98" stroke="#fff" strokeWidth="15" strokeLinecap="round" />
        <path d="M40 -158 L46 -98" stroke="#fff" strokeWidth="15" strokeLinecap="round" />
        <circle cx="-46" cy="-94" r="7" fill="#d9a982" />
        <circle cx="46" cy="-94" r="7" fill="#d9a982" />
        <rect x="-34" y="-172" width="68" height="86" rx="14" fill="#fff" />
        <rect x="-7" y="-186" width="14" height="16" fill="#d9a982" />
        <rect x="-34" y="-172" width="68" height="86" rx="14" fill="#fff" />
        <path
          d="M-34 -160 h22 v74 h-8 a14 14 0 0 1 -14 -14z M34 -160 h-22 v74 h8 a14 14 0 0 0 14 -14z"
          fill="#0a1ee0"
        />
        <rect x="-34" y="-124" width="22" height="6" fill="#fff" />
        <rect x="12" y="-124" width="22" height="6" fill="#fff" />
        <ellipse cx="0" cy="-202" rx="18" ry="21" fill="#d9a982" />
        <path d="M-21 -206 a21 20 0 0 1 42 0z" fill="#0a1ee0" />
        <rect x="-22" y="-207" width="44" height="5" rx="2" fill="#0a1ee0" />
        <rect x="-5" y="-216" width="10" height="7" rx="2" fill="#fff" />
        <path d="M19 -200 q6 8 2 16" fill="none" stroke="#6b7bff" strokeWidth="3" />
        <rect
          x="38"
          y="-122"
          width="30"
          height="40"
          rx="3"
          fill="#fff"
          stroke="#0b1f5c"
          strokeWidth="3"
          transform="rotate(12 50 -100)"
        />
      </g>
    </svg>
  );
}

export function MediosTecnologicosIllustration() {
  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full h-auto block"
      role="img"
      aria-label="Operador de medios tecnológicos en una central de monitoreo"
    >
      <rect width="400" height="300" fill="url(#isi-g1)" />
      <circle cx="310" cy="105" r="118" fill="#0a1ee0" opacity=".07" />
      <rect y="262" width="400" height="38" fill="#0b1f5c" opacity=".09" />
      <g transform="translate(318 262) scale(0.95)">
        <rect x="-22" y="-92" width="18" height="92" fill="#0b1f5c" />
        <rect x="4" y="-92" width="18" height="92" fill="#0b1f5c" />
        <rect x="-26" y="-4" width="24" height="8" rx="3" fill="#1b1b2a" />
        <rect x="2" y="-4" width="24" height="8" rx="3" fill="#1b1b2a" />
        <path d="M-40 -158 L-46 -98" stroke="#1b2f7a" strokeWidth="15" strokeLinecap="round" />
        <path d="M40 -158 L46 -98" stroke="#1b2f7a" strokeWidth="15" strokeLinecap="round" />
        <circle cx="-46" cy="-94" r="7" fill="#d9a982" />
        <circle cx="46" cy="-94" r="7" fill="#d9a982" />
        <rect x="-34" y="-172" width="68" height="86" rx="14" fill="#1b2f7a" />
        <rect x="-7" y="-186" width="14" height="16" fill="#d9a982" />
        <ellipse cx="0" cy="-202" rx="18" ry="21" fill="#d9a982" />
        <path d="M-18 -204 a18 19 0 0 1 36 0 q-18 -9 -36 0z" fill="#1b1b2a" />
        <path d="M-19 -200 a19 19 0 0 1 38 0" fill="none" stroke="#1b1b2a" strokeWidth="4" />
        <path d="M-18 -196 q-4 14 12 16" fill="none" stroke="#1b1b2a" strokeWidth="3" />
      </g>
      <rect x="30" y="192" width="270" height="12" fill="#fff" stroke="#0b1f5c" strokeWidth="2" />
      <rect x="40" y="204" width="250" height="58" fill="#fff" stroke="#0b1f5c" strokeWidth="2" />
      <rect x="40" y="96" width="76" height="56" rx="3" fill="#0b1f5c" />
      <rect x="46" y="102" width="64" height="44" fill="#0a1ee0" opacity=".55" />
      <circle cx="70" cy="124" r="9" fill="#fff" opacity=".8" />
      <rect x="74" y="152" width="8" height="40" fill="#0b1f5c" />
      <rect x="128" y="96" width="76" height="56" rx="3" fill="#0b1f5c" />
      <rect x="134" y="102" width="64" height="44" fill="#0a1ee0" opacity=".55" />
      <circle cx="158" cy="124" r="9" fill="#fff" opacity=".8" />
      <rect x="162" y="152" width="8" height="40" fill="#0b1f5c" />
      <rect x="216" y="96" width="76" height="56" rx="3" fill="#0b1f5c" />
      <rect x="222" y="102" width="64" height="44" fill="#0a1ee0" opacity=".55" />
      <circle cx="246" cy="124" r="9" fill="#fff" opacity=".8" />
      <rect x="250" y="152" width="8" height="40" fill="#0b1f5c" />
    </svg>
  );
}
