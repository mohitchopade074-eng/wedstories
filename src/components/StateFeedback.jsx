import { Link } from 'react-router-dom';

export function LoadingState({ message = 'Curating photographs...' }) {
  return (
    <div
      className="py-24 px-6 flex flex-col items-center justify-center text-center"
      role="status"
      aria-live="polite"
    >
      <div className="h-8 w-8 rounded-full border border-[var(--ws-gray-2)] border-t-[var(--ws-ink)] animate-spin" />
      <p className="mt-4 font-mono-label text-[var(--ws-text-muted)]">
        {message}
      </p>
    </div>
  );
}

export function ErrorState({
  title = 'Unable to load content',
  description = 'Something went wrong while loading this story. Please try again or return to the portfolio.',
  actionLabel = 'Back to Portfolio',
  actionTo = '/portfolio'
}) {
  return (
    <div className="py-24 px-6 max-w-lg mx-auto text-center" role="alert">
      <p className="font-mono-label text-[var(--ws-vermilion)]">Notice</p>
      <h2 className="mt-3 font-serif-editorial text-3xl text-[var(--ws-ink)]">
        {title}
      </h2>
      <p className="mt-3 text-base text-[var(--ws-text-muted)] leading-relaxed">
        {description}
      </p>
      <Link
        to={actionTo}
        className="mt-7 inline-flex items-center justify-center min-h-[44px] px-7 bg-[var(--ws-ink)] text-[var(--ws-paper-raised)] text-xs font-medium uppercase tracking-[0.16em] hover:bg-[var(--ws-text)] transition-colors"
      >
        {actionLabel}
      </Link>
    </div>
  );
}
