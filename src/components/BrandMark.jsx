import { BRAND } from '../config/brand';

const SIZE_CLASSES = {
  nav: 'h-[54px] w-[54px] sm:h-[60px] sm:w-[60px]',
  footer: 'h-[94px] w-[94px] sm:h-[106px] sm:w-[106px]',
  md: 'h-16 w-16',
};

export default function BrandMark({
  size = 'nav',
  variant = 'light',
  className = '',
}) {
  if (BRAND.logoUrl) {
    const frameSize = SIZE_CLASSES[size] || SIZE_CLASSES.nav;
    const isBadge = variant === 'badge';

    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center overflow-hidden ${
          isBadge ? 'rounded-card border border-border bg-surface p-1.5 shadow-soft' : ''
        } ${frameSize} ${className}`.trim()}
      >
        <img
          src={BRAND.logoUrl}
          alt={BRAND.logoAlt}
          className={`h-full w-full scale-[1.36] object-contain ${
            isBadge ? '' : 'mix-blend-multiply'
          }`}
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-3 ${className}`.trim()}>
      <span
        aria-hidden="true"
        className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-control border border-navy/10 bg-navy font-display text-sm font-bold tracking-tight text-white shadow-soft"
      >
        HC
        <span className="absolute bottom-1.5 inset-x-2.5 h-[2px] rounded-full bg-accent" />
      </span>
      <span className="font-display text-[16px] font-bold tracking-tight text-navy">
        {BRAND.name}
      </span>
    </span>
  );
}
