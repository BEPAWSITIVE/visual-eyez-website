import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { IMAGES, PageRoute } from '../data/visualEyezData';
import { ResilientImage, ShimmerButton } from './ui/kokonut/MotionPrimitives';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const NAV_LINKS: { route: PageRoute; label: string }[] = [
  { route: '/', label: 'Home' },
  { route: '/treatments', label: 'Treatments' },
  { route: '/evaluation', label: 'Evaluation' },
  { route: '/about', label: 'About' },
  { route: '/locations', label: 'Locations' },
];

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (route: PageRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-xs">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Official Visual Eyez Logo (no clinic names on header) */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          aria-label="Visual Eyez Home"
          className="inline-flex items-center shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-ve-blue rounded"
        >
          <ResilientImage
            src={IMAGES.logoLightBg}
            alt="Visual Eyez — Complete Vision & Eye Care Solutions"
            fallbackTitle="Visual Eyez"
            className="h-8 sm:h-10 w-auto object-contain"
          />
        </a>

        {/* Zone 2: Larger single-line navigation buttons */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-2 lg:gap-4">
          {NAV_LINKS.map((item) => {
            const active = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.route);
                }}
                className={`relative rounded-lg px-3.5 py-2.5 text-[15px] lg:text-base font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-ve-blue ${
                  active
                    ? 'bg-ve-blue-soft text-ve-blue-dark'
                    : 'text-ve-ink hover:bg-ve-surface hover:text-ve-blue-dark'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-ve-blue transition-transform duration-200 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Larger Primary Action Button */}
        <div className="flex items-center gap-3 shrink-0">
          <ShimmerButton
            variant="secondary"
            onClick={() => handleNav('/contact')}
            className="hidden sm:inline-flex px-6 py-3 text-sm lg:text-base"
          >
            Book Evaluation
          </ShimmerButton>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-ve-border text-ve-ink hover:bg-ve-blue-soft md:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-ve-blue"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Crisp Brand-Spectrum Lining Directly Below Navbar */}
      <div aria-hidden="true" className="h-[3px] w-full ve-logo-lining" />

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-ve-border bg-white px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => {
              const active = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.route);
                  }}
                  className={`flex min-h-[48px] items-center rounded-lg px-4 text-base font-semibold transition-colors ${
                    active ? 'bg-ve-blue-soft text-ve-blue-dark' : 'text-ve-ink hover:bg-ve-surface'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="/symptom-check"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/symptom-check');
              }}
              className={`flex min-h-[48px] items-center rounded-lg px-4 text-base font-semibold transition-colors ${
                currentRoute === '/symptom-check'
                  ? 'bg-ve-blue-soft text-ve-blue-dark'
                  : 'text-ve-ink hover:bg-ve-surface'
              }`}
            >
              Symptom Check
            </a>
            <div className="pt-2">
              <ShimmerButton
                variant="secondary"
                onClick={() => handleNav('/contact')}
                className="w-full min-h-[48px] text-base"
              >
                Book Evaluation
              </ShimmerButton>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
