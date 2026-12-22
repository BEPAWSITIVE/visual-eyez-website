import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  RotateCcw,
  Stethoscope,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  CLINIC_LOCATIONS,
  DR_RAJEEV_CREDENTIALS,
  PageRoute,
} from '../data/visualEyezData';
import { CLINICAL_SURVEYS } from '../data/visualEyezContent';
import {
  EyePowerExplainerTool,
  MyopiaVisionSimulatorTool,
} from '../components/ClinicalInteractiveTools';
import { CallMeBar } from '../components/HomeInteractiveTools';
import { SegmentedTabs, ShimmerButton } from '../components/ui/kokonut/MotionPrimitives';

interface SurveysAndToolsPageProps {
  route: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onBookProgram: (title: string) => void;
  onOpenCallback: (ctx: string) => void;
}

const LIKERT_OPTIONS = [
  { value: 0, label: 'Never' },
  { value: 1, label: 'Rarely' },
  { value: 2, label: 'Sometimes' },
  { value: 3, label: 'Often' },
  { value: 4, label: 'Always' },
];

const YES_NO_OPTIONS = [
  { value: 0, label: 'No' },
  { value: 2, label: 'Sometimes' },
  { value: 4, label: 'Yes' },
];

export function SurveysAndToolsPage({
  route,
  onNavigate,
  onBookProgram,
  onOpenCallback,
}: SurveysAndToolsPageProps) {
  // Interactive Standalone Tools
  if (route === '/myopia-vision-simulator') {
    return (
      <div>
        <section className="bg-ve-navy text-white border-b border-slate-800">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
              Interactive Visual Simulator
            </p>
            <h1 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight">
              Myopia &amp; Astigmatism Vision Simulator
            </h1>
            <p className="text-base text-slate-300 max-w-3xl leading-relaxed">
              Experience how different minus prescriptions and astigmatism affect classrooms, sports fields, night driving, and reading—and compare uncorrected blur with Ortho-K / lens clarity.
            </p>
          </div>
        </section>

        <section className="border-b border-ve-border bg-white">
          <div className="mx-auto max-w-6xl px-4 py-3.5 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <Stethoscope className="h-4 w-4 text-ve-blue-dark" />
              <span>
                Clinically reviewed by <strong>{DR_RAJEEV_CREDENTIALS.name}</strong> ({DR_RAJEEV_CREDENTIALS.credentials})
              </span>
            </span>
            <button
              type="button"
              onClick={() => onNavigate('/treatments/myopia-management')}
              className="font-semibold text-ve-blue-dark hover:text-ve-ink cursor-pointer"
            >
              Explore Myopia &amp; Ortho-K Hub →
            </button>
          </div>
        </section>

        <section className="py-10 lg:py-14 bg-ve-surface">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <MyopiaVisionSimulatorTool
              onOpenCallback={onOpenCallback}
              onNavigate={onNavigate}
            />
          </div>
        </section>
      </div>
    );
  }

  if (route === '/eye-power-explainer') {
    return (
      <div>
        <section className="bg-ve-navy text-white border-b border-slate-800">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
              Interactive Prescription Guide
            </p>
            <h1 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight">
              Eye Power Explainer (SPH &amp; CYL)
            </h1>
            <p className="text-base text-slate-300 max-w-3xl leading-relaxed">
              Enter your right and left eye spectacle numbers to get a plain-English explanation of myopia, hyperopia, astigmatism, and any eye-to-eye power gap.
            </p>
          </div>
        </section>

        <section className="py-10 lg:py-14 bg-ve-surface space-y-10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
            <EyePowerExplainerTool
              onOpenCallback={onOpenCallback}
              onNavigate={onNavigate}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { title: 'Minus (−) Sphere', desc: 'Myopia (nearsightedness). Distant boards and road signs blur; higher minus power increases retinal strain over time.' },
                { title: 'Plus (+) Sphere', desc: 'Hyperopia (farsightedness). Eyes must strain constantly to clear near reading—causing headaches and reading fatigue.' },
                { title: 'CYL (Cylinder)', desc: 'Astigmatism. Uneven corneal curvature creates stretching, halos, or ghosting around letters and lights.' },
                { title: 'Eye-to-Eye Gap', desc: 'A 1.00 D or greater difference (anisometropia) can cause the brain to suppress one eye, leading to amblyopia.' },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-xl border border-ve-border bg-white p-5 space-y-1.5"
                >
                  <h2 className="font-display text-base font-bold text-ve-ink">{card.title}</h2>
                  <p className="text-xs sm:text-sm text-ve-ink-muted leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Surveys (/symptom-check + 4 dedicated survey routes)
  const routeSurvey = CLINICAL_SURVEYS.find((s) => s.route === route);
  const [selectedSurveyId, setSelectedSurveyId] = useState<string>(
    routeSurvey ? routeSurvey.id : CLINICAL_SURVEYS[0].id
  );
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [forWhom, setForWhom] = useState<'Myself' | 'My child' | 'Someone else'>('My child');
  const [patientName, setPatientName] = useState('');
  const [patientAge, setPatientAge] = useState('');
  const [preferredClinic, setPreferredClinic] = useState('noida');
  const [wearsGlasses, setWearsGlasses] = useState('Yes');
  const [reviewed, setReviewed] = useState(false);

  const activeSurvey =
    routeSurvey ??
    CLINICAL_SURVEYS.find((s) => s.id === selectedSurveyId) ??
    CLINICAL_SURVEYS[0];

  const options =
    activeSurvey.scaleType === 'yes-no' ? YES_NO_OPTIONS : LIKERT_OPTIONS;

  const { totalScore, maxScore, answeredCount } = useMemo(() => {
    let sum = 0;
    let count = 0;
    for (const q of activeSurvey.questions) {
      if (typeof answers[q.id] === 'number') {
        sum += answers[q.id];
        count += 1;
      }
    }
    return {
      totalScore: sum,
      maxScore: activeSurvey.questions.length * 4,
      answeredCount: count,
    };
  }, [activeSurvey, answers]);

  const ratio = maxScore > 0 ? totalScore / maxScore : 0;
  const severity =
    answeredCount === 0
      ? 'Select responses below to score'
      : ratio >= 0.45
      ? 'High Symptom Load — Clinical Evaluation Recommended'
      : ratio >= 0.2
      ? 'Moderate Visual Strain — Screening Advised'
      : 'Low Symptom Load';

  const resetSurvey = () => {
    setAnswers((prev) => {
      const next = { ...prev };
      for (const q of activeSurvey.questions) delete next[q.id];
      return next;
    });
    setReviewed(false);
  };

  const whatsappText = `Hello Visual Eyez India, I completed the "${activeSurvey.title}" for ${forWhom}${
    patientName ? ` (${patientName}${patientAge ? `, Age ${patientAge}` : ''})` : ''
  }. Score: ${totalScore}/${maxScore} (${answeredCount}/${activeSurvey.questions.length} answered). Preferred clinic: ${preferredClinic}.`;

  return (
    <div>
      <section className="bg-ve-navy text-white border-b border-slate-800">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12 space-y-5">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
              {activeSurvey.audienceLabel}
            </p>
            <h1 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight">
              {activeSurvey.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {activeSurvey.subtitle}
            </p>
          </div>

          {!routeSurvey && (
            <SegmentedTabs
              ariaLabel="Switch clinical questionnaire"
              value={selectedSurveyId}
              onChange={(val) => {
                setSelectedSurveyId(val);
                setReviewed(false);
              }}
              options={CLINICAL_SURVEYS.map((s) => ({
                id: s.id,
                label: s.shortLabel,
              }))}
            />
          )}
        </div>
      </section>

      <section className="py-10 lg:py-14 bg-ve-surface">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
          {activeSurvey.hasEmergencyNotice && (
            <div className="flex items-start gap-3 rounded-xl border border-ve-orange/50 bg-ve-orange-soft p-4 text-xs sm:text-sm text-ve-ink">
              <AlertCircle className="h-5 w-5 text-ve-orange shrink-0 mt-0.5" />
              <p>
                <strong>Not for emergencies:</strong> If someone is experiencing sudden new vision loss, acute stroke symptoms, or severe head trauma right now, seek emergency hospital care immediately before scheduling neuro-optometric rehabilitation.
              </p>
            </div>
          )}

          {/* Respondent Context Card */}
          <div className="rounded-2xl border border-ve-border bg-white p-5 sm:p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-ve-ink">
              1. Who Is This Questionnaire For?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <div className="flex gap-1.5 sm:col-span-2 items-center">
                {(['My child', 'Myself', 'Someone else'] as const).map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setForWhom(w)}
                    className={`flex-1 rounded-full border py-2 text-xs font-semibold cursor-pointer ${
                      forWhom === w
                        ? 'border-ve-blue bg-ve-blue-dark text-white'
                        : 'border-ve-border bg-ve-surface text-ve-ink'
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>
              <input
                type="text"
                placeholder="Name (optional)"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                className="rounded-lg border border-ve-border bg-ve-surface px-3 py-2 text-xs text-ve-ink"
              />
              <input
                type="text"
                placeholder="Age (e.g. 9)"
                value={patientAge}
                onChange={(e) => setPatientAge(e.target.value)}
                className="rounded-lg border border-ve-border bg-ve-surface px-3 py-2 text-xs text-ve-ink"
              />
              <div className="flex gap-2">
                <select
                  aria-label="Preferred centre"
                  value={preferredClinic}
                  onChange={(e) => setPreferredClinic(e.target.value)}
                  className="w-full rounded-lg border border-ve-border bg-ve-surface px-2.5 py-2 text-xs text-ve-ink"
                >
                  {CLINIC_LOCATIONS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.shortCity}
                    </option>
                  ))}
                  <option value="telehealth">Online / Telehealth</option>
                </select>
                <select
                  aria-label="Wears glasses"
                  value={wearsGlasses}
                  onChange={(e) => setWearsGlasses(e.target.value)}
                  className="rounded-lg border border-ve-border bg-ve-surface px-2.5 py-2 text-xs text-ve-ink"
                >
                  <option value="Yes">Glasses: Yes</option>
                  <option value="No">Glasses: No</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Question Matrix */}
            <div className="lg:col-span-8 space-y-3.5">
              {activeSurvey.questions.map((q, index) => {
                const selected = answers[q.id];
                return (
                  <div
                    key={q.id}
                    className="rounded-xl border border-ve-border bg-white p-5 space-y-3"
                  >
                    <p className="text-sm sm:text-base font-medium text-ve-ink">
                      <span className="font-bold text-ve-blue-dark mr-2 tabular-nums">
                        {String(index + 1).padStart(2, '0')}.
                      </span>
                      {q.text}
                    </p>
                    <div
                      className={`grid gap-2 ${
                        options.length === 3 ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-5'
                      }`}
                    >
                      {options.map((opt) => {
                        const active = selected === opt.value;
                        return (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() =>
                              setAnswers((prev) => ({ ...prev, [q.id]: opt.value }))
                            }
                            className={`min-h-[40px] rounded-lg border px-2 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'border-ve-navy bg-ve-navy text-white'
                                : 'border-ve-border bg-ve-surface text-ve-ink hover:bg-ve-blue-soft'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetSurvey}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-ve-border bg-white px-4 py-2.5 text-xs font-semibold text-ve-ink hover:bg-ve-surface cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset Survey</span>
                </button>
                <ShimmerButton
                  variant="secondary"
                  onClick={() => setReviewed(true)}
                  className="rounded-full"
                >
                  <span>Review My Answers</span>
                  <ArrowRight className="h-4 w-4" />
                </ShimmerButton>
              </div>
            </div>

            {/* Live Score Sidebar */}
            <div className="lg:col-span-4 lg:sticky lg:top-28 rounded-2xl border border-ve-border bg-white p-6 space-y-5 shadow-xs">
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-ve-blue-dark">
                  Live Clinical Summary
                </p>
                <p className="font-display text-3xl font-bold text-ve-ink tabular-nums">
                  {totalScore}{' '}
                  <span className="text-base font-normal text-slate-500">/ {maxScore}</span>
                </p>
                <p className="text-xs text-slate-500 tabular-nums">
                  {answeredCount} of {activeSurvey.questions.length} items answered
                </p>
              </div>

              <div className="h-2 w-full overflow-hidden rounded-full bg-ve-surface border border-ve-border">
                <div
                  className="h-full rounded-full ve-logo-lining transition-all duration-300"
                  style={{
                    width: `${Math.round(
                      (answeredCount / activeSurvey.questions.length) * 100
                    )}%`,
                  }}
                />
              </div>

              <div className="rounded-xl bg-ve-blue-soft/60 border border-ve-border p-4 space-y-1.5">
                <p className="text-xs font-bold text-ve-ink">{severity}</p>
                <p className="text-xs text-ve-ink-muted">
                  Recommended Pathway: <strong>{activeSurvey.recommendedProgram}</strong>
                </p>
              </div>

              {reviewed && (
                <div className="rounded-xl border border-ve-green/40 bg-ve-green-soft p-3.5 text-xs text-ve-ink space-y-1">
                  <p className="font-bold text-ve-green flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4" />
                    Summary Ready to Share
                  </p>
                  <p>
                    Send your score directly to our Visual Eyez coordinator on WhatsApp or book an in-clinic evaluation.
                  </p>
                </div>
              )}

              <div className="space-y-2.5">
                <a
                  href={buildWhatsAppUrl(whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-ve-green px-4 py-3 text-xs sm:text-sm font-semibold text-white hover:opacity-95"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send Result on WhatsApp</span>
                </a>
                <ShimmerButton
                  variant="secondary"
                  onClick={() => onBookProgram(activeSurvey.recommendedProgram)}
                  className="w-full rounded-full"
                >
                  Book Evaluation →
                </ShimmerButton>
              </div>
            </div>
          </div>

          <CallMeBar
            contextLabel={`${activeSurvey.shortLabel} (${totalScore}/${maxScore})`}
            whatsappText={whatsappText}
            onOpenCallback={onOpenCallback}
            onBookAppointment={() => onNavigate('/appointment')}
          />
        </div>
      </section>
    </div>
  );
}
