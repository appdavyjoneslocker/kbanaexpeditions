import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturedExpedition } from './components/FeaturedExpedition';
import { ExperienceSection } from './components/ExperienceSection';
import { UpcomingDestinations } from './components/UpcomingDestinations';
import { FaqSection } from './components/FaqSection';
import {
  RegistrationSection,
  type Destination2027,
} from './components/RegistrationSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedDestination, setSelectedDestination] =
    useState<Destination2027>('Mar Rojo');
  const [focusTrigger, setFocusTrigger] = useState(0);

  useEffect(() => {
    const hash = window.location.hash.toLowerCase();
    if (hash === '#form' || hash === '#inscripcion') {
      const timer = setTimeout(() => {
        const el = document.getElementById('inscripcion');
        if (el) {
          el.scrollIntoView({ behavior: 'auto', block: 'start' });
        }
      }, 120);
      return () => clearTimeout(timer);
    }
  }, []);

  const scrollToForm = (destination: Destination2027 = 'Mar Rojo') => {
    setSelectedDestination(destination);
    setFocusTrigger((prev) => prev + 1);
    const el = document.getElementById('inscripcion');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#000000] text-[#F4F4F0] selection:bg-[#F4F4F0] selection:text-[#000000]">
      <Navbar />

      <main>
        <HeroSection onNavigateToForm={() => scrollToForm('Mar Rojo')} />
        <FeaturedExpedition onNavigateToForm={() => scrollToForm('Mar Rojo')} />
        <ExperienceSection />
        <UpcomingDestinations onNavigateToForm={scrollToForm} />
        <FaqSection />
        <RegistrationSection
          selectedDestination={selectedDestination}
          focusTrigger={focusTrigger}
        />
      </main>

      <Footer onNavigateToForm={() => scrollToForm('Puedo ir a los dos')} />
    </div>
  );
}
