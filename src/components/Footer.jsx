import { Link } from 'react-router-dom';
import { Instagram, Mail, MessageCircle } from 'lucide-react';
import { getSiteSettings } from '../utils/contentLoader';
import { buildMailtoUrl, buildWhatsAppUrl } from '../utils/contactLinks';

export default function Footer() {
  const site = getSiteSettings();
  const currentYear = new Date().getFullYear();

  const whatsappUrl = buildWhatsAppUrl(
    site?.contact?.whatsappNumber,
    site?.contact?.whatsappDefaultMessage
  );
  const mailtoUrl = buildMailtoUrl({
    email: site?.contact?.email,
    subject: `Photography Enquiry — ${site?.brandName || 'WedStories'}`
  });

  return (
    <footer className="bg-[var(--ws-paper-deep)] border-t border-[var(--ws-rule)] text-[var(--ws-text)]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Brand Column with Exact Logo */}
          <div className="md:col-span-5 space-y-5">
            <Link to="/" className="inline-block">
              <span className="inline-flex items-center justify-center border border-[var(--ws-rule)] bg-[var(--ws-paper-raised)] p-1">
                <img
                  src="/images/logo.jpg"
                  alt={site?.brandName || 'WedStories Wedding Albums'}
                  className="h-20 w-auto object-contain"
                />
              </span>
            </Link>
            <div className="h-[2px] w-8 bg-[var(--ws-kinpaku)]" aria-hidden="true" />
            <p className="text-base text-[var(--ws-text-muted)] leading-relaxed max-w-[46ch]">
              {site?.footerNote || site?.tagline}
            </p>
            {site?.contact?.location && (
              <p className="font-mono-label text-[var(--ws-text-muted)]">
                {site.contact.location}
              </p>
            )}
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="font-mono-label text-[var(--ws-text-muted)]">
              Explore
            </h2>
            <ul className="space-y-1 text-base text-[var(--ws-ink)]">
              {[
                { label: 'Home', to: '/' },
                { label: 'Portfolio', to: '/portfolio' },
                { label: 'Weddings', to: '/portfolio?category=Wedding' },
                { label: 'About', to: '/about' },
                { label: 'Contact', to: '/contact' }
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="inline-flex items-center min-h-[40px] hover:text-[var(--ws-patina-ink)] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Enquiries Column */}
          <div className="md:col-span-4 space-y-3">
            <h2 className="font-mono-label text-[var(--ws-text-muted)]">
              Enquiries
            </h2>
            <div className="space-y-1 text-base">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center min-h-[44px] gap-3 text-[var(--ws-ink)] hover:text-[var(--ws-patina-ink)] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[var(--ws-text-muted)] shrink-0" />
                <span>WhatsApp Studio</span>
              </a>
              {site?.contact?.instagramUrl && (
                <a
                  href={site.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center min-h-[44px] gap-3 text-[var(--ws-ink)] hover:text-[var(--ws-patina-ink)] transition-colors"
                >
                  <Instagram className="h-4 w-4 text-[var(--ws-text-muted)] shrink-0" />
                  <span>{site?.contact?.instagramHandle || 'Instagram'}</span>
                </a>
              )}
              {site?.contact?.email && (
                <a
                  href={mailtoUrl}
                  className="flex items-center min-h-[44px] gap-3 text-[var(--ws-ink)] hover:text-[var(--ws-patina-ink)] transition-colors break-all"
                >
                  <Mail className="h-4 w-4 text-[var(--ws-text-muted)] shrink-0" />
                  <span>{site.contact.email}</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[var(--ws-rule)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono-label text-[var(--ws-text-muted)]">
            © {currentYear} {site?.brandName || 'WedStories'}. All rights reserved.
          </p>
          <a
            href="/admin/"
            className="inline-flex items-center min-h-[44px] font-mono-label text-[var(--ws-text-muted)] hover:text-[var(--ws-ink)] transition-colors"
          >
            Studio CMS
          </a>
        </div>
      </div>
    </footer>
  );
}
