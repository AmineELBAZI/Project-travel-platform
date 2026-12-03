import { SiAirbnb, SiBookingdotcom, SiTripadvisor, SiWhatsapp } from 'react-icons/si';
import { accommodations, business } from '@/data/business';
import { useI18n } from '@/i18n/I18nContext';

export default function WhatsAppButton() {
  const { t } = useI18n();

  if (!business.whatsapp) return null;

  const number = business.whatsapp.replace(/[^0-9]/g, '');
  const airbnbListings = accommodations.filter((accommodation) => accommodation.platform === 'airbnb');
  const bookingListings = accommodations.filter((accommodation) => accommodation.platform === 'booking');
  const platformButtonClass =
    'flex h-12 w-12 items-center justify-center rounded-full bg-white text-gold shadow-lg ring-1 ring-gold/30 transition-transform duration-300 hover:scale-110';
  const listingMenuClass =
    'absolute bottom-0 right-14 z-50 w-56 rounded-xl bg-white p-3 text-navy shadow-xl ring-1 ring-navy/10';

  return (
    <nav
      aria-label="Travel platforms and WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-3"
    >
      <a
        href="https://www.viator.com/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Viator"
        title="Viator"
        className={platformButtonClass}
      >
        <span className="text-[10px] font-bold tracking-tight text-gold">viator</span>
      </a>

      <a
        href="https://www.tripadvisor.com/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Tripadvisor"
        title="Tripadvisor"
        className={platformButtonClass}
      >
        <SiTripadvisor className="h-5 w-5 text-gold" />
      </a>

      <details className="relative">
        <summary
          aria-label="Airbnb listings"
          title="Airbnb"
          className={`${platformButtonClass} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}
        >
          <SiAirbnb className="h-5 w-5 text-gold" />
        </summary>
        <div className={listingMenuClass}>
          <p className="mb-2 px-2 text-sm font-semibold">Airbnb</p>
          <div className="flex flex-col gap-1">
            {airbnbListings.map((listing) => (
              <a
                key={listing.id}
                href={listing.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg px-2 py-2 text-sm hover:bg-ivory"
              >
                {t(listing.titleKey)}
              </a>
            ))}
          </div>
        </div>
      </details>

      <details className="relative">
        <summary
          aria-label="Booking.com listings"
          title="Booking.com"
          className={`${platformButtonClass} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}
        >
          <SiBookingdotcom className="h-5 w-5 text-gold" />
        </summary>
        <div className={listingMenuClass}>
          <p className="mb-2 px-2 text-sm font-semibold">Booking.com</p>
          <div className="flex flex-col gap-1">
            {bookingListings.map((listing) => (
              <a
                key={listing.id}
                href={listing.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg px-2 py-2 text-sm hover:bg-ivory"
              >
                {t(listing.titleKey)}
              </a>
            ))}
          </div>
        </div>
      </details>

      <a
        href={`https://wa.me/${number}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('whatsapp.floating')}
        title={t('whatsapp.floating')}
        className={platformButtonClass}
      >
        <SiWhatsapp className="h-5 w-5 text-gold" />
      </a>
    </nav>
  );
}
