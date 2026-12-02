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
    <footer className="bg-[#F4F0E8] border-t border-[#E6E1D7] text-[#1C1D1B]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Brand Column with Exact Logo */}
          <div className="md:col-span-5 space-y-5">
            <Link to="/" className="inline-block">
              <img
                src="/images/logo.jpg"
                alt={site?.brandName || 'WedStories Wedding Albums'}
                className="h-20 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-[#5C5A54] leading-relaxed max-w-sm font-light">
              {site?.footerNote || site?.tagline}
            </p>
            {site?.contact?.location && (
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#8A867D]">
                {site.contact.location}
              </p>
            )}
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#8A867D]">
              Explore
            </p>
            <ul className="space-y-3 text-sm text-[#1C1D1B]">
              <li>
                <Link to="/" className="hover:text-[#5C5A54] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/portfolio"
                  className="hover:text-[#5C5A54] transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  to="/portfolio?category=Wedding"
                  className="hover:text-[#5C5A54] transition-colors"
                >
                  Weddings
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#5C5A54] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#5C5A54] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Enquiries Column */}
          <div className="md:col-span-4 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#8A867D]">
              Enquiries
            </p>
            <div className="space-y-3 text-sm">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#1C1D1B] hover:text-[#2F3E34] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#5C5A54]" />
                <span>WhatsApp Studio</span>
              </a>
              {site?.contact?.instagramUrl && (
                <a
                  href={site.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#1C1D1B] hover:text-[#2F3E34] transition-colors"
                >
                  <Instagram className="h-4 w-4 text-[#5C5A54]" />
                  <span>{site?.contact?.instagramHandle || 'Instagram'}</span>
                </a>
              )}
              {site?.contact?.email && (
                <a
                  href={mailtoUrl}
                  className="flex items-center gap-3 text-[#1C1D1B] hover:text-[#2F3E34] transition-colors break-all"
                >
                  <Mail className="h-4 w-4 text-[#5C5A54] shrink-0" />
                  <span>{site.contact.email}</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[#E2DDD2] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8A867D]">
          <p>
            © {currentYear} {site?.brandName || 'WedStories'}. All rights reserved.
          </p>
          <a
            href="/admin/"
            className="uppercase tracking-[0.2em] text-[10px] hover:text-[#1C1D1B] transition-colors"
          >
            Studio CMS
          </a>
        </div>
      </div>
    </footer>
  );
}
