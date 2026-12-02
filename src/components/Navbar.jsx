import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { getSiteSettings } from '../utils/contentLoader';
import { buildWhatsAppUrl } from '../utils/contactLinks';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' }
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const location = useLocation();
  const site = getSiteSettings();

  const whatsappUrl = buildWhatsAppUrl(
    site?.contact?.whatsappNumber,
    site?.contact?.whatsappDefaultMessage
  );

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[var(--ws-paper-raised)]/95 backdrop-blur-md border-[var(--ws-rule)]'
          : 'bg-[var(--ws-paper)]/95 backdrop-blur-sm border-[var(--ws-rule)]'
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-6">
        {/* Exact Existing Brand Logo (original aspect ratio preserved inside crisp paper mat) */}
        <Link
          to="/"
          className="inline-flex items-center min-h-[44px] py-1"
          aria-label={`${site?.brandName || 'WedStories'} — Go to home page`}
        >
          <span className="inline-flex items-center justify-center border border-[var(--ws-rule)] bg-[var(--ws-paper-raised)] p-0.5">
            <img
              src="/images/logo.jpg"
              alt={site?.brandName || 'WedStories Wedding Albums'}
              className="h-12 sm:h-14 w-auto object-contain"
            />
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative inline-flex items-center min-h-[44px] px-1 text-sm tracking-[0.04em] transition-colors ${
                  isActive
                    ? 'text-[var(--ws-ink)] font-medium'
                    : 'text-[var(--ws-text-muted)] hover:text-[var(--ws-ink)]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1.5 inset-x-1 h-[2px] bg-[var(--ws-ink)]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Primary Action */}
        <div className="hidden md:flex items-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[44px] px-6 bg-[var(--ws-ink)] text-[var(--ws-paper-raised)] text-xs font-medium uppercase tracking-[0.14em] hover:bg-[var(--ws-text)] transition-colors"
          >
            Enquire
          </a>
        </div>

        {/* Mobile Menu Toggle (44x44 touch target) */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex h-11 w-11 items-center justify-center border border-[var(--ws-rule)] bg-[var(--ws-paper-raised)] text-[var(--ws-ink)] cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden fixed inset-x-0 top-20 bottom-0 z-40 bg-[var(--ws-paper)] border-t border-[var(--ws-rule)] px-6 py-8 flex flex-col justify-between overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `min-h-[48px] flex items-center justify-between border-b border-[var(--ws-rule)] font-serif-editorial text-3xl transition-colors ${
                      isActive ? 'text-[var(--ws-ink)]' : 'text-[var(--ws-text-muted)]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {isActive && <span className="ws-led-dot" aria-hidden="true" />}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="pt-8 space-y-4">
              {site?.contact?.location && (
                <p className="font-mono-label text-[var(--ws-text-muted)]">
                  {site.contact.location}
                </p>
              )}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] inline-flex items-center justify-center px-6 bg-[var(--ws-ink)] text-[var(--ws-paper-raised)] text-xs font-medium uppercase tracking-[0.16em]"
              >
                Enquire on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
