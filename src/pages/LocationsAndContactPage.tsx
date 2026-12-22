import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  CLINIC_LOCATIONS,
  IMAGES,
  OFFICIAL_EMAIL,
  PRIMARY_PHONE,
  TREATMENT_PROGRAMS,
} from '../data/visualEyezData';
import { ResilientImage, ShimmerButton } from '../components/ui/kokonut/MotionPrimitives';

interface LocationsAndContactPageProps {
  mode: 'locations' | 'contact' | 'appointment';
  preselectedClinicId?: string;
  preselectedProgram?: string;
}

const BOOKING_CONCERNS = [
  'Lazy Eye (Amblyopia)',
  'Squint / Strabismus',
  'Reading / School Focus',
  'Myopia & Ortho-K Night Lenses',
  'Post-Stroke / Concussion Rehab',
  'Low Vision Aids / Keratoconus Scleral',
];

function isClinicOpenNowIST(): boolean {
  try {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const ist = new Date(utcMs + 5.5 * 3600000);
    const day = ist.getDay();
    const mins = ist.getHours() * 60 + ist.getMinutes();
    return day >= 1 && day <= 6 && mins >= 9 * 60 + 30 && mins <= 19 * 60;
  } catch {
    return true;
  }
}

export function LocationsAndContactPage({
  mode,
  preselectedClinicId,
  preselectedProgram,
}: LocationsAndContactPageProps) {
  const [forWhom, setForWhom] = useState<'My child' | 'Myself' | 'Parent / Elder' | 'Doctor Referral'>('My child');
  const [patientName, setPatientName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [clinicId, setClinicId] = useState(preselectedClinicId || 'noida');
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>(
    preselectedProgram ? [preselectedProgram] : [TREATMENT_PROGRAMS[0].shortTitle]
  );
  const [notes, setNotes] = useState('');
  const [activeMapClinicId, setActiveMapClinicId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedClinicId) setClinicId(preselectedClinicId);
  }, [preselectedClinicId]);

  useEffect(() => {
    if (preselectedProgram) {
      setSelectedConcerns((prev) =>
        prev.includes(preselectedProgram) ? prev : [preselectedProgram, ...prev]
      );
    }
  }, [preselectedProgram]);

  const openNow = isClinicOpenNowIST();

  const toggleConcern = (label: string) => {
    setSelectedConcerns((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanPhone = mobile.replace(/[\s\-()]/g, '');
    if (!/^\+?\d{10,14}$/.test(cleanPhone)) {
      setErrorMsg('Please enter a valid 10–14 digit mobile or WhatsApp number.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address (or leave it blank).');
      return;
    }

    setSubmittedRef(`VE-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  return (
    <div className="bg-ve-surface">
      {/* Panel 6 Hero ("LET'S STAY CONNECTED — Book Your Appointment") */}
      <section className="border-b border-ve-border bg-gradient-to-r from-white via-[#f3f8fe] to-ve-blue-soft">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-ve-blue-dark">
                Let’s Stay Connected
              </p>
              <h1
                className="font-display font-extrabold tracking-tight text-ve-navy leading-[1.08]"
                style={{ fontSize: 'clamp(2.1rem, 4vw, 3.35rem)' }}
              >
                {mode === 'locations'
                  ? 'Our Clinics & Locations'
                  : 'Book Your Appointment'}
              </h1>
              <p className="text-base sm:text-lg text-ve-ink-muted leading-relaxed">
                Take the first step towards better vision. Our team across Noida, Lajpat Nagar New Delhi, Jamshedpur, Patna, and Telehealth is here to help.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#booking-form"
                  className="inline-flex items-center gap-2 rounded-full bg-ve-navy px-6 py-3 text-sm font-semibold text-white hover:bg-ve-navy-soft transition-colors"
                >
                  <span>Book Now →</span>
                </a>
                <span className="inline-flex items-center gap-2 rounded-full border border-ve-border bg-white px-3.5 py-2 text-xs font-semibold text-ve-navy">
                  <span className={`h-2 w-2 rounded-full ${openNow ? 'bg-ve-green' : 'bg-ve-orange'}`} />
                  {openNow ? 'Open Now · Mon–Sat 9:30 AM – 7:00 PM' : 'Mon–Sat · 9:30 AM – 7:00 PM IST'}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-ve-border bg-white ve-card-shadow">
                <ResilientImage
                  src={IMAGES.hero}
                  alt="Visual Eyez India clinical consultation"
                  fallbackTitle="Visual Eyez India Clinics"
                  className="h-64 sm:h-72 w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Panel 6 — 3-Column Clinics, Quick Contact & Send Message Form */}
      <section id="booking-form" className="py-12 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Col 1: Our Clinics */}
          <div className="lg:col-span-4 space-y-4">
            <h2 className="font-display text-xl font-extrabold text-ve-navy">Our Clinics</h2>
            {CLINIC_LOCATIONS.map((clinic) => {
              const showMap = activeMapClinicId === clinic.id;
              return (
                <div
                  key={clinic.id}
                  className={`rounded-2xl border bg-white p-4 space-y-2 ve-card-shadow ${
                    clinicId === clinic.id ? 'border-ve-blue' : 'border-ve-border'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-ve-navy">{clinic.city}</h3>
                    <span className="text-[11px] font-bold text-ve-orange">{clinic.rating}</span>
                  </div>
                  <p className="text-xs text-ve-ink-muted flex items-start gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-ve-blue-dark mt-0.5 shrink-0" />
                    <span>{clinic.address}</span>
                  </p>
                  <p className="text-xs font-semibold text-ve-navy tabular-nums flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 text-ve-green shrink-0" />
                    <span>{clinic.phone}</span>
                  </p>

                  {showMap && (
                    <div className="overflow-hidden rounded-xl border border-ve-border mt-2">
                      <iframe
                        title={`${clinic.name} map`}
                        src={clinic.mapEmbedUrl}
                        loading="lazy"
                        className="h-44 w-full border-0"
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    </div>
                  )}

                  <div className="pt-1.5 flex items-center justify-between text-[11px] border-t border-ve-border/60">
                    <button
                      type="button"
                      onClick={() => setClinicId(clinic.id)}
                      className="font-semibold text-ve-blue-dark hover:text-ve-navy cursor-pointer"
                    >
                      Select Centre →
                    </button>
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveMapClinicId((cur) => (cur === clinic.id ? null : clinic.id))
                        }
                        className="font-semibold text-ve-ink cursor-pointer"
                      >
                        {showMap ? 'Hide Map' : 'Map'}
                      </button>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${clinic.mapQuery}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 text-slate-500 hover:text-ve-navy"
                      >
                        <span>Open</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Col 2: Quick Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-xl font-extrabold text-ve-navy">Quick Contact</h2>
            <div className="rounded-2xl border border-ve-border bg-white p-5 space-y-4 ve-card-shadow">
              <div className="space-y-1">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email</p>
                <a
                  href={`mailto:${OFFICIAL_EMAIL}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-ve-navy hover:text-ve-blue-dark break-all"
                >
                  <Mail className="h-4 w-4 text-ve-blue-dark shrink-0" />
                  <span>{OFFICIAL_EMAIL}</span>
                </a>
              </div>

              <div className="space-y-1">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Helpline</p>
                <a
                  href={`tel:${PRIMARY_PHONE.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-ve-navy tabular-nums"
                >
                  <Phone className="h-4 w-4 text-ve-green shrink-0" />
                  <span>{PRIMARY_PHONE}</span>
                </a>
              </div>

              <div className="space-y-1">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Hours</p>
                <p className="inline-flex items-center gap-2 text-xs text-ve-ink-muted">
                  <Clock className="h-4 w-4 text-ve-orange shrink-0" />
                  <span>Mon – Sat · 9:30 AM – 7:00 PM IST</span>
                </p>
              </div>

              <a
                href={buildWhatsAppUrl('Hello Visual Eyez India, I would like to book an appointment.')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-ve-green py-2.5 text-xs font-semibold text-white hover:opacity-95"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Col 3: Send Us a Message / Appointment Form */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-ve-border bg-white p-6 space-y-4 ve-card-shadow">
              <h2 className="font-display text-xl font-extrabold text-ve-navy">
                Send Us a Message
              </h2>

              {submittedRef ? (
                <div className="rounded-xl border border-ve-green/40 bg-ve-green-soft p-5 space-y-3">
                  <div className="flex items-center gap-2 text-sm font-bold text-ve-green">
                    <CheckCircle2 className="h-5 w-5" />
                    <span>Request Confirmed · Ref #{submittedRef}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-ve-ink-muted leading-relaxed">
                    Thank you{patientName ? `, ${patientName}` : ''}. Our patient coordinator for{' '}
                    <strong>
                      {clinicId === 'telehealth'
                        ? 'Online Telehealth'
                        : CLINIC_LOCATIONS.find((c) => c.id === clinicId)?.name}
                    </strong>{' '}
                    will call <strong>{mobile}</strong> within 2 business hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="text-xs font-semibold text-ve-blue-dark underline cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    {(['My child', 'Myself', 'Parent / Elder', 'Doctor Referral'] as const).map(
                      (opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setForWhom(opt)}
                          className={`rounded-full border py-1.5 px-2 text-[11px] font-semibold cursor-pointer ${
                            forWhom === opt
                              ? 'border-ve-navy bg-ve-navy text-white'
                              : 'border-ve-border bg-ve-surface text-ve-ink'
                          }`}
                        >
                          {opt}
                        </button>
                      )
                    )}
                  </div>

                  <input
                    type="text"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full rounded-xl border border-ve-border bg-ve-surface px-3.5 py-2.5 text-sm text-ve-ink"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="tel"
                      required
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="Phone / WhatsApp *"
                      className="w-full rounded-xl border border-ve-border bg-ve-surface px-3.5 py-2.5 text-sm text-ve-ink"
                    />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email (optional)"
                      className="w-full rounded-xl border border-ve-border bg-ve-surface px-3.5 py-2.5 text-sm text-ve-ink"
                    />
                  </div>

                  <select
                    aria-label="Preferred Centre"
                    value={clinicId}
                    onChange={(e) => setClinicId(e.target.value)}
                    className="w-full rounded-xl border border-ve-border bg-ve-surface px-3.5 py-2.5 text-sm text-ve-ink"
                  >
                    {CLINIC_LOCATIONS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                    <option value="telehealth">Online / Telehealth Consultation</option>
                  </select>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {BOOKING_CONCERNS.map((label) => {
                      const checked = selectedConcerns.includes(label);
                      return (
                        <label
                          key={label}
                          className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-[11px] font-medium cursor-pointer ${
                            checked
                              ? 'border-ve-blue bg-ve-blue-soft text-ve-navy'
                              : 'border-ve-border bg-ve-surface text-ve-ink'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleConcern(label)}
                            className="h-3.5 w-3.5 accent-[#0b2545]"
                          />
                          <span>{label}</span>
                        </label>
                      );
                    })}
                  </div>

                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Your Message or Vision Concern"
                    className="w-full rounded-xl border border-ve-border bg-ve-surface px-3.5 py-2.5 text-sm text-ve-ink"
                  />

                  {errorMsg && <p className="text-xs font-semibold text-ve-magenta">{errorMsg}</p>}

                  <ShimmerButton type="submit" variant="primary" className="w-full py-3 rounded-full">
                    <Send className="h-4 w-4" />
                    <span>Send Message →</span>
                  </ShimmerButton>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
