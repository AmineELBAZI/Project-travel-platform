import { Link } from 'react-router-dom';
import { ArrowRight, Mail } from 'lucide-react';
import { useI18n } from '@/i18n/I18nContext';

export default function FinalCTA() {
  const { t } = useI18n();

  return (
    <section className="relative overflow-hidden bg-navy py-20 sm:py-28">
      <div className="absolute inset-0 opacity-20">
        <img
          src="https://images.pexels.com/photos/18018667/pexels-photo-18018667.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-navy-dark via-navy-dark/90 to-navy/80" />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 text-center sm:px-6 lg:px-8">
        <span className="rounded-full border border-gold/30 bg-gold/10 px-5 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-gold">
          {t('cta.title')}
        </span>
        <h2 className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
          {t('cta.title')}
        </h2>
        <p className="max-w-xl text-base leading-relaxed text-white/75">{t('cta.subtitle')}</p>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/services"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-navy-dark transition-all duration-300 hover:bg-gold-hover hover:shadow-lg hover:shadow-gold/30"
          >
            {t('cta.explore')}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-gold hover:bg-white/10"
          >
            <Mail className="h-4 w-4" />
            {t('cta.contact')}
          </Link>
        </div>
      </div>
    </section>
  );
}
