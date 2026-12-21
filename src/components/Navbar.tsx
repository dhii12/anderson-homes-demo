import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { SITE } from '../data/content';
import { scrollToTarget } from '../lib/scroll';
import { BrandMark } from './BrandMark';

export type AppRoute = 'home' | 'services' | 'testimonials' | 'brand';

interface NavbarProps {
  activeRoute: AppRoute;
  onNavigateRoute: (route: AppRoute) => void;
}

export function Navbar({ activeRoute, onNavigateRoute }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleHomeAnchor = (href: string) => {
    setMenuOpen(false);
    if (activeRoute !== 'home') {
      onNavigateRoute('home');
      window.setTimeout(() => scrollToTarget(href), 90);
    } else {
      scrollToTarget(href);
    }
  };

  const handleRoute = (route: AppRoute) => {
    setMenuOpen(false);
    onNavigateRoute(route);
  };

  const isSolid = scrolled || activeRoute !== 'home' || menuOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          isSolid
            ? 'bg-[#111210]/94 text-[#F4F0E8] border-b border-white/10 backdrop-blur-md'
            : 'bg-gradient-to-b from-[#111210]/70 via-[#111210]/25 to-transparent text-[#F4F0E8]'
        }`}
      >
        <div className="container-arch flex h-[74px] items-center justify-between gap-6">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setMenuOpen(false);
              if (activeRoute !== 'home') {
                onNavigateRoute('home');
              } else {
                scrollToTarget(0);
              }
            }}
            className="flex items-center gap-3 text-[#F4F0E8] whitespace-nowrap shrink-0"
            aria-label="Anderson Homes — Home"
          >
            <BrandMark className="h-6 w-auto" />
            <span className="text-[0.8125rem] font-medium tracking-[0.22em] uppercase">
              Anderson Homes
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-[0.875rem] text-[#F4F0E8]/80"
          >
            <a
              href="#residences"
              onClick={(e) => {
                e.preventDefault();
                handleHomeAnchor('#residences');
              }}
              className="whitespace-nowrap hover:text-[#F4F0E8] transition-colors duration-200"
            >
              Residences
            </a>
            <button
              type="button"
              onClick={() => handleRoute('services')}
              className={`whitespace-nowrap cursor-pointer transition-colors duration-200 ${
                activeRoute === 'services'
                  ? 'text-[#C8A46E] font-medium'
                  : 'hover:text-[#F4F0E8]'
              }`}
            >
              Services
            </button>
            <a
              href="#process"
              onClick={(e) => {
                e.preventDefault();
                handleHomeAnchor('#process');
              }}
              className="whitespace-nowrap hover:text-[#F4F0E8] transition-colors duration-200"
            >
              Process
            </a>
            <button
              type="button"
              onClick={() => handleRoute('testimonials')}
              className={`whitespace-nowrap cursor-pointer transition-colors duration-200 ${
                activeRoute === 'testimonials'
                  ? 'text-[#C8A46E] font-medium'
                  : 'hover:text-[#F4F0E8]'
              }`}
            >
              Testimonials
            </button>
            <a
              href="#team"
              onClick={(e) => {
                e.preventDefault();
                handleHomeAnchor('#team');
              }}
              className="whitespace-nowrap hover:text-[#F4F0E8] transition-colors duration-200"
            >
              Team
            </a>
            <button
              type="button"
              onClick={() => handleRoute(activeRoute === 'brand' ? 'home' : 'brand')}
              className={`whitespace-nowrap cursor-pointer transition-colors duration-200 ${
                activeRoute === 'brand'
                  ? 'text-[#C8A46E] font-medium'
                  : 'text-[#F4F0E8]/60 hover:text-[#F4F0E8]'
              }`}
            >
              Brand System
            </button>
          </nav>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href={SITE.phoneOfficeHref}
              className="inline-flex items-center gap-2 text-[0.8125rem] font-mono tracking-[0.06em] text-[#F4F0E8]/80 hover:text-[#F4F0E8] px-3 py-2 whitespace-nowrap transition-colors duration-200"
            >
              <Phone className="w-3.5 h-3.5 text-[#C8A46E]" />
              <span>{SITE.phoneOffice}</span>
            </a>
            <button
              type="button"
              onClick={() => handleHomeAnchor('#contact')}
              className="btn-pill btn-pill-light !py-2.5 !px-5 !text-[0.8125rem] whitespace-nowrap"
            >
              Enquire
            </button>
          </div>

          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/20 text-[#F4F0E8]"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile full-height architectural drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#111210] text-[#F4F0E8] pt-[96px] pb-10 px-6 flex flex-col justify-between lg:hidden overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col divide-y divide-white/10">
            <button
              type="button"
              onClick={() => handleRoute('home')}
              className={`flex items-baseline justify-between py-4 text-[1.6rem] font-light tracking-[-0.02em] text-left ${
                activeRoute === 'home' ? 'text-[#C8A46E]' : ''
              }`}
            >
              <span>Home</span>
              <span className="font-mono-hud text-[#C8A46E]">01</span>
            </button>
            <button
              type="button"
              onClick={() => handleRoute('services')}
              className={`flex items-baseline justify-between py-4 text-[1.6rem] font-light tracking-[-0.02em] text-left ${
                activeRoute === 'services' ? 'text-[#C8A46E]' : ''
              }`}
            >
              <span>Services</span>
              <span className="font-mono-hud text-[#C8A46E]">02</span>
            </button>
            <a
              href="#residences"
              onClick={(e) => {
                e.preventDefault();
                handleHomeAnchor('#residences');
              }}
              className="flex items-baseline justify-between py-4 text-[1.6rem] font-light tracking-[-0.02em]"
            >
              <span>Residences</span>
              <span className="font-mono-hud text-[#C8A46E]">03</span>
            </a>
            <button
              type="button"
              onClick={() => handleRoute('testimonials')}
              className={`flex items-baseline justify-between py-4 text-[1.6rem] font-light tracking-[-0.02em] text-left ${
                activeRoute === 'testimonials' ? 'text-[#C8A46E]' : ''
              }`}
            >
              <span>Testimonials</span>
              <span className="font-mono-hud text-[#C8A46E]">04</span>
            </button>
            <a
              href="#team"
              onClick={(e) => {
                e.preventDefault();
                handleHomeAnchor('#team');
              }}
              className="flex items-baseline justify-between py-4 text-[1.6rem] font-light tracking-[-0.02em]"
            >
              <span>Team</span>
              <span className="font-mono-hud text-[#C8A46E]">05</span>
            </a>
            <button
              type="button"
              onClick={() => handleRoute('brand')}
              className={`flex items-baseline justify-between py-4 text-[1.6rem] font-light tracking-[-0.02em] text-left ${
                activeRoute === 'brand' ? 'text-[#C8A46E]' : 'text-[#A39D93]'
              }`}
            >
              <span>Brand System</span>
              <span className="font-mono-hud text-[#C8A46E]">SPEC</span>
            </button>
          </div>

          <div className="pt-8 border-t border-white/10 space-y-4">
            <div className="font-mono-hud text-[#A39D93]">{SITE.address}</div>
            <div className="flex flex-wrap gap-3">
              <a href={SITE.phoneOfficeHref} className="btn-pill btn-pill-outline-light">
                <Phone className="w-4 h-4 text-[#C8A46E]" />
                {SITE.phoneOffice}
              </a>
              <button
                type="button"
                onClick={() => handleHomeAnchor('#contact')}
                className="btn-pill btn-pill-light"
              >
                Arrange consultation
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
