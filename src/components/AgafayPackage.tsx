
import {
  ArrowUpRight,
  Car,
  MessageCircle,
  Moon,
  Mountain,
  Utensils,
  type LucideIcon,
} from 'lucide-react';
import { useI18n } from '@/i18n/I18nContext';
import { useWhatsApp } from '@/utils/whatsapp';
import type { TranslationKey } from '@/data/translations';

const inclusions: {
  icon: LucideIcon;
  title: TranslationKey;
  body: TranslationKey;
}[] = [
  { icon: Car, title: 'package.transport.title', body: 'package.transport.body' },
  { icon: Mountain, title: 'package.quad.title', body: 'package.quad.body' },
  { icon: Moon, title: 'package.camel.title', body: 'package.camel.body' },
  { icon: Utensils, title: 'package.dinner.title', body: 'package.dinner.body' },
];

const images = [
  { src: '/AgafayPack/AgafayImage4.jpeg', alt: 'package.image.desert' as TranslationKey },
  { src: '/AgafayPack/AgafayImage1.jpg', alt: 'package.image.camel' as TranslationKey },
  { src: '/AgafayPack/AgafayImage3.jpeg', alt: 'package.image.transport' as TranslationKey },
  { src: '/AgafayPack/AgafayImage2.jpg', alt: 'package.image.dinner' as TranslationKey },
];

export default function AgafayPackage() {
  const { t, dir } = useI18n();
  const { open } = useWhatsApp();

  return (
    <section
      id="agafay-package"
      dir={dir}
      className="bg-white py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="grid overflow-hidden bg-navy-dark text-white lg:grid-cols-2">

          {/* LEFT: PACKAGE INFORMATION */}
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">

            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              {t('package.eyebrow')}
            </span>

            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl">
              {t('package.title')}
            </h2>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75">
              {t('package.description')}
            </p>

            {/* PRICE */}
            <div className="mt-5 flex flex-wrap items-baseline gap-3 border-y border-white/15 py-4">
              <span className="font-display text-4xl font-semibold text-gold sm:text-5xl">
                {t('package.price')}
              </span>

              <span className="text-base text-white/70">
                {t('package.perPerson')}
              </span>
            </div>

            {/* PACKAGE INCLUSIONS */}
            <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
              {inclusions.map(({ icon: Icon, title, body }) => (
                <li key={title} className="flex items-start gap-3">

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold/40 text-gold">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <div className="min-w-0">
                    <h3 className="text-base font-semibold text-white">
                      {t(title)}
                    </h3>

                    <p className="mt-1 text-sm leading-relaxed text-white/65">
                      {t(body)}
                    </p>
                  </div>

                </li>
              ))}
            </ul>

            {/* WHATSAPP BOOKING */}
            <button
              type="button"
              onClick={() => open(t('package.whatsappMessage'))}
              className="mt-7 inline-flex w-fit items-center gap-2 bg-gold px-7 py-3.5 text-base font-semibold text-navy-dark transition-colors hover:bg-gold-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />

              {t('package.book')}

              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>

          </div>

          {/* RIGHT: FOUR COMPACT IMAGES */}
          <div className="grid h-[700px] grid-cols-2 grid-rows-2 sm:h-[700px] lg:h-[700px]">

            {images.map(({ src, alt }) => (
              <div
                key={src}
                className="group relative min-h-0 overflow-hidden"
              >
                <img
                  src={src}
                  alt={t(alt)}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="pointer-events-none absolute inset-0 bg-navy-dark/10 transition-colors group-hover:bg-navy-dark/0" />
              </div>
            ))}

          </div>

        </div>
      </div>
    </section>
  );
}
