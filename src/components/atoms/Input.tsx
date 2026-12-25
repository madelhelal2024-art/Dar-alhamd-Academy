import type { InputHTMLAttributes } from 'react';

import { cn } from '@/lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  hint?: string;
}

/** A labelled text input; the label is always visible (a placeholder is not a label). */
export function Input({ id, label, hint, className, ...rest }: InputProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-ink block font-semibold">
        {label}
      </label>
      <input
        id={id}
        {...(hintId ? { 'aria-describedby': hintId } : {})}
        className={cn(
          'border-sage bg-surface text-ink min-h-11 w-full rounded-md border px-3 disabled:opacity-60',
          className,
        )}
        {...rest}
      />
      {hint ? (
        <p id={hintId} className="text-ink-muted text-sm">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
