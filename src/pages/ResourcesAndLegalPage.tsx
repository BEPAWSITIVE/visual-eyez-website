import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Phone,
  ShieldCheck,
  Video,
  X,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  PageRoute,
  PRIMARY_PHONE,
  TELEHEALTH_CITIES,
  TESTIMONIALS,
} from '../data/visualEyezData';
import { FAQ_SECTIONS } from '../data/visualEyezContent';
import { CallMeBar } from '../components/HomeInteractiveTools';
import { ShimmerButton, SmoothAccordion } from '../components/ui/kokonut/MotionPrimitives';

interface ResourcesAndLegalPageProps {
  route:
    | '/faq'
    | '/testimonials'
    | '/telehealth'
    | '/privacy'
    | '/terms'
    | '/medicaldisclaimer';
  onNavigate: (route: PageRoute) => void;
  onOpenCallback: (ctx: string) => void;
}

const TELEHEALTH_CONDITIONS = [
  {
    id: 'ci',
    label: 'Reading Fatigue & Convergence Insufficiency',
    detail: 'Ideal for guided home vergence exercises with bi-weekly video tracking once baseline tests are completed.',
  },
  {
    id: 'amblyopia',
    label: 'Amblyopia (Lazy Eye) Follow-Up',
    detail: 'Digital dichoptic protocols & parent-monitored drills paired with periodic in-clinic re-evaluations.',
  },
  {
    id: 'neuro',
    label: 'Post-Stroke / Concussion Visual Pacing',
    detail: 'Initial neuro-screening & caregiver ergonomic setup before scheduling an in-person yoked prism assessment.',
  },
  {
    id: 'myopia',
    label: 'Pediatric Myopia Hygiene & Rx Review',
    detail: 'Review recent refraction records and assess suitability before travelling to Noida or New Delhi for Ortho-K.',
  },
];

