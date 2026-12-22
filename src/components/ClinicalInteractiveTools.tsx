import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Eye,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { buildWhatsAppUrl, PageRoute } from '../data/visualEyezData';
import { CallMeBar } from './HomeInteractiveTools';
import { ShimmerButton } from './ui/kokonut/MotionPrimitives';

/* ================================================================== */
/* A. AMBLYOPIA (LAZY EYE) HUB INTERACTIVE TOOLS                      */
/* ================================================================== */

const LZE_AGE_PRESETS = [
  { label: 'Under 3', age: 2, stage: 'Early Sensory Detection', plasticity: 95, note: 'Highest neural plasticity. Even pre-verbal infants can be screened objectively via retinoscopy and cover tests; accurate glasses alone often jump-start visual symmetry.' },
  { label: '3 to 7', age: 5, stage: 'Peak Binocular Plasticity', plasticity: 92, note: 'Golden window for combined glasses + dichoptic VR & binocular vision therapy. Rapid gains in acuity and 3D stereoacuity.' },
  { label: '8 to 12', age: 10, stage: 'Active School-Age Window', plasticity: 80, note: 'Highly responsive to structured in-clinic dichoptic & anti-suppression games—even when earlier patching plateaued.' },
  { label: '13 to 17', age: 15, stage: 'Teen Neuroplasticity', plasticity: 68, note: 'Not "too late." Teenagers respond strongly to binocular contrast-balanced training that avoids daytime social patching.' },
  { label: 'Adult', age: 28, stage: 'Adult Neuro-Optometric Plasticity', plasticity: 55, note: 'Adult visual cortex retains plasticity. Visual Eyez combines dichoptic stimulation, prisms, and perceptual training to lift contrast, comfort, and fusion.' },
];

