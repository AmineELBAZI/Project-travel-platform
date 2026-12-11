import { business } from '@/data/business';
import { useI18n } from '@/i18n/I18nContext';

export function buildWhatsAppUrl(message: string): string | null {
  if (!business.whatsapp) return null;
  const number = business.whatsapp.replace(/[^0-9]/g, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function useWhatsApp() {
  const { t } = useI18n();
  const open = (message: string) => {
    const url = buildWhatsAppUrl(message);
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };
  return { open, enabled: Boolean(business.whatsapp), t };
}
