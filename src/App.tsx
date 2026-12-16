import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { TreatmentDetailModal } from './components/TreatmentDetailModal';
import { HomePage } from './pages/HomePage';
import { TreatmentsPage } from './pages/TreatmentsPage';
import { EvaluationPage } from './pages/EvaluationPage';
import { SymptomCheckPage } from './pages/SymptomCheckPage';
import { AboutPage } from './pages/AboutPage';
import { LocationsAndContactPage } from './pages/LocationsAndContactPage';
import { PageRoute, TreatmentProgram } from './data/visualEyezData';

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/treatments',
  '/evaluation',
  '/symptom-check',
  '/about',
  '/locations',
  '/contact',
];

function normalizeRoute(pathname: string): PageRoute {
  if (VALID_ROUTES.includes(pathname as PageRoute)) {
    return pathname as PageRoute;
  }
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    normalizeRoute(typeof window !== 'undefined' ? window.location.pathname : '/')
  );
  const [selectedProgramModal, setSelectedProgramModal] =
    useState<TreatmentProgram | null>(null);
  const [bookingClinicId, setBookingClinicId] = useState<string>('noida');
  const [bookingProgramTitle, setBookingProgramTitle] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (nextRoute: PageRoute) => {
    if (nextRoute !== route) {
      window.history.pushState({}, '', nextRoute);
      setRoute(nextRoute);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookWithClinic = (clinicId: string) => {
    setBookingClinicId(clinicId);
    navigate('/contact');
  };

  const handleBookProgram = (programTitle: string) => {
    setBookingProgramTitle(programTitle);
    navigate('/contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar currentRoute={route} onNavigate={navigate} />

      <main className="flex-1">
        {route === '/' && (
          <HomePage
            onNavigate={navigate}
            onSelectProgram={setSelectedProgramModal}
            onBookWithClinic={handleBookWithClinic}
          />
        )}

        {route === '/treatments' && (
          <TreatmentsPage
            onNavigate={navigate}
            onSelectProgram={setSelectedProgramModal}
            onBookProgram={handleBookProgram}
          />
        )}

        {route === '/evaluation' && <EvaluationPage onNavigate={navigate} />}

        {route === '/symptom-check' && (
          <SymptomCheckPage onBookProgram={handleBookProgram} />
        )}

        {route === '/about' && <AboutPage onNavigate={navigate} />}

        {route === '/locations' && (
          <LocationsAndContactPage
            mode="locations"
            preselectedClinicId={bookingClinicId}
            preselectedProgram={bookingProgramTitle}
          />
        )}

        {route === '/contact' && (
          <LocationsAndContactPage
            mode="contact"
            preselectedClinicId={bookingClinicId}
            preselectedProgram={bookingProgramTitle}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />

      <TreatmentDetailModal
        program={selectedProgramModal}
        onClose={() => setSelectedProgramModal(null)}
        onBookProgram={handleBookProgram}
      />
    </div>
  );
}
