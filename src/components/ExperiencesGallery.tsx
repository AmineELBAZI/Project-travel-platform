import { ArrowRight, Compass, ShieldCheck, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { platforms } from '@/data/business';
import { useI18n } from '@/i18n/I18nContext';

function TripadvisorLogo({ className = 'h-8 w-8' }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
            <path d="M12 5.5c-3.1 0-6 .7-8.4 1.9L2 6.2v2.4c-.6.9-1 2-1 3.2 0 3.1 2.5 5.7 5.7 5.7 1.8 0 3.4-.8 4.4-2.1l.9 1.3.9-1.3c1 1.3 2.6 2.1 4.4 2.1 3.1 0 5.7-2.5 5.7-5.7 0-1.2-.4-2.3-1-3.2V6.2l-1.6 1.2C18 6.2 15.1 5.5 12 5.5zm-5.3 9.8c-1.9 0-3.5-1.6-3.5-3.5s1.6-3.5 3.5-3.5 3.5 1.6 3.5 3.5-1.6 3.5-3.5 3.5zm5.3-2.5c-.8-1.4-2.1-2.5-3.7-2.9 1.1-.6 2.4-.9 3.7-.9s2.6.3 3.7.9c-1.6.4-2.9 1.5-3.7 2.9zm5.3 2.5c-1.9 0-3.5-1.6-3.5-3.5s1.6-3.5 3.5-3.5 3.5 1.6 3.5 3.5-1.6 3.5-3.5 3.5z" />
            <circle cx="6.7" cy="11.8" r="1.6" />
            <circle cx="17.3" cy="11.8" r="1.6" />
        </svg>
    );
}

function ViatorLogo({ className = 'h-8 w-8' }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className={className} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 5.5L12 19.5L19.5 5.5" />
            <circle cx="12" cy="6" r="2.2" fill="currentColor" stroke="none" />
        </svg>
    );
}

