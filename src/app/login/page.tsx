import type { Metadata } from 'next';

import { Logo } from '@/components/atoms/Logo';
import { SkipLink } from '@/components/atoms/SkipLink';
import { PreviewBanner } from '@/components/organisms/PreviewBanner';
import { LoginForm } from '@/components/organisms/LoginForm';
import { rolePath, roles } from '@/config/navigation';
import { strings } from '@/config/strings';

export const metadata: Metadata = {
  title: strings.login.title,
  description: strings.login.description,
};

export default function LoginPage() {
  return (
    <>
      <SkipLink label={strings.skipLink} />
      <PreviewBanner />
      <main
        id="main-content"
        tabIndex={-1}
        className="flex justify-center px-5 py-12 focus:outline-none"
      >
        <div className="bg-surface w-full max-w-md rounded-lg p-8 shadow-sm">
          <div className="flex justify-center">
            <Logo alt={strings.logoAlt} width={152} />
          </div>
          <h1 className="text-brand mt-6 text-center text-2xl font-bold">
            {strings.login.heading}
          </h1>
          <div className="mt-8">
            <LoginForm />
          </div>
          <section aria-labelledby="preview-heading" className="border-sage mt-8 border-t pt-6">
            <h2 id="preview-heading" className="text-ink font-semibold">
              {strings.login.previewHeading}
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {roles.map((role) => (
                <li key={role}>
                  <a
                    href={rolePath(role)}
                    className="border-brand text-brand hover:bg-accent-soft inline-flex min-h-11 items-center rounded-md border px-4 font-semibold"
                  >
                    {strings.roles[role]}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </>
  );
}
