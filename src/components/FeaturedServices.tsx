import { Link } from 'react-router-dom';
import {
  Car,
  Plane,
  Map,
  UserRound,
  Route,
  Building2,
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
  Building2,
};

const titleKey = (id: string): TranslationKey => `service.${id}.title` as TranslationKey;
const bodyKey = (id: string): TranslationKey => `service.${id}.body` as TranslationKey;

export default function FeaturedServices() {
  const { t } = useI18n();

  return (
    <section className="bg-ivory py-20 sm:py-28">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-col items-center gap-3 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            {t('featured.title')}
          </span>
          <h2 className="max-w-2xl font-display text-3xl font-semibold leading-tight text-navy sm:text-4xl lg:text-[2.75rem]">
            {t('featured.title')}
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-navy/70">{t('featured.subtitle')}</p>
          <div className="mt-1 h-1 w-20 rounded-full bg-gold" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon] ?? Map;
            return (
              <Link
                key={service.id}
                to="/services"
                className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-navy/5 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-navy/10"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.image}
                    alt={t(titleKey(service.id))}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/70 via-navy-dark/10 to-transparent" />
                  <span className="absolute start-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-gold text-navy-dark shadow-lg">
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