export function AmblyopiaInteractiveTools({
  onOpenCallback,
  onNavigate,
}: {
  onOpenCallback: (ctx: string) => void;
  onNavigate: (route: PageRoute) => void;
}) {
  // 1. Treatment Matcher state
  const [lzeAge, setLzeAge] = useState<'under7' | '7to12' | '13to17' | 'adult'>('7to12');
  const [eyeTurn, setEyeTurn] = useState<'no' | 'sometimes' | 'constant'>('no');
  const [priorTx, setPriorTx] = useState<'none' | 'glasses' | 'patching'>('glasses');
  const [severity, setSeverity] = useState<'mild' | 'moderate' | 'severe'>('moderate');

  // 2. Acuity Simulator state
  const [acuityIdx, setAcuityIdx] = useState(2); // 0..4 => 6/9 to 6/60
  const [viewMode, setViewMode] = useState<'each' | 'both' | 'patch'>('each');

  // 3. Age Plasticity Slider state
  const [stageIdx, setStageIdx] = useState(1);

  const ACUITY_LEVELS = [
    { snellen: '6/9', blurPx: 0.9, label: 'Mild asymmetry' },
    { snellen: '6/12', blurPx: 1.6, label: 'Mild–Moderate' },
    { snellen: '6/18', blurPx: 2.5, label: 'Moderate amblyopia' },
    { snellen: '6/36', blurPx: 4.0, label: 'Significant blur' },
    { snellen: '6/60', blurPx: 5.8, label: 'Deep suppression' },
  ];

  const matchedOptions = useMemo(() => {
    const items = [
      {
        name: 'Dichoptic VR & Binocular Vision Therapy',
        fit: lzeAge === 'adult' && severity === 'severe' ? 'Possible' : 'Good fit',
        detail: 'Trains both eyes simultaneously using balanced contrast tasks to eliminate suppression and build 3D depth.',
      },
      {
        name: 'Precision Optical Correction (Glasses / Specialty Contacts)',
        fit: priorTx === 'none' ? 'Good fit' : 'Good fit',
        detail: 'Essential foundation—sometimes high unequal power (anisometropia) requires custom contact lenses or exact Rx.',
      },
      {
        name: 'Synoptophore & Prism Fusion Protocol',
        fit: eyeTurn !== 'no' ? 'Good fit' : 'Possible',
        detail: 'Realigns sensory fusion angles when intermittent or constant squint accompanies lazy eye.',
      },
      {
        name: 'Part-Time Targeted Occlusion (Paired With Active Visual Tasks)',
        fit: lzeAge === 'under7' ? 'Good fit' : lzeAge === 'adult' ? 'Not usual' : 'Possible',
        detail: 'Short, active near-work sessions rather than passive all-day patching.',
      },
      {
        name: 'Yoked / Micro-Prism Support Lenses',
        fit: eyeTurn === 'constant' || lzeAge === 'adult' ? 'Good fit' : 'Possible',
        detail: 'Relieves visual stress and supports binocular locking during daily reading.',
      },
    ];
    const order = { 'Good fit': 0, Possible: 1, 'Not usual': 2 } as const;
    return items.sort((a, b) => order[a.fit as keyof typeof order] - order[b.fit as keyof typeof order]);
  }, [lzeAge, eyeTurn, priorTx, severity]);

  const currentAcuity = ACUITY_LEVELS[acuityIdx];
  const currentStage = LZE_AGE_PRESETS[stageIdx];

  return (
    <div className="space-y-8">
      {/* Tool 1: Treatment Matcher */}
      <div className="rounded-2xl border border-ve-border bg-white p-6 sm:p-8 space-y-6 shadow-xs">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-ve-magenta">
            Interactive Tool 1 · Treatment Matcher
          </p>
          <h3 className="font-display text-2xl font-bold text-ve-ink">
            Which Lazy Eye Treatments Fit?
          </h3>
          <p className="text-sm text-ve-ink-muted">
            Select your profile below to see how Visual Eyez prioritizes clinical options.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-2">
            <p className="text-xs font-bold text-ve-ink">1. Patient Age</p>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'under7', label: 'Under 7' },
                  { id: '7to12', label: '7–12' },
                  { id: '13to17', label: '13–17' },
                  { id: 'adult', label: 'Adult 18+' },
                ] as const
              ).map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setLzeAge(o.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
                    lzeAge === o.id
                      ? 'border-ve-blue bg-ve-blue-dark text-white'
                      : 'border-ve-border bg-ve-surface text-ve-ink'
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold text-ve-ink">2. Does an Eye Turn?</p>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'no', label: 'No turn' },
                  { id: 'sometimes', label: 'Sometimes' },
                  { id: 'constant', label: 'Constant' },
                ] as const
              ).map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setEyeTurn(o.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
                    eyeTurn === o.id
                      ? 'border-ve-blue bg-ve-blue-dark text-white'
                      : 'border-ve-border bg-ve-surface text-ve-ink'
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold text-ve-ink">3. Treatment So Far</p>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'none', label: 'None yet' },
                  { id: 'glasses', label: 'Glasses only' },
                  { id: 'patching', label: 'Tried patching' },
                ] as const
              ).map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setPriorTx(o.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
                    priorTx === o.id
                      ? 'border-ve-blue bg-ve-blue-dark text-white'
                      : 'border-ve-border bg-ve-surface text-ve-ink'
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold text-ve-ink">4. How Weak Is the Eye?</p>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'mild', label: 'Mild' },
                  { id: 'moderate', label: 'Moderate' },
                  { id: 'severe', label: 'Severe' },
                ] as const
              ).map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setSeverity(o.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
                    severity === o.id
                      ? 'border-ve-blue bg-ve-blue-dark text-white'
                      : 'border-ve-border bg-ve-surface text-ve-ink'
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {matchedOptions.map((opt) => {
            const badgeStyle =
              opt.fit === 'Good fit'
                ? 'bg-ve-green-soft text-ve-green border-ve-green/30'
                : opt.fit === 'Possible'
                ? 'bg-ve-orange-soft text-ve-orange border-ve-orange/30'
                : 'bg-slate-100 text-slate-500 border-slate-200';
            return (
              <div
                key={opt.name}
                className="rounded-xl border border-ve-border bg-ve-surface p-4 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-sm font-bold text-ve-ink">{opt.name}</p>
                  <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${badgeStyle}`}>
                    {opt.fit}
                  </span>
                </div>
                <p className="text-xs text-ve-ink-muted leading-relaxed">{opt.detail}</p>
              </div>
            );
          })}
        </div>

        <CallMeBar
          contextLabel={`Amblyopia Matcher (${lzeAge}, turn: ${eyeTurn}, prior: ${priorTx}, ${severity})`}
          whatsappText={`Hello Visual Eyez India, I used the Amblyopia Treatment Matcher (Age: ${lzeAge}, Turn: ${eyeTurn}, Prior: ${priorTx}, Severity: ${severity}) and want an evaluation.`}
          onOpenCallback={onOpenCallback}
          onBookAppointment={() => onNavigate('/appointment')}
        />
      </div>

      {/* Tool 2: What a Lazy Eye Sees Simulator */}
      <div className="rounded-2xl border border-ve-border bg-white p-6 sm:p-8 space-y-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-ve-blue-dark">
              Interactive Tool 2 · Acuity &amp; Suppression View
            </p>
            <h3 className="font-display text-2xl font-bold text-ve-ink">
              What a Lazy Eye Sees ({currentAcuity.snellen} · {currentAcuity.label})
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'each', label: 'Each eye' },
                { id: 'both', label: 'Both eyes open' },
                { id: 'patch', label: 'Patch on stronger eye' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setViewMode(btn.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border cursor-pointer ${
                  viewMode === btn.id
                    ? 'border-ve-navy bg-ve-navy text-white'
                    : 'border-ve-border bg-ve-surface text-ve-ink'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-ve-border bg-ve-surface p-5 space-y-3 text-center">
            <p className="text-xs font-bold text-ve-green">Stronger Eye (6/6)</p>
            <div className="rounded-lg bg-white border border-ve-border p-4 min-h-[110px] flex flex-col justify-center">
              {viewMode === 'patch' ? (
                <p className="text-sm font-bold text-slate-400">Covered by Eye Patch</p>
              ) : (
                <div className="font-mono font-bold text-ve-ink space-y-1">
                  <p className="text-2xl tracking-widest">E F P</p>
                  <p className="text-base tracking-widest">T O Z L P E D</p>
                </div>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-ve-border bg-ve-surface p-5 space-y-3 text-center">
            <p className="text-xs font-bold text-ve-magenta">
              {viewMode === 'both'
                ? 'Brain Suppression Active (Relies on Stronger Eye)'
                : `Weaker Eye (${currentAcuity.snellen})`}
            </p>
            <div className="rounded-lg bg-white border border-ve-border p-4 min-h-[110px] flex flex-col justify-center">
              <div
                className="font-mono font-bold text-ve-ink space-y-1 select-none transition-all duration-200"
                style={{
                  filter: `blur(${viewMode === 'both' ? currentAcuity.blurPx + 1.2 : currentAcuity.blurPx}px)`,
                  opacity: viewMode === 'both' ? 0.35 : 0.9,
                }}
              >
                <p className="text-2xl tracking-widest">E F P</p>
                <p className="text-base tracking-widest">T O Z L P E D</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-semibold text-ve-ink-muted">
            <span>Adjust weaker eye acuity line:</span>
            <span className="text-ve-blue-dark tabular-nums">{currentAcuity.snellen}</span>
          </div>
          <input
            type="range"
            min={0}
            max={ACUITY_LEVELS.length - 1}
            value={acuityIdx}
            aria-label="Adjust weaker eye Snellen acuity simulation"
            onChange={(e) => setAcuityIdx(Number(e.target.value))}
            className="w-full accent-[#0075ad] cursor-pointer"
          />
        </div>
      </div>

      {/* Tool 3: Age Plasticity Slider */}
      <div className="rounded-2xl border border-ve-border bg-ve-navy text-white p-6 sm:p-8 space-y-5">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
            Interactive Tool 3 · Age &amp; Brain Plasticity
          </p>
          <h3 className="font-display text-2xl font-bold">
            Slide to an Age — What Plasticity Looks Like
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {LZE_AGE_PRESETS.map((preset, i) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setStageIdx(i)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                stageIdx === i
                  ? 'bg-ve-blue text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <input
          type="range"
          min={0}
          max={LZE_AGE_PRESETS.length - 1}
          value={stageIdx}
          aria-label="Select age group for amblyopia plasticity"
          onChange={(e) => setStageIdx(Number(e.target.value))}
          className="w-full accent-[#0095d9] cursor-pointer"
        />

        <div className="rounded-xl bg-ve-navy-soft border border-slate-700 p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-display text-lg font-bold text-white">{currentStage.stage}</p>
            <span className="rounded-full bg-ve-green/20 border border-ve-green/40 px-3 py-0.5 text-xs font-bold text-emerald-300 tabular-nums">
              Neuroplasticity Responsiveness: {currentStage.plasticity}%
            </span>
          </div>
          <p className="text-sm text-slate-200 leading-relaxed">{currentStage.note}</p>
        </div>
      </div>
    </div>
  );
}

/* ================================================================== */
/* B. MYOPIA & ORTHO-K HUB INTERACTIVE TOOLS                          */
/* ================================================================== */

const MYOPIA_TRUTHS = [
  {
    id: 'm1',
    statement: 'Stronger single-vision glasses stop a child’s minus eye power from rising.',
    answer: false,
    explanation: 'Not true. Standard glasses clarify distance vision on the board, but do not slow eyeball elongation. Evidence-based myopia control (Ortho-K, dual-focus lenses) is needed to slow progression.',
  },
  {
    id: 'm2',
    statement: 'Spending ~90–120 minutes outdoors in natural daylight helps protect children from myopia onset.',
    answer: true,
    explanation: 'True. Natural outdoor light triggers retinal dopamine release that helps regulate healthy eye growth.',
  },
  {
    id: 'm3',
    statement: 'Overnight Orthokeratology (Ortho-K) lenses give clear daytime sight without LASIK surgery.',
    answer: true,
    explanation: 'True. Ortho-K gently reshapes the corneal surface overnight while sleeping and is completely reversible when lens wear stops.',
  },
  {
    id: 'm4',
    statement: 'Myopia is only a cosmetic spectacle issue and carries no adult eye health risk.',
    answer: false,
    explanation: 'Not true. High myopia (-6.00 D or worse) significantly raises lifetime risk of retinal detachment, myopic maculopathy, and glaucoma—which is why early control matters.',
  },
];

const MYOPIA_AGES = [
  { label: 'Baby (0–2)', note: 'High infant hyperopia or congenital high myopia is monitored carefully with cycloplegic retinoscopy.' },
  { label: 'Preschool (3–5)', note: 'Early minus power before age 6 predicts faster childhood jumps—outdoor light & early topography baseline are vital.' },
  { label: 'School (6–12)', note: 'Peak progression years. Ideal window to start Ortho-K night lenses or myopia-control spectacles.' },
  { label: 'Teen (13–17)', note: 'Exams and heavy tablet/laptop work drive late jumps; Ortho-K also frees teen athletes from glasses.' },
  { label: 'Adult (18–39)', note: 'Most prescriptions stabilize in early 20s; sudden jumps merit keratoconus or accommodative spasm checks.' },
  { label: '40 Plus', note: 'Near reading presbyopia blends with distance Rx; high myopes need periodic dilated retinal checks.' },
];

export function MyopiaInteractiveTools({
  onOpenCallback,
  onNavigate,
}: {
  onOpenCallback: (ctx: string) => void;
  onNavigate: (route: PageRoute) => void;
}) {
  // 1. Risk Meter (5 questions)
  const [riskAnswers, setRiskAnswers] = useState<Record<string, 'high' | 'low'>>({});
  const riskCount = Object.keys(riskAnswers).length;
  const highRiskScore = Object.values(riskAnswers).filter((v) => v === 'high').length;

  // 2. Family Matcher
  const [childAge, setChildAge] = useState<'under8' | '8to14' | '15plus'>('8to14');
  const [lensComfort, setLensComfort] = useState<'glasses' | 'open-lenses'>('open-lenses');
  const [priority, setPriority] = useState<'sports' | 'max-control'>('max-control');

  // 3. Age Timeline
  const [myoAgeIdx, setMyoAgeIdx] = useState(2);

  // 4. Myth Buster
  const [revealedMyths, setRevealedMyths] = useState<Record<string, boolean>>({});

  // 5. Progression Projector
  const [curAge, setCurAge] = useState(9);
  const [curPower, setCurPower] = useState(-2.5);
  const [annualJump, setAnnualJump] = useState(-0.75);

  const yearsLeft = Math.max(1, 18 - curAge);
  const projectedUncontrolled = Math.max(-12, +(curPower + annualJump * yearsLeft * 0.72).toFixed(2));
  const projectedControlled = Math.max(-10, +(curPower + annualJump * yearsLeft * 0.72 * 0.45).toFixed(2));

  const familyOptions = useMemo(() => {
    return [
      {
        name: 'Orthokeratology (Ortho-K Night Lenses)',
        fit: lensComfort === 'open-lenses' && childAge !== 'under8' ? 'Good fit' : 'Possible',
        detail: 'Worn overnight only; glasses-free daytime sports clarity plus proven axial-growth slowing.',
      },
      {
        name: 'Dual-Focus Myopia Control Spectacles',
        fit: lensComfort === 'glasses' || childAge === 'under8' ? 'Good fit' : 'Possible',
        detail: 'Safe, kid-friendly glasses using peripheral defocus optics to slow progression without contact lens handling.',
      },
      {
        name: 'Visual Hygiene & Outdoor Daylight Coaching',
        fit: 'Good fit',
        detail: '20-20-20 breaks, proper reading distance (>35 cm), and 90+ mins daily daylight.',
      },
      {
        name: 'Specialty Myopia-Control Soft Contact Lenses',
        fit: lensComfort === 'open-lenses' && priority === 'sports' ? 'Good fit' : 'Possible',
        detail: 'Daily disposable daytime myopia-control lenses for teens.',
      },
    ];
  }, [childAge, lensComfort, priority]);

  return (
    <div className="space-y-8">
      {/* 1. Risk Meter */}
      <div className="rounded-2xl border border-ve-border bg-white p-6 sm:p-8 space-y-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-ve-orange">
              Interactive Tool 1 · Myopia Risk Meter
            </p>
            <h3 className="font-display text-2xl font-bold text-ve-ink">
              How Likely Is the Power to Keep Rising?
            </h3>
          </div>
          <span className="rounded-full bg-ve-surface border border-ve-border px-3 py-1 text-xs font-bold text-ve-blue-dark tabular-nums">
            {riskCount} of 5 answered
          </span>
        </div>

        <div className="space-y-3">
          {[
            { id: 'r1', q: 'Did myopia begin before age 9?', yes: 'Yes (under 9)', no: 'No (9 or older)' },
            { id: 'r2', q: 'Do one or both parents wear minus glasses?', yes: 'Yes, 1 or 2 parents', no: 'Neither parent' },
            { id: 'r3', q: 'Did power jump by -0.50 D or more in the last year?', yes: 'Yes (-0.50D+ jump)', no: 'Stable / slower' },
            { id: 'r4', q: 'Less than 90 minutes outdoors in daylight daily?', yes: 'Mostly indoors', no: '90+ mins outdoors' },
            { id: 'r5', q: 'More than 2.5 hours/day of screens or close reading?', yes: 'Heavy near load', no: 'Balanced breaks' },
          ].map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-ve-border bg-ve-surface p-3.5"
            >
              <p className="text-sm font-medium text-ve-ink">{item.q}</p>
              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setRiskAnswers((p) => ({ ...p, [item.id]: 'high' }))}
                  className={`rounded-full px-3 py-1 text-xs font-semibold border cursor-pointer ${
                    riskAnswers[item.id] === 'high'
                      ? 'border-ve-magenta bg-ve-magenta text-white'
                      : 'border-ve-border bg-white text-ve-ink'
                  }`}
                >
                  {item.yes}
                </button>
                <button
                  type="button"
                  onClick={() => setRiskAnswers((p) => ({ ...p, [item.id]: 'low' }))}
                  className={`rounded-full px-3 py-1 text-xs font-semibold border cursor-pointer ${
                    riskAnswers[item.id] === 'low'
                      ? 'border-ve-green bg-ve-green text-white'
                      : 'border-ve-border bg-white text-ve-ink'
                  }`}
                >
                  {item.no}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-ve-border bg-ve-blue-soft/60 p-4 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-ve-ink">
              {riskCount === 0
                ? 'Answer the 5 questions above to gauge progression risk'
                : highRiskScore >= 3
                ? 'Elevated Progression Risk — Active Myopia Control Strongly Advised'
                : highRiskScore >= 1
                ? 'Moderate Risk — Corneal Topography & 6-Month Monitoring Recommended'
                : 'Lower Risk — Maintain Outdoor Light & Annual Checks'}
            </span>
            <span className="tabular-nums text-ve-blue-dark">{highRiskScore}/5 risk factors</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-white border border-ve-border">
            <div
              className="h-full rounded-full ve-logo-lining transition-all duration-300"
              style={{ width: `${Math.max(6, (highRiskScore / 5) * 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* 2. Family Options Matcher & 3. Progression Projector */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-ve-border bg-white p-6 space-y-5 shadow-xs">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-ve-blue-dark">
              Interactive Tool 2 · Family Options Matcher
            </p>
            <h3 className="font-display text-xl font-bold text-ve-ink mt-0.5">
              Which Myopia Control Fits Your Child?
            </h3>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'under8', label: 'Age < 8' },
                  { id: '8to14', label: 'Age 8–14' },
                  { id: '15plus', label: 'Age 15+' },
                ] as const
              ).map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setChildAge(o.id)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold border cursor-pointer ${
                    childAge === o.id
                      ? 'border-ve-blue bg-ve-blue-dark text-white'
                      : 'border-ve-border bg-ve-surface text-ve-ink'
                  }`}
                >
                  {o.label}
                </button>
              ))}
              {(
                [
                  { id: 'open-lenses', label: 'Open to Overnight Ortho-K' },
                  { id: 'glasses', label: 'Prefer Glasses Only' },
                ] as const
              ).map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setLensComfort(o.id)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold border cursor-pointer ${
                    lensComfort === o.id
                      ? 'border-ve-navy bg-ve-navy text-white'
                      : 'border-ve-border bg-ve-surface text-ve-ink'
                  }`}
                >
                  {o.label}
                </button>
              ))}
              {(
                [
                  { id: 'max-control', label: 'Slow Power Jump' },
                  { id: 'sports', label: 'Sports / Glasses-Free' },
                ] as const
              ).map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setPriority(o.id)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold border cursor-pointer ${
                    priority === o.id
                      ? 'border-ve-green bg-ve-green text-white'
                      : 'border-ve-border bg-ve-surface text-ve-ink'
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>

            <div className="space-y-2.5">
              {familyOptions.map((opt) => (
                <div
                  key={opt.name}
                  className="rounded-xl border border-ve-border bg-ve-surface p-3.5 space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-ve-ink">{opt.name}</p>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        opt.fit === 'Good fit'
                          ? 'bg-ve-green-soft text-ve-green'
                          : 'bg-ve-orange-soft text-ve-orange'
                      }`}
                    >
                      {opt.fit}
                    </span>
                  </div>
                  <p className="text-xs text-ve-ink-muted">{opt.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Progression Projector */}
        <div className="rounded-2xl border border-ve-border bg-ve-navy text-white p-6 space-y-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
              Interactive Tool 3 · Progression Projector
            </p>
            <h3 className="font-display text-xl font-bold mt-0.5">
              Illustrative Eye-Power Projection to Age 18
            </h3>
          </div>

          <div className="space-y-4">
            <label className="block space-y-1 text-xs">
              <div className="flex justify-between">
                <span>Child’s Current Age</span>
                <span className="font-bold text-sky-300 tabular-nums">{curAge} yrs</span>
              </div>
              <input
                type="range"
                min={5}
                max={15}
                value={curAge}
                onChange={(e) => setCurAge(Number(e.target.value))}
                className="w-full accent-[#0095d9] cursor-pointer"
              />
            </label>

            <label className="block space-y-1 text-xs">
              <div className="flex justify-between">
                <span>Current Spectacle Power</span>
                <span className="font-bold text-sky-300 tabular-nums">{curPower.toFixed(2)} D</span>
              </div>
              <input
                type="range"
                min={-5}
                max={-0.5}
                step={0.25}
                value={curPower}
                onChange={(e) => setCurPower(Number(e.target.value))}
                className="w-full accent-[#0095d9] cursor-pointer"
              />
            </label>

            <label className="block space-y-1 text-xs">
              <div className="flex justify-between">
                <span>Typical Recent Annual Change</span>
                <span className="font-bold text-ve-orange tabular-nums">{annualJump.toFixed(2)} D/yr</span>
              </div>
              <input
                type="range"
                min={-1.25}
                max={-0.25}
                step={0.25}
                value={annualJump}
                onChange={(e) => setAnnualJump(Number(e.target.value))}
                className="w-full accent-[#f48221] cursor-pointer"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <div className="rounded-xl bg-slate-900/80 border border-slate-700 p-4">
              <p className="text-[11px] text-slate-400">With Standard Glasses Alone</p>
              <p className="font-display text-2xl font-bold text-ve-magenta tabular-nums mt-1">
                {projectedUncontrolled.toFixed(2)} D
              </p>
            </div>
            <div className="rounded-xl bg-ve-green/15 border border-ve-green/40 p-4">
              <p className="text-[11px] text-emerald-200">With ~55% Myopia Control</p>
              <p className="font-display text-2xl font-bold text-emerald-300 tabular-nums mt-1">
                {projectedControlled.toFixed(2)} D
              </p>
            </div>
          </div>

          <p className="text-[11px] text-slate-400 leading-relaxed">
            Illustrative clinical estimate based on published myopia control averages (~45–55% slowing). Exact axial length &amp; corneal topography are measured in clinic.
          </p>
        </div>
      </div>

      {/* 4. Age Timeline & 5. Myth Buster */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-ve-border bg-white p-6 space-y-4 shadow-xs">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-ve-green">
              Interactive Tool 4 · Slide to an Age
            </p>
            <h3 className="font-display text-xl font-bold text-ve-ink mt-0.5">
              Myopia Care Across Life Stages
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {MYOPIA_AGES.map((stage, idx) => (
              <button
                key={stage.label}
                type="button"
                onClick={() => setMyoAgeIdx(idx)}
                className={`rounded-full px-3 py-1 text-xs font-semibold border cursor-pointer ${
                  myoAgeIdx === idx
                    ? 'border-ve-blue bg-ve-blue-dark text-white'
                    : 'border-ve-border bg-ve-surface text-ve-ink'
                }`}
              >
                {stage.label}
              </button>
            ))}
          </div>
          <div className="rounded-xl border border-ve-border bg-ve-blue-soft/60 p-4 text-sm text-ve-ink leading-relaxed">
            {MYOPIA_AGES[myoAgeIdx].note}
          </div>
        </div>

        <div className="rounded-2xl border border-ve-border bg-white p-6 space-y-4 shadow-xs">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-ve-magenta">
              Interactive Tool 5 · Myth Buster
            </p>
            <h3 className="font-display text-xl font-bold text-ve-ink mt-0.5">
              True or Not? Click to Check Evidence
            </h3>
          </div>
          <div className="space-y-2.5">
            {MYOPIA_TRUTHS.map((myth) => {
              const revealed = Boolean(revealedMyths[myth.id]);
              return (
                <div
                  key={myth.id}
                  className="rounded-xl border border-ve-border bg-ve-surface p-3.5 space-y-2"
                >
                  <p className="text-xs sm:text-sm font-semibold text-ve-ink">{myth.statement}</p>
                  {!revealed ? (
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setRevealedMyths((p) => ({ ...p, [myth.id]: true }))}
                        className="rounded-full border border-ve-border bg-white px-3 py-1 text-xs font-semibold text-ve-ink hover:border-ve-blue cursor-pointer"
                      >
                        True
                      </button>
                      <button
                        type="button"
                        onClick={() => setRevealedMyths((p) => ({ ...p, [myth.id]: true }))}
                        className="rounded-full border border-ve-border bg-white px-3 py-1 text-xs font-semibold text-ve-ink hover:border-ve-blue cursor-pointer"
                      >
                        Not true
                      </button>
                    </div>
                  ) : (
                    <p
                      className={`text-xs leading-relaxed font-medium ${
                        myth.answer ? 'text-ve-green' : 'text-ve-magenta'
                      }`}
                    >
                      {myth.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <CallMeBar
        contextLabel={`Myopia & Ortho-K Hub (Age ${curAge}, ${curPower.toFixed(2)}D)`}
        whatsappText={`Hello Visual Eyez India, I used the Myopia Risk & Projection tools (Child Age: ${curAge}, Power: ${curPower.toFixed(2)}D) and want an Ortho-K / Myopia Control evaluation.`}
        onOpenCallback={onOpenCallback}
        onBookAppointment={() => onNavigate('/appointment')}
      />
    </div>
  );
}

/* ================================================================== */
/* C. STANDALONE MYOPIA VISION SIMULATOR TOOL                         */
/* ================================================================== */

const SIM_SCENES = [
  { id: 'classroom', label: 'Classroom Board', targetText: '7 × 8 = 56 · HOMEWORK PAGE 42', subtitle: '4 meters distance' },
  { id: 'sports', label: 'Sports Field', targetText: 'FAST BALL · BOUNDARY CATCH', subtitle: 'Dynamic motion' },
  { id: 'night', label: 'Night Road Signs', targetText: 'NOIDA SEC 20 → 200m', subtitle: 'Headlight glare & halos' },
  { id: 'reading', label: 'Near Book Print', targetText: 'Clear at 35 cm even with mild myopia', subtitle: 'Near distance' },
] as const;

export function MyopiaVisionSimulatorTool({
  onOpenCallback,
  onNavigate,
}: {
  onOpenCallback: (ctx: string) => void;
  onNavigate: (route: PageRoute) => void;
}) {
  const [scene, setScene] = useState<(typeof SIM_SCENES)[number]['id']>('classroom');
  const [dioptre, setDioptre] = useState<number>(-2.5);
  const [astigmatism, setAstigmatism] = useState<boolean>(false);
  const [corrected, setCorrected] = useState<boolean>(false);

  const absD = Math.abs(dioptre);
  const blurPx = corrected
    ? 0
    : scene === 'reading'
    ? Math.max(0, (absD - 3.0) * 0.65)
    : absD * 0.95;

  const activeScene = SIM_SCENES.find((s) => s.id === scene) ?? SIM_SCENES[0];

  return (
    <div className="rounded-2xl border border-ve-border bg-white p-6 sm:p-8 space-y-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {SIM_SCENES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setScene(s.id)}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold border cursor-pointer ${
                scene === s.id
                  ? 'border-ve-blue bg-ve-blue-dark text-white'
                  : 'border-ve-border bg-ve-surface text-ve-ink'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setCorrected((c) => !c)}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold border cursor-pointer ${
            corrected
              ? 'border-ve-green bg-ve-green text-white'
              : 'border-ve-orange bg-ve-orange-soft text-ve-orange'
          }`}
        >
          <Eye className="h-3.5 w-3.5" />
          <span>{corrected ? 'Viewing: With Ortho-K / Lenses' : 'Viewing: Uncorrected Eye'}</span>
        </button>
      </div>

      {/* Interactive Scene Canvas */}
      <div
        className={`relative overflow-hidden rounded-2xl border border-ve-border p-8 sm:p-12 text-center min-h-[250px] flex flex-col items-center justify-center ${
          scene === 'night'
            ? 'bg-slate-950 text-white'
            : scene === 'classroom'
            ? 'bg-emerald-950 text-white'
            : scene === 'sports'
            ? 'bg-sky-900 text-white'
            : 'bg-amber-50 text-ve-ink'
        }`}
      >
        <div
          className="transition-all duration-200 space-y-3 select-none"
          style={{
            filter: `blur(${blurPx.toFixed(2)}px)`,
            textShadow:
              !corrected && astigmatism
                ? '3px -2px 2px rgba(244, 130, 33, 0.65), -3px 2px 2px rgba(0, 149, 217, 0.65)'
                : scene === 'night' && !corrected && absD > 1
                ? '0 0 14px rgba(255,255,255,0.65)'
                : 'none',
          }}
        >
          <p className="text-xs uppercase tracking-widest opacity-80">{activeScene.subtitle}</p>
          <p className="font-display text-2xl sm:text-4xl font-extrabold tracking-wide">
            {activeScene.targetText}
          </p>
          <p className="text-sm opacity-85 max-w-md mx-auto">
            {scene === 'classroom' && 'Notice how small fractions and board diagrams soften as myopia increases.'}
            {scene === 'sports' && 'High-speed ball contrast and boundary depth drop rapidly without sharp correction.'}
            {scene === 'night' && 'Notice headlight halos and stretched signboard lettering with uncorrected power.'}
            {scene === 'reading' && 'Mild myopia stays clear up close—until higher prescriptions force books very close.'}
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        <div className="md:col-span-7 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-ve-ink">Simulated Myopia Power (Sphere)</span>
            <span className="text-ve-blue-dark text-sm font-bold tabular-nums">
              {dioptre === 0 ? '0.00 D (Plano)' : `${dioptre.toFixed(2)} D`}
            </span>
          </div>
          <input
            type="range"
            min={-8}
            max={0}
            step={0.25}
            value={dioptre}
            aria-label="Simulated myopia dioptre power"
            onChange={(e) => {
              setCorrected(false);
              setDioptre(Number(e.target.value));
            }}
            className="w-full accent-[#0075ad] cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-slate-500 tabular-nums">
            <span>-8.00 D (High)</span>
            <span>-4.00 D (Moderate)</span>
            <span>-1.50 D (Mild)</span>
            <span>0.00 D</span>
          </div>
        </div>

        <div className="md:col-span-5 flex flex-col sm:flex-row md:flex-col gap-2.5">
          <label className="flex items-center gap-2.5 rounded-xl border border-ve-border bg-ve-surface px-4 py-2.5 text-xs font-semibold text-ve-ink cursor-pointer">
            <input
              type="checkbox"
              checked={astigmatism}
              onChange={(e) => setAstigmatism(e.target.checked)}
              className="h-4 w-4 accent-[#dc1e83]"
            />
            <span>Simulate Astigmatism Ghosting (-1.50 D CYL)</span>
          </label>
          <select
            aria-label="Quick select prescription"
            value={dioptre}
            onChange={(e) => {
              setCorrected(false);
              setDioptre(Number(e.target.value));
            }}
            className="rounded-xl border border-ve-border bg-white px-3.5 py-2.5 text-xs font-semibold text-ve-ink"
          >
            <option value={-0.75}>Quick preset: -0.75 D (Early Myopia)</option>
            <option value={-2.5}>Quick preset: -2.50 D (Moderate)</option>
            <option value={-4.75}>Quick preset: -4.75 D (Approaching High)</option>
            <option value={-6.5}>Quick preset: -6.50 D (High Myopia)</option>
          </select>
        </div>
      </div>

      <CallMeBar
        contextLabel={`Myopia Vision Simulator (${dioptre.toFixed(2)} D, scene: ${activeScene.label})`}
        whatsappText={`Hello Visual Eyez India, I tried the Myopia Vision Simulator at ${dioptre.toFixed(2)} D and want to learn about Myopia Management / Ortho-K.`}
        onOpenCallback={onOpenCallback}
        onBookAppointment={() => onNavigate('/appointment')}
      />
    </div>
  );
}

/* ================================================================== */
/* D. EYE POWER EXPLAINER TOOL                                        */
/* ================================================================== */

function parseDioptre(val: string): number {
  const num = parseFloat(val);
  return Number.isFinite(num) ? num : 0;
}

function describeEye(label: string, sphRaw: string, cylRaw: string) {
  const sph = parseDioptre(sphRaw);
  const cyl = parseDioptre(cylRaw);
  const absS = Math.abs(sph);
  const absC = Math.abs(cyl);

  let sphDesc = 'Plano (0.00 D) — no near/farsighted sphere power.';
  if (sph < -0.1) {
    const tier = absS >= 6 ? 'High Myopia' : absS >= 3 ? 'Moderate Myopia' : 'Mild Myopia';
    sphDesc = `${tier} (${sph.toFixed(2)} D): light focuses in front of the retina, blurring distant boards and street signs while near reading stays easier.`;
  } else if (sph > 0.1) {
    const tier = absS >= 4 ? 'High Hyperopia' : absS >= 2 ? 'Moderate Hyperopia' : 'Mild Hyperopia';
    sphDesc = `${tier} (+${sph.toFixed(2)} D): eyes must work harder to focus up close—often causing reading fatigue, brow headaches, or inward eye strain.`;
  }

  let cylDesc = 'Minimal or no astigmatism.';
  if (absC >= 0.25) {
    const cTier = absC >= 2.25 ? 'Significant Astigmatism' : absC >= 1 ? 'Moderate Astigmatism' : 'Mild Astigmatism';
    cylDesc = `${cTier} (${cyl.toFixed(2)} D): the cornea curves more steeply in one meridian, creating slight shadow/ghosting around edges or lights.`;
  }

  return { label, sph, cyl, se: sph + cyl / 2, sphDesc, cylDesc };
}

export function EyePowerExplainerTool({
  onOpenCallback,
  onNavigate,
}: {
  onOpenCallback: (ctx: string) => void;
  onNavigate: (route: PageRoute) => void;
}) {
  const [rSph, setRSph] = useState('-2.50');
  const [rCyl, setRCyl] = useState('-0.75');
  const [lSph, setLSph] = useState('-1.25');
  const [lCyl, setLCyl] = useState('-0.50');
  const [explained, setExplained] = useState(true);

  const right = useMemo(() => describeEye('Right Eye (OD)', rSph, rCyl), [rSph, rCyl]);
  const left = useMemo(() => describeEye('Left Eye (OS)', lSph, lCyl), [lSph, lCyl]);
  const diffSE = Math.abs(right.se - left.se);
  const hasAnisometropia = diffSE >= 1.0;

  return (
    <div className="rounded-2xl border border-ve-border bg-white p-6 sm:p-8 space-y-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-ve-blue-dark">
            Interactive Prescription Translator
          </p>
          <h3 className="font-display text-2xl font-bold text-ve-ink">
            Enter Your Spectacle Numbers (SPH &amp; CYL)
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5 text-xs">
          <button
            type="button"
            onClick={() => {
              setRSph('-2.50');
              setRCyl('-0.75');
              setLSph('-1.25');
              setLCyl('-0.50');
              setExplained(true);
            }}
            className="rounded-full border border-ve-border bg-ve-surface px-3 py-1 font-semibold text-ve-ink hover:border-ve-blue cursor-pointer"
          >
            Preset: Anisometropia
          </button>
          <button
            type="button"
            onClick={() => {
              setRSph('-4.75');
              setRCyl('-1.50');
              setLSph('-4.50');
              setLCyl('-1.25');
              setExplained(true);
            }}
            className="rounded-full border border-ve-border bg-ve-surface px-3 py-1 font-semibold text-ve-ink hover:border-ve-blue cursor-pointer"
          >
            Preset: Progressive Myopia
          </button>
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setExplained(true);
        }}
        className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
      >
        <div className="md:col-span-5 rounded-xl border border-ve-border bg-ve-surface p-4 space-y-3">
          <p className="text-xs font-bold text-ve-blue-dark">Right Eye (OD / RE)</p>
          <div className="grid grid-cols-2 gap-3">
            <label className="space-y-1 text-xs">
              <span className="font-semibold text-ve-ink">SPH</span>
              <input
                type="text"
                value={rSph}
                onChange={(e) => setRSph(e.target.value)}
                placeholder="-2.50"
                className="w-full rounded-lg border border-ve-border bg-white px-3 py-2 text-sm tabular-nums"
              />
            </label>
            <label className="space-y-1 text-xs">
              <span className="font-semibold text-ve-ink">CYL</span>
              <input
                type="text"
                value={rCyl}
                onChange={(e) => setRCyl(e.target.value)}
                placeholder="-0.75"
                className="w-full rounded-lg border border-ve-border bg-white px-3 py-2 text-sm tabular-nums"
              />
            </label>
          </div>
        </div>

        <div className="md:col-span-5 rounded-xl border border-ve-border bg-ve-surface p-4 space-y-3">
          <p className="text-xs font-bold text-ve-magenta">Left Eye (OS / LE)</p>
          <div className="grid grid-cols-2 gap-3">
            <label className="space-y-1 text-xs">
              <span className="font-semibold text-ve-ink">SPH</span>
              <input
                type="text"
                value={lSph}
                onChange={(e) => setLSph(e.target.value)}
                placeholder="-1.25"
                className="w-full rounded-lg border border-ve-border bg-white px-3 py-2 text-sm tabular-nums"
              />
            </label>
            <label className="space-y-1 text-xs">
              <span className="font-semibold text-ve-ink">CYL</span>
              <input
                type="text"
                value={lCyl}
                onChange={(e) => setLCyl(e.target.value)}
                placeholder="-0.50"
                className="w-full rounded-lg border border-ve-border bg-white px-3 py-2 text-sm tabular-nums"
              />
            </label>
          </div>
        </div>

        <div className="md:col-span-2">
          <ShimmerButton type="submit" variant="secondary" className="w-full py-3 rounded-xl">
            <Sparkles className="h-4 w-4" />
            <span>Explain</span>
          </ShimmerButton>
        </div>
      </form>

      {explained && (
        <div className="space-y-4">
          {hasAnisometropia && (
            <div className="flex items-start gap-3 rounded-xl border border-ve-orange/50 bg-ve-orange-soft p-4 text-xs sm:text-sm text-ve-ink">
              <AlertTriangle className="h-5 w-5 text-ve-orange shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">
                  Unequal Eye Power Detected (Difference ~{diffSE.toFixed(2)} D)
                </p>
                <p className="text-ve-ink-muted mt-0.5">
                  When one eye differs by 1.00 D or more from the other (anisometropia), the brain may favour the clearer eye—raising risk of lazy eye (amblyopia) or eye-teaming strain. A binocular check is recommended.
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[right, left].map((eye) => (
              <div
                key={eye.label}
                className="rounded-xl border border-ve-border bg-ve-surface p-5 space-y-2"
              >
                <p className="font-display text-base font-bold text-ve-ink">{eye.label}</p>
                <p className="text-xs sm:text-sm text-ve-ink-muted leading-relaxed">{eye.sphDesc}</p>
                <p className="text-xs sm:text-sm text-ve-ink-muted leading-relaxed">{eye.cylDesc}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate('/treatments/myopia-management')}
              className="rounded-full border border-ve-border bg-white px-4 py-1.5 text-xs font-semibold text-ve-blue-dark hover:bg-ve-blue-soft cursor-pointer"
            >
              Explore Myopia &amp; Ortho-K →
            </button>
            {hasAnisometropia && (
              <button
                type="button"
                onClick={() => onNavigate('/treatments/amblyopia')}
                className="rounded-full border border-ve-border bg-white px-4 py-1.5 text-xs font-semibold text-ve-magenta hover:bg-ve-magenta-soft cursor-pointer"
              >
                Check Lazy Eye (Amblyopia) Care →
              </button>
            )}
          </div>
        </div>
      )}

      <CallMeBar
        contextLabel={`Eye Power Explainer (R ${rSph}/${rCyl}, L ${lSph}/${lCyl})`}
        whatsappText={`Hello Visual Eyez India, my prescription is Right: ${rSph} / ${rCyl}, Left: ${lSph} / ${lCyl}. Could you advise on the right evaluation?`}
        onOpenCallback={onOpenCallback}
        onBookAppointment={() => onNavigate('/appointment')}
      />
    </div>
  );
}
