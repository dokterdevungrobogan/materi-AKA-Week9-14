import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { ModuleDefinition, PersistedProgress, QuestionEvaluation } from '../types/study';
import { evaluateQuestion } from '../utils/mathEvaluator';
import { CodeBlock } from './CodeBlock';
import { MathBlock, RichMathText } from './MathRenderer';

interface LatihanViewProps {
  module: ModuleDefinition;
  progress: PersistedProgress;
  onChangeAnswer: (questionId: string, fieldId: string, value: string) => void;
  onMarkCompleted: (questionId: string, isCompleted: boolean) => void;
  onResetQuestion: (questionId: string) => void;
}

type QuestionFilter = 'all' | 'uas' | 'unsolved';

export const LatihanView: React.FC<LatihanViewProps> = ({
  module,
  progress,
  onChangeAnswer,
  onMarkCompleted,
  onResetQuestion,
}) => {
  const [activeQuestionId, setActiveQuestionId] = useState<string>(module.questions[0]?.id ?? '');
  const [filter, setFilter] = useState<QuestionFilter>('all');
  const [evaluations, setEvaluations] = useState<Record<string, QuestionEvaluation | null>>({});
  const [showKeyMap, setShowKeyMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setActiveQuestionId(module.questions[0]?.id ?? '');
    setFilter('all');
  }, [module.id, module.questions]);

  const uasCount = useMemo(
    () => module.questions.filter((q) => q.sourceTag.toLowerCase().includes('uas')).length,
    [module.questions]
  );

  const solvedCount = module.questions.filter((q) => progress.completed[q.id]).length;
  const totalCount = module.questions.length;
  const unsolvedCount = totalCount - solvedCount;
  const progressPct = totalCount > 0 ? Math.round((solvedCount / totalCount) * 100) : 0;

  const visibleQuestions = useMemo(() => {
    if (filter === 'uas') {
      return module.questions.filter((q) => q.sourceTag.toLowerCase().includes('uas'));
    }
    if (filter === 'unsolved') {
      return module.questions.filter((q) => !progress.completed[q.id]);
    }
    return module.questions;
  }, [filter, module.questions, progress.completed]);

  const activeIndex = Math.max(
    0,
    module.questions.findIndex((q) => q.id === activeQuestionId)
  );
  const question = module.questions[activeIndex] ?? module.questions[0];

  const currentAnswers = progress.answers[question.id] ?? {};
  const currentEval = evaluations[question.id] ?? null;
  const isKeyVisible = Boolean(showKeyMap[question.id]);

  const handleCheck = () => {
    const result = evaluateQuestion(question, currentAnswers);
    setEvaluations((prev) => ({ ...prev, [question.id]: result }));
    if (result.allCorrect) {
      onMarkCompleted(question.id, true);
    }
  };

  const handleReset = () => {
    onResetQuestion(question.id);
    setEvaluations((prev) => ({ ...prev, [question.id]: null }));
    setShowKeyMap((prev) => ({ ...prev, [question.id]: false }));
  };

  const handleToggleKey = () => {
    setShowKeyMap((prev) => ({ ...prev, [question.id]: !prev[question.id] }));
  };

  const handleSelectQuestion = (id: string) => {
    setActiveQuestionId(id);
  };

  const difficultyStyles: Record<string, string> = {
    Dasar: 'border-[#4D7C5A]/30 bg-[#4D7C5A]/10 text-[#4D7C5A]',
    Menengah: 'border-[#8B5E3C]/30 bg-[#F2ECE1] text-[#6F4E37]',
    Lanjutan: 'border-[#A94442]/30 bg-[#A94442]/10 text-[#A94442]',
  };

  const paddedNumber = String(question.number).padStart(2, '0');

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 pb-16 pt-6 sm:px-6">
      {/* Top Progress + Filter + 20-Question Pill Grid */}
      <section className="rounded-2xl border border-[#DFD3C3] bg-white p-4 shadow-[0_2px_12px_rgba(111,78,55,0.04)] sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold text-[#6F4E37]">
              Progres {module.code}
            </span>
            <span className="font-mono text-xs text-[#78716C]">
              • {solvedCount}/{totalCount} soal selesai
            </span>
          </div>
          <span className="font-mono text-xs font-semibold text-[#4D7C5A]">{progressPct}%</span>
        </div>

        {/* Thin Progress Bar */}
        <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#F2ECE1]">
          <div
            className="h-full rounded-full bg-[#6F4E37] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Quick Filter Bar */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: `Semua (${totalCount})` },
                { id: 'uas', label: `Referensi UAS (${uasCount})` },
                { id: 'unsolved', label: `Belum Selesai (${unsolvedCount})` },
              ] as { id: QuestionFilter; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                  filter === tab.id
                    ? 'bg-[#1C1917] text-[#FAF8F3]'
                    : 'bg-[#F2ECE1] text-[#6F4E37] hover:bg-[#E7DCCB]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <span className="text-[11px] text-[#78716C]">
            Klik nomor soal untuk lompat cepat
          </span>
        </div>

        {/* Wrapped Pill Selector */}
        {visibleQuestions.length === 0 ? (
          <p className="mt-3 rounded-xl border border-[#4D7C5A]/30 bg-[#4D7C5A]/10 px-3.5 py-2 text-xs font-medium text-[#4D7C5A]">
            Semua soal pada filter ini sudah selesai dikerjakan!
          </p>
        ) : (
          <div
            className="mt-3 flex flex-wrap gap-1.5"
            role="tablist"
            aria-label="Pilih nomor soal"
          >
            {visibleQuestions.map((q) => {
              const isActive = q.id === question.id;
              const isDone = Boolean(progress.completed[q.id]);
              return (
                <button
                  key={q.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectQuestion(q.id)}
                  title={`Soal ${q.number}: ${q.title}`}
                  className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 font-mono text-xs font-semibold transition ${
                    isActive
                      ? 'border-[#6F4E37] bg-[#6F4E37] text-[#FAF8F3] shadow-sm'
                      : isDone
                      ? 'border-[#4D7C5A]/40 bg-[#4D7C5A]/10 text-[#4D7C5A] hover:bg-[#4D7C5A]/15'
                      : 'border-[#DFD3C3] bg-[#FAF8F3] text-[#57534E] hover:border-[#A67B5B] hover:text-[#1C1917]'
                  }`}
                >
                  {isDone && (
                    <Check
                      className={`h-3 w-3 ${isActive ? 'text-[#FAF8F3]' : 'text-[#4D7C5A]'}`}
                    />
                  )}
                  <span>Soal {q.number}</span>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Active Question Card */}
      <article className="rounded-2xl border border-[#DFD3C3] bg-white p-5 shadow-[0_2px_16px_rgba(111,78,55,0.06)] sm:p-8">
        {/* Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-[#1C1917] px-2.5 py-1 font-mono text-[11px] font-bold text-[#FAF8F3]">
              SOAL {paddedNumber}
            </span>
            <span className="rounded-lg border border-[#DFD3C3] bg-[#FAF8F3] px-2.5 py-1 text-[11px] font-semibold text-[#6F4E37]">
              {question.typeLabel}
            </span>
            <span
              className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${
                difficultyStyles[question.difficulty]
              }`}
            >
              {question.difficulty}
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#78716C]">{question.sourceTag}</span>
        </div>

        {/* Title & Prompt */}
        <h2 className="mt-4 text-xl font-bold leading-snug text-[#1C1917] sm:text-2xl">
          {question.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#44403C] sm:text-[15px]">
          <RichMathText text={question.prompt} />
        </p>

        {/* Pseudocode or Recurrence Box */}
        {question.pseudocode && (
          <div className="mt-5">
            <CodeBlock code={question.pseudocode} title="Pseudocode Algoritma" />
          </div>
        )}

        {question.recurrenceLatex && (
          <div className="mt-5 rounded-xl border border-[#DFD3C3] bg-[#FAF8F3] px-4 py-4">
            <MathBlock expr={question.recurrenceLatex} display />
          </div>
        )}

        {/* Structured Input Form */}
        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-1">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#8B5E3C]">
              Lembar Jawaban Interaktif
            </h3>
            <span className="text-[11px] text-[#78716C]">
              Toleran spasi, tanda kali (*), urutan akar, &amp; Big-O/Theta
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {question.fields.map((field) => {
              const value = currentAnswers[field.id] ?? '';
              const evalItem = currentEval?.fields.find((f) => f.fieldId === field.id);

              let borderClass = 'border-[#DFD3C3] focus:border-[#6F4E37] focus:ring-[#6F4E37]/20';
              if (evalItem) {
                borderClass = evalItem.isCorrect
                  ? 'border-[#4D7C5A] bg-[#4D7C5A]/[0.04] focus:border-[#4D7C5A] focus:ring-[#4D7C5A]/20'
                  : 'border-[#A94442] bg-[#A94442]/[0.04] focus:border-[#A94442] focus:ring-[#A94442]/20';
              }

              return (
                <div
                  key={field.id}
                  className="rounded-xl border border-[#EAE0D2] bg-[#FAF8F3]/60 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor={`${question.id}-${field.id}`}
                      className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[#1C1917]"
                    >
                      {field.stepTag && (
                        <span className="rounded-md bg-[#F2ECE1] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#6F4E37]">
                          {field.stepTag}
                        </span>
                      )}
                      <span>{field.label}</span>
                      {field.rubricPoints !== undefined && (
                        <span className="rounded-md border border-[#DFD3C3] bg-white px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#8B5E3C]">
                          {field.rubricPoints} poin
                        </span>
                      )}
                    </label>

                    {evalItem && (
                      <span
                        className={`inline-flex items-center gap-1 font-mono text-[11px] font-semibold ${
                          evalItem.isCorrect ? 'text-[#4D7C5A]' : 'text-[#A94442]'
                        }`}
                      >
                        {evalItem.isCorrect ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" /> Benar
                          </>
                        ) : (
                          <>
                            <XCircle className="h-3.5 w-3.5" />{' '}
                            {evalItem.isEmpty ? 'Kosong' : 'Perlu dicek'}
                          </>
                        )}
                      </span>
                    )}
                  </div>

                  <input
                    id={`${question.id}-${field.id}`}
                    type="text"
                    value={value}
                    onChange={(e) => {
                      onChangeAnswer(question.id, field.id, e.target.value);
                      if (currentEval) {
                        setEvaluations((prev) => ({ ...prev, [question.id]: null }));
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleCheck();
                      }
                    }}
                    placeholder={field.placeholder}
                    autoComplete="off"
                    spellCheck={false}
                    className={`mt-2.5 w-full rounded-xl border bg-white px-3.5 py-2.5 font-mono text-sm text-[#1C1917] placeholder:text-[#A8A29E] transition focus:outline-none focus:ring-2 ${borderClass}`}
                  />

                  {field.helperText && (
                    <p className="mt-1.5 text-xs text-[#78716C]">{field.helperText}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 3 Mandatory Action Buttons */}
        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#F2ECE1] pt-6">
          <button
            type="button"
            onClick={handleCheck}
            className="inline-flex items-center gap-2 rounded-xl bg-[#1C1917] px-5 py-2.5 text-sm font-semibold text-[#FAF8F3] shadow-sm transition hover:bg-[#6F4E37] active:scale-[0.99]"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>Periksa Jawaban</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-xl border border-[#DFD3C3] bg-white px-4 py-2.5 text-sm font-semibold text-[#1C1917] transition hover:border-[#A67B5B] hover:bg-[#FAF8F3]"
          >
            <RotateCcw className="h-4 w-4 text-[#6F4E37]" />
            <span>Reset Soal</span>
          </button>

          <button
            type="button"
            onClick={handleToggleKey}
            className="inline-flex items-center gap-2 rounded-xl border border-[#DFD3C3] bg-[#F2ECE1] px-4 py-2.5 text-sm font-semibold text-[#6F4E37] transition hover:border-[#A67B5B] hover:bg-[#E7DCCB]"
          >
            {isKeyVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            <span>{isKeyVisible ? 'Sembunyikan Kunci Jawaban' : 'Tampilkan Kunci Jawaban'}</span>
          </button>
        </div>

        {/* Evaluation Checklist Panel */}
        {currentEval && (
          <section
            aria-live="polite"
            className={`mt-6 rounded-2xl border p-5 ${
              currentEval.allCorrect
                ? 'border-[#4D7C5A]/40 bg-[#4D7C5A]/[0.07]'
                : 'border-[#DFD3C3] bg-[#FAF8F3]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {currentEval.allCorrect ? (
                  <CheckCircle2 className="h-5 w-5 text-[#4D7C5A]" />
                ) : (
                  <Sparkles className="h-5 w-5 text-[#8B5E3C]" />
                )}
                <h4 className="text-sm font-bold text-[#1C1917]">
                  {currentEval.allCorrect
                    ? 'Sempurna! Semua poin jawaban tepat dan soal ditandai selesai.'
                    : `Checklist Evaluasi: ${currentEval.correctCount} dari ${currentEval.totalCount} poin sudah tepat`}
                </h4>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-bold ${
                  currentEval.allCorrect
                    ? 'bg-[#4D7C5A] text-white'
                    : 'bg-[#F2ECE1] text-[#6F4E37]'
                }`}
              >
                {currentEval.correctCount}/{currentEval.totalCount}
              </span>
            </div>

            <ul className="mt-4 space-y-2.5">
              {currentEval.fields.map((item) => (
                <li
                  key={item.fieldId}
                  className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm ${
                    item.isCorrect
                      ? 'border-[#4D7C5A]/30 bg-white'
                      : 'border-[#A94442]/30 bg-white'
                  }`}
                >
                  {item.isCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4D7C5A]" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#A94442]" />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-1">
                      <span className="font-semibold text-[#1C1917]">{item.label}</span>
                      {item.userValue && (
                        <code className="rounded bg-[#FAF8F3] px-1.5 py-0.5 font-mono text-xs text-[#6F4E37]">
                          {item.userValue}
                        </code>
                      )}
                    </div>
                    <p
                      className={`mt-0.5 text-xs ${
                        item.isCorrect ? 'text-[#4D7C5A]' : 'text-[#A94442]'
                      }`}
                    >
                      {item.feedback}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Answer Key & Step-by-Step Derivation Panel */}
        {isKeyVisible && (
          <section className="mt-6 rounded-2xl border border-[#A67B5B]/45 bg-[#FAF8F3] p-5 sm:p-6">
            <div className="flex items-center gap-2 border-b border-[#DFD3C3] pb-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#6F4E37] text-white">
                <Eye className="h-4 w-4" />
              </span>
              <div>
                <h4 className="text-sm font-bold text-[#1C1917]">
                  Kunci Jawaban &amp; Pembahasan Langkah demi Langkah
                </h4>
                <p className="text-xs text-[#78716C]">
                  Bandingkan penurunan rumus berikut dengan pengerjaanmu.
                </p>
              </div>
            </div>

            {/* Ideal Answers Grid */}
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {question.fields.map((field) => (
                <div
                  key={field.id}
                  className="rounded-xl border border-[#E5DACB] bg-white px-3.5 py-2.5"
                >
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#8B5E3C]">
                    {field.stepTag ? `${field.stepTag} • ` : ''}
                    {field.label}
                  </div>
                  <div className="mt-1 overflow-x-auto text-sm text-[#1C1917]">
                    <MathBlock expr={field.idealLatex} />
                  </div>
                </div>
              ))}
            </div>

            {/* Step-by-Step Derivation */}
            <div className="mt-5 space-y-3.5">
              <h5 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#6F4E37]">
                Penurunan Rumus Lengkap
              </h5>
              {question.solutionSteps.map((step, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#E5DACB] bg-white p-4"
                >
                  <div className="text-sm font-bold text-[#1C1917]">{step.title}</div>
                  {step.explanation && (
                    <p className="mt-1 text-sm leading-relaxed text-[#44403C]">
                      <RichMathText text={step.explanation} />
                    </p>
                  )}
                  {step.mathLatex && (
                    <div className="mt-2 overflow-x-auto rounded-lg bg-[#FAF8F3] px-3 py-2">
                      <MathBlock expr={step.mathLatex} display />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Final Summary */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#4D7C5A]/35 bg-[#4D7C5A]/10 px-4 py-3">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#4D7C5A]">
                Hasil Akhir
              </span>
              <MathBlock expr={question.finalSummaryLatex} className="font-semibold text-[#1C1917]" />
            </div>
          </section>
        )}
      </article>

      {/* Prev / Next Question Bar */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          disabled={activeIndex === 0}
          onClick={() => {
            const prev = module.questions[activeIndex - 1];
            if (prev) handleSelectQuestion(prev.id);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFD3C3] bg-white px-4 py-2 text-xs font-semibold text-[#1C1917] transition hover:bg-[#F2ECE1] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Soal Sebelumnya</span>
        </button>

        <span className="font-mono text-xs text-[#78716C]">
          Soal {activeIndex + 1} / {totalCount}
        </span>

        <button
          type="button"
          disabled={activeIndex === totalCount - 1}
          onClick={() => {
            const next = module.questions[activeIndex + 1];
            if (next) handleSelectQuestion(next.id);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFD3C3] bg-white px-4 py-2 text-xs font-semibold text-[#1C1917] transition hover:bg-[#F2ECE1] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <span>Soal Berikutnya</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
