import { useEffect, useState } from 'react';
import { type Project } from './data/content';
import { watchReveals } from './lib/dom';
import { scrollToTarget, startScroll } from './lib/scroll';
import { Navbar, type AppRoute } from './components/Navbar';
import { HeroStage } from './components/HeroStage';
import { PhilosophySection } from './components/PhilosophySection';
import { PortfolioReel } from './components/PortfolioReel';
import { SelectedWorks } from './components/SelectedWorks';
import { ProcessPath } from './components/ProcessPath';
import { AwardsSection } from './components/AwardsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TeamSection } from './components/TeamSection';
import { ContactFooter } from './components/ContactFooter';
import { ProjectDrawer } from './components/ProjectDrawer';
import { BrandPage } from './components/BrandPage';
import { ServicesPage } from './components/ServicesPage';
import { TestimonialsPage } from './components/TestimonialsPage';

function getBasePath(): string {
  const base = import.meta.env.BASE_URL || '/';
  return base.endsWith('/') ? base.slice(0, -1) : base;
}

function getInitialRoute(): AppRoute {
  const base = getBasePath().toLowerCase();
  let path = window.location.pathname.toLowerCase();
  if (base && path.startsWith(base)) {
    path = path.slice(base.length) || '/';
  }
  const hash = window.location.hash.toLowerCase();
  if (path === '/services' || hash === '#services' || hash === '#/services') {
    return 'services';
  }
  if (path === '/testimonials' || hash === '#testimonials' || hash === '#/testimonials') {
    return 'testimonials';
  }
  if (path === '/brand' || hash === '#brand' || hash === '#/brand') {
    return 'brand';
  }
  return 'home';
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(getInitialRoute);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [prefillNote, setPrefillNote] = useState<string>('');

  // Single Scrolltide rAF + Lenis scroll engine for the entire page
  useEffect(() => {
    return startScroll();
  }, []);

  // Re-attach reveal observer whenever the active route mounts
  useEffect(() => {
    return watchReveals(document);
  }, [route]);

  // Keep browser history in sync for /, /services, /testimonials, /brand
  useEffect(() => {
    const onPop = () => setRoute(getInitialRoute());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigateRoute = (next: AppRoute) => {
    setRoute(next);
    const base = getBasePath();
    const targetUrl = next === 'home' ? `${base || ''}/` : `${base}/${next}`;
    try {
      window.history.pushState({}, '', targetUrl);
    } catch {
      // Ignore history errors in restricted preview origins
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleEnquireWithNote = (note: string) => {
    setSelectedProject(null);
    setPrefillNote(note);
    if (route !== 'home') {
      navigateRoute('home');
      window.setTimeout(() => scrollToTarget('#contact'), 120);
    } else {
      window.setTimeout(() => scrollToTarget('#contact'), 100);
    }
  };

  const handleEnquireProject = (project: Project) => {
    handleEnquireWithNote(
      `Enquiring regarding a project inspired by ${project.title} (${project.suburb} — ${project.scope}).`,
    );
  };

  return (
    <div className="min-h-screen bg-[#111210] text-[#171614]">
      <Navbar activeRoute={route} onNavigateRoute={navigateRoute} />

      {route === 'brand' && <BrandPage onBack={() => navigateRoute('home')} />}

      {route === 'services' && (
        <ServicesPage
          onBackHome={() => navigateRoute('home')}
          onEnquireService={(serviceName) =>
            handleEnquireWithNote(`Enquiring regarding ${serviceName} with Anderson Homes.`)
          }
        />
      )}

      {route === 'testimonials' && (
        <TestimonialsPage
          onBackHome={() => navigateRoute('home')}
          onEnquire={() =>
            handleEnquireWithNote('Enquiring to arrange a private consultation with Anderson Homes.')
          }
        />
      )}

      {route === 'home' && (
        <main>
          <HeroStage />
          <PhilosophySection onOpenServices={() => navigateRoute('services')} />
          <PortfolioReel onSelectProject={setSelectedProject} />
          <SelectedWorks onSelectProject={setSelectedProject} />
          <ProcessPath />
          <AwardsSection />
          <TestimonialsSection onOpenTestimonials={() => navigateRoute('testimonials')} />
          <TeamSection />
          <ContactFooter
            prefillNote={prefillNote}
            onOpenBrandPage={() => navigateRoute('brand')}
            onNavigateRoute={navigateRoute}
          />
        </main>
      )}

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onEnquireProject={handleEnquireProject}
      />
    </div>
  );
}

export default App;
