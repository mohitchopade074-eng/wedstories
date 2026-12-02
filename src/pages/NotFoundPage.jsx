import { Link } from 'react-router-dom';
import { useSEO } from '../utils/useSEO';

export default function NotFoundPage() {
  useSEO({
    title: 'Page Not Found',
    description: 'The requested page could not be found.'
  });

  return (
    <section className="mx-auto max-w-xl px-6 py-28 sm:py-36 text-center">
      <p className="text-[11px] uppercase tracking-[0.3em] text-[#8A867D]">404</p>
      <h1 className="mt-4 font-serif-editorial text-4xl sm:text-5xl text-[#1C1D1B]">
        Page Not Found
      </h1>
      <p className="mt-4 text-sm text-[#5C5A54] font-light leading-relaxed">
        The gallery or page you are looking for does not exist or may have been moved.
      </p>
      <div className="mt-8 flex items-center justify-center gap-4">
        <Link
          to="/"
          className="px-7 py-3.5 bg-[#1C1D1B] text-[#FAF8F4] text-xs uppercase tracking-[0.2em] hover:bg-[#2F3E34] transition-colors"
        >
          Return Home
        </Link>
        <Link
          to="/portfolio"
          className="px-7 py-3.5 border border-[#1C1D1B] text-[#1C1D1B] text-xs uppercase tracking-[0.2em] hover:bg-[#1C1D1B] hover:text-[#FAF8F4] transition-colors"
        >
          Portfolio
        </Link>
      </div>
    </section>
  );
}
