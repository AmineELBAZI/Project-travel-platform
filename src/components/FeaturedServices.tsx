import { Link } from 'react-router-dom';
import {
  Car,
  Plane,
  Map,
  UserRound,
  Route,
  ArrowUpRight,
  type LucideIcon,
} from 'lucide-react';
import { services } from '@/data/business';
import { useI18n } from '@/i18n/I18nContext';
import type { TranslationKey } from '@/data/translations';

const iconMap: Record<string, LucideIcon> = {
  Car,
  Plane,
  Map,
  UserRound,
  Route,
};

const titleKey = (id: string): TranslationKey => `service.${id}.title` as TranslationKey;
const bodyKey = (id: string): TranslationKey => `service.${id}.body` as TranslationKey;

export default function FeaturedServices() {
  const { t } = useI18n();

  return (
    <section className="bg-ivory py-20 sm:py-28">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-4 border-b border-navy/10 pb-8 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="mb-3 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              <span className="h-px w-8 bg-gold" />
              {t('nav.services')}
            </span>
            <h2 className="font-display text-3xl font-semibold leading-tight text-navy sm:text-4xl lg:text-[2.75rem]">
              {t('featured.title')}
            </h2>
          </div>
          <p className="max-w-lg text-base leading-relaxed text-navy/70 sm:text-right">
            {t('featured.subtitle')}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon] ?? Map;
            return (
              <Link
                key={service.id}
                to="/services"
                className="group relative flex flex-col overflow-hidden border border-navy/10 bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-gold/60 hover:shadow-xl hover:shadow-navy/10"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.image}
                    alt={t(titleKey(service.id))}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/70 via-navy-dark/10 to-transparent" />
                  <span className="absolute start-4 top-4 flex h-11 w-11 items-center justify-center border border-white/30 bg-navy-dark/90 text-gold shadow-lg">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-semibold text-navy">
                    {t(titleKey(service.id))}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-navy/70">
                    {t(bodyKey(service.id))}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold transition-all group-hover:gap-2.5">
                    {t('common.learnMore')}
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
