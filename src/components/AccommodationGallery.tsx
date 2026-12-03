import { useState } from 'react';
import { ExternalLink, Home as HomeIcon } from 'lucide-react';
import { accommodations } from '@/data/business';
import { useI18n } from '@/i18n/I18nContext';

type Filter = 'all' | 'airbnb' | 'booking';

export default function AccommodationGallery() {
  const { t } = useI18n();
  const [filter, setFilter] = useState<Filter>('all');

  const filtered = accommodations.filter((a) => filter === 'all' || a.platform === filter);

  const filters: { key: Filter; label: string }[] = [
    { key: 'all', label: t('accommodation.all')},
    { key: 'airbnb', label: t('accommodation.airbnb')},
    { key: 'booking', label: t('accommodation.booking')},
  ];

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-center gap-3 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            {t('accommodation.title')}
          </span>
          <h2 className="max-w-3xl font-display text-3xl font-semibold leading-tight text-navy sm:text-4xl lg:text-[2.75rem]">
            {t('accommodation.title')}
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-navy/70">{t('accommodation.subtitle')}</p>
          <div className="mt-1 h-1 w-20 rounded-full bg-gold" />
        </div>

        {/* Filters */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${
                filter === f.key
                  ? 'bg-navy text-white shadow-md shadow-navy/20'
                  : 'bg-ivory text-navy/70 hover:bg-beige/60'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((a) => (
            <article
              key={a.id}
              className="group flex flex-col overflow-hidden rounded-2xl bg-ivory shadow-sm ring-1 ring-navy/5 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-navy/10"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={a.image}
                  alt={t(a.titleKey)}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/50 to-transparent" />
                <span
                  className={`absolute end-4 top-4 flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold shadow-md ${
                    a.platform === 'airbnb'
                      ? 'bg-[#FF5A5F] text-white'
                      : 'bg-[#003580] text-white'
                  }`}
                >
                  <HomeIcon className="h-3 w-3" />
                  {a.platform === 'airbnb' ? t('accommodation.airbnbLabel') : t('accommodation.bookingLabel')}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-semibold text-navy">{t(a.titleKey)}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-navy/70">{t(a.descriptionKey)}</p>
                <a
                  href={a.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-navy-dark transition-colors duration-300 hover:bg-gold-hover"
                >
                  {t('accommodation.viewBook')}
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
