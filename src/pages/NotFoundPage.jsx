import { Link } from 'react-router-dom';
import { useSEO } from '../utils/useSEO';

export default function NotFoundPage() {
  useSEO({
    title: 'Page Not Found',
    description: 'The requested page could not be found.'
  });

  return (
    <section className="mx-auto max-w-xl px-6 py-28 sm:py-36 text-center">
      <p className="font-mono-label text-[var(--ws-vermilion)]">404</p>
      <h1 className="mt-4 font-serif-editorial text-4xl sm:text-5xl text-[var(--ws-ink)]">
        Page Not Found
      </h1>
      <p className="mt-4 text-base text-[var(--ws-text-muted)] leading-relaxed">
        The gallery or page you are looking for does not exist or may have been moved.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center min-h-[44px] px-7 bg-[var(--ws-ink)] text-[var(--ws-paper-raised)] text-xs font-medium uppercase tracking-[0.16em] hover:bg-[var(--ws-text)] transition-colors"
        >
          Return Home
        </Link>
        <Link
          to="/portfolio"
          className="inline-flex items-center min-h-[44px] px-7 bg-[var(--ws-paper-raised)] border border-[var(--ws-edge)] text-[var(--ws-ink)] text-xs font-medium uppercase tracking-[0.16em] hover:border-[var(--ws-ink)] transition-colors"
        >
          Portfolio
        </Link>
      </div>
    </section>
  );
}
