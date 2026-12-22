import { lazy, Suspense, useEffect, useState } from 'react';
import { BRAND_IMAGES } from './config/brand';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutManifesto, FeaturedExpedition } from './components/FeaturedExpedition';
import { EditorialBanner } from './components/EditorialBanner';
import {
  CommunityBand,
  UpcomingExpeditionsBlock,
} from './components/UpcomingDestinations';
import { FaqSection } from './components/FaqSection';
import {
  RegistrationSection,
  type Destination2027,
} from './components/RegistrationSection';
import { Footer } from './components/Footer';
import type { ThemeMode } from './components/ThemeToggle';
import { ErrorBoundary } from './components/ErrorBoundary';

const ProposalEditorialBW = lazy(() =>
  import('./proposals/ProposalEditorialBW').then((m) => ({
    default: m.ProposalEditorialBW,
  }))
);

const InscripcionesAdmin = lazy(() =>
  import('./pages/InscripcionesAdmin').then((m) => ({
    default: m.InscripcionesAdmin,
  }))
);

function getNormalizedPathname(): string {
  if (typeof window === 'undefined') return '/';
  const clean = window.location.pathname.replace(/\/+$/, '');
  return clean || '/';
}

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  const param = new URLSearchParams(window.location.search).get('v');
  if (param === '2' || param === 'editorial-bn' || param === 'light') {
    return 'light';
  }
  return 'dark';
}

export function App() {
  const [pathname, setPathname] = useState<string>(getNormalizedPathname);
  const [themeMode, setThemeMode] = useState<ThemeMode>(getInitialTheme);
  const [selectedDestination, setSelectedDestination] =
    useState<Destination2027>('Mar Rojo');
  const [focusTrigger, setFocusTrigger] = useState(0);

  useEffect(() => {
    const handlePopState = () => setPathname(getNormalizedPathname());
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);
  }, []);

  const toggleTheme = () => {
    setThemeMode((prev) => {
      const next: ThemeMode = prev === 'dark' ? 'light' : 'dark';
      const url = new URL(window.location.href);
      if (next === 'light') {
        url.searchParams.set('v', '2');
      } else {
        url.searchParams.delete('v');
      }
      window.history.replaceState({}, '', url.toString());
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return next;
    });
  };

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToRegistration = (destination?: Destination2027) => {
    if (destination) {
      setSelectedDestination(destination);
    }
    scrollToSection('inscripcion');
    setFocusTrigger((prev) => prev + 1);
  };

  if (pathname === '/inscripciones') {
    return (
      <ErrorBoundary>
        <Suspense fallback={<div className="min-h-screen bg-[#000000]" />}>
          <InscripcionesAdmin />
        </Suspense>
      </ErrorBoundary>
    );
  }

  if (themeMode === 'light') {
    return (
      <ErrorBoundary>
        <Suspense fallback={<div className="min-h-screen bg-[#FFFFFF]" />}>
          <ProposalEditorialBW theme={themeMode} onToggleTheme={toggleTheme} />
        </Suspense>
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-[#000000] text-[#F4F4F0] selection:bg-[#F4F4F0] selection:text-[#000000]">
        <Navbar
          onNavigate={scrollToSection}
          theme={themeMode}
          onToggleTheme={toggleTheme}
        />

        <main>
          <HeroSection
            onRegisterClick={() => scrollToRegistration('Mar Rojo')}
            onExploreClick={() => scrollToSection('expediciones')}
          />

          <AboutManifesto />

          <UpcomingExpeditionsBlock
            onSelectDestination={(dest) => scrollToRegistration(dest)}
          />

          <EditorialBanner
            image={BRAND_IMAGES.mountainBanner}
            alt="Próximamente... nos vamos a la montaña — KBANA Expeditions"
            intrinsic
            intrinsicWidth={719}
            intrinsicHeight={240}
          />

          <RegistrationSection
            selectedDestination={selectedDestination}
            focusTrigger={focusTrigger}
            theme="dark"
          />

          <FeaturedExpedition
            onRegisterClick={() => scrollToRegistration('Mar Rojo')}
          />

          <EditorialBanner
            image={BRAND_IMAGES.snowboardPeak}
            alt="Snowboarder en cumbre nevada — KBANA Expeditions"
            objectPosition="object-[50%_22%]"
          />

          <CommunityBand onRegisterClick={() => scrollToRegistration()} />

          <FaqSection />

          <EditorialBanner
            image={BRAND_IMAGES.desertDunes}
            alt="Explorando dunas al atardecer — KBANA Expeditions"
            objectPosition="object-[50%_40%]"
          />
        </main>

      <Footer onNavigate={scrollToSection} />
      </div>
    </ErrorBoundary>
  );
}

export default App;
