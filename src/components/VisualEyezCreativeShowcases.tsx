import React, { ReactNode, useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Hand } from 'lucide-react';
import {
  CLINIC_LOCATIONS,
  DR_RAJEEV_CREDENTIALS,
  PageRoute,
  PRIMARY_PHONE,
} from '../data/visualEyezData';
import CardStack, { DeckCard } from './ui/kokonut/CardStack';
import PageFlip from './ui/kokonut/PageFlip';
import { ShimmerButton } from './ui/kokonut/MotionPrimitives';

/* ================================================================== */
/* 1. VISUAL EYEZ PROGRAM THROW DECK (Kokonut CardStack)              */
/* ================================================================== */

function DeckArtFrame({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 size-full"
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 320 320"
    >
      <rect width="320" height="320" fill={dark ? '#0b2545' : '#f3f8fe'} />
      {children}
    </svg>
  );
}

const PROGRAM_DECK_CARDS: (DeckCard & { route: PageRoute; highlights: string[] })[] = [
  {
    id: 'vision-therapy',
    route: '/treatments/amblyopia',
    title: 'Vision Therapy & Lazy Eye',
    subtitle: 'Non-surgical binocular training',
    badge: '12–24 Wks',
    description:
      'Individualized dichoptic VR, synoptophore fusion, and eye-tracking rehabilitation for pediatric and adult amblyopia—moving beyond passive patching alone.',
    specs: [
      { label: 'Ages', value: 'Kids & Adults' },
      { label: 'Method', value: 'Dichoptic VR' },
      { label: 'Format', value: 'Clinic + Home' },
    ],
    highlights: [
      'Trains both eyes together for 3D stereo depth perception',
      'Addresses reading skips, eye turn & tracking fatigue',
      'Effective across childhood, teens & adult neuroplasticity',
    ],
    art: (
      <DeckArtFrame>
        <circle cx="128" cy="160" r="66" fill="#0095d9" fillOpacity="0.18" stroke="#0095d9" strokeWidth="3" />
        <circle cx="192" cy="160" r="66" fill="#dc1e83" fillOpacity="0.14" stroke="#0b2545" strokeWidth="3" />
        <circle cx="160" cy="160" r="22" fill="#0b2545" />
        <circle cx="166" cy="154" r="6" fill="#ffffff" />
      </DeckArtFrame>
    ),
  },
  {
    id: 'neuro-rehab',
    route: '/treatments/neuro-rehab',
    title: 'Neuro-Optometric Rehab',
    subtitle: 'Post-stroke, concussion & TBI',
    badge: '8–20 Wks',
    description:
      'Restores visual-vestibular stability, spatial midline alignment, and reading endurance after stroke, head trauma, or neurological events.',
    specs: [
      { label: 'Assessment', value: '60–90 Min' },
      { label: 'Optics', value: 'Yoked Prisms' },
      { label: 'Support', value: 'Syntonics' },
    ],
    highlights: [
      'Treats double vision (diplopia) & tilted visual horizon',
      'Yoked prism lenses calibrate balance & walking posture',
      'Syntonics phototherapy eases light & screen sensitivity',
    ],
    art: (
      <DeckArtFrame dark>
        {[48, 84, 120].map((r) => (
          <circle key={r} cx="160" cy="160" r={r} fill="none" stroke="#3898ec" strokeOpacity="0.35" strokeWidth="2" />
        ))}
        <path d="M40 160 Q110 95 160 160 T280 160" fill="none" stroke="#0095d9" strokeWidth="4" />
        <circle cx="160" cy="160" r="10" fill="#f48221" />
      </DeckArtFrame>
    ),
  },
  {
    id: 'low-vision',
    route: '/treatments/low-vision',
    title: 'Low Vision Care',
    subtitle: 'LVPEI-trained assistive optics',
    badge: 'FLVPEI',
    description:
      'Custom bioptic telescopes, high-powered microscopic spectacles, spectral glare filters, and electronic magnifiers for macular, retinal & genetic vision loss.',
    specs: [
      { label: 'Lead', value: 'LVPEI Fellow' },
      { label: 'Devices', value: 'Telescopes' },
      { label: 'Goal', value: 'Independence' },
    ],
    highlights: [
      'Bioptic telescopes for classroom boards, TV & faces',
      'Illuminated magnifiers & microscopic reading glasses',
      'Custom spectral tints for outdoor glare & contrast boost',
    ],
    art: (
      <DeckArtFrame>
        <polygon points="75,210 245,95 245,225" fill="#0095d9" fillOpacity="0.16" />
        <rect x="65" y="135" width="76" height="50" rx="14" fill="#0b2545" />
        <circle cx="195" cy="160" r="48" fill="#ffffff" stroke="#0095d9" strokeWidth="4" />
        <circle cx="195" cy="160" r="18" fill="#0095d9" fillOpacity="0.25" />
      </DeckArtFrame>
    ),
  },
  {
    id: 'myopia-orthok',
    route: '/treatments/myopia-management',
    title: 'Myopia & Ortho-K',
    subtitle: 'Overnight sight · Slow power jump',
    badge: 'Night Lens',
    description:
      'Corneal topography-guided overnight Orthokeratology (Ortho-K) lenses and dual-focus optics that give glasses-free daytime clarity while slowing myopia.',
    specs: [
      { label: 'Wear', value: 'Overnight' },
      { label: 'Daytime', value: 'Glasses-Free' },
      { label: 'Review', value: '3–6 Months' },
    ],
    highlights: [
      'Clinically proven to curb rising childhood minus power',
      'Topography-mapped breathable lenses worn while sleeping',
      'Ideal for active students & junior competitive athletes',
    ],
    art: (
      <DeckArtFrame>
        {[28, 52, 76, 100, 124].map((r, i) => (
          <circle
            key={r}
            cx="160"
            cy="160"
            r={r}
            fill="none"
            stroke={i < 2 ? '#0095d9' : i < 4 ? '#12a150' : '#0b2545'}
            strokeWidth="3"
            strokeOpacity={0.8 - i * 0.1}
          />
        ))}
        <circle cx="160" cy="160" r="10" fill="#0b2545" />
      </DeckArtFrame>
    ),
  },
  {
    id: 'scleral-lenses',
    route: '/treatments/scleral-lenses',
    title: 'Custom Scleral Lenses',
    subtitle: 'Keratoconus & irregular corneas',
    badge: 'Topography',
    description:
      'Vaulted large-diameter breathable scleral lenses holding a soothing saline cushion over keratoconus cones, post-graft corneas, or severe dry eye.',
    specs: [
      { label: 'Fit', value: 'Custom Vault' },
      { label: 'Comfort', value: 'Saline Cushion' },
      { label: 'Optics', value: 'Glare-Free' },
    ],
    highlights: [
      'Eliminates night halos & ghosting where glasses fail',
      'Rests gently on white sclera—zero cone pressure',
      'All-day hydration reservoir for severe dry eyes',
    ],
    art: (
      <DeckArtFrame dark>
        <path d="M55 190 Q160 80 265 190" fill="none" stroke="#3898ec" strokeWidth="6" strokeLinecap="round" />
        <path d="M85 195 Q160 125 235 195" fill="#0095d9" fillOpacity="0.22" stroke="#ffffff" strokeWidth="2" strokeDasharray="5 4" />
        <line x1="45" y1="205" x2="275" y2="205" stroke="#94a3b8" strokeWidth="2" />
      </DeckArtFrame>
    ),
  },
  {
    id: 'sports-vision',
    route: '/treatments/sports-vision',
    title: 'Sports Vision Training',
    subtitle: 'Dynamic tracking & reaction time',
    badge: '8–12 Wks',
    description:
      'Elevates dynamic visual acuity, depth timing, peripheral field awareness, and eye-hand reaction speed for cricket, badminton, tennis & shooting.',
    specs: [
      { label: 'Cycle', value: '8–12 Wks' },
      { label: 'Focus', value: 'Hand-Eye ms' },
      { label: 'Optics', value: 'Ortho-K Ready' },
    ],
    highlights: [
      'High-speed saccadic & peripheral target drills',
      'Improves ball-trajectory & bounce timing under lights',
      'Pairs with overnight Ortho-K for match freedom',
    ],
    art: (
      <DeckArtFrame>
        <circle cx="160" cy="160" r="88" fill="none" stroke="#0b2545" strokeWidth="2.5" strokeDasharray="8 6" />
        <circle cx="160" cy="160" r="46" fill="#0095d9" fillOpacity="0.16" stroke="#0095d9" strokeWidth="3" />
        <line x1="160" y1="52" x2="160" y2="268" stroke="#0b2545" strokeWidth="2" />
        <line x1="52" y1="160" x2="268" y2="160" stroke="#0b2545" strokeWidth="2" />
        <circle cx="160" cy="160" r="10" fill="#f48221" />
      </DeckArtFrame>
    ),
  },
];

