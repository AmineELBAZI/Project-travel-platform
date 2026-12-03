
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Compass } from 'lucide-react';
import { useI18n } from '@/i18n/I18nContext';
import { business } from '@/data/business';
import LanguageSelector from './LanguageSelector';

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

  const navLink = ({ isActive }: { isActive: boolean }) =>
      `relative text-sm font-medium transition-colors
    after:absolute after:-bottom-1 after:start-0 after:h-0.5
    after:rounded-full after:bg-gold after:transition-all after:duration-300 ${
          isActive
              ? 'text-gold after:w-full'
              : 'text-white/90 hover:text-white after:w-0 hover:after:w-full'
      }`;

  const isHome = location.pathname === '/';
  const solid = scrolled || !isHome || mobileOpen;

  const mobileLinks = [
    { to: '/', label: t('nav.home'), end: true },
    { to: '/services', label: t('nav.services'), end: false },
    { to: '/contact', label: t('nav.contact'), end: false },
  ];

  return (
      <header
          className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
              solid
                  ? 'bg-navy-dark/95 shadow-lg shadow-navy-dark/30 backdrop-blur-md py-3'
                  : 'bg-transparent py-5'
          }`}
      >
        <nav className="mx-auto flex max-w-8xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">

          {/* LOGO */}
          <Link
              to="/"
              className="flex shrink-0 items-center gap-2.5"
              aria-label={business.brand}
          >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-navy-dark">
            <Compass className="h-5 w-5 text-gold" />
          </span>

            <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-semibold tracking-wide text-white">
              ATLAS
            </span>
            <span className="text-[0.6rem] font-medium tracking-[0.2em] text-gold">
              BY AYOUB
            </span>
          </span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-8 lg:flex">
            <NavLink to="/" className={navLink} end>
              {t('nav.home')}
            </NavLink>

            <NavLink to="/services" className={navLink}>
              {t('nav.services')}
            </NavLink>

            <NavLink to="/contact" className={navLink}>
              {t('nav.contact')}
            </NavLink>
          </div>

          {/* DESKTOP ACTIONS */}
          <div className="hidden items-center gap-3 lg:flex">
            <LanguageSelector light />

            <Link
                to="/contact"
                className="rounded-full bg-gold px-5 py-2 text-sm font-semibold text-navy-dark transition-colors duration-300 hover:bg-gold-hover"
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
              {mobileLinks.map((item) => (
                  <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) =>
                          `rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                              isActive
                                  ? 'bg-gold/15 text-gold'
                                  : 'text-white/90 hover:bg-white/5 hover:text-gold'
                          }`
                      }
                  >
                    {item.label}
                  </NavLink>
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
