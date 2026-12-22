import React from 'react';
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  buildWhatsAppUrl,
  CLINIC_LOCATIONS,
  IMAGES,
  OFFICIAL_EMAIL,
  PageRoute,
  PRIMARY_PHONE,
  TELEHEALTH_CITIES,
} from '../data/visualEyezData';
import { ResilientImage } from './ui/kokonut/MotionPrimitives';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

const ACCREDITATION_BADGES = [
  'WCO President-Elect',
  'APCO Leadership',
  'IOA Secretary General',
  'LVPEI Low Vision Fellow',
  'Eye Gurukul',
  'Special Olympics AP',
];

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (e: React.MouseEvent, route: PageRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="bg-ve-navy text-slate-200 border-t border-slate-800 pb-16 md:pb-0">
      <div aria-hidden="true" className="h-[3px] w-full ve-logo-lining" />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Brand + Accreditations */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="inline-block"
              aria-label="Visual Eyez India Home"
            >
              <ResilientImage
                src={IMAGES.logoDarkBg}
                alt="Visual Eyez India — Complete Vision and Eye Care Solutions"
                fallbackTitle="Visual Eyez India"
                className="h-9 w-auto object-contain"
              />
            </a>
            <p className="text-sm leading-relaxed text-slate-300 max-w-sm">
              Non-surgical Vision Therapy, Neuro-Optometric Rehabilitation, Low Vision Care, and Myopia Management led by Dr. Rajeev Prasad (MC.Optom, FLVPEI).
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {ACCREDITATION_BADGES.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-slate-700 bg-slate-800/70 px-2.5 py-1 text-[11px] font-medium text-sky-200"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Links & Surveys */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-display text-sm font-semibold text-white">Quick Links</h2>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
              {[
                { route: '/' as PageRoute, label: 'Home' },
                { route: '/about' as PageRoute, label: 'About Visual Eyez' },
                { route: '/doctors' as PageRoute, label: 'Dr. Rajeev Prasad' },
                { route: '/treatments' as PageRoute, label: 'All Services' },
                { route: '/vision-playground' as PageRoute, label: 'Vision Playground' },
                { route: '/understand-your-vision' as PageRoute, label: 'Understand Your Vision' },
                { route: '/evaluation' as PageRoute, label: 'Evaluation Process' },
                { route: '/symptom-check' as PageRoute, label: 'Symptom Screener' },
                { route: '/myopia-vision-simulator' as PageRoute, label: 'Myopia Simulator' },
                { route: '/eye-power-explainer' as PageRoute, label: 'Eye Power Explainer' },
                { route: '/clinical-outcomes' as PageRoute, label: 'Clinical Outcomes' },
                { route: '/testimonials' as PageRoute, label: 'Patient Reviews' },
                { route: '/faq' as PageRoute, label: 'FAQs' },
              ].map((link) => (
                <li key={link.route}>
                  <a
                    href={link.route}
                    onClick={(e) => handleLink(e, link.route)}
                    className="hover:text-ve-blue transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services & Surveys */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-display text-sm font-semibold text-white">Treatments</h2>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
              {[
                { route: '/treatments/amblyopia' as PageRoute, label: 'Lazy Eye (Amblyopia)' },
                { route: '/treatments/strabismus' as PageRoute, label: 'Squint (Strabismus)' },
                { route: '/treatments/neuro-rehab' as PageRoute, label: 'Post-Stroke & TBI Rehab' },
                { route: '/treatments/low-vision' as PageRoute, label: 'Low Vision Aids' },
                { route: '/treatments/myopia-management' as PageRoute, label: 'Myopia & Ortho-K' },
                { route: '/treatments/scleral-lenses' as PageRoute, label: 'Scleral Lenses' },
                { route: '/treatments/convergence-insufficiency' as PageRoute, label: 'Convergence & Strain' },
                { route: '/treatments/sports-vision' as PageRoute, label: 'Sports Vision' },
                { route: '/quality-of-life-survey' as PageRoute, label: 'Quality of Life Survey' },
                { route: '/treatments' as PageRoute, label: 'View All Treatments →' },
              ].map((link) => (
                <li key={link.route}>
                  <a
                    href={link.route}
                    onClick={(e) => handleLink(e, link.route)}
                    className="hover:text-ve-blue transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Locations & Contact */}
          <div className="lg:col-span-4 space-y-3">
            <h2 className="font-display text-sm font-semibold text-white">Centres &amp; Contact</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CLINIC_LOCATIONS.map((clinic) => (
                <div key={clinic.id} className="space-y-0.5 rounded-lg bg-slate-900/60 border border-slate-800 p-2.5">
                  <p className="text-xs font-semibold text-white">{clinic.city}</p>
                  <p className="text-[11px] text-slate-400">{clinic.landmark}</p>
                  <p className="text-[11px] text-sky-300 tabular-nums">{clinic.phone}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {TELEHEALTH_CITIES.slice(0, 5).map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => onNavigate('/telehealth')}
                  className="rounded-full bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300 hover:bg-slate-700 hover:text-white cursor-pointer"
                >
                  {city} (Online)
                </button>
              ))}
            </div>

            <div className="space-y-1.5 pt-1 text-xs text-slate-300">
              <p className="flex items-center gap-2 tabular-nums">
                <Phone className="h-3.5 w-3.5 text-ve-green shrink-0" />
                <span>Helpline: {PRIMARY_PHONE}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-ve-orange shrink-0" />
                <span>{OFFICIAL_EMAIL}</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-ve-blue shrink-0" />
                <span>Mon – Sat · 9:30 AM – 7:00 PM IST</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={buildWhatsAppUrl('Hello Visual Eyez India, I would like to inquire about a consultation.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-ve-green px-3.5 py-1.5 text-xs font-semibold text-white hover:opacity-95"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href="/locations"
                onClick={(e) => handleLink(e, '/locations')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-sky-300 hover:text-white"
              >
                <MapPin className="h-3.5 w-3.5" />
                <span>Directions</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Strip */}
        <div className="mt-10 border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Visual Eyez India. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="/privacy" onClick={(e) => handleLink(e, '/privacy')} className="hover:text-white">
              Privacy Policy
            </a>
            <a href="/terms" onClick={(e) => handleLink(e, '/terms')} className="hover:text-white">
              Terms
            </a>
            <a
              href="/medicaldisclaimer"
              onClick={(e) => handleLink(e, '/medicaldisclaimer')}
              className="hover:text-white"
            >
              Medical Disclaimer
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