export function VisualEyezProgramDeck({
  onNavigate,
  onBookProgram,
}: {
  onNavigate: (route: PageRoute) => void;
  onBookProgram: (title: string) => void;
}) {
  const [activeCard, setActiveCard] = useState(PROGRAM_DECK_CARDS[0]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Left: Dynamic Clinical Details Synced With Active Top Card */}
      <div className="lg:col-span-6 space-y-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-ve-border bg-white px-3.5 py-1.5 text-xs font-bold text-ve-blue-dark">
          <Hand className="h-3.5 w-3.5 text-ve-orange" />
          <span>Drag, Flick or Tap a Card to Inspect</span>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-ve-blue-dark">
            Interactive Program Deck · {activeCard.badge}
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-ve-navy tracking-tight">
            {activeCard.title}
          </h2>
          <p className="text-sm sm:text-base text-ve-ink-muted leading-relaxed">
            {activeCard.description}
          </p>
        </div>

        <ul className="space-y-2.5 border-y border-ve-border py-4">
          {activeCard.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2.5 text-sm text-ve-ink">
              <CheckCircle2 className="h-4 w-4 text-ve-green mt-0.5 shrink-0" />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-3">
          <ShimmerButton
            variant="primary"
            onClick={() => onNavigate(activeCard.route)}
            className="rounded-full px-6 py-3"
          >
            <span>Open {activeCard.title}</span>
            <ArrowRight className="h-4 w-4" />
          </ShimmerButton>
          <button
            type="button"
            onClick={() => onBookProgram(activeCard.title)}
            className="rounded-full border border-ve-border bg-white px-5 py-3 text-xs sm:text-sm font-semibold text-ve-navy hover:bg-ve-blue-soft cursor-pointer"
          >
            Book Evaluation
          </button>
        </div>
      </div>

      {/* Right: Kokonut UI Physics Throw Deck */}
      <div className="lg:col-span-6">
        <CardStack
          accent="#0095d9"
          actionLabel="Open Program Hub →"
          cards={PROGRAM_DECK_CARDS}
          onAction={(card) => {
            const match = PROGRAM_DECK_CARDS.find((c) => c.id === card.id);
            if (match) onNavigate(match.route);
          }}
          onChange={(card) => {
            const match = PROGRAM_DECK_CARDS.find((c) => c.id === card.id);
            if (match) setActiveCard(match);
          }}
        />
      </div>
    </div>
  );
}

