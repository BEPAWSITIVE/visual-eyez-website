import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ClipboardCheck } from 'lucide-react';
import {
  PageRoute,
  TREATMENT_PROGRAMS,
  TreatmentProgram,
} from '../data/visualEyezData';
import {
  FadeInView,
  ResilientImage,
  SegmentedTabs,
  ShimmerButton,
  SpotlightCard,
} from '../components/ui/kokonut/MotionPrimitives';

interface TreatmentsPageProps {
  onNavigate: (route: PageRoute) => void;
  onSelectProgram: (program: TreatmentProgram) => void;
  onBookProgram: (programTitle: string) => void;
}

type CategoryFilter = 'all' | TreatmentProgram['category'];

const FILTER_OPTIONS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All Programs' },
  { id: 'vision-therapy', label: 'Vision Therapy' },
  { id: 'neuro-rehab', label: 'Neuro-Rehab' },
  { id: 'low-vision', label: 'Low Vision' },
  { id: 'myopia-lenses', label: 'Myopia & Lenses' },
];

export function TreatmentsPage({
  onNavigate,
  onSelectProgram,
  onBookProgram,
}: TreatmentsPageProps) {
  const [filter, setFilter] = useState<CategoryFilter>('all');

  const visiblePrograms =
    filter === 'all'
      ? TREATMENT_PROGRAMS
      : TREATMENT_PROGRAMS.filter((p) => p.category === filter);

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-ve-border bg-gradient-to-b from-white to-ve-blue-soft/45">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          <div className="max-w-3xl space-y-3">
            <p className="text-sm font-semibold text-ve-blue-dark">Clinical Programs &amp; Conditions</p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ve-ink text-balance">
              Non-Surgical Vision Therapy, Neuro-Rehab &amp; Specialty Optics
            </h1>
            <p className="text-base sm:text-lg text-ve-ink-muted leading-relaxed">
              Every program at Visual Eyez India starts with a comprehensive functional evaluation to address the root visual mechanism—whether binocular alignment, neuro-visual processing, retinal low vision, or progressive childhood myopia.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <SegmentedTabs
              ariaLabel="Filter clinical programs"
              options={FILTER_OPTIONS}
              value={filter}
              onChange={setFilter}
            />
            <button
              type="button"
              onClick={() => onNavigate('/symptom-check')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-ve-blue-dark hover:text-ve-ink cursor-pointer"
            >
              <ClipboardCheck className="h-4 w-4" />
              <span>Unsure which program fits? Take Symptom Check</span>
            </button>
          </div>
        </div>
      </section>

      {/* Programs List */}
      <section className="py-10 lg:py-14 bg-ve-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          {visiblePrograms.map((program, idx) => {
            const isSports = program.id === 'strabismus-sports-syntonics';
            return (
              <FadeInView key={program.id} delayMs={idx * 40}>
                <SpotlightCard className="p-6 sm:p-8">
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
                    {program.image && (
                      <div className="lg:col-span-4 overflow-hidden rounded-xl border border-ve-border bg-ve-surface aspect-[16/10]">
                        <ResilientImage
                          src={program.image}
                          alt={program.imageAlt || program.title}
                          fallbackTitle={program.title}
                          className={`h-full w-full object-cover ${isSports ? 'scale-[1.25]' : ''}`}
                        />
                      </div>
                    )}

                    <div className={`${program.image ? 'lg:col-span-8' : 'lg:col-span-12'} space-y-4`}>
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                          <span className="font-semibold text-ve-blue-dark">{program.index}.</span>
                          <span>{program.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{program.duration}</span>
                          <span aria-hidden="true">·</span>
                          <span>{program.audience}</span>
                        </div>
                        <h2 className="font-display text-2xl sm:text-3xl font-bold text-ve-ink">
                          {program.title}
                        </h2>
                        <p className="text-sm sm:text-base text-ve-ink-muted leading-relaxed">
                          {program.summary}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 border-y border-ve-border/60 py-4">
                        <div className="space-y-2">
                          <h3 className="text-xs font-semibold text-ve-magenta">
                            Key Symptoms Addressed
                          </h3>
                          <ul className="space-y-1.5 text-sm text-slate-700">
                            {program.symptoms.map((sym) => (
                              <li key={sym} className="flex items-start gap-2">
                                <span aria-hidden="true" className="text-ve-orange font-bold">·</span>
                                <span>{sym}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="space-y-2">
                          <h3 className="text-xs font-semibold text-ve-blue-dark">
                            Clinical Protocols &amp; Devices
                          </h3>
                          <ul className="space-y-1.5 text-sm text-slate-700">
                            {program.protocols.map((proto) => (
                              <li key={proto} className="flex items-start gap-2">
                                <CheckCircle2 className="h-4 w-4 text-ve-green mt-0.5 shrink-0" />
                                <span>{proto}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <p className="text-sm text-slate-700">
                          <span className="font-semibold text-ve-ink">Goal: </span>
                          {program.outcomeHighlight}
                        </p>
                        <div className="flex flex-wrap items-center gap-3 shrink-0">
                          <button
                            type="button"
                            onClick={() => onSelectProgram(program)}
                            className="rounded-lg border border-ve-border px-4 py-2 text-sm font-semibold text-ve-ink hover:bg-ve-blue-soft cursor-pointer"
                          >
                            Clinical Details
                          </button>
                          <ShimmerButton
                            variant="secondary"
                            onClick={() => onBookProgram(program.title)}
                          >
                            <span>Book Evaluation</span>
                            <ArrowRight className="h-4 w-4" />
                          </ShimmerButton>
                        </div>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </FadeInView>
            );
          })}
        </div>
      </section>
    </div>
  );
}
