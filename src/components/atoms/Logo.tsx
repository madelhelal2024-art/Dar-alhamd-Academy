import { cn } from '@/lib/utils';

interface LogoProps {
  alt: string;
  /** Rendered width in px. The brand book sets 152px as the minimum. */
  width?: number;
  className?: string;
}

const RATIO = 373 / 304;

export function Logo({ alt, width = 152, className }: LogoProps) {
  return (
    <picture>
      <source srcSet="/brand/logo.avif" type="image/avif" />
      <source srcSet="/brand/logo.webp" type="image/webp" />
      <img
        src="/brand/logo.png"
        alt={alt}
        width={width}
        height={Math.round(width * RATIO)}
        decoding="async"
        className={cn('h-auto', className)}
      />
    </picture>
  );
}
