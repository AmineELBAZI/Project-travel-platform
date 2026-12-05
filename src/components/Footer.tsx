import { Link } from 'react-router-dom';
import { MapPin, Mail, MessageCircle } from 'lucide-react';
import { business } from '@/data/business';
import { useI18n } from '@/i18n/I18nContext';
import BrandLogo from './BrandLogo';

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="bg-navy-dark text-white/80">
      <div className="mx-auto max-w-8xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {/* Brand */}
          <div className="lg:col-span-1">
            <BrandLogo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">{t('footer.description')}</p>
            <p className="mt-4 font-display text-base italic text-gold">{t('footer.tagline')}</p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display text-base font-semibold text-white">{t('footer.navigation')}</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/"
                  className="transition-colors hover:text-gold"
                  onClick={() => {
                    if (window.location.pathname === '/') {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                >
                  {t('nav.home')}
                </Link>
              </li>
              <li><Link to="/services" className="transition-colors hover:text-gold">{t('nav.services')}</Link></li>
              <li><Link to="/#experiences" className="transition-colors hover:text-gold">{t('nav.experiences')}</Link></li>
              <li><Link to="/contact" className="transition-colors hover:text-gold">{t('nav.contact')}</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-base font-semibold text-white">{t('footer.contact')}</h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-gold" />
                <span>{t('contact.location')}</span>
              </li>
              {business.email && (
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-gold" />
                  <a href={`mailto:${business.email}`} className="transition-colors hover:text-gold">
                    {business.email}
                  </a>
                </li>
              )}
              {business.whatsapp && (
                <li className="flex items-center gap-2.5">
                  <MessageCircle className="h-4 w-4 shrink-0 text-gold" />
                  <a
                    href={`https://wa.me/${business.whatsapp.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-gold"
                  >
                    {business.whatsapp}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-white/50">
          © {new Date().getFullYear()} {business.brand}. {t('footer.rights')}
        </div>
      </div>
    </footer>
  );
}
