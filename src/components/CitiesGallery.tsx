import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useI18n } from '@/i18n/I18nContext';

const cities = [
  {
    name: 'Marrakech',
    labelKey: 'citiesGallery.marrakech',
    images: [
      '/ville/Marrakech/marrakechImage1.jpeg',
      '/ville/Marrakech/marrakechImage2.jpeg',
      '/ville/Marrakech/marrakechImage3.jpeg',
      '/ville/Marrakech/marrakechImage4.jpeg',
    ],
    accent: '#B83A32',
    badgeText: 'text-white',
  },
  {
    name: 'Casablanca',
    labelKey: 'citiesGallery.casablanca',
    images: [
      '/ville/Casablanca/casablancaImage1.jpeg',
      '/ville/Casablanca/casablancaImage2.jpeg',
      '/ville/Casablanca/casablancaImage3.jpeg',
      '/ville/Casablanca/casablancaImage4.jpeg',
    ],
    accent: '#F3EFE4',
    badgeText: 'text-navy-dark',
  },
  {
    name: 'Chefchaouen',
    labelKey: 'citiesGallery.chefchaouen',
    images: [
      '/ville/Chefchaouen/chefchaouenImage1.jpeg',
      '/ville/Chefchaouen/chefchaouenImage2.jpeg',
      '/ville/Chefchaouen/chefchaouenImage3.jpeg',
      '/ville/Chefchaouen/chefchaouenImage4.jpeg',
    ],
    accent: '#3D83B5',
    badgeText: 'text-white',
  },
  {
    name: 'Rabat',
    labelKey: 'citiesGallery.rabat',
    images: [
      '/ville/Rabat/rabatImage1.jpeg',
      '/ville/Rabat/rabatImage2.jpeg',
      '/ville/Rabat/rabatImage3.jpeg',
      '/ville/Rabat/rabatImage4.jpeg',
    ],
    accent: '#477653',
    badgeText: 'text-white',
  },
  {
    name: 'Fes',
    labelKey: 'citiesGallery.fes',
    images: [
      '/ville/Fes/fesImage1.jpeg',
      '/ville/Fes/fesImage2.jpeg',
      '/ville/Fes/fesImage3.jpeg',
      '/ville/Fes/fesImage4.jpeg',
    ],
    accent: '#96613F',
    badgeText: 'text-white',
  },
  {
    name: 'Merzouga',
    labelKey: 'citiesGallery.merzouga',
    images: [
      '/ville/Merzouga/merzougaImage1.jpeg',
      '/ville/Merzouga/merzougaImage2.jpeg',
      '/ville/Merzouga/merzougaImage3.jpeg',
      '/ville/Merzouga/merzougaImage4.jpeg',
    ],
    accent: '#D5A63D',
    badgeText: 'text-navy-dark',
  },
] as const;

const imagePoses = [
  {
    rest: '-rotate-[1deg]',
    hover:
      'group-hover:-translate-y-3 group-hover:rotate-0 group-hover:scale-[1.025] group-focus-visible:-translate-y-3 group-focus-visible:rotate-0 group-focus-visible:scale-[1.025]',
    selected: '-translate-y-3 rotate-0 scale-[1.025]',
  },
  {
    rest: 'translate-x-2 -translate-y-1 rotate-[3deg]',
    hover:
      'group-hover:translate-x-5 group-hover:-translate-y-2 group-hover:rotate-[7deg] group-focus-visible:translate-x-5 group-focus-visible:-translate-y-2 group-focus-visible:rotate-[7deg]',
    selected: 'translate-x-5 -translate-y-2 rotate-[7deg]',
  },
  {
    rest: 'translate-x-4 -translate-y-2 rotate-[-5deg]',
    hover:
      'group-hover:translate-x-8 group-hover:-translate-y-4 group-hover:rotate-[-10deg] group-focus-visible:translate-x-8 group-focus-visible:-translate-y-4 group-focus-visible:rotate-[-10deg]',
    selected: 'translate-x-8 -translate-y-4 rotate-[-10deg]',
  },
  {
    rest: 'translate-x-6 -translate-y-3 rotate-[8deg]',
    hover:
      'group-hover:translate-x-12 group-hover:-translate-y-6 group-hover:rotate-[15deg] group-focus-visible:translate-x-12 group-focus-visible:-translate-y-6 group-focus-visible:rotate-[15deg]',
    selected: 'translate-x-12 -translate-y-6 rotate-[15deg]',
  },
] as const;

