import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { useI18n } from '@/i18n/I18nContext';

const heroCities = [
  {
    name: 'Marrakech',
    front: '/ville/Marrakech/marrakechImage1.jpeg',
    back: '/ville/Marrakech/marrakechImage2.jpeg',
    accent: 'bg-[#B83A32]',
  },
  {
    name: 'Casablanca',
    front: '/ville/Casablanca/casablancaImage1.jpeg',
    back: '/ville/Casablanca/casablancaImage2.jpeg',
    accent: 'bg-[#F3EFE4]',
  },
  {
    name: 'Chefchaouen',
    front: '/ville/Chefchaouen/chefchaouenImage1.jpeg',
    back: '/ville/Chefchaouen/chefchaouenImage2.jpeg',
    accent: 'bg-[#3D83B5]',
  },
  {
    name: 'Rabat',
    front: '/ville/Rabat/rabatImage1.jpeg',
    back: '/ville/Rabat/rabatImage2.jpeg',
    accent: 'bg-[#477653]',
  },
  {
    name: 'Fes',
    front: '/ville/Fes/fesImage1.jpeg',
    back: '/ville/Fes/fesImage2.jpeg',
    accent: 'bg-[#96613F]',
  },
  {
    name: 'Merzouga',
    front: '/ville/Merzouga/merzougaImage1.jpeg',
    back: '/ville/Merzouga/merzougaImage2.jpeg',
    accent: 'bg-[#D5A63D]',
  },
] as const;

export default function Hero() {
  const { t } = useI18n();

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[92svh] items-center justify-center overflow-hidden bg-navy-dark"
    >
      <div className="absolute inset-0 z-0 flex">
        {heroCities.map((city) => (
          <div
            key={city.name}
            role="img"
            aria-label={`${city.name} city photographs`}
            className="group relative min-w-0 flex-1 overflow-hidden [perspective:1400px] [perspective-origin:center_center]"
          >
            <div className="relative h-full [transform-style:preserve-3d] transition-transform duration-700 ease-in-out group-hover:[transform:rotateY(180deg)] motion-reduce:transition-none">
              <div className="absolute inset-0 [backface-visibility:hidden] [-webkit-backface-visibility:hidden]">
                <img
                  src={city.front}
                  alt=""
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute inset-0 [transform:rotateY(180deg)] [backface-visibility:hidden] [-webkit-backface-visibility:hidden]">
                <img
                  src={city.back}
                  alt=""
                  loading="eager"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-7 z-20 text-center">
              <span
                className={`mx-auto mb-2 block h-1 w-5 rounded-full ${city.accent}`}
              />
              <span className="text-[0.5rem] font-semibold uppercase tracking-[0.12em] text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] sm:text-xs sm:tracking-[0.2em]">
                {city.name}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="pointer-events-none relative z-30 mx-auto w-full max-w-5xl px-5 py-36 text-center sm:px-8">
        <div className="flex animate-fade-up flex-col items-center">
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-10 bg-gold" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold sm:text-xs">
              {t('brand.slogan')}
            </span>
            <span className="h-px w-10 bg-gold" />
          </div>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-[1.15] tracking-wide text-[#FFF8E7] drop-shadow-[0_4px_20px_rgba(0,0,0,0.65)] sm:text-6xl lg:text-7xl xl:text-8xl">
            {t('hero.title')}
          </h1>
          <div className="my-7 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-gold sm:w-20" />
            <span className="h-2 w-2 rotate-45 border border-gold" />
            <span className="h-px w-12 bg-gold sm:w-20" />
          </div>
          <p className="max-w-2xl text-base font-light leading-relaxed tracking-wide text-[#FFF8E7]/95 drop-shadow-md sm:text-lg lg:text-xl">
            {t('hero.description')}
          </p>
          <div className="pointer-events-auto mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
            <Link
              to="/#experiences"
              className="group inline-flex w-full items-center justify-center gap-3 bg-gold px-8 py-4 text-sm font-bold tracking-wide text-navy-dark shadow-[0_8px_30px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-1 hover:bg-gold-hover sm:w-auto"
            >
              {t('hero.exploreServices')}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </Link>
            <Link
              to="/contact"
              className="group inline-flex w-full items-center justify-center gap-3 border border-white/60 bg-white/5 px-8 py-4 text-sm font-semibold tracking-wide text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:bg-white/10 sm:w-auto"
            >
              <MessageCircle className="h-4 w-4 text-gold" />
              {t('nav.contact')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