/* ================================================================== */
/* 2. VISUAL EYEZ ILLUSTRATED GUIDEBOOK (Kokonut PageFlip)            */
/* ================================================================== */

function BookletPage({
  eyebrow,
  title,
  body,
  bullets,
  pageNumber,
}: {
  eyebrow: string;
  title: string;
  body: string;
  bullets: string[];
  pageNumber: number;
}) {
  return (
    <div className="flex size-full flex-col px-[8cqw] pt-[9cqw] pb-[6cqw]">
      <p className="text-[3cqw] font-bold uppercase tracking-[0.18em] text-ve-blue-dark">
        {eyebrow}
      </p>
      <h3 className="mt-[1.8cqw] font-display font-extrabold text-[5.4cqw] leading-tight text-ve-navy">
        {title}
      </h3>
      <div className="mt-[2.5cqw] h-[2px] w-[12cqw] bg-ve-blue" />
      <p className="mt-[3.5cqw] text-[3.5cqw] text-ve-ink-muted leading-relaxed">
        {body}
      </p>
      <ul className="mt-[4cqw] space-y-[2.2cqw]">
        {bullets.map((b) => (
          <li key={b} className="flex items-start gap-[2cqw] text-[3.3cqw] text-ve-navy leading-snug">
            <span className="font-bold text-ve-green">✓</span>
            <span>{b}</span>
          </li>
        ))}
      </ul>
      <p className="mt-auto text-center text-[2.8cqw] font-semibold text-slate-400 tabular-nums">
        {pageNumber}
      </p>
    </div>
  );
}

