import { Compass, MapPin } from 'lucide-react';
import { useI18n } from '@/i18n/I18nContext';

export default function Intro() {
  const { t } = useI18n();

  return (
    <section id="about" className="relative overflow-hidden bg-ivory py-20 sm:py-28">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col items-start gap-5 text-left">
            <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-navy">
              <Compass className="h-4 w-4 text-gold" />
              {t('nav.about')}
            </span>
            <h2 className="max-w-xl font-display text-4xl font-medium leading-tight text-navy sm:text-5xl">
              {t('intro.title')}
            </h2>
            <p className="text-base leading-relaxed text-navy/70">{t('intro.body1')}</p>
            <p className="text-base leading-relaxed text-navy/70">{t('intro.body2')}</p>
            <div className="mt-2 flex items-center gap-2 text-sm font-medium text-navy/60">
              <MapPin className="h-4 w-4 text-gold" />
              {t('contact.location')}
            </div>
          </div>

          <div className="ml-auto grid h-[300px] w-full max-w-[34rem] grid-cols-3 items-center gap-1 sm:h-[360px] lg:h-[440px]">
            <div className="h-[78%] overflow-hidden shadow-xl shadow-navy/10">
              <img
                src="/ville/Chefchaouen/chefchaouenImage3.jpeg"
                alt="Chefchaouen blue streets"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 "
              />
            </div>
            <div className="h-full overflow-hidden shadow-xl shadow-navy/15">
              <img
                src="/ville/Merzouga/merzougaImage5.jpeg"
                alt="Merzouga desert"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 "
              />
            </div>
            <div className="h-[78%] overflow-hidden shadow-xl shadow-navy/10">
              <img
                src="/ville/Chefchaouen/chefchaouenImage10.jpeg"
                alt="Chefchaouen"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 "
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
