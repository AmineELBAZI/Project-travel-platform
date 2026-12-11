import { ArrowUpRight, Car, MapPin, MoonStar, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useI18n } from '@/i18n/I18nContext';
import type { TranslationKey } from '@/data/translations';

const desertActivities = [
  { key: 'quadBiking', icon: Sun },
  { key: 'sunsetExperience', icon: MoonStar },
  { key: 'desertDinner', icon: MoonStar },
] as const;

const tours: {
  id: string;
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
  image: string;
}[] = [
  { id: 'marrakech', titleKey: 'experience.marrakech', descriptionKey: 'destinations.marrakech.description', image: '/destinations/marrakech.jpg' },
  { id: 'atlas', titleKey: 'experience.atlas', descriptionKey: 'destinations.atlas.description', image: '/destinations/atlas.jpg' },
  { id: 'ourika', titleKey: 'experience.ourika', descriptionKey: 'destinations.ourika.description', image: '/destinations/ourika.jpg' },
  { id: 'essaouira', titleKey: 'experience.essaouira', descriptionKey: 'destinations.essaouira.description', image: '/destinations/essaouira.jpg' },
  { id: 'sahara', titleKey: 'experience.sahara', descriptionKey: 'destinations.merzouga.description', image: '/destinations/merzouga.jpg' },
  { id: 'agafay', titleKey: 'experience.agafay', descriptionKey: 'destinations.agafay.description', image: '/destinations/agafay.jpg' },
  { id: 'kasbah', titleKey: 'experience.kasbah', descriptionKey: 'destinations.ouarzazate.description', image: '/destinations/ait-ben-haddou.jpg' },
  { id: 'custom', titleKey: 'experience.custom', descriptionKey: 'experience.custom.description', image: '/destinations/dades-valley.jpg' },
];

const transportKeys: TranslationKey[] = [
  'service.airport-transfers.title',
  'service.private-driver.title',
  'service.hotel-transfers.title',
  'service.private-transportation.title',
  'service.customized-trips.title',
];

export default function SignatureExperiences() {
  const { t, dir } = useI18n();

  return (
    <>
      <section id="experiences" dir={dir} className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col items-center gap-3 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">{t('nav.experiences')}</span>
            <h2 className="max-w-3xl font-display text-3xl font-medium leading-tight text-navy sm:text-5xl">{t('featured.title')}</h2>
            <p className="max-w-2xl text-base leading-relaxed text-navy/70">{t('featured.subtitle')}</p>
            <span className="mt-2 h-px w-20 bg-gold" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {tours.map((tour) => (
              <article key={tour.id} className="group relative min-h-[350px] overflow-hidden bg-navy-dark">
                <img
                  src={tour.image}
                  alt={t(tour.titleKey)}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/95 via-navy-dark/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <h3 className="font-display text-xl font-medium">{t(tour.titleKey)}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-white/80">{t(tour.descriptionKey)}</p>
                  <Link to="/services" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold transition-colors hover:text-white">
                    {t('common.learnMore')} <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="transportation" dir={dir} className="grid bg-navy-dark text-white lg:min-h-[560px] lg:grid-cols-2">
        <div className="relative min-h-[340px] overflow-hidden sm:min-h-[480px] lg:min-h-full">
            <img src="/cars/privateDriverImage.png" alt="Private vehicle and driver ready for a journey in Morocco" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/70 to-transparent" />
            <span className="absolute bottom-5 start-5 inline-flex items-center gap-2 text-sm text-white"><MapPin className="h-4 w-4 text-gold" />{t('contact.location')}</span>
          </div>
        <div className="flex items-center py-16">
          <div className="mx-auto w-full max-w-xl px-6 sm:px-10 lg:px-12">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">{t('services.transport.title')}</span>
            <h2 className="mt-4 font-display text-3xl font-medium leading-tight sm:text-5xl">{t('services.transport.title')}</h2>
            <p className="mt-5 max-w-xl leading-relaxed text-white/75">{t('services.transport.subtitle')}</p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {transportKeys.map((key) => (
                <li key={key} className="flex items-center gap-3 border-b border-white/15 pb-3 text-sm text-white/90">
                  <Car className="h-4 w-4 shrink-0 text-gold" />{t(key)}
                </li>
              ))}
            </ul>
            <Link to="/contact" className="mt-8 inline-flex items-center gap-2 bg-gold px-6 py-3 text-sm font-semibold text-navy-dark transition-colors hover:bg-gold-hover">
              {t('nav.bookNow')} <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section id="desert-adventures" dir={dir} className="grid bg-ivory lg:min-h-[560px] lg:grid-cols-2">
        <div className="relative min-h-[340px] overflow-hidden lg:order-2">
          <img src="/destinations/agafay.jpg" alt="Sunset over the Agafay Desert near Marrakech" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/55 to-transparent" />
        </div>
        <div className="flex items-center py-16">
          <div className="mx-auto w-full max-w-xl px-6 sm:px-10 lg:px-12">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">{t('experience.agafay')}</span>
            <h2 className="mt-4 font-display text-3xl font-medium leading-tight text-navy sm:text-5xl">{t('desert.title')}</h2>
            <p className="mt-5 leading-relaxed text-navy/70">{t('desert.subtitle')}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {desertActivities.map(({ key, icon: Icon }) => (
                <span key={key} className="inline-flex items-center gap-2 border border-navy/10 bg-white px-4 py-3 text-sm text-navy">
                  <Icon className="h-4 w-4 text-gold" />
                  {t(`destinations.activity.${key}`)}
                </span>
              ))}
            </div>
            <Link to="/contact" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-gold">
              {t('nav.bookNow')} <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
