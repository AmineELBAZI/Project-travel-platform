import { SiTripadvisor, SiWhatsapp } from 'react-icons/si';
import { business } from '@/data/business';
import { useI18n } from '@/i18n/I18nContext';

export default function WhatsAppButton() {
  const { t } = useI18n();

  if (!business.whatsapp) return null;

  const number = business.whatsapp.replace(/[^0-9]/g, '');
  const platformButtonClass =
    'flex h-12 w-12 items-center justify-center rounded-full bg-white text-gold shadow-lg ring-1 ring-gold/30 transition-transform duration-300 hover:scale-110';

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
