import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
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
    const onScroll = () => setScrolled(window.scrollY > 24);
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
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#FAF8F4]/95 backdrop-blur-md border-b border-[#E6E1D7]'
          : 'bg-[#FAF8F4]/90 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-6">
        {/* Exact Existing Brand Logo (original aspect ratio preserved) */}
        <Link
          to="/"
          className="inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F3E34]"
          aria-label={`${site?.brandName || 'WedStories'} — Go to home page`}
        >
          <img
            src="/images/logo.jpg"
            alt={site?.brandName || 'WedStories Wedding Albums'}
            className="h-14 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-10"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `text-xs uppercase tracking-[0.22em] transition-colors pb-1 border-b ${
                  isActive
                    ? 'text-[#1C1D1B] border-[#1C1D1B] font-medium'
                    : 'text-[#5C5A54] border-transparent hover:text-[#1C1D1B]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Enquire Action */}
        <div className="hidden md:flex items-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-5 py-2.5 border border-[#1C1D1B] text-[11px] uppercase tracking-[0.22em] text-[#1C1D1B] hover:bg-[#1C1D1B] hover:text-[#FAF8F4] transition-colors duration-300"
          >
            Enquire
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center text-[#1C1D1B] cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="md:hidden fixed inset-x-0 top-20 bottom-0 z-40 bg-[#FAF8F4] border-t border-[#E6E1D7] px-6 py-10 flex flex-col justify-between"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-6">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `font-serif-editorial text-3xl transition-colors ${
                      isActive ? 'text-[#1C1D1B]' : 'text-[#5C5A54]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="pt-8 border-t border-[#E6E1D7] space-y-4">
              {site?.contact?.location && (
                <p className="text-xs uppercase tracking-[0.22em] text-[#8A867D]">
                  {site.contact.location}
                </p>
              )}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center px-6 py-3.5 bg-[#1C1D1B] text-[#FAF8F4] text-xs uppercase tracking-[0.22em]"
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
