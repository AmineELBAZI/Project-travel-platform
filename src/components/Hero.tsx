
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Compass } from 'lucide-react';
import { heroImage } from '@/data/business';
import { useI18n } from '@/i18n/I18nContext';

export default function Hero() {
  const { t } = useI18n();

  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-navy-dark ">


        {/* Background image contained INSIDE the golden frame */}
        <div className="absolute inset-5 sm:inset-8 overflow-hidden bg-[#101D32]">

            {/* Main image */}
            <img
                src={heroImage}
                alt="Moroccan traditional architecture"
                className="h-full w-full object-cover object-center"
            />

            {/* Image overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#101D32]/35 via-[#101D32]/25 to-[#101D32]/60" />

        </div>


      {/* Decorative golden frame */}
      <div className="pointer-events-none absolute inset-5 sm:inset-8 border border-[#D6A84F]/30 z-[1]" />
      <div className="pointer-events-none absolute inset-7 sm:inset-11 border border-white/10 z-[1]" />

      {/* Main content */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-5 py-32 text-center sm:px-8">

        <div className="flex flex-col items-center animate-fade-up">

          {/* Small decorative label */}
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-10 bg-[#D6A84F]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.4em] text-[#E5BC70] sm:text-xs">
              Discover the Magic of Morocco
            </span>
            <span className="h-px w-10 bg-[#D6A84F]" />
          </div>

          {/* Main title - keep your existing translation */}
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-[1.15] tracking-wide text-[#FFF8E7] drop-shadow-[0_4px_20px_rgba(0,0,0,0.65)] sm:text-6xl lg:text-7xl xl:text-8xl">
            {t('hero.title')}
          </h1>

          {/* Golden decorative divider */}
          <div className="my-7 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#D6A84F] sm:w-20" />
            <Compass className="h-6 w-6 text-[#D6A84F]" strokeWidth={1.3} />
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#D6A84F] sm:w-20" />
          </div>

          {/* Description - keep your existing translation */}
          <p className="max-w-2xl text-base font-light leading-relaxed tracking-wide text-[#FFF8E7]/95 drop-shadow-md sm:text-lg lg:text-xl">
            {t('hero.description')}
          </p>

          {/* Buttons */}
          <div className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">

            <Link
              to="/services"
              className="group inline-flex w-full items-center justify-center gap-3 rounded-full border border-[#D6A84F] bg-[#D6A84F] px-8 py-4 text-sm font-bold tracking-wide text-[#101D32] shadow-[0_8px_30px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F2D28B] hover:shadow-[0_12px_35px_rgba(214,168,79,0.3)] sm:w-auto"
            >
              {t('hero.exploreServices')}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </Link>

            <a
              href="https://www.booking.com/Pulse-PcaHn4"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-full items-center justify-center gap-3 rounded-full border border-[#FFF8E7]/60 bg-[#101D32]/45 px-8 py-4 text-sm font-semibold tracking-wide text-[#FFF8E7] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#D6A84F] hover:bg-[#D6A84F]/15 hover:text-[#F2D28B] sm:w-auto"
            >
              <Calendar className="h-4 w-4 text-[#D6A84F]" />
              {t('hero.bookStay')}
            </a>

          </div>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <div className="flex h-11 w-7 items-start justify-center rounded-full border border-[#D6A84F]/70 p-2 backdrop-blur-sm">
          <span className="h-2 w-1 animate-bounce rounded-full bg-[#D6A84F]" />
        </div>
        <p className="mt-2 text-[9px] uppercase tracking-[0.3em] text-[#FFF8E7]/70">
          Scroll
        </p>
      </div>

    </section>
  );
}
