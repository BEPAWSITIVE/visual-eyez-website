import React, { useEffect, useState } from 'react';
import { CheckCircle2, Clock, MapPin, Phone, ExternalLink, Send } from 'lucide-react';
import { CLINIC_LOCATIONS, TREATMENT_PROGRAMS } from '../data/visualEyezData';
import { ShimmerButton } from '../components/ui/kokonut/MotionPrimitives';

interface LocationsAndContactPageProps {
  mode: 'locations' | 'contact';
  preselectedClinicId?: string;
  preselectedProgram?: string;
}

export function LocationsAndContactPage({
  mode,
  preselectedClinicId,
  preselectedProgram,
}: LocationsAndContactPageProps) {
  const [patientName, setPatientName] = useState('');
  const [age, setAge] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [clinicId, setClinicId] = useState(preselectedClinicId || 'noida');
  const [concern, setConcern] = useState(
    preselectedProgram || TREATMENT_PROGRAMS[0].title
  );
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedClinicId) setClinicId(preselectedClinicId);
  }, [preselectedClinicId]);

  useEffect(() => {
    if (preselectedProgram) setConcern(preselectedProgram);
  }, [preselectedProgram]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanPhone = mobile.replace(/[\s\-()]/g, '');
    if (patientName.trim().length < 2) {
      setErrorMsg('Please enter the patient’s full name.');
      return;
    }
    if (!/^\+?\d{10,14}$/.test(cleanPhone)) {
      setErrorMsg('Please enter a valid 10–14 digit mobile number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    const refId = `VE-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refId);
  };

  return (
    <div>
      {/* Header */}
      <section className="border-b border-ve-border bg-gradient-to-b from-white to-ve-blue-soft/45">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-sm font-semibold text-ve-blue-dark">
              {mode === 'locations'
                ? 'Delhi NCR & Regional Centres'
                : 'Schedule a Functional Vision Evaluation'}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ve-ink text-balance">
              {mode === 'locations'
                ? 'Visual Eyez India Clinics & Telehealth Care'
                : 'Book Your Consultation Across Our Centres'}
            </h1>
            <p className="text-base sm:text-lg text-ve-ink-muted leading-relaxed">
              Open Monday through Saturday from 9:30 AM to 7:00 PM. Online appointment inquiries receive a confirmation callback from our patient care team within 2 business hours.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Split */}
      <section className="py-10 lg:py-14 bg-ve-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            {/* Clinic Cards */}
            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-display text-2xl font-bold text-ve-ink">
                Our Four Centres &amp; Telehealth Network
              </h2>

              {CLINIC_LOCATIONS.map((clinic) => (
                <div
                  key={clinic.id}
                  className={`rounded-xl border bg-white p-5 sm:p-6 space-y-3 transition-colors ${
                    clinicId === clinic.id
                      ? 'border-ve-blue shadow-xs'
                      : 'border-ve-border'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-ve-blue-dark">
                      {clinic.regionLabel}
                    </span>
                    <span className="text-xs font-semibold text-ve-orange tabular-nums">
                      {clinic.rating} · {clinic.reviewCount}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-ve-ink">
                    {clinic.name}
                  </h3>

                  <div className="space-y-1.5 text-sm text-ve-ink-muted">
                    <p className="flex items-start gap-2.5">
                      <MapPin className="h-4 w-4 text-ve-blue-dark mt-1 shrink-0" />
                      <span>{clinic.address}</span>
                    </p>
                    <p className="flex items-center gap-2.5 tabular-nums font-medium text-ve-ink">
                      <Phone className="h-4 w-4 text-ve-green shrink-0" />
                      <span>
                        {clinic.phone}
                        {clinic.secondaryPhone ? ` / ${clinic.secondaryPhone}` : ''}
                      </span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Clock className="h-4 w-4 text-ve-orange shrink-0" />
                      <span>{clinic.hours}</span>
                    </p>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-ve-border/60">
                    <button
                      type="button"
                      onClick={() => {
                        setClinicId(clinic.id);
                        setSubmittedRef(null);
                      }}
                      className="text-xs font-semibold text-ve-blue-dark hover:text-ve-ink cursor-pointer"
                    >
                      Select for Appointment →
                    </button>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${clinic.mapQuery}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-ve-ink"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Appointment Request Form */}
            <div className="lg:col-span-6 lg:sticky lg:top-24">
              <div className="rounded-2xl border border-ve-border bg-white p-6 sm:p-8">
                {submittedRef ? (
                  <div className="space-y-4 py-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-ve-blue-soft text-ve-green">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-ve-blue-dark tabular-nums">
                        Request Reference · {submittedRef}
                      </p>
                      <h2 className="font-display text-2xl font-bold text-ve-ink">
                        Appointment Request Received
                      </h2>
                      <p className="text-sm sm:text-base text-ve-ink-muted leading-relaxed">
                        Thank you, <span className="font-semibold text-ve-ink">{patientName}</span>. Our Patient Care Manager will contact you on{' '}
                        <span className="font-semibold text-ve-ink tabular-nums">{mobile}</span>{' '}
                        within 2 business hours to confirm your dedicated evaluation slot.
                      </p>
                    </div>
                    <div className="rounded-xl bg-ve-blue-soft border border-ve-border p-4 text-sm text-ve-ink space-y-1">
                      <p>
                        <span className="font-semibold">Preferred Centre: </span>
                        {clinicId === 'telehealth'
                          ? 'Online Telehealth Consultation'
                          : CLINIC_LOCATIONS.find((c) => c.id === clinicId)?.name}
                      </p>
                      <p>
                        <span className="font-semibold">Clinical Focus: </span>
                        {concern}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setPatientName('');
                        setAge('');
                        setMobile('');
                        setEmail('');
                        setNotes('');
                      }}
                      className="rounded-lg border border-ve-border px-4 py-2.5 text-sm font-semibold text-ve-ink hover:bg-ve-surface cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="space-y-1">
                      <h2 className="font-display text-2xl font-bold text-ve-ink">
                        Request Patient Appointment
                      </h2>
                      <p className="text-sm text-ve-ink-muted">
                        Standard patient care callback within 2 hours (Mon–Sat, 9:30 AM – 7:00 PM).
                      </p>
                    </div>

                    {errorMsg && (
                      <div
                        role="alert"
                        className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
                      >
                        {errorMsg}
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div className="sm:col-span-2 space-y-1">
                        <label htmlFor="patient-name" className="block text-xs font-semibold text-ve-ink">
                          Patient Full Name
                        </label>
                        <input
                          id="patient-name"
                          type="text"
                          required
                          value={patientName}
                          onChange={(e) => setPatientName(e.target.value)}
                          placeholder="e.g., Aarav Mehta"
                          className="w-full rounded-lg border border-ve-border px-3.5 py-2.5 text-sm text-ve-ink placeholder:text-slate-400 focus:border-ve-blue focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label htmlFor="patient-age" className="block text-xs font-semibold text-ve-ink">
                          Age
                        </label>
                        <input
                          id="patient-age"
                          type="number"
                          min={1}
                          max={110}
                          value={age}
                          onChange={(e) => setAge(e.target.value)}
                          placeholder="e.g., 10"
                          className="w-full rounded-lg border border-ve-border px-3.5 py-2.5 text-sm text-ve-ink placeholder:text-slate-400 focus:border-ve-blue focus:outline-none tabular-nums"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1">
                        <label htmlFor="patient-mobile" className="block text-xs font-semibold text-ve-ink">
                          Mobile Number
                        </label>
                        <input
                          id="patient-mobile"
                          type="tel"
                          required
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value)}
                          placeholder="+91 98XXXXXXXX"
                          className="w-full rounded-lg border border-ve-border px-3.5 py-2.5 text-sm text-ve-ink placeholder:text-slate-400 focus:border-ve-blue focus:outline-none tabular-nums"
                        />
                      </div>

                      <div className="space-y-1">
                        <label htmlFor="patient-email" className="block text-xs font-semibold text-ve-ink">
                          Email Address
                        </label>
                        <input
                          id="patient-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@example.com"
                          className="w-full rounded-lg border border-ve-border px-3.5 py-2.5 text-sm text-ve-ink placeholder:text-slate-400 focus:border-ve-blue focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="preferred-clinic" className="block text-xs font-semibold text-ve-ink">
                        Preferred Clinic Location
                      </label>
                      <select
                        id="preferred-clinic"
                        value={clinicId}
                        onChange={(e) => setClinicId(e.target.value)}
                        className="w-full rounded-lg border border-ve-border bg-white px-3.5 py-2.5 text-sm text-ve-ink focus:border-ve-blue focus:outline-none"
                      >
                        {CLINIC_LOCATIONS.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.city} — {c.landmark}
                          </option>
                        ))}
                        <option value="telehealth">
                          Online Telehealth / Outstation Consultation
                        </option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="primary-concern" className="block text-xs font-semibold text-ve-ink">
                        Primary Vision Concern / Program
                      </label>
                      <select
                        id="primary-concern"
                        value={concern}
                        onChange={(e) => setConcern(e.target.value)}
                        className="w-full rounded-lg border border-ve-border bg-white px-3.5 py-2.5 text-sm text-ve-ink focus:border-ve-blue focus:outline-none"
                      >
                        {TREATMENT_PROGRAMS.map((p) => (
                          <option key={p.id} value={p.title}>
                            {p.title}
                          </option>
                        ))}
                        <option value="Comprehensive 60–90 Min Functional Vision Evaluation">
                          Comprehensive 60–90 Min Functional Vision Evaluation
                        </option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="patient-notes" className="block text-xs font-semibold text-ve-ink">
                        Brief Symptoms or History (Optional)
                      </label>
                      <textarea
                        id="patient-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Share current prescription, reading difficulties, or recent reports..."
                        className="w-full rounded-lg border border-ve-border px-3.5 py-2.5 text-sm text-ve-ink placeholder:text-slate-400 focus:border-ve-blue focus:outline-none"
                      />
                    </div>

                    <ShimmerButton type="submit" variant="secondary" className="w-full py-3">
                      <Send className="h-4 w-4" />
                      <span>Submit Appointment Request</span>
                    </ShimmerButton>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
