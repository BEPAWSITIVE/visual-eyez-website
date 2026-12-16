import React from 'react';
import { MapPin, Phone, Clock, ArrowUpRight } from 'lucide-react';
import { CLINIC_LOCATIONS, IMAGES, PageRoute } from '../data/visualEyezData';
import { ResilientImage } from './ui/kokonut/MotionPrimitives';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (e: React.MouseEvent, route: PageRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="bg-ve-navy text-slate-200 border-t border-slate-800">
      <div aria-hidden="true" className="h-[3px] w-full ve-logo-lining" />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Mission */}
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
              Specialized Vision Therapy, Neuro-Optometric Rehabilitation, Low Vision Care, and Myopia Management led by Dr. Rajeev Prasad (MC.Optom, FLVPEI).
            </p>
            <div className="pt-1 space-y-2 text-xs text-slate-300">
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-ve-blue shrink-0" />
                <span>Monday – Saturday · 9:30 AM – 7:00 PM</span>
              </p>
              <p className="flex items-center gap-2 tabular-nums">
                <Phone className="h-4 w-4 text-ve-green shrink-0" />
                <span>Noida: +91 120 4730505 · Lajpat Nagar: +91 92052 40505</span>
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-display text-sm font-semibold text-white">Clinical Pages</h2>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <a href="/treatments" onClick={(e) => handleLink(e, '/treatments')} className="hover:text-ve-blue transition-colors">
                  Treatments &amp; Conditions
                </a>
              </li>
              <li>
                <a href="/evaluation" onClick={(e) => handleLink(e, '/evaluation')} className="hover:text-ve-blue transition-colors">
                  4-Stage Functional Evaluation
                </a>
              </li>
              <li>
                <a href="/symptom-check" onClick={(e) => handleLink(e, '/symptom-check')} className="hover:text-ve-blue transition-colors">
                  Self-Assessment Questionnaire
                </a>
              </li>
              <li>
                <a href="/about" onClick={(e) => handleLink(e, '/about')} className="hover:text-ve-blue transition-colors">
                  About Dr. Rajeev Prasad
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => handleLink(e, '/contact')} className="hover:text-ve-blue transition-colors">
                  Book Consultation
                </a>
              </li>
            </ul>
          </div>

          {/* Delhi NCR & Regional Centres */}
          <div className="lg:col-span-5 space-y-3">
            <h2 className="font-display text-sm font-semibold text-white">Our Centres</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CLINIC_LOCATIONS.map((clinic) => (
                <div key={clinic.id} className="space-y-1">
                  <p className="text-sm font-semibold text-white">{clinic.city}</p>
                  <p className="text-xs text-slate-300 leading-relaxed">{clinic.landmark}</p>
                  <p className="text-xs text-sky-300 tabular-nums">{clinic.phone}</p>
                </div>
              ))}
            </div>
            <div className="pt-1">
              <a
                href="/locations"
                onClick={(e) => handleLink(e, '/locations')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 hover:text-white transition-colors"
              >
                <MapPin className="h-3.5 w-3.5" />
                <span>View full clinic addresses &amp; directions</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Visual Eyez India. All rights reserved.</p>
          <p>Noida · Lajpat Nagar New Delhi · Jamshedpur · Patna · Telehealth</p>
        </div>
      </div>
    </footer>
  );
}
