import React, { useMemo, useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { SYMPTOM_CATEGORIES, SymptomCategory } from '../data/visualEyezData';
import { SegmentedTabs, ShimmerButton } from '../components/ui/kokonut/MotionPrimitives';

interface SymptomCheckPageProps {
  onBookProgram: (programTitle: string) => void;
}

const SCORE_OPTIONS = [
  { value: 0, label: 'Never' },
  { value: 1, label: 'Rarely' },
  { value: 2, label: 'Sometimes' },
  { value: 3, label: 'Often' },
  { value: 4, label: 'Always' },
];

export function SymptomCheckPage({ onBookProgram }: SymptomCheckPageProps) {
  const [categoryId, setCategoryId] = useState<SymptomCategory['id']>('pediatric');
  const [scores, setScores] = useState<Record<string, number>>({});

  const activeCategory =
    SYMPTOM_CATEGORIES.find((c) => c.id === categoryId) ?? SYMPTOM_CATEGORIES[0];

  const { totalScore, maxScore, answeredCount } = useMemo(() => {
    const qs = activeCategory.questions;
    let sum = 0;
    let answered = 0;
    for (const q of qs) {
      if (typeof scores[q.id] === 'number') {
        sum += scores[q.id];
        answered += 1;
      }
    }
    return {
      totalScore: sum,
      maxScore: qs.length * 4,
      answeredCount: answered,
    };
  }, [activeCategory, scores]);

  const guidance = useMemo(() => {
    const ratio = maxScore > 0 ? totalScore / maxScore : 0;
    if (answeredCount === 0) {
      return {
        level: 'Select your symptom frequency below',
        detail:
          'Rate each statement from Never (0) to Always (4) to receive an immediate functional vision guidance summary.',
      };
    }
    if (ratio >= 0.5) {
      return {
        level: 'High Functional Symptom Load — Evaluation Recommended',
        detail:
          'Your responses indicate frequent functional or neuro-visual strain that routine 6/6 eyesight exams often miss. We strongly recommend scheduling a 60–90 minute evaluation.',
      };
    }
    if (ratio >= 0.25) {
      return {
        level: 'Moderate Visual Strain — Clinical Screening Advised',
        detail:
          'Intermittent symptoms suggest early binocular fatigue, focusing inefficiency, or refractive changes worth evaluating before symptoms intensify.',
      };
    }
    return {
      level: 'Low Symptom Load',
      detail:
        'Reported functional strain appears mild. If you still experience headaches, lazy eye concerns, or progressive myopia, an annual comprehensive assessment ensures peace of mind.',
    };
  }, [totalScore, maxScore, answeredCount]);

  const resetCurrentCategory = () => {
    setScores((prev) => {
      const next = { ...prev };
      for (const q of activeCategory.questions) {
        delete next[q.id];
      }
      return next;
    });
  };

  return (
    <div>
      <section className="border-b border-ve-border bg-gradient-to-b from-white to-ve-blue-soft/45">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12 space-y-5">
          <div className="space-y-2.5 max-w-3xl">
            <p className="text-sm font-semibold text-ve-blue-dark">Interactive Self-Assessment</p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ve-ink text-balance">
              Functional &amp; Neuro-Visual Symptom Screener
            </h1>
            <p className="text-base text-ve-ink-muted leading-relaxed">
              Inspired by standardized clinical Quality of Life and Convergence Symptom surveys, this 2-minute screener helps identify hidden visual fatigue, pediatric tracking delays, neuro-visual strain, or low vision needs.
            </p>
          </div>

          <SegmentedTabs
            ariaLabel="Choose symptom category"
            value={categoryId}
            onChange={setCategoryId}
            options={SYMPTOM_CATEGORIES.map((cat) => ({
              id: cat.id,
              label: cat.label,
            }))}
          />
        </div>
      </section>

      <section className="py-10 lg:py-12 bg-ve-surface">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            {/* Questions */}
            <div className="lg:col-span-8 space-y-3.5">
              <div className="rounded-xl border border-ve-border bg-white p-5">
                <h2 className="font-display text-lg font-bold text-ve-ink">
                  {activeCategory.label}
                </h2>
                <p className="text-sm text-ve-ink-muted mt-0.5">{activeCategory.description}</p>
              </div>

              {activeCategory.questions.map((q, index) => {
                const selected = scores[q.id];
                return (
                  <div
                    key={q.id}
                    className="rounded-xl border border-ve-border bg-white p-5 space-y-3"
                  >
                    <p className="text-sm sm:text-base font-medium text-ve-ink">
                      <span className="text-ve-blue-dark font-semibold mr-2 tabular-nums">
                        0{index + 1}.
                      </span>
                      {q.text}
                    </p>
                    <div className="grid grid-cols-5 gap-2">
                      {SCORE_OPTIONS.map((opt) => {
                        const isSelected = selected === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() =>
                              setScores((prev) => ({ ...prev, [q.id]: opt.value }))
                            }
                            className={`min-h-[42px] rounded-lg border px-2 py-2 text-xs font-semibold transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-ve-blue ${
                              isSelected
                                ? 'border-ve-navy bg-ve-navy text-white'
                                : 'border-ve-border bg-ve-surface text-ve-ink hover:bg-ve-blue-soft'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Live Guidance Summary */}
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="rounded-2xl border border-ve-border bg-white p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-ve-border pb-3.5">
                  <div>
                    <p className="text-xs font-medium text-slate-500">Symptom Score</p>
                    <p className="font-display text-3xl font-bold text-ve-ink tabular-nums">
                      {totalScore} <span className="text-base font-normal text-slate-400">/ {maxScore}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={resetCurrentCategory}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-ve-border px-3 py-1.5 text-xs font-medium text-ve-ink hover:bg-ve-blue-soft cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset</span>
                  </button>
                </div>

                <div className="space-y-1.5">
                  <p className="text-sm font-bold text-ve-blue-dark">{guidance.level}</p>
                  <p className="text-sm text-ve-ink-muted leading-relaxed">{guidance.detail}</p>
                </div>

                <div className="rounded-xl bg-ve-blue-soft border border-ve-border p-3.5 space-y-1">
                  <p className="text-xs font-semibold text-ve-blue-dark">Suggested Clinical Pathway</p>
                  <p className="text-sm font-semibold text-ve-ink">
                    {activeCategory.recommendedProgram}
                  </p>
                </div>

                <ShimmerButton
                  variant="secondary"
                  onClick={() => onBookProgram(activeCategory.recommendedProgram)}
                  className="w-full py-3"
                >
                  <span>Book Suggested Evaluation</span>
                  <ArrowRight className="h-4 w-4" />
                </ShimmerButton>

                <p className="text-xs text-slate-500 leading-relaxed">
                  Note: This self-screener is an educational guide and does not replace an in-clinic diagnostic exam.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
