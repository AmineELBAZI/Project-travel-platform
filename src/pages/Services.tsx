import {
  Car,
  Plane,
  UserRound,
  Route,
  Mountain,
  Palmtree,
  Compass,
  Landmark,
  Waves,
  Sun,
  MessageCircle,
  ExternalLink,
  type LucideIcon,
} from 'lucide-react';

import PartnerServicesInDepth from '../components/PartnerServicesInDepth.tsx';
import { destinations, experienceVideo } from '@/data/business';
import { experienceImages } from '@/data/business';
import { servicesImage3D } from '@/data/business';
import { accommodations } from '@/data/business';
import { useI18n } from '@/i18n/I18nContext';
import type { TranslationKey } from '@/data/translations';
import { useWhatsApp } from '@/utils/whatsapp';
import MoroccoAutoGallery from "@/components/MoroccoAutoGallery.tsx";

const tourismItems: { icon: LucideIcon; key: string }[] = [
  { icon: Landmark, key: 'marrakech' },
  { icon: Mountain, key: 'atlas' },
  { icon: Sun, key: 'agafay' },
  { icon: Palmtree, key: 'essaouira' },
  { icon: Compass, key: 'ouarzazate' },
  { icon: Mountain, key: 'ourika' },
  { icon: Compass, key: 'merzouga' },
  { icon: Landmark, key: 'chefchaouen' },
  { icon: Mountain, key: 'oukaimeden' },
  { icon: Landmark, key: 'fes' },
  { icon: Landmark, key: 'casablanca' },
  { icon: Landmark, key: 'rabat' },
  { icon: Waves, key: 'tangier' },
  { icon: Landmark, key: 'ait-ben-haddou' },
  { icon: Mountain, key: 'dades-valley' },
];

const transportItems: { icon: LucideIcon; key: string }[] = [
  { icon: Plane, key: 'airport' },
  { icon: Car, key: 'private-transportation' },
  { icon: UserRound, key: 'private-driver' },
  { icon: Car, key: 'city-transfers' },
  { icon: Route, key: 'intercity' },
  { icon: Route, key: 'customized-journeys' },
];

const serviceLabels: Record<string, { en: string; fr: string; ar: string }> = {
  customized: { en: 'Customized Morocco Trips', fr: 'Voyages sur mesure', ar: 'رحلات مخصصة' },
  airport: { en: 'Airport Pickup & Drop-off', fr: 'Transferts aéroport', ar: 'الاستقبال والتوصيل من المطار' },
  'private-transportation': { en: 'Private Transportation', fr: 'Transport privé', ar: 'النقل الخاص' },
  'private-driver': { en: 'Private Driver', fr: 'Chauffeur privé', ar: 'سائق خاص' },
  'city-transfers': { en: 'City Transfers', fr: 'Transferts en ville', ar: 'نقل داخل المدينة' },
  intercity: { en: 'Intercity Transfers', fr: 'Transferts interurbains', ar: 'نقل بين المدن' },
  'customized-journeys': { en: 'Customized Journeys', fr: 'Voyages personnalisés', ar: 'رحلات مخصصة' },
};

