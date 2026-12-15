import React from 'react';

interface MajorArcanaArtProps {
  number: number;
}

const INK = '#1E1915';
const GOLD = '#D5A238';
const RED = '#A83B2B';
const BLUE = '#3B5C7A';
const SAGE = '#5E7852';
const SKY = '#E7DEC6';
const SAND = '#DEC99D';

export const MajorArcanaArt: React.FC<MajorArcanaArtProps> = ({ number }) => {
  switch (number) {
    case 0: // THE FOOL
      return (
        <g>
          <rect width="160" height="230" fill="#EADFB9" />
          {/* Sun top right */}
          <circle cx="132" cy="30" r="16" fill={GOLD} stroke={INK} strokeWidth="1.5" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <line
              key={deg}
              x1="132"
              y1="30"
              x2={132 + Math.cos((deg * Math.PI) / 180) * 28}
              y2={30 + Math.sin((deg * Math.PI) / 180) * 28}
              stroke={INK}
              strokeWidth="1"
            />
          ))}
          {/* Mountains */}
          <path d="M0 165 L35 125 L62 150 L95 118 L135 158 L160 140 L160 230 L0 230 Z" fill="#D4C7A3" stroke={INK} strokeWidth="1.4" />
          {/* Cliff */}
          <path d="M0 175 L108 175 L96 230 L0 230 Z" fill="#B59E70" stroke={INK} strokeWidth="1.6" />
          {/* Staff & bundle */}
          <line x1="25" y1="125" x2="115" y2="55" stroke={INK} strokeWidth="2.4" />
          <circle cx="114" cy="66" r="11" fill={RED} stroke={INK} strokeWidth="1.4" />
          {/* Fool figure */}
          <circle cx="72" cy="68" r="10" fill="#F2DEC0" stroke={INK} strokeWidth="1.5" />
          <path d="M64 60 Q72 52 84 60" fill={RED} stroke={INK} strokeWidth="1.2" />
          <path d="M62 79 L84 79 L92 132 L56 132 Z" fill={SAGE} stroke={INK} strokeWidth="1.5" />
          <path d="M56 132 L68 174 M82 132 L78 174" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <path d="M84 85 L108 98" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="113" cy="96" r="4" fill="#FFFDF7" stroke={INK} strokeWidth="1.2" />
          {/* Little dog */}
          <path d="M105 173 Q115 162 126 168 L124 182 L110 182 Z" fill="#FFF8EA" stroke={INK} strokeWidth="1.4" />
        </g>
      );

    case 1: // THE MAGICIAN
      return (
        <g>
          <rect width="160" height="230" fill="#ECE0BA" />
          {/* Floral arch */}
          <path d="M8 20 Q40 42 15 90 M152 20 Q120 42 145 90" fill="none" stroke={SAGE} strokeWidth="3" />
          {[22, 42, 118, 138].map((x, i) => (
            <circle key={i} cx={x} cy={22 + (i % 2) * 14} r="5" fill={RED} stroke={INK} strokeWidth="1.2" />
          ))}
          {/* Infinity */}
          <path d="M66 36 C66 28 78 28 80 36 C82 44 94 44 94 36 C94 28 82 28 80 36 C78 44 66 44 66 36 Z" fill="none" stroke={INK} strokeWidth="1.8" />
          {/* Magician */}
          <circle cx="80" cy="60" r="10" fill="#F2DEC0" stroke={INK} strokeWidth="1.5" />
          <path d="M64 72 L96 72 L100 158 L60 158 Z" fill="#FAF4E6" stroke={INK} strokeWidth="1.5" />
          <path d="M54 74 L74 74 L70 150 L50 150 Z" fill={RED} stroke={INK} strokeWidth="1.5" />
          <path d="M86 74 L106 74 L110 150 L90 150 Z" fill={RED} stroke={INK} strokeWidth="1.5" />
          {/* Raised wand arm & pointing down arm */}
          <path d="M56 80 L40 45" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <line x1="40" y1="22" x2="40" y2="50" stroke={INK} strokeWidth="2.4" />
          <path d="M104 82 L124 128" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          {/* Altar table */}
          <rect x="18" y="156" width="124" height="12" fill={SAND} stroke={INK} strokeWidth="1.6" />
          <line x1="30" y1="168" x2="30" y2="215" stroke={INK} strokeWidth="2" />
          <line x1="130" y1="168" x2="130" y2="215" stroke={INK} strokeWidth="2" />
          {/* 4 tools on table */}
          <circle cx="44" cy="148" r="7" fill={GOLD} stroke={INK} strokeWidth="1.3" />
          <path d="M68 140 L80 140 L76 154 L72 154 Z" fill={GOLD} stroke={INK} strokeWidth="1.3" />
          <line x1="98" y1="135" x2="98" y2="155" stroke={INK} strokeWidth="2" />
          <line x1="120" y1="136" x2="120" y2="155" stroke={GOLD} strokeWidth="2.4" />
          {/* Roses bottom */}
          <path d="M10 212 Q80 192 150 212 L150 230 L10 230 Z" fill={SAGE} stroke={INK} strokeWidth="1.4" />
        </g>
      );

    case 2: // THE HIGH PRIESTESS
      return (
        <g>
          <rect width="160" height="230" fill="#E6DEC4" />
          {/* Veil & pomegranates */}
          <rect x="34" y="18" width="92" height="175" fill="#D5C8A3" stroke={INK} strokeWidth="1.2" />
          {[50, 80, 110].map((x) => (
            <circle key={x} cx={x} cy="45" r="6" fill={RED} stroke={INK} strokeWidth="1.2" />
          ))}
          {/* Pillars B and J */}
          <rect x="12" y="14" width="24" height="196" fill="#2A2623" stroke={INK} strokeWidth="1.6" />
          <rect x="124" y="14" width="24" height="196" fill="#F8F3E6" stroke={INK} strokeWidth="1.6" />
          <text x="24" y="122" textAnchor="middle" fill="#F8F3E6" fontSize="14" fontFamily="serif" fontWeight="bold">B</text>
          <text x="136" y="122" textAnchor="middle" fill={INK} fontSize="14" fontFamily="serif" fontWeight="bold">J</text>
          {/* Crown */}
          <path d="M65 44 Q80 56 95 44" fill="none" stroke={INK} strokeWidth="1.8" />
          <circle cx="80" cy="44" r="7" fill={GOLD} stroke={INK} strokeWidth="1.4" />
          {/* Priestess */}
          <circle cx="80" cy="64" r="9" fill="#F2DEC0" stroke={INK} strokeWidth="1.4" />
          <path d="M56 76 Q80 68 104 76 L112 200 L48 200 Z" fill={BLUE} stroke={INK} strokeWidth="1.5" />
          <path d="M80 86 L80 112 M71 96 L89 96" stroke="#FAF4E6" strokeWidth="2.4" />
          <rect x="64" y="120" width="32" height="16" fill="#F8F2E2" stroke={INK} strokeWidth="1.3" />
          <text x="80" y="131" textAnchor="middle" fontSize="7" fontFamily="serif" fill={INK}>TORA</text>
          {/* Crescent moon */}
          <path d="M72 198 A16 16 0 1 0 104 198 A12 12 0 1 1 72 198 Z" fill={GOLD} stroke={INK} strokeWidth="1.3" />
        </g>
      );

    case 3: // THE EMPRESS
      return (
        <g>
          <rect width="160" height="230" fill="#EAD69D" />
          {/* Forest & wheat */}
          <path d="M0 105 Q35 80 65 100 Q110 75 160 105 L160 185 L0 185 Z" fill={SAGE} stroke={INK} strokeWidth="1.4" />
          <rect x="0" y="175" width="160" height="55" fill={GOLD} stroke={INK} strokeWidth="1.4" />
          {/* Throne cushion */}
          <rect x="34" y="75" width="92" height="105" rx="14" fill={RED} stroke={INK} strokeWidth="1.6" />
          {/* Empress */}
          <circle cx="80" cy="56" r="10" fill="#F2DEC0" stroke={INK} strokeWidth="1.5" />
          {/* Star crown */}
          <path d="M62 46 Q80 34 98 46" fill="none" stroke={GOLD} strokeWidth="2.4" />
          {[65, 73, 80, 87, 95].map((x, i) => (
            <circle key={i} cx={x} cy={38 + Math.abs(i - 2) * 2} r="2" fill={GOLD} stroke={INK} strokeWidth="0.8" />
          ))}
          <path d="M56 72 L104 72 L116 175 L44 175 Z" fill="#FAF2DF" stroke={INK} strokeWidth="1.5" />
          {/* Scepter */}
          <line x1="112" y1="52" x2="108" y2="145" stroke={GOLD} strokeWidth="2.8" />
          <circle cx="112" cy="52" r="5" fill={GOLD} stroke={INK} strokeWidth="1.3" />
          {/* Venus shield */}
          <path d="M24 148 Q42 142 54 156 Q44 182 32 182 Q22 172 24 148 Z" fill="#F4EBD3" stroke={INK} strokeWidth="1.5" />
          <circle cx="37" cy="160" r="6" fill="none" stroke={INK} strokeWidth="1.5" />
          <path d="M37 166 L37 176 M32 171 L42 171" stroke={INK} strokeWidth="1.5" />
        </g>
      );

    case 4: // THE EMPEROR
      return (
        <g>
          <rect width="160" height="230" fill="#C9593B" />
          {/* Craggy mountains */}
          <path d="M0 160 L30 110 L65 155 L110 105 L160 155 L160 230 L0 230 Z" fill="#9E4A36" stroke={INK} strokeWidth="1.4" />
          {/* Stone throne */}
          <rect x="34" y="34" width="92" height="170" fill="#B9AC96" stroke={INK} strokeWidth="1.8" />
          <circle cx="40" cy="112" r="9" fill="#D9CEB8" stroke={INK} strokeWidth="1.4" />
          <circle cx="120" cy="112" r="9" fill="#D9CEB8" stroke={INK} strokeWidth="1.4" />
          {/* Emperor */}
          <circle cx="80" cy="64" r="10" fill="#F2DEC0" stroke={INK} strokeWidth="1.5" />
          <path d="M72 70 Q80 96 88 70" fill="#EAE6DF" stroke={INK} strokeWidth="1.2" />
          <path d="M68 53 L74 44 L80 51 L86 44 L92 53 Z" fill={GOLD} stroke={INK} strokeWidth="1.4" />
          <path d="M54 84 L106 84 L110 175 L50 175 Z" fill={RED} stroke={INK} strokeWidth="1.5" />
          {/* Ankh & orb */}
          <line x1="42" y1="68" x2="42" y2="145" stroke={GOLD} strokeWidth="2.6" />
          <circle cx="42" cy="62" r="6" fill="none" stroke={GOLD} strokeWidth="2.4" />
          <circle cx="114" cy="116" r="8" fill={GOLD} stroke={INK} strokeWidth="1.4" />
        </g>
      );

    case 5: // THE HIEROPHANT
      return (
        <g>
          <rect width="160" height="230" fill="#DDD2B4" />
          <rect x="20" y="12" width="22" height="190" fill="#A99C82" stroke={INK} strokeWidth="1.5" />
          <rect x="118" y="12" width="22" height="190" fill="#A99C82" stroke={INK} strokeWidth="1.5" />
          {/* Triple crown */}
          <path d="M70 50 L80 22 L90 50 Z" fill={GOLD} stroke={INK} strokeWidth="1.4" />
          <circle cx="80" cy="60" r="9" fill="#F2DEC0" stroke={INK} strokeWidth="1.5" />
          <path d="M52 72 L108 72 L114 176 L46 176 Z" fill={RED} stroke={INK} strokeWidth="1.6" />
          <rect x="75" y="72" width="10" height="104" fill="#FAF4E6" stroke={INK} strokeWidth="1.2" />
          {/* Papal cross */}
          <line x1="114" y1="45" x2="114" y2="165" stroke={GOLD} strokeWidth="2.6" />
          <line x1="106" y1="58" x2="122" y2="58" stroke={GOLD} strokeWidth="2" />
          <line x1="103" y1="68" x2="125" y2="68" stroke={GOLD} strokeWidth="2" />
          {/* Crossed keys */}
          <line x1="68" y1="186" x2="92" y2="206" stroke={GOLD} strokeWidth="2.5" />
          <line x1="92" y1="186" x2="68" y2="206" stroke={INK} strokeWidth="2" />
          {/* Two acolytes */}
          <circle cx="34" cy="195" r="10" fill="#F2DEC0" stroke={INK} strokeWidth="1.4" />
          <circle cx="126" cy="195" r="10" fill="#F2DEC0" stroke={INK} strokeWidth="1.4" />
        </g>
      );

    case 6: // THE LOVERS
      return (
        <g>
          <rect width="160" height="230" fill="#E9DEC0" />
          <circle cx="80" cy="36" r="24" fill={GOLD} stroke={INK} strokeWidth="1.5" />
          {/* Angel */}
          <path d="M22 65 Q52 44 80 72 Q108 44 138 65 Q116 98 80 92 Q44 98 22 65 Z" fill={RED} stroke={INK} strokeWidth="1.5" />
          <circle cx="80" cy="64" r="9" fill="#F2DEC0" stroke={INK} strokeWidth="1.4" />
          {/* Cloud */}
          <path d="M35 112 Q55 96 80 105 Q105 96 125 112 Q115 126 80 124 Q45 126 35 112 Z" fill="#FBF6E8" stroke={INK} strokeWidth="1.4" />
          {/* Mountain */}
          <path d="M52 215 L80 155 L108 215 Z" fill={RED} stroke={INK} strokeWidth="1.5" />
          {/* Two figures */}
          <circle cx="42" cy="142" r="8" fill="#F2DEC0" stroke={INK} strokeWidth="1.4" />
          <path d="M34 152 L50 152 L52 210 L32 210 Z" fill="#F2DEC0" stroke={INK} strokeWidth="1.4" />
          <circle cx="118" cy="142" r="8" fill="#F2DEC0" stroke={INK} strokeWidth="1.4" />
          <path d="M110 152 L126 152 L128 210 L108 210 Z" fill="#F2DEC0" stroke={INK} strokeWidth="1.4" />
          {/* Trees */}
          <path d="M10 115 Q26 105 22 145 L10 145 Z" fill={SAGE} stroke={INK} strokeWidth="1.3" />
          <path d="M138 115 Q154 105 150 145 L138 145 Z" fill={GOLD} stroke={INK} strokeWidth="1.3" />
        </g>
      );

    case 7: // THE CHARIOT
      return (
        <g>
          <rect width="160" height="230" fill="#EAD797" />
          {/* Starry canopy */}
          <rect x="26" y="14" width="108" height="36" fill={BLUE} stroke={INK} strokeWidth="1.6" />
          {[42, 65, 80, 95, 118].map((x, i) => (
            <circle key={i} cx={x} cy={30 + (i % 2) * 8} r="2.2" fill={GOLD} />
          ))}
          <line x1="34" y1="50" x2="34" y2="115" stroke={INK} strokeWidth="2" />
          <line x1="126" y1="50" x2="126" y2="115" stroke={INK} strokeWidth="2" />
          {/* Charioteer */}
          <circle cx="80" cy="68" r="9" fill="#F2DEC0" stroke={INK} strokeWidth="1.5" />
          <rect x="60" y="80" width="40" height="42" fill="#B8B2A6" stroke={INK} strokeWidth="1.5" />
          {/* Chariot body */}
          <rect x="34" y="114" width="92" height="58" fill="#D5C8A6" stroke={INK} strokeWidth="1.8" />
          <circle cx="80" cy="144" r="14" fill={GOLD} stroke={INK} strokeWidth="1.4" />
          {/* Black and white sphinxes */}
          <rect x="14" y="176" width="48" height="36" rx="6" fill="#2A2623" stroke={INK} strokeWidth="1.5" />
          <rect x="98" y="176" width="48" height="36" rx="6" fill="#FAF4E6" stroke={INK} strokeWidth="1.5" />
        </g>
      );

    case 8: // STRENGTH
      return (
        <g>
          <rect width="160" height="230" fill="#EAD898" />
          <path d="M0 170 Q80 140 160 170 L160 230 L0 230 Z" fill={SAGE} stroke={INK} strokeWidth="1.4" />
          {/* Infinity */}
          <path d="M64 32 C64 24 76 24 78 32 C80 40 92 40 92 32 C92 24 80 24 78 32 C76 40 64 40 64 32 Z" fill="none" stroke={INK} strokeWidth="1.8" />
          {/* Woman */}
          <circle cx="78" cy="58" r="10" fill="#F2DEC0" stroke={INK} strokeWidth="1.5" />
          <path d="M62 72 Q78 66 94 72 L100 185 L56 185 Z" fill="#FAF5E6" stroke={INK} strokeWidth="1.5" />
          {/* Lion */}
          <path d="M55 135 Q85 118 124 140 Q138 158 128 192 L62 192 Q48 165 55 135 Z" fill={RED} stroke={INK} strokeWidth="1.6" />
          <circle cx="62" cy="140" r="18" fill="#B84B32" stroke={INK} strokeWidth="1.5" />
          <circle cx="62" cy="140" r="10" fill={GOLD} stroke={INK} strokeWidth="1.2" />
          {/* Gentle hands */}
          <path d="M68 92 L58 130 M88 92 L74 134" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
        </g>
      );

    case 9: // THE HERMIT
      return (
        <g>
          <rect width="160" height="230" fill="#BCC2BA" />
          {/* Snowy peak */}
          <path d="M0 190 L55 155 L110 178 L160 165 L160 230 L0 230 Z" fill="#F4F1E8" stroke={INK} strokeWidth="1.6" />
          {/* Hermit */}
          <path d="M68 42 Q84 30 98 46 L112 186 L54 186 Z" fill="#8C877E" stroke={INK} strokeWidth="1.6" />
          <circle cx="80" cy="54" r="9" fill="#F2DEC0" stroke={INK} strokeWidth="1.4" />
          {/* Staff */}
          <line x1="60" y1="58" x2="54" y2="195" stroke={GOLD} strokeWidth="2.8" />
          {/* Lantern with 6-point star */}
          <path d="M40 52 L22 72 L22 96 L40 96 L40 72 Z" fill={GOLD} stroke={INK} strokeWidth="1.5" />
          <circle cx="31" cy="82" r="5" fill="#FFF8DC" stroke={INK} strokeWidth="1" />
          <line x1="60" y1="58" x2="31" y2="58" stroke={INK} strokeWidth="2" />
        </g>
      );

    case 10: // WHEEL OF FORTUNE
      return (
        <g>
          <rect width="160" height="230" fill="#DDE2D8" />
          {/* 4 corner winged creatures */}
          <circle cx="24" cy="28" r="14" fill={GOLD} stroke={INK} strokeWidth="1.3" />
          <circle cx="136" cy="28" r="14" fill={GOLD} stroke={INK} strokeWidth="1.3" />
          <circle cx="24" cy="202" r="14" fill={GOLD} stroke={INK} strokeWidth="1.3" />
          <circle cx="136" cy="202" r="14" fill={GOLD} stroke={INK} strokeWidth="1.3" />
          {/* Wheel */}
          <circle cx="80" cy="115" r="46" fill={GOLD} stroke={INK} strokeWidth="2" />
          <circle cx="80" cy="115" r="32" fill="#EBD7A0" stroke={INK} strokeWidth="1.5" />
          <circle cx="80" cy="115" r="14" fill={RED} stroke={INK} strokeWidth="1.4" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="80"
              y1="115"
              x2={80 + Math.cos((deg * Math.PI) / 180) * 46}
              y2={115 + Math.sin((deg * Math.PI) / 180) * 46}
              stroke={INK}
              strokeWidth="1.4"
            />
          ))}
          {/* Sphinx atop */}
          <rect x="64" y="54" width="32" height="16" rx="4" fill={BLUE} stroke={INK} strokeWidth="1.4" />
        </g>
      );

    case 11: // JUSTICE
      return (
        <g>
          <rect width="160" height="230" fill="#E4D7BA" />
          <rect x="16" y="16" width="16" height="190" fill="#B5AA95" stroke={INK} strokeWidth="1.4" />
          <rect x="128" y="16" width="16" height="190" fill="#B5AA95" stroke={INK} strokeWidth="1.4" />
          <rect x="32" y="24" width="96" height="150" fill="#7D4C6E" stroke={INK} strokeWidth="1.4" />
          {/* Justice figure */}
          <circle cx="80" cy="58" r="9" fill="#F2DEC0" stroke={INK} strokeWidth="1.4" />
          <path d="M68 48 L80 38 L92 48 Z" fill={GOLD} stroke={INK} strokeWidth="1.3" />
          <path d="M52 72 L108 72 L114 190 L46 190 Z" fill={RED} stroke={INK} strokeWidth="1.5" />
          {/* Upright sword */}
          <line x1="36" y1="36" x2="36" y2="122" stroke="#EDEAE2" strokeWidth="3.5" />
          <line x1="36" y1="36" x2="36" y2="122" stroke={INK} strokeWidth="1.2" />
          <line x1="26" y1="106" x2="46" y2="106" stroke={GOLD} strokeWidth="2.5" />
          {/* Scales */}
          <line x1="112" y1="98" x2="144" y2="98" stroke={GOLD} strokeWidth="2" />
          <path d="M112 98 L104 124 L120 124 Z M144 98 L136 124 L152 124 Z" fill="none" stroke={INK} strokeWidth="1.2" />
        </g>
      );

    case 12: // THE HANGED MAN
      return (
        <g>
          <rect width="160" height="230" fill="#E6DEC4" />
          {/* T-Cross */}
          <rect x="10" y="16" width="140" height="12" fill="#A67A4B" stroke={INK} strokeWidth="1.5" />
          <rect x="74" y="28" width="12" height="190" fill="#A67A4B" stroke={INK} strokeWidth="1.5" />
          {/* Halo */}
          <circle cx="80" cy="164" r="22" fill={GOLD} stroke={INK} strokeWidth="1.4" />
          {/* Upside down figure */}
          <line x1="80" y1="28" x2="80" y2="75" stroke={INK} strokeWidth="3.2" />
          <path d="M80 75 L56 96 L78 104" fill="none" stroke={RED} strokeWidth="6" strokeLinecap="round" />
          <path d="M62 104 L98 104 L92 152 L68 152 Z" fill={BLUE} stroke={INK} strokeWidth="1.5" />
          <circle cx="80" cy="164" r="9" fill="#F2DEC0" stroke={INK} strokeWidth="1.5" />
        </g>
      );

    case 13: // DEATH
      return (
        <g>
          <rect width="160" height="230" fill="#DFD6BA" />
          {/* Rising sun between towers */}
          <circle cx="132" cy="135" r="20" fill={GOLD} stroke={INK} strokeWidth="1.4" />
          <rect x="108" y="95" width="16" height="55" fill="#B5AA95" stroke={INK} strokeWidth="1.4" />
          <rect x="140" y="95" width="16" height="55" fill="#B5AA95" stroke={INK} strokeWidth="1.4" />
          <rect x="0" y="150" width="160" height="80" fill="#C2B592" stroke={INK} strokeWidth="1.4" />
          {/* White horse */}
          <path d="M35 155 Q58 118 96 135 L106 185 L32 185 Z" fill="#FAF6EB" stroke={INK} strokeWidth="1.6" />
          {/* Rider in black armor */}
          <circle cx="68" cy="84" r="9" fill="#FAF6EB" stroke={INK} strokeWidth="1.5" />
          <path d="M56 96 L82 96 L86 142 L52 142 Z" fill="#2A2521" stroke={INK} strokeWidth="1.5" />
          {/* Banner with white rose */}
          <line x1="94" y1="32" x2="94" y2="145" stroke={INK} strokeWidth="2.2" />
          <rect x="94" y="34" width="44" height="28" fill="#2A2521" stroke={INK} strokeWidth="1.4" />
          <circle cx="116" cy="48" r="7" fill="#FAF6EB" />
        </g>
      );

    case 14: // TEMPERANCE
      return (
        <g>
          <rect width="160" height="230" fill="#E6DFC5" />
          {/* Distant golden crown sun */}
          <circle cx="128" cy="48" r="14" fill={GOLD} stroke={INK} strokeWidth="1.3" />
          <path d="M0 175 L160 175 L160 230 L0 230 Z" fill={BLUE} stroke={INK} strokeWidth="1.4" />
          <path d="M0 155 L75 175 L0 195 Z" fill={SAGE} stroke={INK} strokeWidth="1.3" />
          {/* Angel wings */}
          <path d="M30 70 Q58 46 80 86 Q102 46 130 70 L114 115 L46 115 Z" fill={RED} stroke={INK} strokeWidth="1.5" />
          {/* Robe */}
          <circle cx="80" cy="64" r="9" fill="#F2DEC0" stroke={INK} strokeWidth="1.4" />
          <path d="M62 76 L98 76 L106 176 L54 176 Z" fill="#FAF4E6" stroke={INK} strokeWidth="1.5" />
          {/* Two chalices & flowing water */}
          <rect x="40" y="102" width="12" height="16" fill={GOLD} stroke={INK} strokeWidth="1.3" />
          <rect x="108" y="130" width="12" height="16" fill={GOLD} stroke={INK} strokeWidth="1.3" />
          <path d="M48 116 Q80 124 112 132" fill="none" stroke={BLUE} strokeWidth="3.5" />
        </g>
      );

    case 15: // THE DEVIL
      return (
        <g>
          <rect width="160" height="230" fill="#241F1C" />
          {/* Horns & wings */}
          <path d="M22 65 Q52 44 80 78 Q108 44 138 65 L122 118 L38 118 Z" fill="#463D38" stroke="#D5C7A6" strokeWidth="1.3" />
          <circle cx="80" cy="56" r="11" fill="#8E4332" stroke="#D5C7A6" strokeWidth="1.3" />
          <path d="M68 46 L60 28 M92 46 L100 28" stroke={GOLD} strokeWidth="2.5" />
          {/* Pedestal */}
          <rect x="52" y="132" width="56" height="30" fill="#6E645C" stroke="#D5C7A6" strokeWidth="1.4" />
          {/* Two chained figures */}
          <circle cx="42" cy="158" r="8" fill="#E3C49B" stroke="#1E1915" strokeWidth="1.2" />
          <path d="M35 168 L49 168 L51 215 L33 215 Z" fill="#D5A680" stroke="#1E1915" strokeWidth="1.2" />
          <circle cx="118" cy="158" r="8" fill="#E3C49B" stroke="#1E1915" strokeWidth="1.2" />
          <path d="M111 168 L125 168 L127 215 L109 215 Z" fill="#D5A680" stroke="#1E1915" strokeWidth="1.2" />
          <path d="M46 164 Q80 185 114 164" fill="none" stroke={GOLD} strokeWidth="1.8" strokeDasharray="3 2" />
        </g>
      );

    case 16: // THE TOWER
      return (
        <g>
          <rect width="160" height="230" fill="#27221E" />
          {/* Mountain & tower */}
          <path d="M24 230 L52 175 L108 175 L136 230 Z" fill="#6E6458" stroke="#D5C7A6" strokeWidth="1.4" />
          <rect x="56" y="72" width="48" height="125" fill="#B8AC96" stroke={INK} strokeWidth="1.6" />
          {/* Crown blown off */}
          <path d="M56 54 L68 38 L80 48 L92 38 L104 54 Z" fill={GOLD} stroke={INK} strokeWidth="1.4" />
          {/* Lightning bolt */}
          <path d="M148 16 L96 58 L112 64 L68 92" fill="none" stroke={GOLD} strokeWidth="4" strokeLinejoin="round" />
          {/* Flames */}
          <path d="M58 72 L70 46 L82 68 L96 48 L104 72 Z" fill={RED} />
          {/* Falling figures */}
          <circle cx="32" cy="136" r="6" fill="#E3C49B" />
          <path d="M26 144 L44 162" stroke={RED} strokeWidth="5" strokeLinecap="round" />
          <circle cx="128" cy="144" r="6" fill="#E3C49B" />
          <path d="M132 152 L118 170" stroke={BLUE} strokeWidth="5" strokeLinecap="round" />
        </g>
      );

    case 17: // THE STAR
      return (
        <g>
          <rect width="160" height="230" fill="#ECE2C6" />
          {/* Large 8-pointed star */}
          <circle cx="80" cy="48" r="10" fill={GOLD} stroke={INK} strokeWidth="1.3" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="80"
              y1="48"
              x2={80 + Math.cos((deg * Math.PI) / 180) * 26}
              y2={48 + Math.sin((deg * Math.PI) / 180) * 26}
              stroke={GOLD}
              strokeWidth="2.4"
            />
          ))}
          {/* 7 small stars */}
          {[28, 46, 114, 132, 34, 126, 80].map((x, i) => (
            <circle key={i} cx={x} cy={22 + (i % 3) * 18} r="2.8" fill={GOLD} stroke={INK} strokeWidth="0.8" />
          ))}
          {/* Landscape & pool */}
          <path d="M0 155 Q80 135 160 155 L160 230 L0 230 Z" fill={SAGE} stroke={INK} strokeWidth="1.4" />
          <ellipse cx="62" cy="198" rx="46" ry="20" fill={BLUE} stroke={INK} strokeWidth="1.4" />
          {/* Kneeling figure */}
          <circle cx="84" cy="126" r="8" fill="#F2DEC0" stroke={INK} strokeWidth="1.4" />
          <path d="M74 136 Q84 148 92 174 L68 174 Z" fill="#F2DEC0" stroke={INK} strokeWidth="1.4" />
          {/* Pouring water */}
          <path d="M54 148 L44 196 M108 148 L120 185" stroke={BLUE} strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );

    case 18: // THE MOON
      return (
        <g>
          <rect width="160" height="230" fill="#DFE3D8" />
          {/* Full Moon with crescent */}
          <circle cx="80" cy="52" r="24" fill={GOLD} stroke={INK} strokeWidth="1.6" />
          <path d="M84 34 A16 16 0 1 0 84 70 A12 12 0 1 1 84 34 Z" fill="#F6EAC2" stroke={INK} strokeWidth="1.2" />
          {/* Two towers */}
          <rect x="14" y="102" width="22" height="58" fill="#B8AC96" stroke={INK} strokeWidth="1.5" />
          <rect x="124" y="102" width="22" height="58" fill="#B8AC96" stroke={INK} strokeWidth="1.5" />
          {/* Hills & winding path */}
          <path d="M0 155 Q80 142 160 155 L160 230 L0 230 Z" fill={SAGE} stroke={INK} strokeWidth="1.4" />
          <path d="M72 200 Q80 165 80 146 Q86 165 92 200 Z" fill={GOLD} stroke={INK} strokeWidth="1.2" />
          {/* Pool & crayfish */}
          <rect x="0" y="196" width="160" height="34" fill={BLUE} stroke={INK} strokeWidth="1.4" />
          <ellipse cx="80" cy="212" rx="10" ry="6" fill={RED} stroke={INK} strokeWidth="1.2" />
          {/* Wolf and dog */}
          <path d="M36 178 L46 154 L56 178 Z" fill="#8C6239" stroke={INK} strokeWidth="1.3" />
          <path d="M104 178 L114 154 L124 178 Z" fill="#DFC99B" stroke={INK} strokeWidth="1.3" />
        </g>
      );

    case 19: // THE SUN
      return (
        <g>
          <rect width="160" height="230" fill="#ECE4CA" />
          {/* Radiant Sun */}
          <circle cx="80" cy="58" r="28" fill={GOLD} stroke={INK} strokeWidth="1.6" />
          {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5, 180, 202.5, 225, 247.5, 270, 292.5, 315, 337.5].map((deg) => (
            <line
              key={deg}
              x1="80"
              y1="58"
              x2={80 + Math.cos((deg * Math.PI) / 180) * 52}
              y2={58 + Math.sin((deg * Math.PI) / 180) * 52}
              stroke={GOLD}
              strokeWidth="2.2"
            />
          ))}
          <circle cx="72" cy="54" r="2" fill={INK} />
          <circle cx="88" cy="54" r="2" fill={INK} />
          <path d="M72 64 Q80 70 88 64" fill="none" stroke={INK} strokeWidth="1.5" />
          {/* Garden wall & sunflowers */}
          <rect x="0" y="138" width="160" height="28" fill="#B5AA95" stroke={INK} strokeWidth="1.4" />
          {[22, 44, 116, 138].map((x, i) => (
            <circle key={i} cx={x} cy="132" r="8" fill={GOLD} stroke={INK} strokeWidth="1.2" />
          ))}
          <rect x="0" y="166" width="160" height="64" fill={SAGE} stroke={INK} strokeWidth="1.4" />
          {/* White horse & joyful child */}
          <path d="M46 178 Q80 158 112 174 L116 212 L46 212 Z" fill="#FAF6EB" stroke={INK} strokeWidth="1.5" />
          <circle cx="80" cy="146" r="8" fill="#F2DEC0" stroke={INK} strokeWidth="1.4" />
          <path d="M88 148 Q125 110 144 92 L134 148 Z" fill={RED} stroke={INK} strokeWidth="1.4" />
        </g>
      );

    case 20: // JUDGEMENT
      return (
        <g>
          <rect width="160" height="230" fill="#DDE2DA" />
          {/* Gabriel & trumpet */}
          <path d="M22 44 Q55 24 80 58 Q105 24 138 44 L116 86 L44 86 Z" fill={RED} stroke={INK} strokeWidth="1.5" />
          <circle cx="80" cy="40" r="9" fill="#F2DEC0" stroke={INK} strokeWidth="1.4" />
          <path d="M80 54 L80 108 L68 118 L92 118 L80 108" fill={GOLD} stroke={INK} strokeWidth="1.4" />
          <rect x="64" y="88" width="32" height="24" fill="#FAF5E6" stroke={INK} strokeWidth="1.3" />
          <path d="M80 88 L80 112 M64 100 L96 100" stroke={RED} strokeWidth="3.5" />
          {/* Ocean & rising figures */}
          <rect x="0" y="156" width="160" height="74" fill={BLUE} stroke={INK} strokeWidth="1.4" />
          {[38, 80, 122].map((x, i) => (
            <g key={i}>
              <circle cx={x} cy={156} r="7" fill="#E6D9C4" stroke={INK} strokeWidth="1.3" />
              <path d={`M${x - 9} 166 L${x + 9} 166 L${x + 11} 196 L${x - 11} 196 Z`} fill="#E6D9C4" stroke={INK} strokeWidth="1.3" />
            </g>
          ))}
        </g>
      );

    case 21: // THE WORLD
    default:
      return (
        <g>
          <rect width="160" height="230" fill="#EBE1C5" />
          {/* 4 corner guardians */}
          <circle cx="24" cy="28" r="13" fill={BLUE} stroke={INK} strokeWidth="1.3" />
          <circle cx="136" cy="28" r="13" fill={GOLD} stroke={INK} strokeWidth="1.3" />
          <circle cx="24" cy="202" r="13" fill={SAGE} stroke={INK} strokeWidth="1.3" />
          <circle cx="136" cy="202" r="13" fill={RED} stroke={INK} strokeWidth="1.3" />
          {/* Laurel wreath */}
          <ellipse cx="80" cy="115" rx="46" ry="74" fill="none" stroke={SAGE} strokeWidth="12" />
          <ellipse cx="80" cy="115" rx="46" ry="74" fill="none" stroke={INK} strokeWidth="1.6" />
          {/* Dancer */}
          <circle cx="80" cy="74" r="8" fill="#F2DEC0" stroke={INK} strokeWidth="1.4" />
          <path d="M62 110 Q80 84 98 110 Q82 146 66 138 Z" fill="#7D4C6E" stroke={INK} strokeWidth="1.4" />
          <path d="M54 96 L106 102 M80 128 L72 165 M80 128 L94 152" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
        </g>
      );
  }
};
