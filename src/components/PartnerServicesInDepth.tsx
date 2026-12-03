import { ArrowRight, CheckCircle, } from 'lucide-react';
import { Link } from 'react-router-dom';
import { platforms } from '@/data/business';
import { useI18n } from '@/i18n/I18nContext';

// --- Logo SVGs (Kept the same as original component) ---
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

// --- Data for the expanded service explanations ---
// Assumes keys exist in your translation file (e.g., 'services.viator.service1')
const tripadvisorServices = [
    'services.tripadvisor.service1', // "Full Day Desert Excursions"
    'services.tripadvisor.service2', // "Guided City Cultural Tours"
    'services.tripadvisor.service3', // "Exclusive Airport Transfers"
    'services.tripadvisor.service4', // "Verified Traveler Reviews"
];

const viatorServices = [
    'services.viator.service1',     // "Instant Booking Confirmation"
    'services.viator.service2',     // "Private & Group Atlas Treks"
    'services.viator.service3',     // "Skip-the-Line Palace Access"
    'services.viator.service4',     // "Multi-Day Customized Itineraries"
];

export default function PartnerServicesInDepth() {
    const { t } = useI18n();

    return (
        <section className="relative w-full overflow-hidden bg-navy-dark py-24 sm:py-32">
            {/* Animation Ken Burns (Shared from original) */}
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

            {/* Cinematic Background (Shared from original) */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <img
                    src={platforms.backgroundImage}
                    alt="Marrakech background"
                    className="animate-ken-burns h-full w-full object-cover object-center opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-navy-dark via-navy-dark/90 to-navy-dark" />
            </div>

            {/* Main Content Container - Centered for Service Page */}
            <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Section Header (Centered) */}
                <div className="mx-auto mb-16 max-w-3xl text-center">
                    <span className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
                        {t('services.partner.tagline')} {/* "Global Reach" */}
                    </span>
                    <h2 className="mt-3 font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                        {t('services.partner.titlePrefix')} {/* "Book Our Services via" */}
                        <br className="hidden sm:block"/>
                        <span className="text-gold"> {t('services.partner.titleHighlight')}</span> {/* "Trusted Platforms" */}
                    </h2>
                    <p className="mt-6 text-lg leading-relaxed text-ivory/80 sm:text-xl">
                        {t('services.partner.description')} {/* "We partner with the world's leading travel platforms to ensure secure booking and unforgettable experiences in Morocco." */}
                    </p>
                </div>

                {/* Partner Cards Container (Flex column for expansion) */}
                <div className="flex flex-col gap-12 lg:gap-16">

                    {/* TRIPADVISOR CARD (Expanded Layout) */}
                    <div className="relative flex flex-col overflow-hidden rounded-[32px] border border-gold/30 bg-navy shadow-xl lg:flex-row">
                        {/* Background Image for Card */}
                        <div className="relative h-64 lg:w-2/5 lg:h-auto">
                            <img
                                src={platforms.tripadvisor.image}
                                alt="Tripadvisor Services"
                                className="absolute inset-0 h-full w-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent lg:bg-gradient-to-r" />

                            {/* Logo Badge on Image */}
                            <div className="absolute bottom-6 left-6 flex h-20 w-20 items-center justify-center rounded-3xl border-2 border-gold/50 bg-navy/80 text-[#34E0A1] shadow-2xl backdrop-blur-sm">
                                <TripadvisorLogo className="h-12 w-12" />
                            </div>
                        </div>

                        {/* Content Area for Card */}
                        <div className="flex-1 p-8 sm:p-10 lg:p-12">
                            <h3 className="font-display text-3xl font-semibold tracking-wide text-white">
                                Tripadvisor
                            </h3>
                            <p className="mt-3 text-base leading-relaxed text-ivory/80 lg:max-w-lg">
                                {t('platforms.tripadvisor.desc')}
                            </p>

                            {/* Detailed Service List */}
                            <div className="mt-8 border-t border-gold/10 pt-8">
                                <h4 className="text-sm font-semibold uppercase tracking-wider text-gold">
                                    {t('services.offered')} {/* SERVICES OFFERED */}
                                </h4>
                                <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    {tripadvisorServices.map((serviceKey, index) => (
                                        <li key={index} className="flex items-start gap-3 text-ivory/90">
                                            <CheckCircle className="h-5 w-5 shrink-0 text-gold mt-0.5" />
                                            <span>{t(serviceKey)}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Card CTA */}
                            <div className="mt-10">
                                <a
                                    href={platforms.tripadvisor.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-gold px-8 py-4 text-base font-semibold text-navy-dark shadow-lg transition-all duration-300 hover:brightness-110 sm:w-auto"
                                >
                                    {t('platforms.tripadvisor.cta')} {/* View Experiences on Tripadvisor */}
                                    <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* VIATOR CARD (Expanded Layout - Mirrored) */}
                    <div className="relative flex flex-col overflow-hidden rounded-[32px] border border-gold/30 bg-navy shadow-xl lg:flex-row-reverse">
                        {/* Background Image for Card */}
                        <div className="relative h-64 lg:w-2/5 lg:h-auto">
                            <img
                                src={platforms.viator.image}
                                alt="Viator Services"
                                className="absolute inset-0 h-full w-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent lg:bg-gradient-to-l" />

                            {/* Logo Badge on Image */}
                            <div className="absolute bottom-6 right-6 flex h-20 w-20 items-center justify-center rounded-3xl border-2 border-gold/50 bg-navy/80 text-[#2A9D8F] shadow-2xl backdrop-blur-sm">
                                <ViatorLogo className="h-12 w-12" />
                            </div>
                        </div>

                        {/* Content Area for Card */}
                        <div className="flex-1 p-8 sm:p-10 lg:p-12">
                            <h3 className="font-display text-3xl font-semibold tracking-wide text-white">
                                Viator
                            </h3>
                            <p className="mt-3 text-base leading-relaxed text-ivory/80 lg:max-w-lg">
                                {t('platforms.viator.desc')}
                            </p>

                            {/* Detailed Service List */}
                            <div className="mt-8 border-t border-gold/10 pt-8">
                                <h4 className="text-sm font-semibold uppercase tracking-wider text-gold">
                                    {t('services.offered')}
                                </h4>
                                <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    {viatorServices.map((serviceKey, index) => (
                                        <li key={index} className="flex items-start gap-3 text-ivory/90">
                                            <CheckCircle className="h-5 w-5 shrink-0 text-gold mt-0.5" />
                                            <span>{t(serviceKey)}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Card CTA */}
                            <div className="mt-10">
                                <a
                                    href={platforms.viator.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-gold px-8 py-4 text-base font-semibold text-navy-dark shadow-lg transition-all duration-300 hover:brightness-110 sm:w-auto"
                                >
                                    {t('platforms.viator.cta')} {/* Book Now on Viator */}
                                    <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
                                </a>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Bottom CTA (Optional, if they want to contact you directly instead) */}
                <div className="mt-20 text-center">
                    <p className="text-lg text-ivory/70">
                        {t('services.custom.prompt')} {/* Prefer a bespoke itinerary designed entirely by us? */}
                    </p>
                    <Link to="/contact" className="mt-4 inline-block text-lg font-semibold text-gold hover:underline">
                        {t('services.custom.cta')} {/* Contact Us Directly → */}
                    </Link>
                </div>
            </div>
        </section>
    );
}