export default function CitiesGallery() {
  const { t } = useI18n();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [imageIndexes, setImageIndexes] = useState<number[]>(() =>
    cities.map(() => 0),
  );

  const handleCardClick = (index: number) => {
    setSelectedIndex((current) => (current === index ? null : index));
  };

  const changeImage = (cityIndex: number, direction: -1 | 1) => {
    setImageIndexes((current) =>
      current.map((imageIndex, index) =>
        index === cityIndex
          ? (imageIndex + direction + cities[index].images.length) %
            cities[index].images.length
          : imageIndex,
      ),
    );
  };

  return (
    <section
      id="cities"
      dir="ltr"
      className="overflow-hidden bg-navy-dark py-20 sm:py-28"
    >
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center sm:mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            {t('citiesGallery.eyebrow')}
          </span>
          <h2 className="mx-auto mt-3 max-w-3xl font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
            {t('citiesGallery.title')}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/70">
            {t('citiesGallery.subtitle')}
          </p>
          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-gold" />
        </div>

        <div className="mb-14 flex items-center justify-between gap-4 text-xs font-semibold uppercase tracking-[0.16em] text-white/55 sm:mb-16">
          <span>{t('citiesGallery.hint')}</span>
          <span className="shrink-0">06 {t('citiesGallery.count')}</span>
        </div>

        <div className="grid grid-cols-1 gap-x-20 gap-y-28 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-24">
          {cities.map((city, cityIndex) => (
            <div
              key={city.name}
              className="group relative isolate aspect-[4/5] w-full"
              onPointerLeave={(event) => {
                if (event.pointerType === 'mouse') setSelectedIndex(null);
              }}
            >
              <button
                type="button"
                aria-label={`${city.name}: ${t(city.labelKey)}`}
                aria-pressed={selectedIndex === cityIndex}
                className="absolute inset-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-navy-dark"
                onClick={() => handleCardClick(cityIndex)}
              >
                {city.images.map((_, stackIndex) => {
                  const imageIndex =
                    (imageIndexes[cityIndex] + stackIndex) % city.images.length;
                  const image = city.images[imageIndex];
                  const pose = imagePoses[stackIndex];
                  const transformClasses =
                    selectedIndex === cityIndex
                      ? pose.selected
                      : `${pose.rest} ${pose.hover}`;

                  return (
                    <div
                      key={image}
                      className={`absolute inset-0 overflow-hidden rounded-[1.4rem] bg-white shadow-xl shadow-black/30 transition-transform duration-500 ease-out ${transformClasses}`}
                      style={{ zIndex: city.images.length - stackIndex }}
                    >
                      <img
                        src={image}
                        alt=""
                        loading="lazy"
                        draggable="false"
                        className="h-full w-full object-cover"
                      />
                      {stackIndex === 0 && (
                        <>
                          <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/95 via-navy-dark/15 to-navy-dark/10" />
                          <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-6">
                            <div className="flex items-start justify-between gap-3">
                              <span className="rounded-full border border-white/35 bg-navy-dark/30 px-3 py-1.5 text-[0.65rem] font-semibold tracking-[0.18em] text-white backdrop-blur-sm">
                                0{cityIndex + 1} / 06
                              </span>
                              <span
                                className={`rounded-full px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.12em] shadow-sm ${city.badgeText}`}
                                style={{ backgroundColor: city.accent }}
                              >
                                {city.name}
                              </span>
                            </div>

                            <div className="text-white">
                              <div
                                className="mb-4 h-1 w-11 rounded-full"
                                style={{ backgroundColor: city.accent }}
                              />
                              <h3 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
                                {city.name}
                              </h3>
                              <p className="mt-2 text-sm font-medium tracking-wide text-white/85 sm:text-base">
                                {t(city.labelKey)}
                              </p>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </button>

              <button
                type="button"
                aria-label={`${t('citiesGallery.previousImage')} ${city.name}`}
                className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-navy-dark/75 text-white shadow-lg ring-1 ring-white/30 backdrop-blur transition-colors hover:bg-gold hover:text-navy-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:h-11 sm:w-11"
                onClick={() => changeImage(cityIndex, -1)}
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={`${t('citiesGallery.nextImage')} ${city.name}`}
                className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-navy-dark/75 text-white shadow-lg ring-1 ring-white/30 backdrop-blur transition-colors hover:bg-gold hover:text-navy-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:h-11 sm:w-11"
                onClick={() => changeImage(cityIndex, 1)}
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>

              <span className="pointer-events-none absolute bottom-5 right-5 z-10 rounded-full bg-navy-dark/75 px-3 py-1 text-xs font-semibold tracking-wider text-white backdrop-blur-sm">
                {imageIndexes[cityIndex] + 1} / 04
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