export function ResourcesAndLegalPage({
  route,
  onNavigate,
  onOpenCallback,
}: ResourcesAndLegalPageProps) {
  const [reviewFilter, setReviewFilter] = useState<'all' | 'vision-therapy' | 'neuro-rehab' | 'low-vision' | 'myopia-lenses'>('all');
  const [teleNoticeOpen, setTeleNoticeOpen] = useState(route === '/telehealth');
  const [teleCondId, setTeleCondId] = useState('ci');

  /* ---------------- FAQ PAGE (/faq) ---------------- */
  if (route === '/faq') {
    return (
      <div>
        <section className="bg-ve-navy text-white border-b border-slate-800">
          <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12 space-y-5">
            <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
              Clinical Answers · 8 Topic Categories
            </p>
            <h1 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight">
              Vision Therapy, Low Vision &amp; Myopia FAQs
            </h1>
            <div className="flex flex-wrap gap-2 pt-1">
              {FAQ_SECTIONS.map((sec) => (
                <a
                  key={sec.id}
                  href={`#faq-${sec.id}`}
                  className="rounded-full bg-slate-800 border border-slate-700 px-3.5 py-1.5 text-xs font-semibold text-slate-200 hover:bg-ve-blue-dark hover:text-white transition-colors"
                >
                  {sec.label}
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 bg-ve-surface">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
            {FAQ_SECTIONS.map((sec) => (
              <div key={sec.id} id={`faq-${sec.id}`} className="space-y-3 scroll-mt-28">
                <h2 className="font-editorial text-2xl font-bold text-ve-ink">{sec.label}</h2>
                <SmoothAccordion
                  items={sec.items.map((item) => ({
                    id: item.id,
                    title: item.question,
                    content: item.answer,
                  }))}
                />
              </div>
            ))}

            <CallMeBar
              contextLabel="FAQ Clinical Question"
              whatsappText="Hello Visual Eyez India, I have a question about an evaluation or vision therapy program."
              onOpenCallback={onOpenCallback}
              onBookAppointment={() => onNavigate('/appointment')}
            />
          </div>
        </section>
      </div>
    );
  }

  /* ---------------- TESTIMONIALS PAGE (/testimonials) ---------------- */
  if (route === '/testimonials') {
    const visibleReviews =
      reviewFilter === 'all'
        ? TESTIMONIALS
        : TESTIMONIALS.filter((t) => t.category === reviewFilter);

    return (
      <div>
        <section className="bg-ve-navy text-white border-b border-slate-800">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12 space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-ve-orange">
              4.9–5.0 ★ Google Patient Rating
            </p>
            <h1 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight">
              Verified Patient &amp; Parent Stories
            </h1>
            <div className="flex flex-wrap gap-2 pt-2">
              {[
                { id: 'all', label: 'All Stories' },
                { id: 'vision-therapy', label: 'Vision Therapy & Amblyopia' },
                { id: 'neuro-rehab', label: 'Neuro-Rehab' },
                { id: 'low-vision', label: 'Low Vision' },
                { id: 'myopia-lenses', label: 'Ortho-K & Scleral' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setReviewFilter(tab.id as typeof reviewFilter)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer ${
                    reviewFilter === tab.id
                      ? 'bg-ve-blue text-white'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 bg-ve-surface">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {visibleReviews.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-ve-border bg-white p-6 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-ve-blue-dark">{item.program}</span>
                      <span className="text-ve-orange">{item.rating}</span>
                    </div>
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      “{item.quote}”
                    </p>
                    <div className="grid grid-cols-2 gap-3 border-t border-ve-border pt-3 text-xs">
                      <div>
                        <p className="font-semibold text-slate-500">Before Visual Eyez</p>
                        <p className="text-ve-ink-muted">{item.before}</p>
                      </div>
                      <div>
                        <p className="font-semibold text-ve-green">Clinical Outcome</p>
                        <p className="text-ve-ink font-medium">{item.outcome}</p>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 border-t border-ve-border pt-2.5">
                    <strong className="text-ve-ink">{item.patientName}</strong> · {item.location}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  /* ---------------- TELEHEALTH PAGE (/telehealth) ---------------- */
  if (route === '/telehealth') {
    const activeTeleCond =
      TELEHEALTH_CONDITIONS.find((c) => c.id === teleCondId) ?? TELEHEALTH_CONDITIONS[0];

    return (
      <div>
        {teleNoticeOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Telehealth consultation area notice"
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
          >
            <div className="w-full max-w-md rounded-2xl border border-ve-border bg-white p-6 space-y-4 shadow-2xl">
              <div className="flex items-start justify-between gap-3">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-ve-blue-dark">
                  <Video className="h-4 w-4" />
                  <span>Pan-India &amp; Global Telehealth</span>
                </div>
                <button
                  type="button"
                  aria-label="Dismiss notice"
                  onClick={() => setTeleNoticeOpen(false)}
                  className="rounded p-1 text-slate-500 hover:bg-ve-surface cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <h2 className="font-display text-xl font-bold text-ve-ink">
                Online &amp; Hybrid Vision Therapy Guidance
              </h2>
              <p className="text-sm text-ve-ink-muted leading-relaxed">
                Our physical clinics are in <strong>Noida, Lajpat Nagar (New Delhi), Jamshedpur, and Patna</strong>. For families in Mumbai, Bangalore, Hyderabad, Pune, Kolkata, and overseas, we offer online consultations and structured home-therapy supervision.
              </p>
              <ShimmerButton
                variant="secondary"
                onClick={() => setTeleNoticeOpen(false)}
                className="w-full rounded-full"
              >
                Understood, Continue
              </ShimmerButton>
            </div>
          </div>
        )}

        <div className="bg-ve-blue-soft border-b border-ve-border px-4 py-2.5 text-center text-xs font-semibold text-ve-blue-dark">
          Online Telehealth Consultations Available Across India &amp; NRI Families · Physical Clinics in Noida, New Delhi, Jamshedpur &amp; Patna
        </div>

        <section className="bg-ve-navy text-white border-b border-slate-800">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14 space-y-5">
            <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
              Online Vision Care · Hindi &amp; English Support
            </p>
            <h1 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight">
              Telehealth Vision Therapy &amp; Outstation Care
            </h1>
            <p className="text-base text-slate-300 max-w-3xl leading-relaxed">
              Start with a video consultation to review your child’s symptoms or prescription, plan a focused visit to Noida or New Delhi if custom optics are required, and continue guided home sessions from any city.
            </p>
            <div className="flex flex-wrap gap-3">
              <ShimmerButton variant="secondary" onClick={() => onNavigate('/appointment')} className="rounded-full">
                <span>Book Online Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </ShimmerButton>
              <a
                href={buildWhatsAppUrl('नमस्ते Visual Eyez India, मुझे ऑनलाइन विज़न थेरेपी कंसल्टेशन की जानकारी चाहिए।')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-ve-green px-5 py-2.5 text-xs sm:text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                <span>हिंदी में WhatsApp करें</span>
              </a>
              <a
                href={`tel:${PRIMARY_PHONE.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-600 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white"
              >
                <Phone className="h-4 w-4 text-ve-orange" />
                <span>{PRIMARY_PHONE}</span>
              </a>
            </div>
          </div>
        </section>

        <section className="py-12 bg-ve-surface">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="rounded-2xl border border-ve-border bg-white p-6 sm:p-8 space-y-5">
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-ve-ink">
                Conditions Supported via Telehealth &amp; Hybrid Plans
              </h2>
              <div className="flex flex-wrap gap-2">
                {TELEHEALTH_CONDITIONS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setTeleCondId(c.id)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold border cursor-pointer ${
                      teleCondId === c.id
                        ? 'border-ve-blue bg-ve-blue-dark text-white'
                        : 'border-ve-border bg-ve-surface text-ve-ink'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
              <div className="rounded-xl bg-ve-blue-soft/60 border border-ve-border p-4 text-sm text-ve-ink">
                <p className="font-bold">{activeTeleCond.label}</p>
                <p className="text-ve-ink-muted mt-1">{activeTeleCond.detail}</p>
              </div>
            </div>

            <div className="rounded-2xl border border-ve-border bg-white p-6 space-y-3">
              <h3 className="font-display text-lg font-bold text-ve-ink">
                Cities &amp; Regions Served Online
              </h3>
              <div className="flex flex-wrap gap-2">
                {TELEHEALTH_CITIES.map((city) => (
                  <span
                    key={city}
                    className="inline-flex items-center gap-1.5 rounded-full border border-ve-border bg-ve-surface px-3.5 py-1.5 text-xs font-semibold text-ve-ink"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-ve-green" />
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  /* ---------------- LEGAL PAGES (/privacy, /terms, /medicaldisclaimer) ---------------- */
  const legalMeta =
    route === '/privacy'
      ? {
          badge: 'DPDP Act 2023 Aligned',
          title: 'Privacy Policy — Visual Eyez India',
          sections: [
            {
              h: '1. Information We Collect',
              p: 'When you submit an appointment request, callback number, or self-assessment questionnaire, we collect only the contact and symptom details you provide so our clinical care team can respond and prepare your consultation.',
            },
            {
              h: '2. Clinical Confidentiality',
              p: 'All patient vision history, prescriptions, and evaluation records are handled under strict clinical confidentiality across our Noida, Lajpat Nagar New Delhi, Jamshedpur, and Patna centres.',
            },
            {
              h: '3. Local Browser Storage',
              p: 'Essential browser preferences (such as Easy Reading "Aa" mode and cookie notice acknowledgment) are stored locally on your device and are not sold or shared with third-party advertisers.',
            },
          ],
        }
      : route === '/terms'
      ? {
          badge: 'Patient Care Guidelines',
          title: 'Terms of Use — Visual Eyez India',
          sections: [
            {
              h: '1. Educational & Screening Tools',
              p: 'Interactive tools on this website—including the Reading Simulator, Symptom Screener, Eye Power Explainer, and Myopia Simulator—are educational guides and do not replace an in-person clinical examination.',
            },
            {
              h: '2. Appointments & Scheduling',
              p: 'Appointment requests submitted online are confirmed by our patient coordinator via phone or WhatsApp during clinic hours (Monday to Saturday, 9:30 AM – 7:00 PM).',
            },
          ],
        }
      : {
          badge: 'Clinical Notice',
          title: 'Medical Disclaimer — Visual Eyez India',
          sections: [
            {
              h: '1. Not a Medical Diagnosis or Emergency Service',
              p: 'Content, questionnaires, and vision simulations on Visual Eyez India are provided for patient education. They do not constitute a medical diagnosis or treatment prescription.',
            },
            {
              h: '2. Emergency Eye or Neurological Symptoms',
              p: 'If you experience sudden vision loss, sudden double vision, flashes/floaters, acute eye pain, or signs of stroke, seek immediate emergency hospital or ophthalmological care.',
            },
          ],
        };

  return (
    <div>
      <section className="bg-ve-navy text-white border-b border-slate-800">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/15 border border-sky-400/30 px-3 py-1 text-xs font-bold text-sky-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            {legalMeta.badge}
          </span>
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight">
            {legalMeta.title}
          </h1>
        </div>
      </section>

      <section className="py-12 bg-ve-surface">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-5">
          {legalMeta.sections.map((sec) => (
            <div key={sec.h} className="rounded-xl border border-ve-border bg-white p-6 space-y-2">
              <h2 className="font-display text-lg font-bold text-ve-ink">{sec.h}</h2>
              <p className="text-sm text-ve-ink-muted leading-relaxed">{sec.p}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
