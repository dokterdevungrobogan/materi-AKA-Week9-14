import React from 'react';
import { ArrowRight, BookMarked, Lightbulb, Sparkles } from 'lucide-react';
import { ModuleDefinition } from '../types/study';
import { CodeBlock } from './CodeBlock';
import { MathBlock, RichMathText } from './MathRenderer';
import { StudyDiagram } from './diagrams/StudyDiagrams';

interface MateriViewProps {
  module: ModuleDefinition;
  onStartPractice: () => void;
}

export const MateriView: React.FC<MateriViewProps> = ({ module, onStartPractice }) => {
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 pb-16 pt-6 sm:px-6">
      {/* Module Title Card */}
      <section className="rounded-2xl border border-[#DFD3C3] bg-white p-6 shadow-[0_2px_14px_rgba(111,78,55,0.05)] sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD3C3] bg-[#F2ECE1] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#6F4E37]">
            <BookMarked className="h-3.5 w-3.5" />
            {module.code} • {module.weekBadge} • CII2C2
          </span>
          <span className="font-mono text-[11px] text-[#78716C]">{module.slideReference}</span>
        </div>

        <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-[#1C1917] sm:text-3xl">
          {module.title}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#57534E] sm:text-base">
          {module.shortDescription}
        </p>

        {/* Quick Section Jump Pills */}
        <div className="mt-5 flex flex-wrap gap-2 border-t border-[#F2ECE1] pt-4">
          {module.sections.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD3C3] bg-[#FAF8F3] px-3 py-1 text-xs font-medium text-[#6F4E37] transition hover:border-[#8B5E3C] hover:bg-[#F2ECE1]"
            >
              <span className="font-mono text-[10px] font-bold text-[#8B5E3C]">{sec.number}</span>
              <span>{sec.title.split(':')[0]}</span>
            </a>
          ))}
        </div>
      </section>

      {/* Sections */}
      {module.sections.map((section) => (
        <article
          key={section.id}
          id={section.id}
          className="scroll-mt-24 rounded-2xl border border-[#DFD3C3] bg-white p-6 shadow-[0_2px_14px_rgba(111,78,55,0.05)] sm:p-8"
        >
          {/* Section Header */}
          <div className="flex items-start gap-3.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#6F4E37] font-mono text-xs font-bold text-[#FAF8F3]">
              {section.number}
            </span>
            <div>
              <h2 className="text-xl font-bold leading-snug text-[#1C1917] sm:text-2xl">
                {section.title}
              </h2>
              {section.subtitle && (
                <p className="mt-1 text-sm text-[#78716C]">{section.subtitle}</p>
              )}
            </div>
          </div>

          {section.intro && (
            <p className="mt-5 text-sm leading-relaxed text-[#262320] sm:text-[15px]">
              <RichMathText text={section.intro} />
            </p>
          )}

          {/* Key Formula Box */}
          {section.keyFormulaLatex && (
            <div className="mt-5 rounded-xl border border-[#DFD3C3] bg-[#FAF8F3] px-4 py-4 text-center">
              <MathBlock expr={section.keyFormulaLatex} display />
              {section.keyFormulaCaption && (
                <p className="mt-1.5 font-mono text-[11px] text-[#8B5E3C]">
                  {section.keyFormulaCaption}
                </p>
              )}
            </div>
          )}

          {/* Diagram */}
          {section.diagramId && (
            <div className="mt-6">
              <StudyDiagram id={section.diagramId} />
            </div>
          )}

          {/* Bullet Points */}
          {section.bulletPoints && section.bulletPoints.length > 0 && (
            <div className="mt-6 space-y-3">
              {section.bulletPoints.map((bp, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-[#EAE0D2] bg-[#FAF8F3]/80 p-4"
                >
                  <h3 className="text-sm font-bold text-[#1C1917]">
                    <RichMathText text={bp.title} />
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#44403C]">
                    <RichMathText text={bp.description} />
                  </p>
                  {bp.mathLatex && (
                    <div className="mt-2.5 rounded-lg border border-[#E5DACB] bg-white px-3 py-2">
                      <MathBlock expr={bp.mathLatex} display />
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Examples */}
          {section.examples && section.examples.length > 0 && (
            <div className="mt-6 space-y-6">
              {section.examples.map((ex, exIdx) => (
                <div
                  key={exIdx}
                  className="rounded-2xl border border-[#DFD3C3] bg-[#FAF8F3]/75 p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-[#1C1917] sm:text-lg">
                      {ex.title}
                    </h3>
                    {ex.badge && (
                      <span className="rounded-full border border-[#DFD3C3] bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#6F4E37]">
                        {ex.badge}
                      </span>
                    )}
                  </div>

                  {ex.pseudocode && (
                    <div className="mt-4">
                      <CodeBlock code={ex.pseudocode} title="Pseudocode Slide" />
                    </div>
                  )}

                  {ex.summaryPoints && ex.summaryPoints.length > 0 && (
                    <ul className="mt-4 space-y-1.5 text-sm text-[#262320]">
                      {ex.summaryPoints.map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5E3C]" />
                          <span>
                            <RichMathText text={pt} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {ex.recurrenceLatex && (
                    <div className="mt-4 rounded-xl border border-[#DFD3C3] bg-white px-4 py-3">
                      <MathBlock expr={ex.recurrenceLatex} display />
                    </div>
                  )}

                  {ex.diagramId && (
                    <div className="mt-4">
                      <StudyDiagram id={ex.diagramId} />
                    </div>
                  )}

                  {ex.methods && ex.methods.length > 0 && (
                    <div className="mt-4 space-y-4">
                      {ex.methods.map((method, mIdx) => (
                        <div
                          key={mIdx}
                          className="rounded-xl border border-[#E5DACB] bg-white p-4 sm:p-5"
                        >
                          <div className="mb-3 flex items-center gap-2">
                            <Sparkles className="h-4 w-4 text-[#8B5E3C]" />
                            <h4 className="text-sm font-bold text-[#6F4E37]">
                              {method.title}
                            </h4>
                          </div>
                          <div className="space-y-3">
                            {method.steps.map((st, sIdx) => (
                              <div
                                key={sIdx}
                                className="border-l-2 border-[#DFD3C3] pl-3.5 text-sm text-[#262320]"
                              >
                                {st.label && (
                                  <div className="font-semibold text-[#1C1917]">{st.label}</div>
                                )}
                                {st.note && (
                                  <p className="mt-0.5 leading-relaxed text-[#44403C]">
                                    <RichMathText text={st.note} />
                                  </p>
                                )}
                                {st.math && (
                                  <div className="mt-1.5 overflow-x-auto rounded-lg bg-[#FAF8F3] px-3 py-2">
                                    <MathBlock expr={st.math} display />
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {ex.conclusionLatex && (
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#4D7C5A]/30 bg-[#4D7C5A]/10 px-4 py-2.5">
                      <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#4D7C5A]">
                        Kesimpulan Kompleksitas
                      </span>
                      <MathBlock expr={ex.conclusionLatex} className="font-semibold text-[#1C1917]" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Callout Box */}
          {section.callout && (
            <div className="mt-6 rounded-xl border border-[#A67B5B]/50 bg-[#F2ECE1] p-4 sm:p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-[#6F4E37]">
                <Lightbulb className="h-4 w-4 shrink-0" />
                <span>{section.callout.title}</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#262320]">
                <RichMathText text={section.callout.body} />
              </p>
              {section.callout.mathLatex && (
                <div className="mt-3 rounded-lg border border-[#DFD3C3] bg-white px-3 py-2">
                  <MathBlock expr={section.callout.mathLatex} display />
                </div>
              )}
            </div>
          )}
        </article>
      ))}

      {/* Bottom CTA to Practice */}
      <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#DFD3C3] bg-[#F2ECE1] p-6 sm:flex-row sm:p-7">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#8B5E3C]">
            Siap Uji Pemahaman?
          </p>
          <h3 className="mt-1 text-lg font-bold text-[#1C1917]">
            Kerjakan {module.questions.length} Latihan Soal Interaktif
          </h3>
          <p className="mt-0.5 text-sm text-[#57534E]">
            Lengkap dengan pengecekan otomatis per poin dan penurunan rumus langkah demi langkah.
          </p>
        </div>
        <button
          type="button"
          onClick={onStartPractice}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#1C1917] px-5 py-3 text-sm font-semibold text-[#FAF8F3] shadow-sm transition hover:bg-[#6F4E37]"
        >
          <span>Mulai Latihan Soal</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
