import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { resolveImageUrl } from '../utils/imageUrl';

export default function LightboxModal({ images, activeIndex, onClose, onNavigate }) {
  const prefersReducedMotion = useReducedMotion();
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < images.length;
  const current = isOpen ? images[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % images.length);
      if (e.key === 'ArrowLeft')
        onNavigate((activeIndex - 1 + images.length) % images.length);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, images.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--ws-ink)]/95 backdrop-blur-sm text-[var(--ws-paper-raised)]"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery photograph viewer"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between px-4 sm:px-8 py-4">
            <span className="font-mono-label text-[var(--ws-paper-deep)]">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(images.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-[var(--ws-paper-raised)] hover:bg-white/15 transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Main image stage */}
          <div
            className="relative flex-1 flex items-center justify-center px-4 sm:px-16 pb-6 min-h-0"
            onClick={onClose}
          >
            {images.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((activeIndex - 1 + images.length) % images.length);
                }}
                aria-label="Previous photograph"
                className="hidden sm:inline-flex absolute left-4 lg:left-8 h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-black/40 text-[var(--ws-paper-raised)] hover:bg-white/20 transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <motion.img
              key={current.image}
              initial={prefersReducedMotion ? false : { opacity: 0.5, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              src={resolveImageUrl(current.image)}
              alt={current.alt}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[78vh] max-w-full w-auto h-auto object-contain select-none"
            />

            {images.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((activeIndex + 1) % images.length);
                }}
                aria-label="Next photograph"
                className="hidden sm:inline-flex absolute right-4 lg:right-8 h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-black/40 text-[var(--ws-paper-raised)] hover:bg-white/20 transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Bottom caption & mobile controls */}
          <div className="px-4 sm:px-8 pb-5 flex items-center justify-between gap-4">
            <p className="text-sm text-[var(--ws-paper-deep)] truncate">
              {current.caption || current.alt}
            </p>
            {images.length > 1 && (
              <div className="flex sm:hidden items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate((activeIndex - 1 + images.length) % images.length)
                  }
                  aria-label="Previous photograph"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate((activeIndex + 1) % images.length)}
                  aria-label="Next photograph"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
