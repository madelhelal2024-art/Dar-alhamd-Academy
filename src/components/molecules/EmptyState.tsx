import { Icon } from '@/components/atoms/Icon';
import type { IconName } from '@/config/navigation';

interface EmptyStateProps {
  icon: IconName;
  title: string;
  body: string;
  /** Heading level that fits the page outline. */
  headingLevel?: 'h2' | 'h3';
}

export function EmptyState({ icon, title, body, headingLevel = 'h2' }: EmptyStateProps) {
  const Heading = headingLevel;
  return (
    <div className="border-sage bg-surface flex flex-col items-center rounded-lg border border-dashed px-6 py-12 text-center">
      <span className="bg-accent-soft text-brand flex size-12 items-center justify-center rounded-full">
        <Icon name={icon} className="size-6" />
      </span>
      <Heading className="text-brand mt-4 text-lg font-bold">{title}</Heading>
      <p className="text-ink-muted mt-2 max-w-md">{body}</p>
    </div>
  );
}
