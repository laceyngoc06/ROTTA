import React, { useMemo, useState } from 'react';
import { RotateCw, Search, X } from 'lucide-react';
import { SUIT_LABELS, TAROT_DECK } from '../data/tarotDeck';
import { SuitType, TarotCardData } from '../types/tarot';
import { TarotCardView } from './TarotCardView';

type FilterTab = 'all' | 'major' | 'cups' | 'pentacles' | 'wands' | 'swords';

const FILTER_TABS: Array<{ id: FilterTab; label: string; count: number }> = [
  { id: 'all', label: '全部', count: 78 },
  { id: 'major', label: '大阿爾克那', count: 22 },
  { id: 'cups', label: '聖杯', count: 14 },
  { id: 'pentacles', label: '錢幣', count: 14 },
  { id: 'wands', label: '權杖', count: 14 },
  { id: 'swords', label: '寶劍', count: 14 },
];

interface CardLibraryProps {
  externalSelectedCard: TarotCardData | null;
  onCloseExternalCard: () => void;
}

export const CardLibrary: React.FC<CardLibraryProps> = ({
  externalSelectedCard,
  onCloseExternalCard,
}) => {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCard, setSelectedCard] = useState<TarotCardData | null>(null);
  const [modalReversed, setModalReversed] = useState<boolean>(false);

  const modalCard = externalSelectedCard || selectedCard;

  const closeModal = () => {
    setSelectedCard(null);
    setModalReversed(false);
    onCloseExternalCard();
  };

  const filteredCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TAROT_DECK.filter((card) => {
      if (activeTab === 'major' && card.arcana !== 'major') return false;
      if (
        activeTab !== 'all' &&
        activeTab !== 'major' &&
        card.suit !== (activeTab as SuitType)
      ) {
        return false;
      }

      if (!q) return true;
      return (
        card.nameZh.toLowerCase().includes(q) ||
        card.nameEn.toLowerCase().includes(q) ||
        card.element.toLowerCase().includes(q) ||
        card.uprightKeywords.some((k) => k.toLowerCase().includes(q)) ||
        card.reversedKeywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [activeTab, searchQuery]);

  return (
    <section id="card-library" className="py-12 border-t border-stone-300/80 dark:border-stone-800">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
            萊德偉特塔羅典藏檔案 · 全套 78 張
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-stone-900 dark:text-stone-100 mt-1">
            78 張塔羅牌義圖鑑
          </h2>
          <p className="text-sm text-stone-600 dark:text-stone-400 mt-2 max-w-2xl">
            完整收錄 22 張大阿爾克那與 56 張小阿爾克那（聖杯、錢幣、權杖、寶劍）。點擊任意牌卡即可檢視正逆位詳解與圖像象徵。
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜尋牌名、關鍵詞或元素..."
            className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-stone-300 dark:border-stone-700 bg-[#FBF8F1] dark:bg-[#1A1614] text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:border-[#8B261D] dark:focus:border-[#C97B42]"
          />
        </div>
      </div>

      {/* Interactive Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-lg bg-[#EAE2D0] dark:bg-[#1D1916] border border-stone-300/70 dark:border-stone-800 mb-8">
        {FILTER_TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#FBF8F1] dark:bg-[#2B2520] text-stone-900 dark:text-stone-100 shadow-sm'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
              }`}
            >
              {tab.label} <span className="font-code opacity-70">({tab.count})</span>
            </button>
          );
        })}
      </div>

      {/* Cards Grid */}
      {filteredCards.length === 0 ? (
        <div className="py-16 text-center rounded-xl border border-stone-300/70 dark:border-stone-800 bg-[#FBF8F1] dark:bg-[#1A1614]">
          <p className="text-sm text-stone-600 dark:text-stone-400">
            找不到符合「{searchQuery}」的塔羅牌。
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveTab('all');
            }}
            className="mt-3 text-xs font-medium text-[#8B261D] dark:text-[#D5A238] underline underline-offset-4 cursor-pointer"
          >
            顯示全部 78 張牌
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-5 gap-y-8 justify-items-center">
          {filteredCards.map((card) => (
            <div key={card.id} className="flex flex-col items-center text-center w-full">
              <TarotCardView
                card={card}
                isRevealed
                size="sm"
                showZhSubtitle={false}
                onClick={() => {
                  setModalReversed(false);
                  setSelectedCard(card);
                }}
              />
              <button
                type="button"
                onClick={() => {
                  setModalReversed(false);
                  setSelectedCard(card);
                }}
                className="mt-2.5 text-center cursor-pointer group w-full px-1"
              >
                <div className="font-display text-base font-semibold text-stone-900 dark:text-stone-100 group-hover:text-[#8B261D] dark:group-hover:text-[#D5A238] truncate">
                  {card.nameZh}
                </div>
                <div className="text-xs text-stone-500 dark:text-stone-400 truncate">
                  {card.romanNumeral} · {card.element}
                </div>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Museum Accession Card Detail Modal */}
      {modalCard && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-[2px] flex items-center justify-center p-4 overflow-y-auto"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-4xl rounded-xl border border-stone-300 dark:border-stone-700 bg-[#F6F1E7] dark:bg-[#191512] p-6 sm:p-10 shadow-2xl my-auto max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="關閉牌義視窗"
              className="absolute top-5 right-5 p-2 rounded-md text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-200/60 dark:hover:bg-stone-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              {/* Left: Card Specimen & Rotate Control */}
              <div className="md:col-span-5 flex flex-col items-center">
                <TarotCardView
                  card={modalCard}
                  isReversed={modalReversed}
                  isRevealed
                  size="lg"
                />

                <button
                  type="button"
                  onClick={() => setModalReversed((prev) => !prev)}
                  className="mt-5 inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md border border-stone-300 dark:border-stone-700 bg-[#EFE9DC] dark:bg-[#241F1B] text-stone-800 dark:text-stone-200 hover:bg-stone-200/70 transition-colors cursor-pointer"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>{modalReversed ? '目前為逆位（切換回正位）' : '目前為正位（切換看逆位）'}</span>
                </button>

                {/* Archival Definition List */}
                <dl className="w-full mt-6 divide-y divide-stone-300/70 dark:divide-stone-800 border-t border-b border-stone-300/70 dark:border-stone-800 text-xs">
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-stone-500 dark:text-stone-400">典藏編號</dt>
                    <dd className="font-code font-medium text-stone-900 dark:text-stone-100">
                      #{String(modalCard.number).padStart(2, '0')} · {modalCard.romanNumeral}
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-stone-500 dark:text-stone-400">牌組分類</dt>
                    <dd className="font-medium text-stone-900 dark:text-stone-100">
                      {SUIT_LABELS[modalCard.suit]}
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-stone-500 dark:text-stone-400">對應元素</dt>
                    <dd className="font-medium text-stone-900 dark:text-stone-100">
                      {modalCard.element}
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-stone-500 dark:text-stone-400">占星對應</dt>
                    <dd className="font-medium text-stone-900 dark:text-stone-100 text-right">
                      {modalCard.astrology}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Right: Editorial Reading Columns */}
              <div className="md:col-span-7 space-y-6">
                <div>
                  <div className="text-xs uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">
                    {modalCard.nameEn} · {modalReversed ? '逆位（Reversed）' : '正位（Upright）'}
                  </div>
                  <h3 className="font-display text-3xl sm:text-4xl font-semibold text-stone-900 dark:text-stone-100 mt-1">
                    {modalCard.nameZh}
                  </h3>
                  <p className="text-xs text-stone-600 dark:text-stone-400 mt-2">
                    核心關鍵詞：
                    {(modalReversed ? modalCard.reversedKeywords : modalCard.uprightKeywords).join(
                      ' · '
                    )}
                  </p>
                </div>

                <div className="space-y-4 border-t border-stone-300/70 dark:border-stone-800 pt-5">
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-[#8B261D] dark:text-[#D5A238] mb-1.5">
                      綜合牌義解析
                    </h4>
                    <p className="text-sm sm:text-base leading-relaxed text-stone-800 dark:text-stone-200">
                      {modalReversed ? modalCard.reversed.general : modalCard.upright.general}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div>
                      <h4 className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1">
                        感情與人際
                      </h4>
                      <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                        {modalReversed ? modalCard.reversed.love : modalCard.upright.love}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1">
                        事業與財富
                      </h4>
                      <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                        {modalReversed ? modalCard.reversed.career : modalCard.upright.career}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2">
                    <h4 className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1">
                      心靈與內在成長
                    </h4>
                    <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                      {modalReversed ? modalCard.reversed.spiritual : modalCard.upright.spiritual}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-stone-300/70 dark:border-stone-800">
                    <h4 className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1">
                      偉特塔羅圖像象徵
                    </h4>
                    <p className="text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                      {modalCard.symbolism}
                    </p>
                  </div>

                  <div className="rounded-lg bg-[#EDE5D4] dark:bg-[#221D19] p-4">
                    <div className="text-xs uppercase tracking-wider text-[#8B261D] dark:text-[#D5A238] mb-1">
                      牌面核心建議
                    </div>
                    <p className="text-sm font-medium text-stone-900 dark:text-stone-100 leading-relaxed">
                      {modalReversed ? modalCard.reversed.advice : modalCard.upright.advice}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
