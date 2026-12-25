import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { EmptyState } from '@/components/molecules/EmptyState';
import { DashboardLayout } from '@/components/templates/DashboardLayout';
import { isRole, roles, sections } from '@/config/navigation';
import { strings } from '@/config/strings';

export const dynamicParams = false;

export function generateStaticParams() {
  return roles.map((role) => ({ role }));
}

interface OverviewPageProps {
  params: Promise<{ role: string }>;
}

export async function generateMetadata({ params }: OverviewPageProps): Promise<Metadata> {
  const { role } = await params;
  return isRole(role) ? { title: `${strings.roles[role]} overview` } : {};
}

/** Overview: one empty panel per section of the role. */
export default async function OverviewPage({ params }: OverviewPageProps) {
  const { role } = await params;
  if (!isRole(role)) notFound();
  const [overview, ...rest] = sections[role];

  return (
    <DashboardLayout role={role} activeSlug="" title={`${strings.roles[role]} dashboard`}>
      {overview ? <p className="text-ink-muted mb-8 text-lg">{overview.emptyBody}</p> : null}
      <ul className="grid gap-6 lg:grid-cols-2">
        {rest.map((section) => (
          <li key={section.slug}>
            <EmptyState icon={section.icon} title={section.label} body={section.emptyBody} />
          </li>
        ))}
      </ul>
    </DashboardLayout>
  );
}
