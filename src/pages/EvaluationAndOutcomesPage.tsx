import React from 'react';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import {
  CLINICAL_PROOF_METRICS,
  EVALUATION_STAGES,
  IMAGES,
  PageRoute,
  TESTIMONIALS,
} from '../data/visualEyezData';
import { HOME_FAQS, PRICING_STEPS } from '../data/visualEyezContent';
import { CallMeBar, ReadingSimulator } from '../components/HomeInteractiveTools';
import {
  FadeInView,
  ResilientImage,
  ShimmerButton,
  SmoothAccordion,
} from '../components/ui/kokonut/MotionPrimitives';
import { VisualEyezGuideBooklet } from '../components/VisualEyezCreativeShowcases';

interface EvaluationAndOutcomesPageProps {
  route: '/evaluation' | '/symptoms' | '/clinical-outcomes' | '/vision-therapy-cost';
  onNavigate: (route: PageRoute) => void;
  onOpenCallback: (ctx: string) => void;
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

export function EvaluationAndOutcomesPage({
  route,
  onNavigate,
  onOpenCallback,
}: EvaluationAndOutcomesPageProps) {
  if (route === '/symptoms') {
    return (
      <div>
        <section className="bg-ve-navy text-white border-b border-slate-800">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14 space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
              Signs &amp; Symptoms Guide
            </p>
            <h1 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight">
              Why Vision Symptoms Are Frequently Missed by Routine 6/6 Tests
            </h1>
            <p className="text-base text-slate-300 max-w-3xl leading-relaxed">
              Headaches, skipping lines, slow homework, dizziness in malls, or words drifting apart rarely show up on a wall chart. Experience the visual distortions below and check our decision guide.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <ShimmerButton variant="secondary" onClick={() => onNavigate('/symptom-check')} className="rounded-full">
                Take 2-Min Symptom Check →
              </ShimmerButton>
            </div>
          </div>
        </section>

        <section className="py-12 bg-ve-ivory border-b border-ve-border">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
            <h2 className="font-editorial text-3xl font-bold text-ve-ink">
              Interactive Visual Symptom Demo
            </h2>
            <ReadingSimulator onNavigate={onNavigate} />
          </div>
        </section>

        <section className="py-12 bg-ve-navy text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
            <h2 className="font-editorial text-3xl font-bold">
              When to Seek Help — Clinical Decision Guide
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { code: 'CHLD', title: 'Reading & School Friction', desc: 'Skipping lines, finger tracking, or homework exhaustion despite 6/6 distance acuity.' },
                { code: 'SQNT', title: 'Eye Turn or Lazy Eye', desc: 'One eye drifting when tired, squinting in sunlight, or poor ball-catching depth.' },
                { code: 'MYOP', title: 'Rising Minus Power', desc: 'Child’s spectacle prescription jumping -0.50 D or more every 6–12 months.' },
                { code: 'NEUR', title: 'Post-Stroke / Screen Dizzy', desc: 'Double vision, crowded-room overwhelm, or migraines after 20 minutes on screens.' },
              ].map((card) => (
                <div key={card.code} className="rounded-xl bg-ve-navy-soft border border-slate-700 p-5 space-y-2">
                  <span className="inline-block rounded bg-ve-blue/20 px-2.5 py-0.5 text-[11px] font-mono font-bold text-sky-300">
                    {card.code}
                  </span>
                  <h3 className="font-display text-lg font-bold">{card.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (route === '/clinical-outcomes') {
    return (
      <div>
        <section className="bg-ve-navy text-white border-b border-slate-800">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14 space-y-5">
            <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
              Evidence-Based Results · Objective Re-Testing
            </p>
            <h1 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight">
              Documented Clinical Outcomes &amp; SMART Milestones
            </h1>
            <p className="text-base text-slate-300 max-w-3xl leading-relaxed">
              Every Visual Eyez India rehabilitation program starts with measurable baseline scores (Worth 4-Dot, stereoacuity, NPC, tracking speed, or corneal maps) and re-tests objectively every 4–6 weeks.
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-slate-800 pt-6">
              {CLINICAL_PROOF_METRICS.map((m) => (
                <div key={m.label}>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-sky-300">{m.value}</p>
                  <p className="text-xs font-semibold text-white">{m.label}</p>
                  <p className="text-xs text-slate-400">{m.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 bg-ve-surface">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { stat: '73%+', label: 'CITT Convergence Benchmark', desc: 'Published office-based vergence therapy clinical trial standard for Convergence Insufficiency.' },
                { stat: 'All Ages', label: 'Dichoptic Amblyopia Gains', desc: 'Both pediatric and adult patients achieve measurable acuity & stereo depth progress.' },
                { stat: '~50%', label: 'Myopia Control Slowing', desc: 'Evidence-based Ortho-K & dual-focus optics designed to curb rapid axial elongation.' },
                { stat: '4–6 Wks', label: 'Progress Audit Cycle', desc: 'Scheduled re-evaluations compare live numbers against Day-1 diagnostic scores.' },
              ].map((s) => (
                <div key={s.label} className="rounded-xl border border-ve-border bg-white p-5 space-y-1.5">
                  <p className="font-display text-2xl font-bold text-ve-blue-dark">{s.stat}</p>
                  <p className="text-sm font-bold text-ve-ink">{s.label}</p>
                  <p className="text-xs text-ve-ink-muted leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {TESTIMONIALS.slice(0, 4).map((t) => (
                <div key={t.id} className="rounded-xl border border-ve-border bg-white p-6 space-y-3">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-ve-blue-dark">{t.program}</span>
                    <span className="text-ve-orange">{t.rating}</span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">“{t.quote}”</p>
                  <div className="grid grid-cols-2 gap-3 border-t border-ve-border pt-3 text-xs">
                    <div>
                      <p className="text-slate-500 font-semibold">Baseline</p>
                      <p className="text-ve-ink">{t.before}</p>
                    </div>
                    <div>
                      <p className="text-ve-green font-semibold">Outcome</p>
                      <p className="text-ve-ink font-medium">{t.outcome}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <CallMeBar
              contextLabel="Clinical Outcomes Inquiry"
              whatsappText="Hello Visual Eyez India, I would like to discuss expected outcomes and timeline for my condition."
              onOpenCallback={onOpenCallback}
              onBookAppointment={() => onNavigate('/appointment')}
            />
          </div>
        </section>
      </div>
    );
  }

  if (route === '/vision-therapy-cost') {
    return (
      <div>
        <section className="bg-ve-navy text-white border-b border-slate-800">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
              Written Roadmaps · Zero Hidden Fees
            </p>
            <h1 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight">
              Evaluation &amp; Vision Care Pricing Structure
            </h1>
            <p className="text-base text-slate-300 max-w-3xl leading-relaxed">
              Every case—whether pediatric amblyopia, post-stroke neuro-rehab, Ortho-K night lenses, or custom low vision optics—requires a tailored plan. You only pay for the initial diagnostic evaluation first before deciding on any program.
            </p>
          </div>
        </section>

        <section className="py-10 bg-ve-ivory border-b border-ve-border">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-ve-blue/40 bg-white p-6 sm:p-8 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-ve-blue-dark">Quick Answer</p>
              <p className="text-base text-ve-ink leading-relaxed">
                Start with a single 60–90 minute Functional, Neuro-Visual, or Low Vision Evaluation at Noida, Lajpat Nagar, Jamshedpur, Patna, or Telehealth. Immediately afterward, Dr. Rajeev Prasad’s team gives you a written clinical plan and transparent fee quote tailored to your exact therapy duration or optical device needs.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 bg-ve-navy text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
            <h2 className="font-editorial text-3xl font-bold">
              How to Start — From Evaluation to Written Plan
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PRICING_STEPS.map((st) => (
                <div key={st.code} className="rounded-xl bg-ve-navy-soft border border-slate-700 p-5 space-y-2">
                  <span className="inline-block rounded bg-ve-blue/20 px-2.5 py-0.5 text-[11px] font-mono font-bold text-sky-300">
                    {st.code}
                  </span>
                  <h3 className="font-display text-lg font-bold">{st.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{st.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 bg-ve-surface">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
            <SmoothAccordion
              items={HOME_FAQS.slice(0, 4).map((f) => ({
                id: f.id,
                title: f.question,
                content: f.answer,
              }))}
            />
            <CallMeBar
              contextLabel="Evaluation & Program Fee Quote"
              whatsappText="Hello Visual Eyez India, could you share consultation fees and appointment slots at my nearest centre?"
              onOpenCallback={onOpenCallback}
              onBookAppointment={() => onNavigate('/appointment')}
            />
          </div>
        </section>
      </div>
    );
  }

  // Default: /evaluation
  return (
    <div>
      <section className="bg-ve-navy text-white border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
                The Visual Eyez Diagnostic Process
              </p>
              <h1 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight">
                The 60–90 Minute Functional &amp; Neuro-Visual Evaluation
              </h1>
              <p className="text-base text-slate-300 leading-relaxed">
                Standard school or clinic screenings test whether you can read a static letter chart at 20 feet. Our 4-stage evaluation uncovers how both eyes team, focus, track, and process visual space in real life—before a single therapy session is prescribed.
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-4">
                <ShimmerButton variant="secondary" onClick={() => onNavigate('/appointment')} className="rounded-full">
                  <span>Schedule Your Evaluation</span>
                  <ArrowRight className="h-4 w-4" />
                </ShimmerButton>
                <span className="inline-flex items-center gap-2 text-sm text-sky-200">
                  <Clock className="h-4 w-4 text-ve-orange" />
                  <span>60–90 min dedicated clinician slot</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-slate-700 bg-ve-navy-soft aspect-[16/10]">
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

      <section className="py-12 bg-ve-surface border-b border-ve-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-wider text-ve-blue-dark">
              Step-by-Step Clinical Protocol
            </p>
            <h2 className="font-editorial text-3xl font-bold tracking-tight text-ve-ink">
              From Baseline Measurement to Stage 4 SMART Goals
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {EVALUATION_STAGES.map((stage, idx) => (
              <FadeInView key={stage.stage} delayMs={idx * 45}>
                <div className="h-full rounded-xl border border-ve-border bg-white p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-ve-blue-dark">{stage.stage}</span>
                      <span className="text-slate-500">{stage.duration}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-ve-ink">{stage.title}</h3>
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

      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-7">
          <div className="max-w-2xl space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-wider text-ve-blue-dark">
              Clinical Diagnostic Battery
            </p>
            <h2 className="font-editorial text-3xl font-bold tracking-tight text-ve-ink">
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

      <section className="py-12 bg-ve-surface border-t border-ve-border">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <VisualEyezGuideBooklet onNavigate={onNavigate} />
        </div>
      </section>
    </div>
  );
}
