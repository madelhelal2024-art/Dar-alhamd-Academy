import Link from 'next/link';
import { Logo } from '@/components/atoms/Logo';
import { NavItem } from '@/components/molecules/NavItem';
import { rolePath, sections, type Role } from '@/config/navigation';
import { strings } from '@/config/strings';

interface SidebarProps {
  role: Role;
  activeSlug: string;
}

/**
 * Desktop: fixed 280px column. Mobile: stacks on top and the nav scrolls sideways.
 * No client JS, so it works before hydration and without JavaScript.
 */
export function Sidebar({ role, activeSlug }: SidebarProps) {
  return (
    <header className="bg-brand-ink md:w-sidebar flex shrink-0 flex-col md:sticky md:top-0 md:h-dvh">
      <a
        href={rolePath(role)}
        className="bg-surface flex justify-center px-6 py-5"
        aria-label={`${strings.productName}: ${strings.roles[role]}`}
      >
        <Logo alt={strings.logoAlt} width={152} />
      </a>
      <p className="text-accent-soft px-6 pt-5 text-sm font-semibold tracking-wide uppercase">
        {strings.roles[role]}
      </p>
      <nav aria-label={strings.nav.label} className="flex-1 overflow-x-auto px-3 py-3">
        <ul className="flex gap-1 md:flex-col">
          {sections[role].map((section) => (
            <li key={section.slug || 'overview'}>
              <NavItem
                href={rolePath(role, section.slug)}
                label={section.label}
                icon={section.icon}
                active={section.slug === activeSlug}
              />
            </li>
          ))}
        </ul>
      </nav>
      <div className="border-surface/10 hidden space-y-1 border-t px-6 py-4 text-sm md:block">
        <Link
          href="/login/"
          className="text-surface/80 hover:text-surface block underline-offset-4 hover:underline"
        >
          {strings.nav.signOut}
        </Link>
      </div>
    </header>
  );
}
