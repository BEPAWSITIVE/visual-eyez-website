import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Phone,
  Stethoscope,
  ClipboardCheck,
  Award,
} from 'lucide-react';
import {
  CLINICAL_PROOF_METRICS,
  CLINIC_LOCATIONS,
  DR_RAJEEV_CREDENTIALS,
  EVALUATION_STAGES,
  FAQS,
  IMAGES,
  PageRoute,
  TESTIMONIALS,
  TREATMENT_PROGRAMS,
  TreatmentProgram,
} from '../data/visualEyezData';
import {
  FadeInView,
  ResilientImage,
  SegmentedTabs,
  ShimmerButton,
  SmoothAccordion,
  SpotlightCard,
} from '../components/ui/kokonut/MotionPrimitives';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onSelectProgram: (program: TreatmentProgram) => void;
  onBookWithClinic: (clinicId: string) => void;
}

export function HomePage({
  onNavigate,
  onSelectProgram,
  onBookWithClinic,
}: HomePageProps) {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [selectedClinicId, setSelectedClinicId] = useState<string>('noida');

  const activeStage = EVALUATION_STAGES[activeStageIdx];
  const activeClinic =
    CLINIC_LOCATIONS.find((c) => c.id === selectedClinicId) ?? CLINIC_LOCATIONS[0];

  return (
    <div>
      {/* 1. Hero Section (Zero clinic names in header/hero top; tight clinical balance) */}
      <section className="border-b border-ve-border bg-gradient-to-b from-white via-white to-ve-blue-soft/45">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Hero Copy Column */}
            <div className="flex flex-col justify-center space-y-5 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-ve-blue-dark">
                <span>Vision Therapy</span>
                <span aria-hidden="true">·</span>
                <span>Neuro-Optometric Rehabilitation</span>
                <span aria-hidden="true">·</span>
                <span>Low Vision &amp; Myopia Care</span>
              </div>

              <h1
                className="font-display font-bold tracking-tight text-ve-ink leading-[1.08]"
                style={{
                  fontSize: 'clamp(2.15rem, 3.8vw, 3.35rem)',
                  textWrap: 'balance',
                }}
              >
                Non-Surgical Vision Therapy &amp; Neuro-Optometric Rehabilitation
              </h1>

              <p className="text-base sm:text-lg text-ve-ink-muted leading-relaxed max-w-xl">
                When a routine 6/6 eye chart misses reading fatigue, lazy eye, double vision, or post-stroke visual loss, Visual Eyez India delivers evidence-based binocular rehabilitation, low vision optics, and myopia control led by Dr. Rajeev Prasad (FLVPEI).
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <ShimmerButton
                  variant="secondary"
                  onClick={() => onNavigate('/contact')}
                  className="px-6 py-3 text-sm sm:text-base"
                >
                  <span>Book Functional Evaluation</span>
                  <ArrowRight className="h-4 w-4" />
                </ShimmerButton>

                <button
                  type="button"
                  onClick={() => onNavigate('/symptom-check')}
                  className="inline-flex min-h-[44px] items-center gap-2 px-3 py-2 text-sm font-semibold text-ve-ink hover:text-ve-blue-dark transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-ve-blue rounded-lg"
                >
                  <ClipboardCheck className="h-4 w-4 text-ve-blue-dark" />
                  <span>Take 2-Min Symptom Check</span>
                </button>
              </div>

              <div className="text-xs text-slate-500 flex flex-wrap items-center gap-x-4 gap-y-1">
                <span>Response within 2 business hours</span>
                <span aria-hidden="true">·</span>
                <span>In-clinic &amp; supervised home programs</span>
              </div>
            </div>

            {/* Hero Visual Carrier (Real Visual Eyez India Clinical Photo) */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[260px] sm:min-h-[340px] overflow-hidden rounded-2xl border border-ve-border bg-ve-surface">
                <ResilientImage
                  src={IMAGES.hero}
                  alt="Dr. Rajeev Prasad examining a young patient at Visual Eyez India clinic"
                  fallbackTitle="Visual Eyez India Vision Therapy Centre"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ve-navy/85 via-ve-navy/15 to-transparent"
                />
                <div className="absolute bottom-0 inset-x-0 p-5 text-white">
                  <p className="text-xs font-medium text-sky-300">
                    Evidence-Based Functional Optometry
                  </p>
                  <p className="font-display text-base sm:text-lg font-semibold mt-0.5">
                    60–90 Minute Functional &amp; Neuro-Visual Assessments
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Full-Width 4-Column Clinical Proof Strip */}
          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-ve-border pt-7 sm:grid-cols-2 lg:grid-cols-4">
            {CLINICAL_PROOF_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-0.5">
                <p className="font-display text-2xl sm:text-3xl font-bold text-ve-ink tabular-nums">
                  {metric.value}
                </p>
                <p className="text-sm font-semibold text-ve-blue-dark">{metric.label}</p>
                <p className="text-xs text-ve-ink-muted">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What is Vision Therapy? (Routine 6/6 vs Functional Evaluation Comparison) */}
      <section className="py-10 lg:py-14 bg-ve-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInView>
            <div className="max-w-3xl space-y-2.5">
              <p className="text-sm font-semibold text-ve-blue-dark">Why Standard Eye Tests Miss Functional Vision</p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-ve-ink text-balance">
                Clear 6/6 eyesight is only half the picture. How your eyes team and process matters equally.
              </h2>
              <p className="text-base text-ve-ink-muted leading-relaxed">
                Many children struggling to read, professionals battling severe screen headaches, and patients told “nothing more can be done” for lazy eye or retinal decline have intact eyeballs—but need specialized functional optometry, neuro-rehabilitation, or custom optics.
              </p>
            </div>
          </FadeInView>

          <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <FadeInView delayMs={60}>
              <div className="h-full rounded-xl border border-ve-border bg-white p-6 space-y-3">
                <p className="text-xs font-semibold text-ve-magenta">Conventional Routine Check-Up</p>
                <h3 className="font-display text-xl font-bold text-ve-ink">
                  Focuses Primarily on Distance Clarity &amp; Glasses Power
                </h3>
                <ul className="space-y-2.5 text-sm text-ve-ink-muted pt-1">
                  <li className="flex items-start gap-2.5">
                    <span className="text-ve-orange font-bold" aria-hidden="true">—</span>
                    <span>10-minute Snellen 6/6 distance chart screening</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-ve-orange font-bold" aria-hidden="true">—</span>
                    <span>Checks static eye power without testing binocular stamina</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-ve-orange font-bold" aria-hidden="true">—</span>
                    <span>Often advises patching alone or surgery for squint/amblyopia</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-ve-orange font-bold" aria-hidden="true">—</span>
                    <span>Rarely assesses post-stroke midline shift, convergence, or low vision aids</span>
                  </li>
                </ul>
              </div>
            </FadeInView>

            <FadeInView delayMs={120}>
              <div className="h-full rounded-xl border border-ve-blue bg-ve-navy p-6 text-white space-y-3">
                <p className="text-xs font-semibold text-sky-300">Visual Eyez India Clinical Standard</p>
                <h3 className="font-display text-xl font-bold text-white">
                  60–90 Minute Functional, Neuro-Optometric &amp; Low Vision Evaluation
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-200 pt-1">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-ve-green mt-0.5 shrink-0" />
                    <span>Measures eye teaming, Worth 4-Dot fusion, stereoacuity &amp; near convergence</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-ve-green mt-0.5 shrink-0" />
                    <span>Evaluates saccadic eye tracking, focusing flexibility &amp; visual processing</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-ve-green mt-0.5 shrink-0" />
                    <span>Designs non-surgical vision therapy for pediatric &amp; adult lazy eye or squint</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-ve-green mt-0.5 shrink-0" />
                    <span>Fits custom low-vision telescopic optics, Ortho-K night lenses &amp; scleral lenses</span>
                  </li>
                </ul>
              </div>
            </FadeInView>
          </div>
        </div>
      </section>

      {/* 4. Asymmetric Bento Grid of Core Treatments & Rehabilitation Programs */}
      <section className="py-10 lg:py-14 bg-white border-y border-ve-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="text-sm font-semibold text-ve-blue-dark">Clinical Specialties</p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-ve-ink text-balance">
                Specialized Vision Rehabilitation Programs
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/treatments')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ve-blue-dark hover:text-ve-ink whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore all conditions &amp; treatments</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {TREATMENT_PROGRAMS.map((program, idx) => {
              const isWide = program.featuredSpan === 'wide';
              const isSports = program.id === 'strabismus-sports-syntonics';
              return (
                <FadeInView
                  key={program.id}
                  delayMs={idx * 40}
                  className={isWide ? 'lg:col-span-2' : 'lg:col-span-1'}
                >
                  <SpotlightCard
                    onClick={() => onSelectProgram(program)}
                    className="h-full flex flex-col justify-between"
                  >
                    <div className="flex h-full flex-col">
                      {program.image && (
                        <div className={`${isWide ? 'aspect-[16/8]' : 'aspect-[16/10]'} w-full overflow-hidden bg-ve-surface border-b border-ve-border/60`}>
                          <ResilientImage
                            src={program.image}
                            alt={program.imageAlt || program.title}
                            fallbackTitle={program.title}
                            className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] ${
                              isSports ? 'scale-[1.28]' : ''
                            }`}
                          />
                        </div>
                      )}
                      <div className="flex flex-1 flex-col justify-between p-5 space-y-3">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                            <span className="text-ve-blue-dark font-semibold">{program.index}.</span>
                            <span>{program.categoryLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span>{program.duration}</span>
                          </div>
                          <h3 className="font-display text-lg font-bold text-ve-ink group-hover:text-ve-blue-dark transition-colors">
                            {program.title}
                          </h3>
                          <p className="text-sm text-ve-ink-muted leading-relaxed line-clamp-3">
                            {program.summary}
                          </p>
                        </div>

                        <div className="pt-2.5 border-t border-ve-border/60 flex items-center justify-between text-xs font-semibold text-ve-blue-dark">
                          <span>View symptoms &amp; protocols</span>
                          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </FadeInView>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. The 4-Stage Clinical Evaluation & Planning Pathway */}
      <section className="py-10 lg:py-14 bg-ve-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-sm font-semibold text-ve-blue-dark">Our 4-Stage Clinical Pathway</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ve-ink text-balance">
                Structured from first diagnostic baseline to measurable outcome
              </h2>
              <p className="text-sm sm:text-base text-ve-ink-muted leading-relaxed">
                Every patient journey at Visual Eyez India follows a disciplined clinical process—setting clear SMART milestones before therapy begins.
              </p>

              <div className="pt-2 space-y-2">
                {EVALUATION_STAGES.map((item, idx) => {
                  const active = idx === activeStageIdx;
                  return (
                    <button
                      key={item.stage}
                      type="button"
                      onClick={() => setActiveStageIdx(idx)}
                      className={`w-full rounded-xl border p-3.5 text-left transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-ve-blue ${
                        active
                          ? 'border-ve-blue bg-white shadow-xs'
                          : 'border-ve-border bg-white/60 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                        <span className={active ? 'text-ve-blue-dark' : 'text-slate-500'}>
                          {item.stage}
                        </span>
                        <span className="text-slate-500">{item.duration}</span>
                      </div>
                      <p className="font-display text-sm sm:text-base font-bold text-ve-ink mt-0.5">
                        {item.title}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-ve-border bg-white p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ve-border pb-3.5">
                  <span className="text-xs font-semibold text-ve-blue-dark">
                    {activeStage.stage} · {activeStage.duration}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('/evaluation')}
                    className="text-xs font-semibold text-ve-ink hover:text-ve-blue-dark inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>Full evaluation guide</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-ve-ink">
                    {activeStage.title}
                  </h3>
                  <p className="text-sm sm:text-base text-ve-ink-muted leading-relaxed">
                    {activeStage.summary}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs font-semibold text-ve-blue-dark">What Happens in This Stage</p>
                  <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {activeStage.clinicalChecks.map((check) => (
                      <li
                        key={check}
                        className="flex items-start gap-2 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="h-4 w-4 text-ve-green mt-0.5 shrink-0" />
                        <span>{check}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-ve-blue-soft border border-ve-border p-4 text-sm text-ve-ink">
                  <span className="font-semibold">Patient Deliverable: </span>
                  {activeStage.patientDeliverable}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Clinical Leadership Spotlight (Tighter framing for Dr. Rajeev Prasad portrait) */}
      <section className="py-10 lg:py-14 bg-white border-y border-ve-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-2xl border border-ve-border bg-ve-surface aspect-[4/4] max-h-[380px] mx-auto">
                <ResilientImage
                  src={IMAGES.founder}
                  alt="Dr. Rajeev Prasad, Founder and Principal Vision Specialist at Visual Eyez India"
                  fallbackTitle="Dr. Rajeev Prasad, MC.Optom, FLVPEI"
                  className="h-full w-full object-cover object-[50%_18%]"
                />
              </div>
            </div>

            <div className="lg:col-span-8 flex flex-col justify-center space-y-4">
              <div className="space-y-1">
                <p className="text-sm font-semibold text-ve-blue-dark">Clinical Leadership</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ve-ink">
                  {DR_RAJEEV_CREDENTIALS.name}
                </h2>
                <p className="text-sm font-medium text-ve-blue-dark">
                  {DR_RAJEEV_CREDENTIALS.credentials} · {DR_RAJEEV_CREDENTIALS.role}
                </p>
              </div>

              <p className="text-sm sm:text-base text-ve-ink-muted leading-relaxed">
                {DR_RAJEEV_CREDENTIALS.bio}
              </p>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 border-y border-ve-border py-4">
                <div className="space-y-2">
                  <p className="flex items-center gap-2 text-sm font-semibold text-ve-ink">
                    <Stethoscope className="h-4 w-4 text-ve-blue-dark" />
                    <span>National &amp; Global Leadership</span>
                  </p>
                  <ul className="space-y-1.5 text-sm text-ve-ink-muted">
                    {DR_RAJEEV_CREDENTIALS.leadershipRoles.map((role) => (
                      <li key={role} className="flex items-start gap-2">
                        <span aria-hidden="true" className="text-ve-blue font-bold">·</span>
                        <span>{role}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <p className="flex items-center gap-2 text-sm font-semibold text-ve-ink">
                    <Award className="h-4 w-4 text-ve-orange" />
                    <span>Fellowships &amp; Recognition</span>
                  </p>
                  <ul className="space-y-1.5 text-sm text-ve-ink-muted">
                    {DR_RAJEEV_CREDENTIALS.awardsAndTraining.slice(0, 3).map((award) => (
                      <li key={award} className="flex items-start gap-2">
                        <span aria-hidden="true" className="text-ve-orange font-bold">·</span>
                        <span>{award}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <ShimmerButton variant="primary" onClick={() => onNavigate('/about')}>
                  <span>Read Full Clinical Profile</span>
                  <ArrowRight className="h-4 w-4" />
                </ShimmerButton>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="text-sm font-semibold text-ve-blue-dark hover:text-ve-ink px-3 py-2 cursor-pointer"
                >
                  Request Consultation with Team
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Patient Outcomes & Verified Testimonials */}
      <section className="py-10 lg:py-14 bg-ve-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-sm font-semibold text-ve-blue-dark">Verified Patient Stories · 4.9–5.0 ★ Rated</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ve-ink text-balance">
              Documented improvements across Noida, Lajpat Nagar &amp; Telehealth
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
            {TESTIMONIALS.map((item, idx) => (
              <FadeInView key={item.id} delayMs={idx * 50}>
                <div className="h-full rounded-xl border border-ve-border bg-white p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-ve-blue-dark">{item.program}</span>
                      <span className="tabular-nums font-semibold text-ve-orange">{item.rating}</span>
                    </div>

                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      “{item.quote}”
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-ve-border/60 pt-3 text-xs">
                      <div>
                        <p className="font-semibold text-slate-500">Before Visual Eyez</p>
                        <p className="text-slate-700 mt-0.5">{item.before}</p>
                      </div>
                      <div>
                        <p className="font-semibold text-ve-green">Clinical Outcome</p>
                        <p className="text-ve-ink font-medium mt-0.5">{item.outcome}</p>
                      </div>
                    </div>
                  </div>

                  <div className="text-xs text-slate-500 border-t border-ve-border/60 pt-2.5">
                    <span className="font-semibold text-ve-ink">{item.patientName}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{item.location}</span>
                  </div>
                </div>
              </FadeInView>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ Accordion Section */}
      <section className="py-10 lg:py-14 bg-white border-y border-ve-border">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2 mb-7">
            <p className="text-sm font-semibold text-ve-blue-dark">Clinical Questions Answered</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ve-ink">
              Frequently Asked Questions
            </h2>
          </div>

          <SmoothAccordion
            items={FAQS.map((faq) => ({
              id: faq.id,
              title: faq.question,
              content: faq.answer,
            }))}
          />
        </div>
      </section>

      {/* 9. Interactive Clinic Locator & Appointment Conversion Band */}
      <section className="py-10 lg:py-14 bg-ve-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-ve-border bg-white p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-ve-border">
              <div className="space-y-1.5 max-w-xl">
                <p className="text-sm font-semibold text-ve-blue-dark">Visit Visual Eyez India</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ve-ink">
                  Book your evaluation in Noida, Lajpat Nagar, Jamshedpur, or Patna
                </h2>
              </div>
              <SegmentedTabs
                ariaLabel="Select Visual Eyez clinic location"
                value={selectedClinicId}
                onChange={setSelectedClinicId}
                options={CLINIC_LOCATIONS.map((loc) => ({
                  id: loc.id,
                  label: loc.city,
                }))}
              />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-ve-blue-dark">
                  <span>{activeClinic.regionLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums text-ve-orange font-semibold">{activeClinic.rating} ({activeClinic.reviewCount})</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ve-ink">
                  {activeClinic.name}
                </h3>
                <p className="flex items-start gap-2.5 text-sm sm:text-base text-ve-ink-muted">
                  <MapPin className="h-5 w-5 text-ve-blue-dark shrink-0 mt-0.5" />
                  <span>{activeClinic.address}</span>
                </p>
                <div className="flex flex-wrap items-center gap-6 text-sm text-ve-ink tabular-nums">
                  <span className="flex items-center gap-2 font-semibold">
                    <Phone className="h-4 w-4 text-ve-green" />
                    {activeClinic.phone}
                  </span>
                  <span className="text-ve-ink-muted">{activeClinic.hours}</span>
                </div>
                <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                  {activeClinic.specialties.map((spec, idx) => (
                    <React.Fragment key={spec}>
                      <span>{spec}</span>
                      {idx < activeClinic.specialties.length - 1 && (
                        <span aria-hidden="true">·</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-stretch gap-3">
                <ShimmerButton
                  variant="secondary"
                  onClick={() => onBookWithClinic(activeClinic.id)}
                  className="w-full py-3"
                >
                  <span>Book at {activeClinic.city}</span>
                  <ArrowRight className="h-4 w-4" />
                </ShimmerButton>
                <button
                  type="button"
                  onClick={() => onNavigate('/locations')}
                  className="w-full rounded-lg border border-ve-border px-4 py-3 text-sm font-semibold text-ve-ink hover:bg-ve-surface transition-colors cursor-pointer"
                >
                  View All Centres &amp; Telehealth
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
