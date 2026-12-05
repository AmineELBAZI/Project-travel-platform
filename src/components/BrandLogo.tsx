import { Link, useLocation } from 'react-router-dom';
import { business } from '@/data/business';

export default function BrandLogo({
  variant = 'light',
  compact = false,
}: {
  variant?: 'light' | 'dark';
  compact?: boolean;
}) {
  const foreground = variant === 'light' ? '#F8F5EF' : '#173D35';
  const { pathname } = useLocation();

  return (
    <Link
      to="/"
      onClick={() => {
        if (pathname === '/') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }}
      className="inline-flex items-center gap-3"
      aria-label={business.brand}
    >
      <svg
        viewBox="0 0 52 52"
        className="h-11 w-11 shrink-0"
        fill="none"
        role="img"
        aria-label="Moroccan arch and Atlas mountain logo"
      >
        <path d="M7 45V25C7 14.5 15.5 6 26 6s19 8.5 19 19v20" stroke="#C6A46A" strokeWidth="1.5" />
        <path d="m13 38 13-16 13 16M20 38l6-9 7 9" stroke={foreground} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M13 45h26" stroke="#C6A46A" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      {!compact && (
        <span className="hidden flex-col leading-none sm:flex">
          <span className="font-display text-sm font-semibold tracking-[0.12em] text-white sm:text-base">
            ABDELILAH
          </span>
          <span className="mt-1 text-[0.58rem] font-semibold tracking-[0.22em] text-gold sm:text-[0.62rem]">
            PRIVATE TOURS
          </span>
        </span>
      )}
    </Link>
  );
}