export default function Services() {
  const { t, lang, dir } = useI18n();
  const { open, enabled } = useWhatsApp();

  const contactMsg = `Hello Atlas By Ayoub, I'm interested in your services. Could you please provide more information?`;

  const ServiceGrid = ({ items }: { items: { icon: LucideIcon; key: string }[] }) => (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ icon: Icon, key }) => {
          const destination = destinations.find((item) => item.id === key);
          const label = destination?.name[lang] ?? serviceLabels[key]?.[lang] ?? key;
          const descKey = `service.${key}.body` as TranslationKey;
          const isTransportService =
            key.startsWith('private') ||
            key.startsWith('airport') ||
            key.startsWith('customized') ||
            key.startsWith('city') ||
            key.startsWith('intercity');
          return (
              <div
                  key={key}
                  className="relative flex flex-col overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-navy/5"
              >
            {destination && (
              <img
                src={destination.image}
                alt={label}
                loading="lazy"
                className="peer mb-4 h-52 w-full rounded-xl object-cover transition-all duration-700 ease-in-out hover:absolute hover:inset-0 hover:z-20 hover:mb-0 hover:h-full hover:rounded-none hover:scale-105 sm:h-56"
              />
            )}
            <div className={`relative z-10 flex flex-1 flex-col transition-all duration-500 ${destination ? 'peer-hover:-translate-y-8 peer-hover:opacity-0' : ''}`}>
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/10 text-gold transition-colors duration-300 hover:bg-gold hover:text-navy-dark">
              <Icon className="h-5 w-5" />
            </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-navy">{label}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-navy/70">
                  {destination ? t(destination.descriptionKey) : isTransportService ? t(descKey) : t('intro.body2')}
                </p>
                {destination && (
                  <ul className="mt-4 grid grid-cols-2 gap-2">
                    {destination.activityKeys.map((activityKey) => (
                      <li
                        key={activityKey}
                        className="rounded-lg bg-ivory px-2 py-1.5 text-xs leading-snug text-navy/75"
                      >
                        {t(activityKey)}
                      </li>
                    ))}
                  </ul>
                )}
                <button
                    type="button"
                    onClick={() => open(`${contactMsg}\n\nService: ${label}`)}
                    disabled={!enabled}
                    className="mt-4 inline-flex items-center gap-2 self-start rounded-full border border-gold/40 px-4 py-2 text-xs font-semibold text-gold transition-colors duration-300 hover:bg-gold hover:text-navy-dark disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  {t('services.contactWhatsapp')}
                </button>
            </div>
              </div>
          );
        })}
      </div>
  );

  return (
      <>
       
        {/* Page header — Unified garden background, no column separator */}
        <section className="relative z-20 bg-navy-dark pt-32 pb-24 lg:pt-36 lg:pb-24">

          {/* Background Wrapper */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">

            {/* Garden Background Image — Fades from left to right */}
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: `
                  linear-gradient(
                    to right,
                    rgba(10, 20, 30, 0) 0%,
                    rgba(10, 20, 30, 0.15) 10%,
                    rgba(10, 20, 30, 0.65) 30%,
                    rgba(10, 20, 30, 1) 100%
                  ),
                  url('/heroImage/heroImageServices.jpeg')
                `,
              }}
            />

            {/* Optional dark overlay for text readability */}
            <div className="absolute inset-0 bg-navy-dark/15" />

          </div>

          {/* Main Content Container */}
          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

            <div dir="ltr" className="grid min-h-[380px] items-center lg:grid-cols-12">

              {/* Left Column: Text Content */}
              <div dir={dir} className="flex flex-col justify-center lg:col-span-6 lg:pr-12">

                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
                  {t('nav.services')}
                </span>

                <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                  {t('nav.services')}
                </h1>

                <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
                  {t('featured.subtitle')}
                </p>

                {/* Gold Accent Line */}
                <div className="mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-[#C59B49] via-[#E2C275] to-[#C59B49]" />

              </div>

              {/* Right Column Spacer — Keeps the 3D car position */}
              <div className="hidden lg:block lg:col-span-6" />

            </div>
          </div>

          {/* 3D Car — Original position and dimensions preserved */}
          <div className="pointer-events-none absolute -bottom-16 right-0 z-30 w-[92%] max-w-2xl sm:-bottom-24 sm:right-6 lg:-bottom-28 lg:right-8 lg:w-[56%] lg:max-w-4xl">

            <img
              src={servicesImage3D}
              alt="Luxury Car 3D View"
              className="h-auto w-full object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)]"
            />

          </div>

        </section>

        {/* Morocco Auto Gallery*/}
        <section className="bg-ivory  ">
          <MoroccoAutoGallery/>
        </section>

        {/* Tourism & Excursions — extra top padding accommodates the overlapping car wheels */}
        <section className="relative z-10 bg-ivory pt-8 pb-8 sm:pt-36 sm:pb-24">
          <div className="mx-auto max-w-[100rem] px-2 sm:px-3 lg:px-4">
            <div className="mb-12 flex flex-col items-center gap-3 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              {t('services.tourism.title')}
            </span>
              <h2 className="max-w-2xl font-display text-3xl font-semibold leading-tight text-navy sm:text-4xl">
                {t('services.tourism.title')}
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-navy/70">{t('services.tourism.subtitle')}</p>
              <div className="mt-1 h-1 w-20 rounded-full bg-gold" />
            </div>
            <ServiceGrid items={tourismItems} />
          </div>
        </section>

       


        {/* Mixed Vertical & Horizontal Gallery */}
        <section className="grid w-full grid-cols-2 auto-rows-[140px] gap-2 sm:auto-rows-[180px] sm:gap-3 lg:grid-cols-4 lg:auto-rows-[220px]">



          {/* Image 1 - Vertical */}
          <article className="relative row-span-2 overflow-hidden bg-navy">
            <img src={experienceImages[0].image} alt="Morocco experience 1" loading="lazy"
              className="h-full w-full object-cover" />
          </article>

          {/* Video - Vertical */}
        <article className="relative col-span-1 row-span-3 overflow-hidden bg-navy">
          <video
            src={experienceVideo[2].src} autoPlay muted loop playsInline preload="metadata"
            className="h-full w-full object-cover"
          />
        </article>

          {/* Image 2 - Horizontal */}
          <article className="relative col-span-1 row-span-2 overflow-hidden bg-navy lg:col-span-2">
            <img src={experienceImages[3].image} alt="Morocco experience 2" loading="lazy"
              className="h-full w-full object-cover" />
          </article>

          {/* Image 3 - Vertical */}
          <article className="relative row-span-2 overflow-hidden bg-navy">
            <img src={experienceImages[2].image} alt="Morocco experience 3" loading="lazy"
              className="h-full w-full object-cover" />
          </article>
          



          {/* Image 4 - Horizontal */}
          <article className="relative col-span-1 row-span-4 overflow-hidden bg-navy">
            <img src={experienceImages[6].image} alt="Morocco experience 4" loading="lazy"
              className="h-full w-full object-cover" />
          </article>

          {/* Image 5 - Vertical */}
          <article className="relative row-span-4 overflow-hidden bg-navy">
            <img src={experienceImages[13].image} alt="Morocco experience 5" loading="lazy"
              className="h-full w-full object-cover" />
          </article>

          {/* Image 6 - Vertical */}
          <article className="relative row-span-4 overflow-hidden bg-navy">
            <img src={experienceImages[5].image} alt="Morocco experience 6" loading="lazy"
              className="h-full w-full object-cover" />
          </article>

          {/* Video 1- Horizontal */}
          <article className="relative col-span-1 row-span-3 overflow-hidden bg-navy">
            <video src={experienceVideo[0].src} autoPlay muted loop playsInline preload="metadata"
              className="h-full w-full object-cover" />
          </article>

          {/* Image 7 - Horizontal */}
          <article className="relative col-span-2 row-span-1 overflow-hidden bg-navy">
            <img src={experienceImages[12].image} alt="Morocco experience 7" loading="lazy"
              className="h-full w-full object-cover" />
          </article>

          {/* Image 8 - Vertical */}
          <article className="relative row-span-2 overflow-hidden bg-navy">
            <img src={experienceImages[7].image} alt="Morocco experience 8" loading="lazy"
              className="h-full w-full object-cover" />
          </article>

          {/* Image 9 - Horizontal */}
          <article className="relative col-span-1 row-span-1 overflow-hidden bg-navy">
            <img src={experienceImages[8].image} alt="Morocco experience 9" loading="lazy"
              className="h-full w-full object-cover" />
          </article>

          {/* Image 10 - Vertical */}
          <article className="relative row-span-1 overflow-hidden bg-navy">
            <img src={experienceImages[9].image} alt="Morocco experience 10" loading="lazy"
              className="h-full w-full object-cover" />
          </article>
          {/* Video 3- Horizontal */}
          <article className="relative col-span-1 row-span-3 overflow-hidden bg-navy">
            <video src={experienceVideo[1].src} autoPlay muted loop playsInline preload="metadata"
              className="h-full w-full object-cover" />
          </article>
            <article className="relative col-span-2 row-span-2 overflow-hidden bg-navy">
            <img src={experienceImages[4].image} alt="Morocco experience 11" loading="lazy"
              className="h-full w-full object-cover" />
          </article>

          {/* Image 11 - Horizontal */}
          <article className="relative col-span-1 row-span-1 overflow-hidden bg-navy">
            <img src={experienceImages[10].image} alt="Morocco experience 11" loading="lazy"
              className="h-full w-full object-cover" />
          </article>
          {/* Image 12 - Horizontal */}


        </section>




        {/* Transportation */}
        <section className="relative isolate overflow-hidden py-20 sm:py-24">
          {/* Background Image with Blur */}
          <div
              className="absolute inset-0 -z-10 scale-105 bg-cover bg-center bg-no-repeat blur-sm/20"
              style={{
                backgroundImage: "url('/heroImage/heroImage1.jpg')",
              }}
          />

          {/* Dark Overlay for readability */}
          <div className="absolute inset-0 -z-10 bg-navy/65" />

          <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 flex flex-col items-center gap-3 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              {t('services.transport.title')}
            </span>

              <h2 className="max-w-2xl font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
                {t('services.transport.title')}
              </h2>

              <p className="max-w-2xl text-base leading-relaxed text-white/80">
                {t('services.transport.subtitle')}
              </p>

              <div className="mt-1 h-1 w-20 rounded-full bg-gold" />
            </div>

            <ServiceGrid items={transportItems} />
          </div>
        </section>

        

        {/* Accommodation — reuse gallery cards with book buttons */}
        <section className="bg-ivory py-20 sm:py-24">
          <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 flex flex-col items-center gap-3 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              {t('services.accommodation.title')}
            </span>
              <h2 className="max-w-2xl font-display text-3xl font-semibold leading-tight text-navy sm:text-4xl">
                {t('services.accommodation.title')}
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-navy/70">
                {t('services.accommodation.subtitle')}
              </p>
              <div className="mt-1 h-1 w-20 rounded-full bg-gold" />
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {accommodations.map((a) => (
                  <article
                      key={a.id}
                      className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-navy/5 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-navy/10"
                  >
                    <div className="relative h-52 overflow-hidden">
                      <img
                          src={a.image}
                          alt={t(a.titleKey)}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <span
                          className={`absolute end-4 top-4 rounded-full px-3 py-1 text-xs font-semibold shadow-md ${
                              a.platform === 'airbnb' ? 'bg-[#FF5A5F] text-white' : 'bg-[#003580] text-white'
                          }`}
                      >
                    {a.platform === 'airbnb' ? t('accommodation.airbnbLabel') : t('accommodation.bookingLabel')}
                  </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-display text-lg font-semibold text-navy">{t(a.titleKey)}</h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-navy/70">{t(a.descriptionKey)}</p>
                      <button
                          type="button"
                          onClick={() => open(`Hello Atlas By Ayoub, I'm interested in booking ${t(a.titleKey)}. Could you please share availability and details?`)}
                          disabled={!enabled}
                          className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-navy-dark transition-colors duration-300 hover:bg-gold-hover disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <MessageCircle className="h-4 w-4" />
                        {t('services.contactWhatsapp')}
                      </button>
                      <a
                          href={a.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center justify-center gap-2 rounded-full border border-gold/40 px-5 py-2.5 text-sm font-semibold text-gold transition-colors duration-300 hover:bg-gold hover:text-navy-dark"
                      >
                        {t('services.bookExternal')}
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                  </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-ivory  ">
          <PartnerServicesInDepth/>
        </section>
      </>
  );
}