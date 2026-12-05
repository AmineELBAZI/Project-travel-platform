
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useI18n } from '@/i18n/I18nContext';
import LanguageSelector from './LanguageSelector';
import BrandLogo from './BrandLogo';

export default function Navbar() {
  const { t } = useI18n();
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);

    onScroll();
    window.addEventListener('scroll', onScroll);

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu when navigating
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/#about', label: t('nav.about') },
    { to: '/#experiences', label: t('nav.experiences') },
    { to: '/services', label: t('nav.services') },
    { to: '/contact', label: t('nav.contact') },
  ];

  const handleHomeClick = () => {
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleMobileNavigation = (to: string) => {
    if (to === '/') handleHomeClick();
    setMobileOpen(false);
  };

  const isHome = location.pathname === '/';
  const solid = scrolled || !isHome || mobileOpen;

  return (
      <header
          className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
              solid
                  ? 'bg-navy-dark/95 py-3 shadow-lg shadow-navy-dark/20 backdrop-blur-md'
                  : 'bg-gradient-to-b from-navy-dark/55 to-transparent py-5'
          }`}
      >
        <nav className="mx-auto flex max-w-8xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
          <BrandLogo />

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-3 lg:flex xl:gap-6">
            {navLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={item.to === '/' ? handleHomeClick : undefined}
                className="whitespace-nowrap text-sm font-medium text-white/90 transition-colors hover:text-gold"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* DESKTOP ACTIONS */}
          <div className="hidden items-center gap-3 lg:flex">
            <LanguageSelector light />

            <Link
                to="/contact"
                className="rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-navy-dark transition-colors duration-300 hover:bg-gold-hover"
            >
              {t('nav.bookNow')}
            </Link>
          </div>

          {/* MOBILE ACTIONS */}
          <div className="flex items-center gap-2 lg:hidden">

            {/* LANGUAGE SELECTOR ALWAYS VISIBLE ON MOBILE */}
            <div className="flex shrink-0 items-center">
              <LanguageSelector light />
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
                type="button"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
            >
              {mobileOpen ? (
                  <X className="h-6 w-6" />
              ) : (
                  <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </nav>

        {/* MOBILE MENU */}
        <div
            id="mobile-navigation"
            className={`absolute inset-x-0 top-full overflow-hidden transition-all duration-300 lg:hidden ${
                mobileOpen
                    ? 'visible max-h-[80vh] opacity-100'
                    : 'invisible max-h-0 opacity-0'
            }`}
        >
          <div className="mx-4 mt-2 max-h-[75vh] overflow-y-auto rounded-2xl border border-white/10 bg-navy-dark/95 p-4 shadow-xl shadow-black/20 backdrop-blur-xl">

            {/* MOBILE LINKS */}
            <div className="flex flex-col gap-1">
              {navLinks.map((item) => (
                  <Link
                      key={item.to}
                      to={item.to}
                      className="rounded-xl px-4 py-3 text-base font-medium text-white/90 transition-colors hover:bg-white/5 hover:text-gold"
                      onClick={() => handleMobileNavigation(item.to)}
                  >
                    {item.label}
                  </Link>
              ))}
            </div>

            {/* MOBILE BOOKING BUTTON */}
            <div className="mt-4 border-t border-white/10 pt-4">
              <Link
                  to="/contact"
                  className="flex w-full items-center justify-center rounded-full bg-gold px-5 py-3 text-sm font-semibold text-navy-dark transition-colors hover:bg-gold-hover"
              >
                {t('nav.bookNow')}
              </Link>
            </div>

          </div>
        </div>
      </header>
  );
}