export default function ExperiencesGallery() {
    const { t } = useI18n();

    const trustIndicators = [
        { icon: Star, label: t('platforms.trust1')},
        { icon: Compass, label: t('platforms.trust2')},
        { icon: ShieldCheck, label: t('platforms.trust3')},
    ];

    return (
        <section className="relative w-full overflow-hidden bg-navy-dark py-24 sm:py-32">
            {/* Animation Ken Burns */}
            <style>{`
        @keyframes kenBurnsSlow {
          0% { transform: scale(1) translate(0, 0); }
          50% { transform: scale(1.08) translate(-1%, -1%); }
          100% { transform: scale(1) translate(0, 0); }
        }
        .animate-ken-burns {
          animation: kenBurnsSlow 28s ease-in-out infinite;
        }
      `}</style>

            {/* Cinematic Background */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <img
                    src={platforms.backgroundImage}
                    alt="Marrakech Koutoubia Mosque at sunset"
                    className="animate-ken-burns h-full w-full object-cover object-center opacity-55"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-navy-dark via-navy-dark/90 to-navy-dark/65" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-transparent to-navy-dark/80" />
            </div>

            {/* Subtle Moroccan Geometric Corner Patterns */}
            <svg
                className="pointer-events-none absolute start-0 top-0 h-44 w-44 text-gold/10"
                viewBox="0 0 100 100"
                fill="none"
                aria-hidden="true"
            >
                <path d="M0 0h100v100H0z" stroke="currentColor" strokeWidth="0.5" />
                <polygon points="50,5 62,38 95,50 62,62 50,95 38,62 5,50 38,38" stroke="currentColor" strokeWidth="0.8" />
                <circle cx="50" cy="50" r="24" stroke="currentColor" strokeWidth="0.6" />
            </svg>

            <svg
                className="pointer-events-none absolute bottom-12 end-0 h-48 w-48 text-gold/10"
                viewBox="0 0 100 100"
                fill="none"
                aria-hidden="true"
            >
                <polygon points="50,5 62,38 95,50 62,62 50,95 38,62 5,50 38,38" stroke="currentColor" strokeWidth="0.8" />
                <circle cx="50" cy="50" r="32" stroke="currentColor" strokeWidth="0.6" />
            </svg>

            {/* Main Content Container */}
            <div className="relative z-10 mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-stretch lg:gap-14">

                    {/* LEFT COLUMN (45% width on desktop) */}
                    <div className="flex w-full flex-col justify-center lg:w-[45%]">


                        <h2 className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-[2.85rem] lg:leading-[1.15]">
                            {t('platforms.titlePrefix')}
                            <span className="text-gold">{t('platforms.titleHighlight')}</span>
                            {t('platforms.titleSuffix')}
                        </h2>

                        <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg">
                            {t('platforms.description')}
                        </p>

                        {/* Three Trust Indicators */}
                        <ul className="mt-8 space-y-4">
                            {trustIndicators.map((item, idx) => {
                                const Icon = item.icon;
                                return (
                                    <li
                                        key={idx}
                                        className="group flex items-center gap-3.5 text-sm font-medium text-ivory/95 sm:text-base"
                                    >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-navy/80 text-gold shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:border-gold group-hover:bg-gold group-hover:text-navy-dark">
                      <Icon className="h-4 w-4 transition-transform duration-300 group-hover:rotate-6" />
                    </span>
                                        <span className="transition-colors duration-300 group-hover:text-gold">
                      {item.label}
                    </span>
                                    </li>
                                );
                            })}
                        </ul>

                        {/* Handwritten-style Tagline */}
                        <p className="mt-8 font-serif text-2xl italic tracking-wide text-gold/95">
                            “{t('platforms.tagline')}”
                        </p>

                        {/* Primary Section CTA */}
                        <div className="mt-7">
                            <Link
                                to="/contact"
                                className="group inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-navy-dark shadow-lg shadow-gold/20 transition-all duration-300 hover:brightness-110 sm:w-auto"
                            >
                                {t('platforms.cta')}
                                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                            </Link>
                        </div>
                    </div>

                    {/* RIGHT COLUMN (55% width on desktop — Two Side-by-Side Luxury Cards without Rating) */}
                    <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:w-[55%] lg:gap-7">

                        {/* TRIPADVISOR CARD */}
                        <a
                            href={platforms.tripadvisor.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative flex min-h-[430px] cursor-pointer flex-col justify-end overflow-hidden rounded-[28px] border border-gold/40 bg-navy-dark shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:border-gold hover:shadow-[0_20px_50px_rgba(212,175,55,0.28)]"
                        >
                            <img
                                src={platforms.tripadvisor.image}
                                alt="Tripadvisor Marrakech Experiences"
                                loading="lazy"
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/75 to-navy-dark/25 transition-opacity duration-500 group-hover:opacity-95" />

                            <div className="relative z-10 flex flex-1 flex-col items-center justify-end p-6 text-center sm:p-7">
                                <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-2xl border border-gold/40 bg-navy-dark/80 text-[#34E0A1] shadow-lg backdrop-blur-md transition-transform duration-500 group-hover:scale-110">
                                    <TripadvisorLogo className="h-9 w-9" />
                                </div>

                                <h3 className="font-display text-2xl font-semibold tracking-wide text-white">
                                    Tripadvisor
                                </h3>

                                <p className="mt-2.5 text-sm leading-relaxed text-ivory/80">
                                    {t('platforms.tripadvisor.desc')}
                                </p>

                                <span className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-navy-dark shadow-md transition-all duration-300 group-hover:brightness-110">
                  {t('platforms.tripadvisor.cta')}
                                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </span>
                            </div>
                        </a>

                        {/* VIATOR CARD */}
                        <a
                            href={platforms.viator.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative flex min-h-[430px] cursor-pointer flex-col justify-end overflow-hidden rounded-[28px] border border-gold/40 bg-navy-dark shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:border-gold hover:shadow-[0_20px_50px_rgba(212,175,55,0.28)]"
                        >
                            <img
                                src={platforms.viator.image}
                                alt="Viator Atlas Mountains & Kasbah Tours"
                                loading="lazy"
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/75 to-navy-dark/25 transition-opacity duration-500 group-hover:opacity-95" />

                            <div className="relative z-10 flex flex-1 flex-col items-center justify-end p-6 text-center sm:p-7">
                                <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-2xl border border-gold/40 bg-navy-dark/80 text-[#2A9D8F] shadow-lg backdrop-blur-md transition-transform duration-500 group-hover:scale-110">
                                    <ViatorLogo className="h-9 w-9" />
                                </div>

                                <h3 className="font-display text-2xl font-semibold tracking-wide text-white">
                                    Viator
                                </h3>

                                <p className="mt-2.5 text-sm leading-relaxed text-ivory/80">
                                    {t('platforms.viator.desc')}
                                </p>

                                <span className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-navy-dark shadow-md transition-all duration-300 group-hover:brightness-110">
                  {t('platforms.viator.cta')}
                                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </span>
                            </div>
                        </a>

                    </div>
                </div>
            </div>

            {/* Bottom Decorative Elements */}
            <div className="pointer-events-none relative z-10 mt-20">
                <div className="mx-auto flex max-w-md justify-center px-6 text-gold/45">
                    <svg viewBox="0 0 400 48" fill="none" className="h-10 w-full" aria-hidden="true">
                        <path
                            d="M20 46h60v-8h8v8h44v-14c0-8 14-8 14 0v14h32V16l6-8 6 8v30h28v-12c0-10 18-10 18 0v12h36v-6h10v6h98"
                            stroke="currentColor"
                            strokeWidth="1.2"
                            strokeLinecap="round"
                        />
                        <circle cx="184" cy="6" r="1.5" fill="currentColor" />
                    </svg>
                </div>

                <div className="-mb-24 sm:-mb-32">
                    <svg
                        viewBox="0 0 1440 90"
                        fill="none"
                        preserveAspectRatio="none"
                        className="h-14 w-full sm:h-20"
                        aria-hidden="true"
                    >
                        <path
                            d="M0 30 Q 720 95 1440 30 L 1440 90 L 0 90 Z"
                            className="fill-white"
                        />
                        <path
                            d="M0 30 Q 720 95 1440 30"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="text-gold"
                        />
                    </svg>
                </div>
            </div>
        </section>
    );
}