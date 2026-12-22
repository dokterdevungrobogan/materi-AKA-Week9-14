import React from 'react';
import { BookOpen, ChevronLeft, PenTool } from 'lucide-react';
import { BoardTab } from '../types/study';

interface StickyPillHeaderProps {
  boardTitle: string;
  activeTab: BoardTab;
  solvedCount: number;
  totalCount: number;
  onBackHome: () => void;
  onChangeTab: (tab: BoardTab) => void;
}

export const StickyPillHeader: React.FC<StickyPillHeaderProps> = ({
  boardTitle,
  activeTab,
  solvedCount,
  totalCount,
  onBackHome,
  onChangeTab,
}) => {
  return (
    <header className="sticky top-3 z-40 flex justify-center px-3 pt-1">
      <nav
        aria-label="Navigasi Board"
        className="flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-[#DFD3C3] bg-white/95 px-2.5 py-1.5 shadow-[0_8px_28px_rgba(28,25,23,0.09)] backdrop-blur-md sm:flex-nowrap sm:gap-3 sm:px-3"
      >
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onBackHome}
            aria-label="Kembali ke Beranda"
            title="Kembali ke Beranda"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-transparent text-[#1C1917] transition hover:border-[#DFD3C3] hover:bg-[#F2ECE1] hover:text-[#6F4E37]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <span className="pr-1 text-xs font-bold tracking-tight text-[#1C1917] sm:text-sm">
            {boardTitle}
          </span>
        </div>

        <span className="hidden h-5 w-px bg-[#DFD3C3] sm:block" aria-hidden="true" />

        {/* Two-Tab Toggle */}
        <div
          role="tablist"
          aria-label="Mode belajar"
          className="flex items-center gap-1 rounded-full bg-[#F2ECE1] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'materi'}
            onClick={() => onChangeTab('materi')}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition sm:px-4 ${
              activeTab === 'materi'
                ? 'bg-[#6F4E37] text-[#FAF8F3] shadow-sm'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Materi &amp; Penjelasan</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'latihan'}
            onClick={() => onChangeTab('latihan')}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition sm:px-4 ${
              activeTab === 'latihan'
                ? 'bg-[#6F4E37] text-[#FAF8F3] shadow-sm'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            <PenTool className="h-3.5 w-3.5" />
            <span>Latihan Soal</span>
            <span
              className={`ml-0.5 rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                activeTab === 'latihan'
                  ? 'bg-white/20 text-[#FAF8F3]'
                  : 'bg-white text-[#6F4E37]'
              }`}
            >
              {solvedCount}/{totalCount}
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
};
