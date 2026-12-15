import React from 'react';
import { SuitType } from '../../types/tarot';

interface MinorArcanaArtProps {
  suit: SuitType;
  rank: number;
}

const INK = '#1E1915';
const GOLD = '#D5A238';
const RED = '#A83B2B';
const BLUE = '#3B5C7A';
const SAGE = '#5E7852';

const SuitEmblem: React.FC<{ suit: SuitType; x: number; y: number; scale?: number }> = ({
  suit,
  x,
  y,
  scale = 1,
}) => {
  const transform = `translate(${x}, ${y}) scale(${scale})`;
  switch (suit) {
    case 'cups':
      return (
        <g transform={transform}>
          <path d="M-9 -12 L9 -12 L7 -1 Q0 4 -7 -1 Z" fill={GOLD} stroke={INK} strokeWidth="1.3" />
          <line x1="0" y1="2" x2="0" y2="10" stroke={INK} strokeWidth="2" />
          <path d="M-7 11 L7 11 L5 8 L-5 8 Z" fill={GOLD} stroke={INK} strokeWidth="1.2" />
        </g>
      );
    case 'pentacles':
      return (
        <g transform={transform}>
          <circle cx="0" cy="0" r="11" fill={GOLD} stroke={INK} strokeWidth="1.3" />
          <polygon
            points="0,-8 2.4,-2.5 8,-2.5 3.5,1 5,7 0,3.5 -5,7 -3.5,1 -8,-2.5 -2.4,-2.5"
            fill="none"
            stroke={INK}
            strokeWidth="1.1"
          />
        </g>
      );
    case 'wands':
      return (
        <g transform={transform}>
          <rect x="-2.4" y="-15" width="4.8" height="30" rx="1.5" fill="#9D6F3D" stroke={INK} strokeWidth="1.2" />
          <path d="M2 -6 Q9 -10 8 -2 Q4 0 2 -6 Z" fill={SAGE} stroke={INK} strokeWidth="1" />
          <path d="M-2 3 Q-9 -1 -8 6 Q-4 8 -2 3 Z" fill={SAGE} stroke={INK} strokeWidth="1" />
        </g>
      );
    case 'swords':
    default:
      return (
        <g transform={transform}>
          <path d="M0 -18 L3 -11 L2.5 7 L-2.5 7 L-3 -11 Z" fill="#EAE6DC" stroke={INK} strokeWidth="1.2" />
          <line x1="-8" y1="7" x2="8" y2="7" stroke={GOLD} strokeWidth="2.4" />
          <line x1="0" y1="7" x2="0" y2="15" stroke={INK} strokeWidth="2.2" />
          <circle cx="0" cy="16" r="2.2" fill={GOLD} stroke={INK} strokeWidth="1" />
        </g>
      );
  }
};

function getPipPositions(rank: number): Array<[number, number]> {
  switch (rank) {
    case 2:
      return [[48, 115], [112, 115]];
    case 3:
      return [[42, 76], [118, 76], [80, 148]];
    case 4:
      return [[48, 76], [112, 76], [48, 152], [112, 152]];
    case 5:
      return [[42, 72], [118, 72], [80, 115], [42, 158], [118, 158]];
    case 6:
      return [[46, 66], [114, 66], [46, 115], [114, 115], [46, 164], [114, 164]];
    case 7:
      return [[44, 60], [116, 60], [80, 90], [44, 122], [116, 122], [44, 168], [116, 168]];
    case 8:
      return [[46, 56], [114, 56], [46, 96], [114, 96], [46, 136], [114, 136], [46, 176], [114, 176]];
    case 9:
      return [
        [40, 56], [80, 56], [120, 56],
        [40, 115], [80, 115], [120, 115],
        [40, 174], [80, 174], [120, 174],
      ];
    case 10:
    default:
      return [
        [44, 48], [116, 48],
        [44, 88], [116, 88],
        [80, 108],
        [44, 132], [116, 132],
        [80, 156],
        [44, 182], [116, 182],
      ];
  }
}

