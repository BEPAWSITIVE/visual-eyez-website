import React, { useEffect, useState } from 'react';
import {
  ArrowUp,
  CalendarCheck,
  CheckCircle2,
  Glasses,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  CLINIC_LOCATIONS,
  PageRoute,
  PRIMARY_PHONE,
} from '../data/visualEyezData';
import { ShimmerButton } from './ui/kokonut/MotionPrimitives';

interface GlobalOverlaysProps {
  currentRoute: PageRoute;
  pageTitle: string;
  onNavigate: (route: PageRoute) => void;
  callbackOpen: boolean;
  callbackContext?: string;
  onCloseCallback: () => void;
}

export function GlobalOverlays({
  currentRoute,
  pageTitle,
  onNavigate,
  callbackOpen,
  callbackContext,
  onCloseCallback,
}: GlobalOverlaysProps) {
  const [cookieDismissed, setCookieDismissed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('ve_cookie_consent') !== null;
    } catch {
      return false;
    }
  });
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Callback modal form state
  const [cbPhone, setCbPhone] = useState('');
  const [cbClinic, setCbClinic] = useState('noida');
  const [cbError, setCbError] = useState('');
  const [cbSentRef, setCbSentRef] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCookieChoice = (choice: 'all' | 'essential') => {
    try {
      localStorage.setItem('ve_cookie_consent', choice);
    } catch {
      // ignore storage errors
    }
    setCookieDismissed(true);
  };

  const handleCallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCbError('');
    const digits = cbPhone.replace(/[\s\-()]/g, '');
    if (!/^\+?\d{10,14}$/.test(digits)) {
      setCbError('Please enter a valid 10–14 digit mobile or WhatsApp number.');
      return;
    }
    setCbSentRef(`VE-CB-${Math.floor(10000 + Math.random() * 90000)}`);
  };

  const resetAndCloseCallback = () => {
    setCbError('');
    setCbSentRef(null);
    onCloseCallback();
  };

  const contextWhatsApp = buildWhatsAppUrl(
    `Hello Visual Eyez India, I am viewing "${pageTitle}" (${currentRoute}) and would like to speak with a vision specialist.`
  );

  return (
    <>
      {/* Floating Bottom-Left Vision Playground Pill */}
      {currentRoute !== '/' && currentRoute !== '/vision-playground' && (
        <button
          type="button"
          onClick={() => onNavigate('/vision-playground')}
          title="Explore the Interactive Vision Playground"
          className="fixed bottom-20 md:bottom-6 left-4 z-30 inline-flex items-center gap-2 rounded-full border border-ve-blue/40 bg-ve-navy/95 px-3.5 py-2.5 text-xs font-semibold text-white shadow-lg backdrop-blur-md hover:bg-ve-blue-dark transition-all cursor-pointer"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ve-blue text-white">
            <Glasses className="h-3.5 w-3.5" />
          </span>
          <span className="hidden sm:inline">Vision Playground</span>
        </button>
      )}

      {/* Floating Scroll-to-Top Button */}
      {showScrollTop && (
        <button
          type="button"
          aria-label="Scroll back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-20 md:bottom-6 right-4 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full border border-ve-border bg-white text-ve-ink shadow-lg hover:border-ve-blue hover:bg-ve-blue-soft transition-colors cursor-pointer"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      {/* Mobile Sticky Bottom 3-Button Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-slate-800 bg-ve-navy text-white md:hidden">
        <button
          type="button"
          onClick={() => onNavigate('/appointment')}
          className="flex min-h-[54px] items-center justify-center gap-1.5 bg-ve-blue-dark text-xs font-semibold text-white cursor-pointer"
        >
          <CalendarCheck className="h-4 w-4" />
          <span>Book</span>
        </button>
        <a
          href={contextWhatsApp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[54px] items-center justify-center gap-1.5 bg-ve-green text-xs font-semibold text-white"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
        <a
          href={`tel:${PRIMARY_PHONE.replace(/\s+/g, '')}`}
          className="flex min-h-[54px] items-center justify-center gap-1.5 bg-ve-navy text-xs font-semibold text-white"
        >
          <Phone className="h-4 w-4 text-ve-orange" />
          <span>Call</span>
        </a>
      </div>

      {/* DPDP Cookie Consent Banner */}
      {!cookieDismissed && (
        <div
          role="dialog"
          aria-label="Cookie preference notice"
          className="fixed bottom-16 md:bottom-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-2xl rounded-2xl border border-ve-border bg-white p-4 sm:p-5 shadow-2xl"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1 text-xs text-ve-ink-muted">
              <p className="font-display text-sm font-bold text-ve-ink">
                We respect your privacy (DPDP Act 2023)
              </p>
              <p className="leading-relaxed">
                Visual Eyez India uses essential storage for reading preferences and survey progress.{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('/privacy')}
                  className="font-semibold text-ve-blue-dark underline cursor-pointer"
                >
                  Privacy Policy
                </button>
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleCookieChoice('essential')}
                className="rounded-lg border border-ve-border px-3 py-2 text-xs font-semibold text-ve-ink hover:bg-ve-surface cursor-pointer"
              >
                Essential Only
              </button>
              <button
                type="button"
                onClick={() => handleCookieChoice('all')}
                className="rounded-lg bg-ve-navy px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Callback Bottom-Sheet / Modal */}
      {callbackOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Request a specialist callback"
          onClick={resetAndCloseCallback}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 p-0 sm:p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-t-2xl sm:rounded-2xl border border-ve-border bg-white p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-ve-blue-dark">
                  Visual Eyez Patient Care Team
                </p>
                <h2 className="font-display text-xl font-bold text-ve-ink mt-0.5">
                  Want a specialist to explain this result?
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close callback popup"
                onClick={resetAndCloseCallback}
                className="rounded-lg border border-ve-border p-1.5 text-slate-600 hover:bg-ve-surface cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {callbackContext && (
              <div className="rounded-lg bg-ve-blue-soft border border-ve-border px-3 py-2 text-xs text-ve-ink">
                <span className="font-semibold">Topic: </span>
                {callbackContext}
              </div>
            )}

            {cbSentRef ? (
              <div className="rounded-xl border border-ve-green/40 bg-ve-green-soft p-4 space-y-2">
                <div className="flex items-center gap-2 text-sm font-bold text-ve-green">
                  <CheckCircle2 className="h-5 w-5" />
                  <span>Callback Request Confirmed ({cbSentRef})</span>
                </div>
                <p className="text-xs text-ve-ink-muted leading-relaxed">
                  Our coordinator from the selected centre will call <strong>{cbPhone}</strong> within 2 business hours (Mon–Sat, 9:30 AM – 7:00 PM).
                </p>
                <button
                  type="button"
                  onClick={resetAndCloseCallback}
                  className="mt-2 w-full rounded-lg bg-ve-navy py-2.5 text-xs font-semibold text-white cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleCallbackSubmit} className="space-y-3.5">
                <div className="space-y-1">
                  <label htmlFor="cb-phone" className="text-xs font-semibold text-ve-ink">
                    Mobile / WhatsApp Number *
                  </label>
                  <input
                    id="cb-phone"
                    type="tel"
                    required
                    value={cbPhone}
                    onChange={(e) => setCbPhone(e.target.value)}
                    placeholder="e.g. +91 98765 43210"
                    className="w-full rounded-lg border border-ve-border bg-white px-3.5 py-2.5 text-sm text-ve-ink focus:border-ve-blue focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="cb-clinic" className="text-xs font-semibold text-ve-ink">
                    Preferred Centre
                  </label>
                  <select
                    id="cb-clinic"
                    value={cbClinic}
                    onChange={(e) => setCbClinic(e.target.value)}
                    className="w-full rounded-lg border border-ve-border bg-white px-3.5 py-2.5 text-sm text-ve-ink focus:border-ve-blue focus:outline-none"
                  >
                    {CLINIC_LOCATIONS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.city}
                      </option>
                    ))}
                    <option value="telehealth">Online / Telehealth Consultation</option>
                  </select>
                </div>

                {cbError && <p className="text-xs font-medium text-ve-magenta">{cbError}</p>}

                <ShimmerButton type="submit" variant="secondary" className="w-full py-3 rounded-full">
                  <Phone className="h-4 w-4" />
                  <span>Call Me Back</span>
                </ShimmerButton>

                <p className="text-[11px] text-slate-500 text-center">
                  Protected under our{' '}
                  <button
                    type="button"
                    onClick={() => {
                      resetAndCloseCallback();
                      onNavigate('/privacy');
                    }}
                    className="underline text-ve-blue-dark cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                  . Zero spam.
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
