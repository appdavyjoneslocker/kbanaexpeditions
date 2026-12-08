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
import { EditorialBanner } from './components/EditorialBanner';
import {
  ProposalSwitcher,
  type ProposalId,
} from './components/ProposalSwitcher';
import { ProposalEditorialBW } from './proposals/ProposalEditorialBW';
import { BRAND_IMAGES } from './config/brand';

function getInitialProposal(): ProposalId {
  if (typeof window === 'undefined') return 'monolito';
  const param = new URLSearchParams(window.location.search).get('v')?.toLowerCase();
  if (param === '2' || param === 'editorial-bn') return 'editorial-bn';
  return 'monolito';
}

export default function App() {
  const [activeProposal, setActiveProposal] =
    useState<ProposalId>(getInitialProposal);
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
  }, [activeProposal]);

  const handleSelectProposal = (nextId: ProposalId) => {
    setActiveProposal(nextId);
    const url = new URL(window.location.href);
    if (nextId === 'monolito') {
      url.searchParams.delete('v');
    } else {
      url.searchParams.set('v', '2');
    }
    window.history.replaceState({}, '', url.toString());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToForm = (destination: Destination2027 = 'Mar Rojo') => {
    setSelectedDestination(destination);
    setFocusTrigger((prev) => prev + 1);
    const el = document.getElementById('inscripcion');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {activeProposal === 'editorial-bn' ? (
        <ProposalEditorialBW
          selectedDestination={selectedDestination}
          focusTrigger={focusTrigger}
          onNavigateToForm={scrollToForm}
        />
      ) : (
        <div className="min-h-screen overflow-x-clip bg-[#000000] text-[#F4F4F0] selection:bg-[#F4F4F0] selection:text-[#000000]">
          <Navbar />

          <main>
            <HeroSection onNavigateToForm={() => scrollToForm('Mar Rojo')} />
            <FeaturedExpedition onNavigateToForm={() => scrollToForm('Mar Rojo')} />

            <EditorialBanner
              image={BRAND_IMAGES.snowboardPeak}
              alt="Snowboarder frente a cumbres nevadas"
              metaLeft="MNTN · Nieve & Altura"
              headline="Salir. Explorar. Competir. Bailar."
              handwrittenNote="Siempre en movimiento"
              accentColor="#4A6B82"
              objectPosition="object-[center_42%]"
            />

            <ExperienceSection />

            <EditorialBanner
              image={BRAND_IMAGES.desertDunes}
              alt="Sandboard al atardecer sobre dunas y oasis"
              metaLeft="ADVNTR · Dunas & Atardecer"
              headline="No viajamos para desconectar. Viajamos para conectar."
              handwrittenNote="Con el lugar y el cuerpo"
              accentColor="#C87A3B"
              objectPosition="object-[center_62%]"
            />

            <UpcomingDestinations onNavigateToForm={scrollToForm} />

            <FaqSection />

            <RegistrationSection
              selectedDestination={selectedDestination}
              focusTrigger={focusTrigger}
              theme="dark"
            />
          </main>

          <Footer onNavigateToForm={() => scrollToForm('Puedo ir a los dos')} />
        </div>
      )}

      <ProposalSwitcher
        activeProposal={activeProposal}
        onSelectProposal={handleSelectProposal}
      />
    </>
  );
}
