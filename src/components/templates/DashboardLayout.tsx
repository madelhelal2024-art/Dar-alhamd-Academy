import type { ReactNode } from 'react';

import { SkipLink } from '@/components/atoms/SkipLink';
import { PreviewBanner } from '@/components/organisms/PreviewBanner';
import { Sidebar } from '@/components/organisms/Sidebar';
import type { Role } from '@/config/navigation';
import { strings } from '@/config/strings';

interface DashboardLayoutProps {
  role: Role;
  activeSlug: string;
  title: string;
  children: ReactNode;
}

export function DashboardLayout({ role, activeSlug, title, children }: DashboardLayoutProps) {
  return (
    <>
      <SkipLink label={strings.skipLink} />
      <div className="min-h-dvh md:flex">
        <Sidebar role={role} activeSlug={activeSlug} />
        <div className="flex min-w-0 flex-1 flex-col">
          <PreviewBanner />
          <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
            <div className="border-sage bg-surface min-h-topbar flex items-center border-b px-6 md:px-10">
              <h1 className="text-brand text-2xl font-bold">{title}</h1>
            </div>
            <div className="px-6 py-8 md:px-10">{children}</div>
          </main>
        </div>
      </div>
    </>
  );
}
