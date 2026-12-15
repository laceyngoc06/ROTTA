import React from 'react';
import { TarotCardData } from '../types/tarot';
import { MajorArcanaArt } from './artwork/MajorArcanaArt';
import { MinorArcanaArt } from './artwork/MinorArcanaArt';

interface TarotCardViewProps {
  card?: TarotCardData;
  isReversed?: boolean;
  isRevealed?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  onClick?: () => void;
  selected?: boolean;
  showZhSubtitle?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<TarotCardViewProps['size']>, string> = {
  xs: 'w-20 h-32',
  sm: 'w-28 h-46',
  md: 'w-38 h-64 sm:w-42 sm:h-70',
  lg: 'w-48 h-80 sm:w-56 sm:h-92',
};

export const TarotCardBack: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div
      className={`w-full h-full rounded-lg bg-[#EFE4C8] p-1.5 shadow-md border border-[#8E764B] select-none ${className}`}
    >
      <div className="w-full h-full rounded border-2 border-[#232D3F] bg-[#212B3D] relative overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 160 260" className="w-full h-full">
          <defs>
            <pattern id="tarot-lattice" width="20" height="20" patternUnits="userSpaceOnUse">
              <path
                d="M10 0 L20 10 L10 20 L0 10 Z"
                fill="none"
                stroke="#C8A252"
                strokeWidth="0.65"
                opacity="0.45"
              />
              <circle cx="10" cy="10" r="1.3" fill="#C8A252" opacity="0.55" />
            </pattern>
          </defs>
          <rect x="6" y="6" width="148" height="248" fill="url(#tarot-lattice)" stroke="#C8A252" strokeWidth="1.2" />
          <rect x="12" y="12" width="136" height="236" fill="none" stroke="#C8A252" strokeWidth="0.7" opacity="0.8" />
          <circle cx="80" cy="130" r="34" fill="#1A2231" stroke="#C8A252" strokeWidth="1.4" />
          <circle cx="80" cy="130" r="24" fill="none" stroke="#C8A252" strokeWidth="0.8" strokeDasharray="3 2" />
          <polygon
            points="80,98 86,124 112,130 86,136 80,162 74,136 48,130 74,124"
            fill="#C8A252"
            opacity="0.9"
          />
          <circle cx="80" cy="130" r="6" fill="#212B3D" stroke="#C8A252" strokeWidth="1.2" />
          <path d="M72 34 A10 10 0 1 0 88 34 A8 8 0 1 1 72 34 Z" fill="#C8A252" opacity="0.85" />
          <path d="M72 226 A10 10 0 1 1 88 226 A8 8 0 1 0 72 226 Z" fill="#C8A252" opacity="0.85" />
        </svg>
      </div>
    </div>
  );
};

export const TarotCardFront: React.FC<{
  card: TarotCardData;
  isReversed?: boolean;
  showZhSubtitle?: boolean;
  selected?: boolean;
}> = ({ card, isReversed = false, showZhSubtitle = true, selected = false }) => {
  return (
    <div
      className={`w-full h-full rounded-lg bg-[#EFE4C8] p-1.5 shadow-md border transition-shadow select-none flex flex-col ${
        selected ? 'border-[#8B261D] ring-2 ring-[#8B261D]/40' : 'border-[#8E764B]'
      }`}
      style={{
        backgroundImage:
          'radial-gradient(circle at 50% 45%, rgba(255,250,238,0.65) 0%, rgba(224,205,165,0.45) 100%)',
      }}
    >
      <div
        className={`w-full h-full border-[1.5px] border-[#1E1915] bg-[#F3E9D2] flex flex-col justify-between p-1 overflow-hidden ${
          isReversed ? 'rotate-180' : ''
        }`}
      >
        <div className="text-center leading-none pt-0.5 pb-0.5 border-b border-[#1E1915]/25">
          <span className="font-display font-bold text-[10px] sm:text-xs tracking-[0.18em] text-[#1E1915]">
            {card.romanNumeral}
          </span>
        </div>

        <div className="relative flex-1 my-1 border border-[#1E1915] overflow-hidden bg-[#ECE1C4]">
          <svg
            viewBox="0 0 160 230"
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full block"
          >
            {card.arcana === 'major' ? (
              <MajorArcanaArt number={card.number} />
            ) : (
              <MinorArcanaArt suit={card.suit} rank={card.rank || 1} />
            )}
            <rect
              width="160"
              height="230"
              fill="none"
              stroke="#1E1915"
              strokeWidth="1.5"
              opacity="0.35"
            />
          </svg>
        </div>

        <div className="text-center leading-tight pt-0.5 border-t border-[#1E1915]/25">
          <div className="font-display font-bold text-[9px] sm:text-[10px] tracking-[0.1em] uppercase text-[#1E1915] truncate px-0.5">
            {card.nameEn}
          </div>
          {showZhSubtitle && (
            <div className="font-body text-[8px] sm:text-[9px] text-[#57493A] truncate px-0.5">
              {card.nameZh}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const TarotCardView: React.FC<TarotCardViewProps> = ({
  card,
  isReversed = false,
  isRevealed = true,
  size = 'md',
  onClick,
  selected = false,
  showZhSubtitle = true,
  className = '',
}) => {
  const sizeClass = SIZE_CLASSES[size];

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!onClick}
      aria-label={
        isRevealed && card
          ? `${card.nameZh} (${card.nameEn}) - ${isReversed ? '逆位' : '正位'}`
          : '牌面覆蓋中，點擊翻開'
      }
      className={`tarot-perspective ${sizeClass} text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B261D] rounded-lg ${
        onClick ? 'cursor-pointer group' : 'cursor-default'
      } ${className}`}
    >
      <div
        className={`tarot-card-inner ${isRevealed ? 'is-flipped' : ''} ${
          onClick && !isRevealed ? 'group-hover:-translate-y-1.5 transition-transform duration-200' : ''
        }`}
      >
        <div className="tarot-card-face">
          <TarotCardBack />
        </div>
        <div className="tarot-card-face tarot-card-front">
          {card ? (
            <TarotCardFront
              card={card}
              isReversed={isReversed}
              showZhSubtitle={showZhSubtitle}
              selected={selected}
            />
          ) : (
            <TarotCardBack />
          )}
        </div>
      </div>
    </button>
  );
};
