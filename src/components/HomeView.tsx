import React from 'react';
import { ArrowRight, CheckCircle2, GitBranch, Sigma } from 'lucide-react';
import { ModuleDefinition, ModuleId, PersistedProgress } from '../types/study';

interface HomeViewProps {
  modules: ModuleDefinition[];
  progress: PersistedProgress;
  onOpenModule: (id: ModuleId) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  modules,
  progress,
  onOpenModule,
}) => {
  return (
    <div className="flex min-h-screen flex-col justify-between px-4 py-12 sm:px-6 sm:py-16">
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center">
        {/* Hero Header */}
        <div className="flex flex-col items-center text-center">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#DFD3C3] bg-white text-[#6F4E37] shadow-[0_2px_10px_rgba(111,78,55,0.08)]">
            <Sigma className="h-7 w-7 stroke-[2.1]" />
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-[#1C1917] sm:text-5xl">
            AKA Board
          </h1>

          <p className="mt-2 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#8B5E3C] sm:text-xs">
            Interactive Algorithm Complexity Study Board
          </p>

          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#DFD3C3] bg-[#F2ECE1] px-4 py-1.5 text-xs text-[#6F4E37]">
            <span>Persiapan Ujian AKA</span>
            <span className="text-[#A67B5B]">•</span>
            <span className="font-mono font-semibold text-[#1C1917]">CII2C2</span>
          </div>

          <p className="mt-7 text-sm font-medium text-[#57534E] sm:text-[15px]">
            Pilih materi yang ingin dipelajari
          </p>
        </div>

        {/* 2-Card Responsive Module Grid */}
        <section
          aria-label="Daftar Modul Materi"
          className="mt-7 grid w-full grid-cols-1 gap-6 md:grid-cols-2"
        >
          {modules.map((mod, idx) => {
            const total = mod.questions.length;
            const solved = mod.questions.filter((q) => progress.completed[q.id]).length;
            const isAllDone = total > 0 && solved === total;

            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onOpenModule(mod.id)}
                className="group flex flex-col justify-between rounded-2xl border border-[#DFD3C3] bg-white p-6 text-left shadow-[0_2px_14px_rgba(111,78,55,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A67B5B] hover:shadow-[0_12px_28px_rgba(111,78,55,0.11)] focus:outline-none focus:ring-2 focus:ring-[#8B5E3C]/40 sm:p-7"
              >
                <div>
                  {/* Card Top Meta */}
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E7DCCB] bg-[#FAF8F3] text-[#6F4E37] transition-colors group-hover:border-[#A67B5B]/50 group-hover:bg-[#F2ECE1]">
                      {idx === 0 ? (
                        <GitBranch className="h-5 w-5" />
                      ) : (
                        <Sigma className="h-5 w-5" />
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-[#F2ECE1] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#6F4E37]">
                        {mod.weekBadge}
                      </span>
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8B5E3C]">
                        {mod.code}
                      </span>
                    </div>
                  </div>

                  {/* Title & Summary */}
                  <h2 className="mt-5 text-lg font-bold leading-snug text-[#1C1917] transition-colors group-hover:text-[#6F4E37] sm:text-[19px]">
                    {mod.title}
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                    {mod.shortDescription}
                  </p>

                  {/* Topic Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {mod.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-[#E6DAC8] bg-[#FAF8F3] px-2.5 py-1 text-[11px] font-medium text-[#6F4E37]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer: Progress + CTA */}
                <div className="mt-7 flex items-center justify-between border-t border-[#F2ECE1] pt-4">
                  <div className="flex items-center gap-1.5 font-mono text-xs">
                    {isAllDone ? (
                      <CheckCircle2 className="h-4 w-4 text-[#4D7C5A]" />
                    ) : null}
                    <span className={isAllDone ? 'font-semibold text-[#4D7C5A]' : 'text-[#78716C]'}>
                      {solved}/{total} soal selesai
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1C1917] transition-colors group-hover:text-[#6F4E37]">
                    Buka Board
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </section>
      </main>

      {/* Subtle Footer */}
      <footer className="mx-auto mt-14 w-full max-w-4xl border-t border-[#E6DAC8] pt-6 text-center">
        <p className="text-xs text-[#78716C]">
          Analisis Kompleksitas Algoritma — Interactive Study Board
        </p>
      </footer>
    </div>
  );
};
