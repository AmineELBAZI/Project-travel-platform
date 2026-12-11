
import { useMemo } from 'react';
import { destinations } from '@/data/business';
import { useI18n } from '@/i18n/I18nContext';

export default function Destinations() {
    const { lang, t } = useI18n();

    // Duplicate the list for seamless infinite scrolling
    const scrollingDestinations = useMemo(
        () => [...destinations, ...destinations],
        []
    );

    return (
        <section
            dir="ltr"
            className="relative overflow-hidden bg-navy-dark py-20 sm:py-28"
        >
            <style>{`
        @keyframes marquee-scroll {
          from {
            transform: translate3d(0, 0, 0);
          }
          to {
            transform: translate3d(-50%, 0, 0);
          }
        }

        .destinations-marquee {
          display: flex;
          flex-direction: row;
          direction: ltr;
          width: max-content;
          gap: 28px;
          animation: marquee-scroll 55s linear infinite;
          will-change: transform;
        }

        .marquee-wrapper:hover .destinations-marquee {
          animation-play-state: paused;
        }

        .destination-card {
          direction: ltr;
          flex-shrink: 0;
        }

        @media (prefers-reduced-motion: reduce) {
          .destinations-marquee {
            animation-duration: 120s;
          }
        }
      `}</style>

            {/* Header */}
            <div
                dir={lang === 'ar' ? 'rtl' : 'ltr'}
                className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8"
            >
                <div className="mb-14 flex flex-col items-center gap-3 text-center">

          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            {t('destinations.title')}
          </span>

                    <h2 className="max-w-2xl font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
                        {t('destinations.title')}
                    </h2>

                    <p className="max-w-2xl text-base leading-relaxed text-white/70">
                        {t('destinations.subtitle')}
                    </p>

                    <div className="mt-1 h-1 w-20 rounded-full bg-gold" />
                </div>
            </div>

            {/* Infinite scrolling gallery */}
            <div
                dir="ltr"
                className="marquee-wrapper relative w-full overflow-hidden"
            >
                {/* Left fade */}
                <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-navy-dark to-transparent sm:w-24" />

                {/* Right fade */}
                <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-navy-dark to-transparent sm:w-24" />

                <div className="destinations-marquee px-3.5">

                    {scrollingDestinations.map((d, idx) => (
                        <div
                            key={`${d.id}-${idx}`}
                            dir="ltr"
                            className="destination-card group relative h-[420px] w-80 overflow-hidden rounded-3xl sm:h-[460px] sm:w-[360px] lg:h-[500px] lg:w-96"
                        >
                            <img
                                src={d.image}
                                alt={d.name[lang] || d.name.en}
                                loading={idx < destinations.length ? 'eager' : 'lazy'}
                                draggable="false"
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-navy-dark/20 to-transparent transition-colors duration-500 group-hover:from-navy-dark/95" />

                            <div
                                dir={lang === 'ar' ? 'rtl' : 'ltr'}
                                className="absolute inset-x-0 bottom-0 p-7 text-start"
                            >
                                <div className="mb-3 h-1 w-10 rounded-full bg-gold transition-all duration-300 group-hover:w-16" />

                                <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                                    {d.name[lang] || d.name.en}
                                </h3>
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}