export const MinorArcanaArt: React.FC<MinorArcanaArtProps> = ({ suit, rank }) => {
  const skyFill =
    suit === 'cups' ? '#E2E4D9' : suit === 'pentacles' ? '#E9E2C4' : suit === 'wands' ? '#EDE0B6' : '#DCE2E1';
  const groundFill =
    suit === 'cups' ? BLUE : suit === 'pentacles' ? SAGE : suit === 'wands' ? '#C7A96D' : '#9AA49F';

  // ACE (Rank 1)
  if (rank === 1) {
    return (
      <g>
        <rect width="160" height="230" fill={skyFill} />
        <path d="M0 175 Q80 155 160 175 L160 230 L0 230 Z" fill={groundFill} stroke={INK} strokeWidth="1.4" />
        {/* Rays */}
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
          <line
            key={deg}
            x1="80"
            y1="104"
            x2={80 + Math.cos((deg * Math.PI) / 180) * 64}
            y2={104 + Math.sin((deg * Math.PI) / 180) * 64}
            stroke={GOLD}
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
        ))}
        {/* Cloud & hand */}
        <path d="M18 112 Q34 95 54 106 Q62 120 44 126 L18 124 Z" fill="#FAF6EB" stroke={INK} strokeWidth="1.4" />
        <SuitEmblem suit={suit} x={84} y={104} scale={2.5} />
        {suit === 'swords' && (
          <circle cx="84" cy="70" r="16" fill="none" stroke={GOLD} strokeWidth="3.2" />
        )}
      </g>
    );
  }

  // SPECIAL ICONIC SCENES FOR RECOGNIZABLE RWS PIPS
  if (suit === 'swords' && rank === 3) {
    return (
      <g>
        <rect width="160" height="230" fill="#CFD6D5" />
        {[24, 52, 80, 108, 136].map((x, i) => (
          <line key={i} x1={x} y1="20" x2={x - 10} y2="210" stroke="#76848A" strokeWidth="1" strokeDasharray="4 4" />
        ))}
        <path d="M80 162 C44 134 32 104 46 82 C58 64 76 74 80 86 C84 74 102 64 114 82 C128 104 116 134 80 162 Z" fill={RED} stroke={INK} strokeWidth="1.8" />
        <SuitEmblem suit="swords" x={80} y={115} scale={2} />
        <g transform="rotate(28 80 115)">
          <SuitEmblem suit="swords" x={80} y={115} scale={1.9} />
        </g>
        <g transform="rotate(-28 80 115)">
          <SuitEmblem suit="swords" x={80} y={115} scale={1.9} />
        </g>
      </g>
    );
  }

  if (suit === 'cups' && rank === 10) {
    return (
      <g>
        <rect width="160" height="230" fill="#E6E7DB" />
        <path d="M0 165 L160 165 L160 230 L0 230 Z" fill={SAGE} stroke={INK} strokeWidth="1.4" />
        {/* Rainbow arc of 10 cups */}
        <path d="M16 112 A66 66 0 0 1 144 112" fill="none" stroke={GOLD} strokeWidth="14" opacity="0.55" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
          const angle = Math.PI + (i / 9) * Math.PI;
          const cx = 80 + Math.cos(angle) * 60;
          const cy = 112 + Math.sin(angle) * 60;
          return <SuitEmblem key={i} suit="cups" x={cx} y={cy} scale={0.75} />;
        })}
        {/* Happy pair */}
        <circle cx="62" cy="156" r="7" fill="#F2DEC0" stroke={INK} strokeWidth="1.3" />
        <path d="M52 165 L72 165 L74 202 L50 202 Z" fill={BLUE} stroke={INK} strokeWidth="1.3" />
        <circle cx="96" cy="156" r="7" fill="#F2DEC0" stroke={INK} strokeWidth="1.3" />
        <path d="M86 165 L106 165 L108 202 L84 202 Z" fill={RED} stroke={INK} strokeWidth="1.3" />
      </g>
    );
  }

  // COURT CARDS (Page=11, Knight=12, Queen=13, King=14)
  if (rank >= 11) {
    const robeColor = suit === 'cups' ? BLUE : suit === 'pentacles' ? SAGE : suit === 'wands' ? RED : '#6A7682';
    return (
      <g>
        <rect width="160" height="230" fill={skyFill} />
        <path d="M0 172 Q80 156 160 172 L160 230 L0 230 Z" fill={groundFill} stroke={INK} strokeWidth="1.4" />
        {rank === 11 && (
          /* PAGE: Standing youthful figure */
          <g>
            <circle cx="80" cy="64" r="10" fill="#F2DEC0" stroke={INK} strokeWidth="1.4" />
            <path d="M64 56 Q80 42 96 56" fill={RED} stroke={INK} strokeWidth="1.3" />
            <path d="M60 76 L100 76 L106 154 L54 154 Z" fill={robeColor} stroke={INK} strokeWidth="1.5" />
            <path d="M68 154 L66 196 M92 154 L94 196" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
            <SuitEmblem suit={suit} x={112} y={96} scale={1.25} />
          </g>
        )}
        {rank === 12 && (
          /* KNIGHT: Mounted armored rider */
          <g>
            <path d="M30 162 Q68 124 114 140 L122 188 L34 188 Z" fill={suit === 'pentacles' ? '#3B342E' : '#FAF5E6'} stroke={INK} strokeWidth="1.6" />
            <circle cx="78" cy="78" r="9" fill="#B8B2A6" stroke={INK} strokeWidth="1.4" />
            <path d="M62 90 L94 90 L98 136 L58 136 Z" fill={robeColor} stroke={INK} strokeWidth="1.5" />
            <SuitEmblem suit={suit} x={116} y={92} scale={1.35} />
          </g>
        )}
        {(rank === 13 || rank === 14) && (
          /* QUEEN / KING: Seated on stone throne */
          <g>
            <rect x="36" y="42" width="88" height="156" fill="#C4B69C" stroke={INK} strokeWidth="1.6" />
            <circle cx="80" cy="68" r="10" fill="#F2DEC0" stroke={INK} strokeWidth="1.4" />
            <path
              d={rank === 14 ? 'M66 56 L72 44 L80 53 L88 44 L94 56 Z' : 'M68 56 Q80 44 92 56 Z'}
              fill={GOLD}
              stroke={INK}
              strokeWidth="1.4"
            />
            <path d="M54 82 L106 82 L112 184 L48 184 Z" fill={robeColor} stroke={INK} strokeWidth="1.5" />
            <SuitEmblem suit={suit} x={108} y={110} scale={1.3} />
          </g>
        )}
      </g>
    );
  }

  // STANDARD PIPS (Ranks 2-10)
  const positions = getPipPositions(rank);
  const scale = rank <= 4 ? 1.25 : rank <= 7 ? 1.0 : 0.85;

  return (
    <g>
      <rect width="160" height="230" fill={skyFill} />
      <path d="M0 176 Q80 162 160 176 L160 230 L0 230 Z" fill={groundFill} opacity="0.7" stroke={INK} strokeWidth="1.3" />
      {positions.map(([px, py], idx) => (
        <SuitEmblem key={idx} suit={suit} x={px} y={py} scale={scale} />
      ))}
    </g>
  );
};
