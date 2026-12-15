/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { CardLibrary } from './components/CardLibrary';
import { ReadingJournal } from './components/ReadingJournal';
import { ReadingWorkspace } from './components/ReadingWorkspace';
import { TarotCardView } from './components/TarotCardView';
import { MAJOR_ARCANA } from './data/majorArcana';
import { SavedReading, TarotCardData } from './types/tarot';

const STORAGE_KEY = 'arcana_co_dien_readings_v1';
const THEME_KEY = 'arcana_co_dien_theme_v1';

const FEATURED_HERO_CARDS = [
  MAJOR_ARCANA[0], // The Fool
  MAJOR_ARCANA[1], // The Magician
  MAJOR_ARCANA[2], // The High Priestess
  MAJOR_ARCANA[3], // The Empress
  MAJOR_ARCANA[19], // The Sun
];

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem(THEME_KEY) === 'dark';
  });

  const [readings, setReadings] = useState<SavedReading[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedReading[]) : [];
    } catch {
      return [];
    }
  });

  const [heroInspectedCard, setHeroInspectedCard] = useState<TarotCardData | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem(THEME_KEY, 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem(THEME_KEY, 'light');
    }
  }, [isDark]);

  const handleSaveReading = (entry: SavedReading) => {
    setReadings((prev) => {
      const next = [entry, ...prev].slice(0, 30);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const handleDeleteReading = (id: string) => {
    setReadings((prev) => {
      const next = prev.filter((item) => item.id !== id);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F1E7] dark:bg-[#14110F] text-stone-900 dark:text-stone-100 transition-colors">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-stone-300/80 dark:border-stone-800 bg-[#F6F1E7]/95 dark:bg-[#14110F]/95 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-xl sm:text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-100 whitespace-nowrap shrink-0"
          >
            古典秘儀
          </a>

          {/* Zone 2: Clean single-line text links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600 dark:text-stone-400">
            <a
              href="#reading-table"
              className="hover:text-stone-900 dark:hover:text-stone-100 transition-colors whitespace-nowrap shrink-0"
            >
              線上占卜
            </a>
            <a
              href="#deck-architecture"
              className="hover:text-stone-900 dark:hover:text-stone-100 transition-colors whitespace-nowrap shrink-0"
            >
              牌組結構
            </a>
            <a
              href="#card-library"
              className="hover:text-stone-900 dark:hover:text-stone-100 transition-colors whitespace-nowrap shrink-0"
            >
              78張圖鑑
            </a>
            <a
              href="#reading-journal"
              className="hover:text-stone-900 dark:hover:text-stone-100 transition-colors whitespace-nowrap shrink-0"
            >
              占卜日誌
            </a>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('reading-table')}
              className="px-4 py-2 text-xs font-medium rounded-md bg-[#8B261D] hover:bg-[#731E17] text-[#FAF5EB] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              立即抽牌
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Editorial Hero Section */}
        <section className="py-10 sm:py-16 border-b border-stone-300/80 dark:border-stone-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#8B261D] dark:text-[#D5A238]">
                萊德偉特塔羅牌 · 復古羊皮紙典藏版
              </p>
              <h1
                className="font-display font-semibold text-stone-900 dark:text-stone-100 leading-[1.12]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance' }}
              >
                聆聽來自 78 張古典偉特塔羅牌的智慧指引
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-stone-700 dark:text-stone-300 max-w-xl">
                承襲經典萊德偉特（Rider-Waite-Smith）羊皮紙木刻版畫美學。親手洗牌、於扇形牌陣中依直覺抽牌、體驗 3D 翻牌並獲得感情、事業與心靈成長的深度解讀。
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('reading-table')}
                  className="px-6 py-3 text-sm font-medium rounded-lg bg-[#8B261D] hover:bg-[#731E17] text-[#FAF5EB] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  開始占卜牌陣
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('card-library')}
                  className="px-5 py-3 text-sm font-medium rounded-lg border border-stone-400/80 dark:border-stone-700 text-stone-800 dark:text-stone-200 hover:bg-stone-200/60 dark:hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  瀏覽 78 張牌義
                </button>
              </div>
            </div>

            {/* Interactive Fanned Vintage Cards Showcase */}
            <div className="lg:col-span-6 flex flex-col items-center">
              <div className="relative flex items-center justify-center py-6 px-2 overflow-visible">
                {FEATURED_HERO_CARDS.map((card, idx) => {
                  const offset = idx - 2;
                  const rotate = offset * 6;
                  const translateY = Math.abs(offset) * 10;
                  return (
                    <div
                      key={card.id}
                      style={{
                        transform: `rotate(${rotate}deg) translateY(${translateY}px)`,
                        marginLeft: idx === 0 ? 0 : -46,
                        zIndex: idx === 2 ? 20 : 10 - Math.abs(offset),
                      }}
                      className="transition-transform duration-200 hover:-translate-y-4 hover:z-30"
                    >
                      <TarotCardView
                        card={card}
                        isRevealed
                        size="sm"
                        showZhSubtitle={false}
                        onClick={() => setHeroInspectedCard(card)}
                      />
                    </div>
                  );
                })}
              </div>
              <p className="text-xs text-stone-500 dark:text-stone-400 mt-3 text-center">
                點擊上方任一張古典示範牌卡，即可查閱其圖像象徵與正逆位解析
              </p>
            </div>
          </div>

          {/* 4-Column Structural Breakdown Strip */}
          <div
            id="deck-architecture"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 pt-8 border-t border-stone-300/70 dark:border-stone-800"
          >
            <div>
              <div className="font-code text-xs text-stone-500 dark:text-stone-400">01 · 22 張</div>
              <h3 className="font-display text-xl font-semibold text-stone-900 dark:text-stone-100 mt-1">
                大阿爾克那（Major Arcana）
              </h3>
              <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-400 mt-1.5">
                從愚者（0）到世界（XXI），象徵人生重大轉折點與深層靈魂課題的演進。
              </p>
            </div>
            <div>
              <div className="font-code text-xs text-stone-500 dark:text-stone-400">02 · 14 張 · 水元素</div>
              <h3 className="font-display text-xl font-semibold text-stone-900 dark:text-stone-100 mt-1">
                聖杯牌組（Suit of Cups）
              </h3>
              <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-400 mt-1.5">
                對應愛情、內在感受、直覺靈感、療癒以及人與人之間的情感連結。
              </p>
            </div>
            <div>
              <div className="font-code text-xs text-stone-500 dark:text-stone-400">03 · 14 張 · 土與火</div>
              <h3 className="font-display text-xl font-semibold text-stone-900 dark:text-stone-100 mt-1">
                錢幣與權杖牌組
              </h3>
              <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-400 mt-1.5">
                錢幣象徵財務、健康與實務根基；權杖代表熱情、創造力與果敢行動。
              </p>
            </div>
            <div>
              <div className="font-code text-xs text-stone-500 dark:text-stone-400">04 · 14 張 · 風元素</div>
              <h3 className="font-display text-xl font-semibold text-stone-900 dark:text-stone-100 mt-1">
                寶劍牌組（Suit of Swords）
              </h3>
              <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-400 mt-1.5">
                代表理性思考、真相洞察、清晰決策、溝通表達與克服內心焦慮。
              </p>
            </div>
          </div>
        </section>

        {/* Interactive Reading Workspace */}
        <ReadingWorkspace
          onSaveReading={handleSaveReading}
          isDark={isDark}
          onToggleDark={() => setIsDark((prev) => !prev)}
        />

        {/* Complete 78-Card Explorer */}
        <CardLibrary
          externalSelectedCard={heroInspectedCard}
          onCloseExternalCard={() => setHeroInspectedCard(null)}
        />

        {/* LocalStorage Reading Journal */}
        <ReadingJournal
          readings={readings}
          onDeleteReading={handleDeleteReading}
          onStartNewReading={() => scrollToSection('reading-table')}
        />
      </main>

      <footer className="border-t border-stone-300/80 dark:border-stone-800 py-8 mt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500 dark:text-stone-400">
          <div>
            古典秘儀 · 完整 78 張萊德偉特塔羅牌系統，供日常靜心省思與方向探索。
          </div>
          <div className="flex items-center gap-6">
            <a href="#reading-table" className="hover:text-stone-900 dark:hover:text-stone-200">
              線上占卜
            </a>
            <a href="#card-library" className="hover:text-stone-900 dark:hover:text-stone-200">
              78張圖鑑
            </a>
            <a href="#reading-journal" className="hover:text-stone-900 dark:hover:text-stone-200">
              占卜日誌
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