const GUIDEBOOK_PAGES: ReactNode[] = [
  // Page 1: Cover
  <div
    key="cover"
    className="flex size-full flex-col items-center justify-center bg-ve-navy px-[9cqw] text-center text-white"
  >
    <svg aria-hidden="true" className="w-[24cqw]" viewBox="0 0 120 72" fill="none">
      <path d="M12 36 Q60 6 108 36 Q60 66 12 36 Z" fill="#143661" stroke="#0095d9" strokeWidth="3.5" />
      <circle cx="60" cy="36" r="15" fill="#0095d9" fillOpacity="0.3" stroke="#3898ec" strokeWidth="2.5" />
      <circle cx="60" cy="36" r="6.5" fill="#ffffff" />
    </svg>
    <p className="mt-[6cqw] font-display font-extrabold text-[7cqw] leading-tight tracking-tight">
      Visual Eyez India
    </p>
    <p className="mt-[2.5cqw] text-[3.2cqw] uppercase tracking-[0.25em] text-sky-300">
      Patient Vision Guidebook
    </p>
    <p className="mt-[4cqw] text-[3.3cqw] text-slate-300 max-w-[65cqw] leading-relaxed">
      Beyond 6/6: How Vision Therapy, Neuro-Optometry &amp; Low Vision Care Work
    </p>
    <p className="absolute bottom-[7cqw] text-[2.9cqw] text-sky-300 font-semibold">
      Hover or drag corner to turn →
    </p>
  </div>,

  // Page 2: Philosophy
  <div key="welcome" className="flex size-full flex-col px-[8cqw] pt-[9cqw] pb-[6cqw]">
    <p className="text-[3cqw] font-bold uppercase tracking-[0.18em] text-ve-blue-dark">
      01 · Our Philosophy
    </p>
    <h3 className="mt-[1.8cqw] font-display font-extrabold text-[5.4cqw] leading-tight text-ve-navy">
      Why 6/6 Clarity Is Half the Story
    </h3>
    <div className="mt-[2.5cqw] h-[2px] w-[12cqw] bg-ve-blue" />
    <p className="mt-[3.5cqw] text-[3.5cqw] text-ve-ink-muted leading-relaxed">
      Founded by {DR_RAJEEV_CREDENTIALS.name} ({DR_RAJEEV_CREDENTIALS.credentials}), Visual Eyez evaluates how both eyes align, focus, and team with the brain—beyond static wall charts.
    </p>
    <dl className="mt-[5cqw] grid grid-cols-[auto_1fr] gap-x-[4cqw] gap-y-[2cqw] text-[3.2cqw]">
      <dt className="font-bold text-ve-blue-dark">Experience</dt>
      <dd>25+ Years (Since 1998)</dd>
      <dt className="font-bold text-ve-blue-dark">Centres</dt>
      <dd>{CLINIC_LOCATIONS.map((c) => c.shortCity).join(' · ')}</dd>
      <dt className="font-bold text-ve-blue-dark">Hours</dt>
      <dd>Mon–Sat · 9:30 AM – 7:00 PM</dd>
    </dl>
    <p className="mt-auto text-center text-[2.8cqw] font-semibold text-slate-400">1</p>
  </div>,

  // Page 3: Stage 1 & 2
  <BookletPage
    key="eval"
    eyebrow="02 · Diagnostic Baseline"
    title="60–90 Min Functional Exam"
    body="Before prescribing therapy, we quantify eye teaming, focusing stamina, and tracking accuracy."
    bullets={[
      'Worth 4-Dot sensory fusion & 3D stereoacuity',
      'Near Point of Convergence (NPC) & vergence ranges',
      'Saccadic & smooth pursuit reading tracking',
      'Plain-language written roadmap on Day 1',
    ]}
    pageNumber={2}
  />,

  // Page 4: Stage 3 & 4
  <BookletPage
    key="plan"
    eyebrow="03 · Tailored Therapy"
    title="In-Clinic + Home & SMART Goals"
    body="Every program combines supervised clinical sessions with structured 15-minute home reinforcement."
    bullets={[
      'VR dichoptic & synoptophore binocular training',
      'Yoked prism trials & syntonics phototherapy',
      'Pan-India & NRI Telehealth video follow-ups',
      'Objective re-evaluation every 4–6 weeks',
    ]}
    pageNumber={3}
  />,

  // Page 5: Children & Lazy Eye
  <BookletPage
    key="kids"
    eyebrow="04 · Children & Adults"
    title="Lazy Eye, Squint & Reading"
    body="Skipping lines, homework headaches, or an eye turning when tired respond well to non-surgical therapy."
    bullets={[
      'Moves beyond passive eye patching alone',
      'Adult amblyopia improves via neuroplasticity',
      'Strengthens convergence & eye-hand speed',
    ]}
    pageNumber={4}
  />,

  // Page 6: Myopia & Scleral
  <BookletPage
    key="myopia"
    eyebrow="05 · Specialty Optics"
    title="Ortho-K & Scleral Lenses"
    body="Custom corneal topography lets us reshape or vault irregular corneas safely without surgery."
    bullets={[
      'Overnight Ortho-K slows childhood myopia jumps',
      'Glasses-free daytime clarity for school & sports',
      'Custom vaulted scleral lenses for keratoconus',
    ]}
    pageNumber={5}
  />,

  // Page 7: Neuro & Low Vision
  <BookletPage
    key="neuro"
    eyebrow="06 · Neuro & Low Vision"
    title="Stroke Rehab & LVPEI Optics"
    body="When hospitals say 'nothing more can be done,' functional optics and neuro-rehab restore independence."
    bullets={[
      'Post-stroke visual midline & dizziness care',
      'Bioptic telescopes & microscopic reading glasses',
      'Spectral glare tints for retinal & macular loss',
    ]}
    pageNumber={6}
  />,

  // Page 8: Back Cover
  <div
    key="back"
    className="flex size-full flex-col items-center justify-center bg-ve-navy px-[9cqw] text-center text-white"
  >
    <p className="text-[3cqw] font-bold uppercase tracking-[0.22em] text-sky-300">
      Visual Eyez India
    </p>
    <p className="mt-[3cqw] font-display font-bold text-[5.2cqw] leading-snug">
      Where Better Vision Begins.
    </p>
    <p className="mt-[4cqw] text-[3.3cqw] text-slate-300 leading-relaxed">
      Noida (Sector 20) · Lajpat Nagar New Delhi
      <br />
      Jamshedpur · Patna · Online Telehealth
    </p>
    <p className="mt-[4cqw] rounded-full bg-ve-blue px-[4.5cqw] py-[1.8cqw] text-[3.2cqw] font-bold text-white tabular-nums">
      Helpline: {PRIMARY_PHONE}
    </p>
  </div>,
];

export function VisualEyezGuideBooklet({
  onNavigate,
}: {
  onNavigate: (route: PageRoute) => void;
}) {
  return (
    <div className="rounded-3xl border border-ve-border bg-white p-6 sm:p-10 ve-card-shadow space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-ve-border pb-5">
        <div className="space-y-1.5 max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ve-blue-dark">
            <BookOpen className="h-3.5 w-3.5" />
            <span>Interactive Patient Booklet · Drag Any Page Corner</span>
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ve-navy">
            The Visual Eyez Illustrated Eye-Care Guidebook
          </h2>
          <p className="text-xs sm:text-sm text-ve-ink-muted">
            Hover near a page corner to lift it, drag across the spine to turn, or use the arrows below to flip through all 8 clinical pages.
          </p>
        </div>

        <ShimmerButton
          variant="primary"
          onClick={() => onNavigate('/appointment')}
          className="rounded-full shrink-0"
        >
          <span>Book 60–90 Min Evaluation</span>
          <ArrowRight className="h-4 w-4" />
        </ShimmerButton>
      </div>

      <div className="flex justify-center py-2">
        <PageFlip pages={GUIDEBOOK_PAGES} />
      </div>
    </div>
  );
}
