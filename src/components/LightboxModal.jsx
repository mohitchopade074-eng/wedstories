import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { resolveImageUrl } from '../utils/imageUrl';

export default function LightboxModal({ images, activeIndex, onClose, onNavigate }) {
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
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#141513]/95 backdrop-blur-sm text-[#FAF8F4]"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery photograph viewer"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between px-4 sm:px-8 py-4">
            <span className="text-xs tracking-[0.24em] uppercase text-[#C9C3B8]">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(images.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#FAF8F4] hover:bg-white/10 transition-colors cursor-pointer"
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
                className="hidden sm:inline-flex absolute left-4 lg:left-8 h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/30 text-[#FAF8F4] hover:bg-white/15 transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <motion.img
              key={current.image}
              initial={{ opacity: 0.4, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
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
                className="hidden sm:inline-flex absolute right-4 lg:right-8 h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/30 text-[#FAF8F4] hover:bg-white/15 transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Bottom caption & mobile controls */}
          <div className="px-4 sm:px-8 pb-5 flex items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-[#D6D0C5] font-light truncate">
              {current.caption || current.alt}
            </p>
            {images.length > 1 && (
              <div className="flex sm:hidden items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate((activeIndex - 1 + images.length) % images.length)
                  }
                  aria-label="Previous photograph"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate((activeIndex + 1) % images.length)}
                  aria-label="Next photograph"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20"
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
