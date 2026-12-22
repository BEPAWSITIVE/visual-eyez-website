import React from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  HeartHandshake,
  Microscope,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import { DR_RAJEEV_CREDENTIALS, IMAGES, PageRoute } from '../data/visualEyezData';
import { ResilientImage, ShimmerButton } from '../components/ui/kokonut/MotionPrimitives';

interface AboutAndDoctorsPageProps {
  route: '/about' | '/doctors' | '/awards' | '/academiccontributions';
  onNavigate: (route: PageRoute) => void;
}

const PHILOSOPHY_PILLARS = [
  { icon: Microscope, label: 'Advanced Technology' },
  { icon: HeartHandshake, label: 'Personalized Care' },
  { icon: Stethoscope, label: 'Holistic Vision Health' },
  { icon: Sparkles, label: 'Better Quality of Life' },
];

const LEGACY_TIMELINE = [
  {
    year: '1998',
    title: 'Optometry Alumnus — Gandhi Eye Hospital, Aligarh',
    detail: 'Completed foundational clinical optometry training as a Tata Group Scholarship recipient.',
  },
  {
    year: '2002',
    title: 'Low Vision Fellow — L.V. Prasad Eye Institute (LVPEI), Hyderabad',
    detail: 'Trained in the pioneering second batch of LVPEI Low Vision Fellows, launching lifelong work in assistive and telescopic optics.',
  },
  {
    year: 'Japan & USA',
    title: 'International Special Population & Vision Rehab Training',
    detail: 'Served 5 years as Asia Pacific Director for Health with Special Olympics International (USA) and trained in developmental eye care.',
  },
  {
    year: '2018 & 2020',
    title: '2× Consecutive "Optometrist of the Year"',
    detail: 'First Indian optometrist to receive consecutive Optometrist of the Year honours, alongside leadership roles in IOA, APCO, and Eye Gurukul.',
  },
  {
    year: 'Current',
    title: 'President-Elect, World Council of Optometry (WCO)',
    detail: 'Leading Visual Eyez India’s specialized centres across Noida, Lajpat Nagar New Delhi, Jamshedpur, and Patna.',
  },
];

