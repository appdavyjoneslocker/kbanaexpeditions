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
import type { ThemeMode } from './components/ThemeToggle';
import { ProposalEditorialBW } from './proposals/ProposalEditorialBW';
import { BRAND_IMAGES } from './config/brand';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  const param = new URLSearchParams(window.location.search).get('v')?.toLowerCase();
  if (param === '2' || param === 'editorial-bn' || param === 'light') {
    return 'light';
  }
  return 'dark';
}

export default function App() {
  const [themeMode, setThemeMode] = useState<ThemeMode>(getInitialTheme);
  const [selectedDestination, setSelectedDestination] =
    useState<Destination2027>('Mar Rojo');
  const [focusTrigger, setFocusTrigger] = useState(0);

  useEffect(() => {
    const cleanUrl = window.location.origin + window.location.pathname;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = cleanUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = cleanUrl;
  }, []);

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
  }, [themeMode]);

  const toggleTheme = () => {
    const nextTheme: ThemeMode = themeMode === 'dark' ? 'light' : 'dark';
    setThemeMode(nextTheme);
    const url = new URL(window.location.href);
    if (nextTheme === 'dark') {
      url.searchParams.delete('v');
    } else {
      url.searchParams.set('v', '2');
    }
    window.history.replaceState({}, '', url.toString());
  };

  const scrollToForm = (destination: Destination2027 = 'Mar Rojo') => {
    setSelectedDestination(destination);
    setFocusTrigger((prev) => prev + 1);
    const el = document.getElementById('inscripcion');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (themeMode === 'light') {
    return (
      <ProposalEditorialBW
        selectedDestination={selectedDestination}
        focusTrigger={focusTrigger}
        onNavigateToForm={scrollToForm}
        onToggleTheme={toggleTheme}
      />
    );
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-[#000000] text-[#F4F4F0] selection:bg-[#F4F4F0] selection:text-[#000000]">
      <Navbar onToggleTheme={toggleTheme} />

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
  );
}
