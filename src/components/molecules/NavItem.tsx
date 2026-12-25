import { Icon } from '@/components/atoms/Icon';
import type { IconName } from '@/config/navigation';
import { cn } from '@/lib/utils';

interface NavItemProps {
  href: string;
  label: string;
  icon: IconName;
  active: boolean;
}

export function NavItem({ href, label, icon, active }: NavItemProps) {
  return (
    <a
      href={href}
      {...(active ? { 'aria-current': 'page' as const } : {})}
      className={cn(
        'flex min-h-11 items-center gap-3 rounded-md px-3 font-semibold whitespace-nowrap transition-colors',
        active ? 'bg-accent text-brand-ink' : 'text-surface/90 hover:bg-surface/10',
      )}
    >
      <Icon name={icon} />
      <span>{label}</span>
    </a>
  );
}
