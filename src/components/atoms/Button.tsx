import type { ButtonHTMLAttributes } from 'react';

import { cn } from '@/lib/utils';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

/** For actions only; navigation uses <a>. */
export function Button({ className, type = 'button', children, ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'bg-brand text-surface hover:bg-brand-hover inline-flex min-h-11 w-full items-center justify-center rounded-md px-6 font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
