import React, { useEffect } from 'react';
import { X, CheckCircle2, ArrowRight, Clock, Users } from 'lucide-react';
import { TreatmentProgram } from '../data/visualEyezData';
import { ResilientImage, ShimmerButton } from './ui/kokonut/MotionPrimitives';

interface TreatmentDetailModalProps {
  program: TreatmentProgram | null;
  onClose: () => void;
  onBookProgram: (programTitle: string) => void;
}

export function TreatmentDetailModal({
  program,
  onClose,
  onBookProgram,
}: TreatmentDetailModalProps) {
  useEffect(() => {
    if (!program) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [program, onClose]);

  if (!program) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-program-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ve-navy/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-ve-border bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close program details"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-lg border border-ve-border bg-white/95 text-ve-ink hover:bg-ve-blue-soft cursor-pointer focus-visible:outline-2 focus-visible:outline-ve-blue"
        >
          <X className="h-5 w-5" />
        </button>

        {program.image && (
          <div className="aspect-video w-full overflow-hidden bg-ve-surface">
            <ResilientImage
              src={program.image}
              alt={program.imageAlt || program.title}
              fallbackTitle={program.title}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <div className="p-6 space-y-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-ve-blue-dark">
              <span>{program.index}. {program.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{program.duration}</span>
            </div>
            <h2
              id="modal-program-title"
              className="font-display text-2xl font-bold tracking-tight text-ve-ink text-balance"
            >
              {program.title}
            </h2>
            <p className="text-sm sm:text-base text-ve-ink-muted leading-relaxed">
              {program.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-ve-border py-4 text-sm">
            <div className="flex items-start gap-2.5">
              <Users className="h-4 w-4 text-ve-blue-dark mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-ve-ink">Who It Helps</p>
                <p className="text-ve-ink-muted">{program.audience}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="h-4 w-4 text-ve-orange mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-ve-ink">Typical Timeline</p>
                <p className="text-ve-ink-muted">{program.duration}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h3 className="font-display text-sm font-semibold text-ve-ink">
                Common Signs &amp; Symptoms
              </h3>
              <ul className="space-y-1.5 text-sm text-ve-ink-muted">
                {program.symptoms.map((symptom) => (
                  <li key={symptom} className="flex items-start gap-2">
                    <span aria-hidden="true" className="text-ve-magenta font-bold">·</span>
                    <span>{symptom}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-sm font-semibold text-ve-ink">
                Clinical Protocols Used
              </h3>
              <ul className="space-y-1.5 text-sm text-ve-ink-muted">
                {program.protocols.map((protocol) => (
                  <li key={protocol} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-ve-green mt-0.5 shrink-0" />
                    <span>{protocol}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-xl bg-ve-blue-soft border border-ve-border p-4 text-sm text-ve-ink">
            <span className="font-semibold">Expected Clinical Outcome: </span>
            {program.outcomeHighlight}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-ve-border px-4 py-2.5 text-sm font-medium text-ve-ink hover:bg-ve-surface cursor-pointer"
            >
              Close
            </button>
            <ShimmerButton
              variant="secondary"
              onClick={() => {
                onBookProgram(program.title);
                onClose();
              }}
            >
              <span>Book Evaluation for This Program</span>
              <ArrowRight className="h-4 w-4" />
            </ShimmerButton>
          </div>
        </div>
      </div>
    </div>
  );
}
