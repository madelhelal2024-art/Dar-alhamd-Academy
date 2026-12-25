import { strings } from '@/config/strings';

/** States plainly that nothing is connected, so no one mistakes the shell for a live system. */
export function PreviewBanner() {
  return (
    <p
      role="note"
      className="bg-accent-soft text-brand-ink px-6 py-2 text-center text-sm font-semibold"
    >
      {strings.previewNotice}
    </p>
  );
}
