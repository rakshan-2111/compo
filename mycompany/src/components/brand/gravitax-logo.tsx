import { cn } from '@/lib/utils';

interface GravitaxLogoProps {
  className?: string;
  showMonogram?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Editorial wordmark: Cormorant Garamond "Gravitax" paired with tracked
 * uppercase "INNOVATIONS" and an optional minimal "G" monogram with a single
 * thin upward champagne-gold line.
 */
export function GravitaxLogo({
  className,
  showMonogram = true,
  size = 'md',
}: GravitaxLogoProps) {
  const monogramPx = size === 'lg' ? 34 : size === 'sm' ? 22 : 26;

  return (
    <span className={cn('inline-flex items-center gap-3 select-none', className)}>
      {showMonogram && (
        <svg
          width={monogramPx}
          height={monogramPx}
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="shrink-0"
        >
          {/* Minimal architectural G */}
          <path
            d="M25.8 10.6C23.8 8.7 21.1 7.6 18.1 7.6C12.0 7.6 7.2 12.4 7.2 18.5C7.2 24.6 12.0 29.4 18.1 29.4C23.7 29.4 28.2 25.3 28.8 19.9H19.4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
          {/* Single subtle upward line */}
          <line
            x1="28.8"
            y1="19.9"
            x2="28.8"
            y2="6.2"
            stroke="#B89B5E"
            strokeWidth="1.5"
          />
        </svg>
      )}

      <span className="flex items-baseline gap-2">
        <span
          className={cn(
            'font-serif font-light tracking-[-0.02em] leading-none',
            size === 'lg'
              ? 'text-4xl sm:text-5xl'
              : size === 'sm'
                ? 'text-xl'
                : 'text-2xl'
          )}
        >
          Gravitax
        </span>
        <span
          className={cn(
            'font-sans font-normal uppercase tracking-[0.26em] opacity-70',
            size === 'lg' ? 'text-[11px]' : 'text-[9px]'
          )}
        >
          Innovations
        </span>
      </span>
    </span>
  );
}
