import React from 'react';
import { ArrowRight, Award, CheckCircle2, Stethoscope, Users } from 'lucide-react';
import { DR_RAJEEV_CREDENTIALS, IMAGES, PageRoute } from '../data/visualEyezData';
import { ResilientImage, ShimmerButton } from '../components/ui/kokonut/MotionPrimitives';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Header & Founder Story */}
      <section className="border-b border-ve-border bg-gradient-to-b from-white to-ve-blue-soft/45">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-2xl border border-ve-border bg-ve-surface aspect-[4/4] max-h-[380px] mx-auto">
                <ResilientImage
                  src={IMAGES.founder}
                  alt="Dr. Rajeev Prasad, Founder of Visual Eyez India"
                  fallbackTitle="Dr. Rajeev Prasad"
                  className="h-full w-full object-cover object-[50%_18%]"
                />
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <div className="space-y-1.5">
                <p className="text-sm font-semibold text-ve-blue-dark">About Visual Eyez India</p>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ve-ink">
                  {DR_RAJEEV_CREDENTIALS.name}
                </h1>
                <p className="text-base font-medium text-ve-blue-dark">
                  {DR_RAJEEV_CREDENTIALS.credentials} · {DR_RAJEEV_CREDENTIALS.role}
                </p>
              </div>

              <p className="text-base text-ve-ink-muted leading-relaxed">
                {DR_RAJEEV_CREDENTIALS.bio}
              </p>

              <p className="text-sm sm:text-base text-ve-ink-muted leading-relaxed">
                From pioneering Low Vision Fellowship training at the L.V. Prasad Eye Institute (Hyderabad, 2002) to serving five years as Asia Pacific Director for Health with Special Olympics International (USA), founding Eye Gurukul, and serving as President-Elect of the World Council of Optometry, Dr. Prasad’s work centres on one mission: restoring functional sight and independence where conventional optical setups stop.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-ve-border pt-5">
                <div className="space-y-2.5">
                  <p className="flex items-center gap-2 text-sm font-bold text-ve-ink">
                    <Stethoscope className="h-4 w-4 text-ve-blue-dark" />
                    <span>Leadership &amp; Appointments</span>
                  </p>
                  <ul className="space-y-1.5 text-sm text-slate-600">
                    {DR_RAJEEV_CREDENTIALS.leadershipRoles.map((role) => (
                      <li key={role} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-ve-green mt-0.5 shrink-0" />
                        <span>{role}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <p className="flex items-center gap-2 text-sm font-bold text-ve-ink">
                    <Award className="h-4 w-4 text-ve-orange" />
                    <span>Academic &amp; Clinical Honors</span>
                  </p>
                  <ul className="space-y-1.5 text-sm text-slate-600">
                    {DR_RAJEEV_CREDENTIALS.awardsAndTraining.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-ve-blue-dark mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Recognition & Global Optometry Moments */}
      <section className="py-10 lg:py-14 bg-white border-b border-ve-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-2xl space-y-1.5">
            <p className="text-sm font-semibold text-ve-blue-dark">Global Academic &amp; Clinical Leadership</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ve-ink">
              Advancing Low Vision, Ortho-K &amp; Neuro-Optometry Worldwide
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="overflow-hidden rounded-xl border border-ve-border bg-white">
              <div className="aspect-video overflow-hidden bg-ve-surface">
                <ResilientImage
                  src={IMAGES.wcoHonor}
                  alt="Dr. Rajeev Prasad honored as President-Elect, World Council of Optometry"
                  fallbackTitle="World Council of Optometry"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5 space-y-1">
                <p className="text-xs font-semibold text-ve-blue-dark">World Council of Optometry</p>
                <p className="font-display text-base font-bold text-ve-ink">
                  President-Elect Recognition
                </p>
                <p className="text-xs text-ve-ink-muted">
                  Representing Indian clinical optometry on the global stage.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-ve-border bg-white">
              <div className="aspect-video overflow-hidden bg-ve-surface">
                <ResilientImage
                  src={IMAGES.myopiaConference}
                  alt="Dr. Rajeev Prasad at International Academy of Orthokeratology and Myopia Control New Delhi"
                  fallbackTitle="International Academy of Orthokeratology & Myopia Control"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5 space-y-1">
                <p className="text-xs font-semibold text-ve-orange">Myopia &amp; Ortho-K India</p>
                <p className="font-display text-base font-bold text-ve-ink">
                  International Academy of Orthokeratology
                </p>
                <p className="text-xs text-ve-ink-muted">
                  Collaborating with global myopia control pioneers in New Delhi.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-ve-border bg-white">
              <div className="aspect-video overflow-hidden bg-ve-surface">
                <ResilientImage
                  src={IMAGES.panelTalk}
                  alt="Dr. Rajeev Prasad leading interactive session on Low Vision and Vision Therapy"
                  fallbackTitle="Low Vision & Vision Therapy Symposium"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5 space-y-1">
                <p className="text-xs font-semibold text-ve-green">Clinical Workshops</p>
                <p className="font-display text-base font-bold text-ve-ink">
                  Low Vision &amp; Vision Therapy Demonstrations
                </p>
                <p className="text-xs text-ve-ink-muted">
                  Training clinicians on hands-on low vision and binocular therapy protocols.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Multidisciplinary Team & Patient Care Philosophy */}
      <section className="py-10 lg:py-14 bg-ve-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-2">
            <p className="text-sm font-semibold text-ve-blue-dark">Clinical Team &amp; Philosophy</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ve-ink">
              Dedicated Optometrists, Vision Therapists &amp; Patient Care Coordinators
            </h2>
            <p className="text-base text-ve-ink-muted leading-relaxed">
              Across our Noida, Lajpat Nagar New Delhi, Jamshedpur, and Patna clinics, our multidisciplinary teams collaborate so every child, adult, and senior receives unhurried diagnostics and consistent follow-through.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="rounded-xl border border-ve-border bg-white p-6 space-y-2">
              <Users className="h-5 w-5 text-ve-blue-dark" />
              <h3 className="font-display text-lg font-bold text-ve-ink">
                Developmental &amp; Pediatric Optometrists
              </h3>
              <p className="text-sm text-ve-ink-muted leading-relaxed">
                Specializing in non-invasive childhood eye exams, amblyopia therapy, corneal topography for Ortho-K night lenses, and learning-related visual tracking.
              </p>
            </div>

            <div className="rounded-xl border border-ve-border bg-white p-6 space-y-2">
              <Stethoscope className="h-5 w-5 text-ve-green" />
              <h3 className="font-display text-lg font-bold text-ve-ink">
                Neuro-Rehab &amp; Low Vision Specialists
              </h3>
              <p className="text-sm text-ve-ink-muted leading-relaxed">
                Trained in yoked prism fitting, post-stroke visual field recovery, Syntonics phototherapy, custom scleral lenses, and telescopic low vision aids.
              </p>
            </div>

            <div className="rounded-xl border border-ve-border bg-white p-6 space-y-2">
              <Award className="h-5 w-5 text-ve-orange" />
              <h3 className="font-display text-lg font-bold text-ve-ink">
                Patient Care Management
              </h3>
              <p className="text-sm text-ve-ink-muted leading-relaxed">
                Led by our dedicated Patient Care Manager team (including Monica Singh and clinic coordinators) ensuring 2-hour appointment callbacks, home-program coaching, and telehealth scheduling.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-ve-navy p-7 sm:p-9 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <h3 className="font-display text-2xl font-bold">
                Ready for an unhurried, second-opinion functional vision exam?
              </h3>
              <p className="text-sm text-slate-300">
                Visit us in Noida Sector 20, Lajpat Nagar II New Delhi, Jamshedpur, Patna, or connect via Telehealth.
              </p>
            </div>
            <ShimmerButton variant="secondary" onClick={() => onNavigate('/contact')}>
              <span>Book Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </ShimmerButton>
          </div>
        </div>
      </section>
    </div>
  );
}
