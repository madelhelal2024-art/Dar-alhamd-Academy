import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { EmptyState } from '@/components/molecules/EmptyState';
import { DashboardLayout } from '@/components/templates/DashboardLayout';
import { findSection, isRole, roles, sections } from '@/config/navigation';
import { strings } from '@/config/strings';

export const dynamicParams = false;

export function generateStaticParams() {
  return roles.flatMap((role) =>
    sections[role].filter((s) => s.slug).map((s) => ({ role, section: s.slug })),
  );
}

interface SectionPageProps {
  params: Promise<{ role: string; section: string }>;
}

export async function generateMetadata({ params }: SectionPageProps): Promise<Metadata> {
  const { role, section } = await params;
  if (!isRole(role)) return {};
  const found = findSection(role, section);
  return found ? { title: `${found.label} · ${strings.roles[role]}` } : {};
}

export default async function SectionPage({ params }: SectionPageProps) {
  const { role, section } = await params;
  if (!isRole(role)) notFound();
  const found = findSection(role, section);
  if (!found) notFound();

  return (
    <DashboardLayout role={role} activeSlug={found.slug} title={found.label}>
      <EmptyState icon={found.icon} title={found.emptyTitle} body={found.emptyBody} />
    </DashboardLayout>
  );
}
