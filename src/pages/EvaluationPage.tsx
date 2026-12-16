import React from 'react';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { EVALUATION_STAGES, IMAGES, PageRoute } from '../data/visualEyezData';
import {
  FadeInView,
  ResilientImage,
  ShimmerButton,
} from '../components/ui/kokonut/MotionPrimitives';

interface EvaluationPageProps {
  onNavigate: (route: PageRoute) => void;
}

const DIAGNOSTIC_BATTERY = [
  {
    name: 'Binocular Vision & Alignment',
    tests: 'Cover test (distance & near), Maddox wing, Worth 4-Dot sensory fusion & Randot stereoacuity.',
  },
  {
    name: 'Vergence & Eye Teaming Stamina',
    tests: 'Near Point of Convergence (NPC) break/recovery & positive/negative fusional vergence step ranges.',
  },
  {
    name: 'Accommodative Focusing System',
    tests: 'Amplitude of accommodation, monocular/binocular accommodative facility (+/-2.00D flippers) & lag.',
  },
  {
    name: 'Oculomotor Tracking Precision',
    tests: 'NSUCO / King-Devick saccadic & smooth pursuit testing for reading fluency and skip prevention.',
  },
  {
    name: 'Corneal Topography & Myopia Metrics',
    tests: 'Anterior corneal curvature mapping for Ortho-K night lenses and custom keratoconus scleral fits.',
  },
  {
    name: 'Low Vision & Neuro-Midline Trial',
    tests: 'Yoked prism spatial balance check, spectral glare filter trial & telescopic/electronic magnifier assessment.',
  },
];

export function EvaluationPage({ onNavigate }: EvaluationPageProps) {
  return (
    <div>
      {/* Header */}
      <section className="border-b border-ve-border bg-gradient-to-b from-white to-ve-blue-soft/45">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm font-semibold text-ve-blue-dark">The Visual Eyez Diagnostic Process</p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ve-ink text-balance">
                The 60–90 Minute Functional &amp; Neuro-Visual Evaluation
              </h1>
              <p className="text-base sm:text-lg text-ve-ink-muted leading-relaxed">
                Standard school or clinic screenings test whether you can read a static letter chart at 20 feet. Our 4-stage evaluation uncovers how both eyes team, focus, track, and process visual space in real life—before a single therapy session is prescribed.
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-4">
                <ShimmerButton variant="secondary" onClick={() => onNavigate('/contact')}>
                  <span>Schedule Your Evaluation</span>
                  <ArrowRight className="h-4 w-4" />
                </ShimmerButton>
                <span className="inline-flex items-center gap-2 text-sm text-ve-ink">
                  <Clock className="h-4 w-4 text-ve-orange" />
                  <span>60–90 min dedicated clinician slot</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-ve-border bg-ve-surface aspect-[16/10]">
                <ResilientImage
                  src={IMAGES.binocular}
                  alt="Comprehensive synoptophore and binocular vision testing session at Visual Eyez India"
                  fallbackTitle="Functional Vision Evaluation"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Stage Pathway Cards */}
      <section className="py-10 lg:py-14 bg-ve-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-1.5">
            <p className="text-sm font-semibold text-ve-blue-dark">Step-by-Step Clinical Protocol</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ve-ink">
              From Baseline Measurement to Stage 4 SMART Goals
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {EVALUATION_STAGES.map((stage, idx) => (
              <FadeInView key={stage.stage} delayMs={idx * 50}>
                <div className="h-full rounded-xl border border-ve-border bg-white p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                      <span className="text-ve-blue-dark">{stage.stage}</span>
                      <span className="text-slate-500">{stage.duration}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-ve-ink">
                      {stage.title}
                    </h3>
                    <p className="text-sm text-ve-ink-muted leading-relaxed">{stage.summary}</p>
                    <ul className="space-y-1.5 pt-1 text-sm text-slate-700">
                      {stage.clinicalChecks.map((check) => (
                        <li key={check} className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-ve-green mt-0.5 shrink-0" />
                          <span>{check}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-lg bg-ve-blue-soft border border-ve-border p-3.5 text-xs text-ve-ink">
                    <span className="font-semibold">Deliverable: </span>
                    {stage.patientDeliverable}
                  </div>
                </div>
              </FadeInView>
            ))}
          </div>
        </div>
      </section>

      {/* Diagnostic Battery Breakdown */}
      <section className="py-10 lg:py-14 bg-white border-t border-ve-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-1.5 mb-7">
            <p className="text-sm font-semibold text-ve-blue-dark">Clinical Diagnostic Battery</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ve-ink">
              What We Measure During Your Assessment
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DIAGNOSTIC_BATTERY.map((item) => (
              <div key={item.name} className="rounded-xl border border-ve-border bg-ve-surface p-5 space-y-1.5">
                <h3 className="font-display text-base font-bold text-ve-ink">{item.name}</h3>
                <p className="text-sm text-ve-ink-muted leading-relaxed">{item.tests}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
