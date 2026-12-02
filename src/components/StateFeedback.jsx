import { Link } from 'react-router-dom';

export function LoadingState({ message = 'Curating photographs...' }) {
  return (
    <div
      className="py-24 px-6 flex flex-col items-center justify-center text-center"
      role="status"
      aria-live="polite"
    >
      <div className="h-8 w-8 rounded-full border border-[#D6CFC3] border-t-[#2F3E34] animate-spin" />
      <p className="mt-4 text-xs uppercase tracking-[0.24em] text-[#8A867D]">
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
      <p className="text-[11px] uppercase tracking-[0.26em] text-[#8A867D]">
        Notice
      </p>
      <h2 className="mt-3 font-serif-editorial text-3xl text-[#1C1D1B]">
        {title}
      </h2>
      <p className="mt-3 text-sm text-[#5C5A54] leading-relaxed">{description}</p>
      <Link
        to={actionTo}
        className="mt-7 inline-flex items-center justify-center px-7 py-3 border border-[#1C1D1B] text-xs uppercase tracking-[0.2em] text-[#1C1D1B] hover:bg-[#1C1D1B] hover:text-[#FAF8F4] transition-colors"
      >
        {actionLabel}
      </Link>
    </div>
  );
}
