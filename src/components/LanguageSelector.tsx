import { useEffect, useRef, useState } from 'react';
import { Globe, Check } from 'lucide-react';
import { business, type Language } from '@/data/business';
import { languageNames } from '@/data/translations';
import { useI18n } from '@/i18n/I18nContext';

export default function LanguageSelector({ light = false }: { light?: boolean }) {
  const { lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
          light
            ? 'text-white/90 hover:bg-white/10'
            : 'text-navy hover:bg-navy/5'
        }`}
        aria-label="Select language"
        aria-expanded={open}
      >
        <Globe className="h-4 w-4" />
        <span>{languageNames[lang].flag}</span>
      </button>

      {open && (
        <div className="absolute end-0 mt-2 w-40 overflow-hidden rounded-xl border border-beige/60 bg-white py-1 shadow-xl shadow-navy/10 animate-fade-in z-50">
          {business.languages.map((l: Language) => (
            <button
              key={l}
              onClick={() => {
                setLang(l);
                setOpen(false);
              }}
              className={`flex w-full items-center justify-between px-4 py-2 text-sm transition-colors hover:bg-ivory ${
                l === lang ? 'text-gold' : 'text-navy'
              }`}
            >
              <span>{languageNames[l].label}</span>
              {l === lang && <Check className="h-4 w-4" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