export function AboutAndDoctorsPage({ route, onNavigate }: AboutAndDoctorsPageProps) {
  return (
    <div className="bg-ve-surface">
      {/* Panel 2 Hero ("Dedicated to Better Vision") */}
      <section className="border-b border-ve-border bg-gradient-to-r from-white via-[#f3f8fe] to-ve-blue-soft">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-ve-blue-dark">
                {route === '/awards'
                  ? 'Awards & WCO Legacy'
                  : route === '/academiccontributions'
                  ? 'Research & Eye Gurukul'
                  : 'About Visual Eyez India'}
              </p>
              <h1
                className="font-display font-extrabold tracking-tight text-ve-navy leading-[1.08]"
                style={{ fontSize: 'clamp(2.1rem, 4vw, 3.35rem)' }}
              >
                Dedicated to Better Vision
              </h1>
              <p className="text-base sm:text-lg text-ve-ink-muted leading-relaxed">
                We are a specialized eye care clinic focused on vision therapy, neuro-optometric rehabilitation, low vision optics, and myopia management—helping children and adults beyond basic 6/6 glasses.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <ShimmerButton variant="primary" onClick={() => onNavigate('/appointment')} className="rounded-full">
                  <span>Book Appointment</span>
                  <ArrowRight className="h-4 w-4" />
                </ShimmerButton>
                <button
                  type="button"
                  onClick={() => onNavigate('/vision-playground')}
                  className="rounded-full border border-ve-border bg-white px-5 py-2.5 text-sm font-semibold text-ve-navy hover:bg-ve-blue-soft cursor-pointer"
                >
                  Explore Vision Playground
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-ve-border bg-white ve-card-shadow">
                <ResilientImage
                  src={IMAGES.binocular}
                  alt="Specialized binocular and optometric clinical examination at Visual Eyez India"
                  fallbackTitle="Visual Eyez India Clinical Care"
                  className="h-64 sm:h-72 w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Panel 2 — Our Philosophy + 4 Pillars */}
      <section className="py-12 bg-white border-b border-ve-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ve-navy">
              Our Philosophy
            </h2>
            <p className="text-sm sm:text-base text-ve-ink-muted leading-relaxed">
              To provide comprehensive, patient-centric eye care that goes beyond standard vision correction. We believe in uncovering the root functional cause—creating personalized rehabilitation plans that help you achieve clearer, more comfortable vision.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              {PHILOSOPHY_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="rounded-xl border border-ve-border bg-ve-surface p-3.5 text-center space-y-2"
                  >
                    <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-lg bg-ve-blue-soft text-ve-navy">
                      <Icon className="h-4 w-4" />
                    </span>
                    <p className="text-xs font-bold text-ve-navy leading-snug">{item.label}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-ve-border bg-ve-surface ve-card-shadow">
              <ResilientImage
                src={IMAGES.pediatric}
                alt="Visual Eyez India patient-centred clinical consultation"
                fallbackTitle="Visual Eyez India Clinic"
                className="h-60 sm:h-64 w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Panel 2 — About Dr. Rajeev Prasad + 3-Column Metrics */}
      <section className="py-12 bg-ve-surface border-b border-ve-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="rounded-3xl border border-ve-border bg-gradient-to-r from-white to-ve-blue-soft p-6 sm:p-10 ve-card-shadow grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="space-y-1">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ve-navy">
                  About {DR_RAJEEV_CREDENTIALS.name}
                </h2>
                <p className="text-sm font-semibold text-ve-blue-dark">
                  Founder &amp; Chief Optometrist · {DR_RAJEEV_CREDENTIALS.credentials}
                </p>
              </div>
              <p className="text-sm sm:text-base text-ve-ink-muted leading-relaxed">
                {DR_RAJEEV_CREDENTIALS.bio}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {DR_RAJEEV_CREDENTIALS.leadershipRoles.slice(0, 4).map((r) => (
                  <p key={r} className="flex items-start gap-2 text-xs sm:text-sm text-ve-ink">
                    <CheckCircle2 className="h-4 w-4 text-ve-green mt-0.5 shrink-0" />
                    <span>{r}</span>
                  </p>
                ))}
              </div>
              <div className="pt-2">
                <ShimmerButton
                  variant="primary"
                  onClick={() => onNavigate('/clinical-outcomes')}
                  className="rounded-full"
                >
                  <span>Know More</span>
                  <ArrowRight className="h-4 w-4" />
                </ShimmerButton>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-2xl border border-ve-border bg-white aspect-[4/4] max-h-[320px] mx-auto">
                <ResilientImage
                  src={IMAGES.founder}
                  alt="Dr. Rajeev Prasad, Founder & Chief Optometrist at Visual Eyez India"
                  fallbackTitle="Dr. Rajeev Prasad"
                  className="h-full w-full object-cover object-[50%_18%]"
                />
              </div>
            </div>
          </div>

          {/* 3-Column Metric Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: Award, stat: '25+ Years', label: 'Clinical Experience Since 1998' },
              { icon: Stethoscope, stat: '4 Centres', label: 'Noida, New Delhi, Jamshedpur & Patna' },
              { icon: Sparkles, stat: '5.0 ★ Rating', label: 'Verified Patient Reviews & LVPEI Fellowship' },
            ].map((m) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.stat}
                  className="rounded-2xl border border-ve-border bg-white p-5 ve-card-shadow flex items-center gap-4"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ve-blue-soft text-ve-navy">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-xl font-extrabold text-ve-navy">{m.stat}</p>
                    <p className="text-xs text-ve-ink-muted">{m.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Legacy Timeline & Global Optometry Highlights */}
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-4xl mx-auto space-y-4">
            <h2 className="font-display text-2xl font-extrabold text-ve-navy">
              Clinical Milestones &amp; Honors
            </h2>
            <div className="space-y-3 border-l-2 border-ve-blue/40 pl-5">
              {LEGACY_TIMELINE.map((item) => (
                <div key={item.year} className="rounded-xl border border-ve-border bg-ve-surface p-4 space-y-1">
                  <span className="inline-block rounded-full bg-ve-blue-soft px-2.5 py-0.5 text-[11px] font-bold text-ve-blue-dark">
                    {item.year}
                  </span>
                  <h3 className="font-display text-base font-bold text-ve-navy">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-ve-ink-muted">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { img: IMAGES.wcoHonor, tag: 'World Council of Optometry', title: 'President-Elect Recognition' },
              { img: IMAGES.myopiaConference, tag: 'Myopia & Ortho-K Summit', title: 'International Academy Collaboration' },
              { img: IMAGES.panelTalk, tag: 'Eye Gurukul Workshops', title: 'Low Vision & Vision Therapy Training' },
            ].map((card) => (
              <div key={card.title} className="overflow-hidden rounded-2xl border border-ve-border bg-white ve-card-shadow">
                <div className="aspect-video overflow-hidden bg-ve-surface">
                  <ResilientImage
                    src={card.img}
                    alt={card.title}
                    fallbackTitle={card.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-4 space-y-1">
                  <p className="text-xs font-bold text-ve-blue-dark">{card.tag}</p>
                  <p className="font-display text-base font-bold text-ve-navy">{card.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
