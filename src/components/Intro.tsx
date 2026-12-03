import { Compass, MapPin } from 'lucide-react';
import { useI18n } from '@/i18n/I18nContext';

export default function Intro() {
  const { t } = useI18n();

  return (
    <section className="relative overflow-hidden bg-ivory py-20 sm:py-28">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl shadow-xl shadow-navy/10">
              <img
                  src="/heroImage/intro1.png"
                  alt="Marrakech red walls and gardens"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -end-6 hidden h-32 w-32 rounded-2xl bg-gold/20 sm:block" />
            <div className="absolute -top-6 -start-6 hidden h-24 w-24 rounded-full border-4 border-gold/30 sm:block" />
          </div>

          <div className="flex flex-col gap-5">
            <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              <Compass className="h-4 w-4" />
              {t('intro.title')}
            </span>
            <h2 className="font-display text-3xl font-semibold leading-tight text-navy sm:text-4xl">
              {t('intro.title')}
            </h2>
            <p className="text-base leading-relaxed text-navy/70">{t('intro.body1')}</p>
            <p className="text-base leading-relaxed text-navy/70">{t('intro.body2')}</p>
            <div className="mt-2 flex items-center gap-2 text-sm font-medium text-navy/60">
              <MapPin className="h-4 w-4 text-gold" />
              {t('contact.location')}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
