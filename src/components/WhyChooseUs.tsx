import { Sparkles, Car, MessageCircle, CalendarClock, Map } from 'lucide-react';
import { useI18n } from '@/i18n/I18nContext';
import type { TranslationKey } from '@/data/translations';

interface FeatureItem {
    icon: typeof Sparkles;
    titleKey: TranslationKey;
    bodyKey: TranslationKey;
}

const leftColumnItems: FeatureItem[] = [
    { icon: Sparkles, titleKey: 'why.personalized.title', bodyKey: 'why.personalized.body' },
    { icon: CalendarClock, titleKey: 'why.flexible.title', bodyKey: 'why.flexible.body' },
];

const centerFeaturedItem: FeatureItem = {
    icon: MessageCircle,
    titleKey: 'why.communication.title',
    bodyKey: 'why.communication.body',
};

const rightColumnItems: FeatureItem[] = [
    { icon: Car, titleKey: 'why.comfort.title', bodyKey: 'why.comfort.body' },
    { icon: Map, titleKey: 'why.discovery.title', bodyKey: 'why.discovery.body' },
];

function FeatureCard({
                         item: { icon: Icon, titleKey, bodyKey },
                         featured = false,
                     }: {
    item: FeatureItem;
    featured?: boolean;
}) {
    const { t } = useI18n();

    return (
        <div
            className={`group relative flex flex-col items-center justify-center rounded-2xl border border-gold/40 bg-white p-7 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_12px_36px_rgba(197,160,89,0.16)] ${
                featured ? 'h-full py-10' : ''
            }`}
        >
            {/* Icon Badge matching your reference image */}
            <span
                className={`flex items-center justify-center rounded-2xl bg-[#FAF5EB] text-[#C59B49] ring-1 ring-gold/20 transition-all duration-300 group-hover:scale-105 group-hover:bg-gold group-hover:text-white ${
                    featured ? 'h-20 w-20' : 'h-14 w-14'
                }`}
            >
        <Icon className={featured ? 'h-9 w-9 stroke-[1.75]' : 'h-6 w-6 stroke-[1.75]'} />
      </span>

            <h3 className="mt-5 font-display text-lg font-semibold uppercase tracking-wide text-[#9A742E]">
                {t(titleKey)}
            </h3>

            <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-navy/75">
                {t(bodyKey)}
            </p>
        </div>
    );
}

export default function WhyChooseUs() {
    const { t } = useI18n();

    return (
        <section className="relative isolate overflow-hidden bg-[#FDFBF7] py-20 sm:py-28">
            {/* Subtle luxury background texture */}
            <div
                className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat opacity-[0.06]"
                style={{
                    backgroundImage: "url('/heroImage/heroImage2.png')",
                }}
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-white via-white/95 to-[#FAF5EB]/90" />

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">

                    {/* Left Editorial Title Column */}
                    <div className="flex flex-col items-start text-left lg:col-span-4">
                        <h2 className="font-display text-4xl font-semibold uppercase leading-[1.15] tracking-tight text-navy sm:text-5xl">
                            {t('why.title')}
                        </h2>

                        <p className="mt-4 text-base leading-relaxed text-navy/75">
                            {t('why.subtitle')}
                        </p>

                        {/* Brushed Gold Accent Bar */}
                        <div className="mt-6 h-1.5 w-36 rounded-full bg-gradient-to-r from-[#C59B49] via-[#E2C275] to-[#C59B49]" />
                    </div>

                    {/* Right 3-Column Bento Grid (5 Cards Balanced) */}
                    <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
                        {/* Bento Column 1 */}
                        <div className="flex flex-col gap-5">
                            {leftColumnItems.map((item) => (
                                <FeatureCard key={item.titleKey} item={item} />
                            ))}
                        </div>

                        {/* Bento Column 2 (Tall Featured Center Card) */}
                        <div className="sm:col-span-2 lg:col-span-1">
                            <FeatureCard item={centerFeaturedItem} featured />
                        </div>

                        {/* Bento Column 3 */}
                        <div className="flex flex-col gap-5 sm:col-span-2 sm:grid sm:grid-cols-2 lg:col-span-1 lg:flex lg:flex-col">
                            {rightColumnItems.map((item) => (
                                <FeatureCard key={item.titleKey} item={item} />
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}