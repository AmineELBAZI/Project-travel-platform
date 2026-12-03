
import { galleryImages } from '@/data/business';
import { useI18n } from '@/i18n/I18nContext';

export default function MoroccoAutoGallery() {
    const { t } = useI18n();

    if (!galleryImages.length) return null;

    const firstRow = galleryImages.filter((_, index) => index % 2 === 0);
    const secondRow = galleryImages.filter((_, index) => index % 2 !== 0);

    const renderImages = (images: typeof galleryImages, row: string) => (
        <div className="flex w-max shrink-0 gap-5">
            {[0, 1].map((group) => (
                <div
                    key={`${row}-${group}`}
                    className="flex shrink-0 gap-5 pr-5"
                    aria-hidden={group === 1}
                >
                    {images.map((image) => (
                        <div
                            key={`${row}-${group}-${image.id}`}
                            className="
                group/card relative h-[180px] w-[260px] shrink-0
                overflow-hidden rounded-2xl bg-white/10
                transition-all duration-700 ease-out
                hover:z-20 hover:h-[230px] hover:w-[340px]
                sm:h-[240px] sm:w-[360px]
                sm:hover:h-[300px] sm:hover:w-[440px]
                lg:h-[280px] lg:w-[420px]
                lg:hover:h-[350px] lg:hover:w-[520px]
                hover:shadow-2xl hover:shadow-gold/20
              "
                        >
                            <img
                                src={image.src}
                                alt={group === 0 ? image.alt : ''}
                                loading="lazy"
                                draggable={false}
                                className="
                  h-full w-full object-cover
                  transition-transform duration-700 ease-out
                  group-hover/card:scale-110
                "
                            />

                            {/* Elegant hover overlay */}
                            <div className="
                pointer-events-none absolute inset-0
                bg-gradient-to-t from-navy-dark/30 to-transparent
                opacity-0 transition-opacity duration-500
                group-hover/card:opacity-100
              " />
                        </div>
                    ))}
                </div>
            ))}
        </div>
    );

    return (
        <section dir="ltr" className="overflow-hidden bg-navy-dark py-16 sm:py-20">

            {/* Heading */}
            <div className="mx-auto mb-12 max-w-7xl px-4 text-center">
                <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-5xl">
                    {t('services.gallery.title')}
                </h2>
            </div>

            {/* Interactive Gallery */}
            <div className="flex flex-col gap-8">

                {/* First row */}
                <div className="group flex w-full overflow-hidden py-2">
                    <div className="
            flex w-max shrink-0
            animate-gallery-left
            group-hover:[animation-play-state:paused]
            motion-reduce:animate-none
          ">
                        {renderImages(firstRow, 'first')}
                    </div>
                </div>

                {/* Second row */}
                <div className="group flex w-full overflow-hidden py-8">
                    <div className="
            flex w-max shrink-0
            animate-gallery-right
            group-hover:[animation-play-state:paused]
            motion-reduce:animate-none
          ">
                        {renderImages(secondRow, 'second')}
                    </div>
                </div>

            </div>

            <p className="mt-8 text-center text-xs tracking-[0.3em] text-white/40">
                DISCOVER · EXPLORE · EXPERIENCE
            </p>

        </section>
    );
}
