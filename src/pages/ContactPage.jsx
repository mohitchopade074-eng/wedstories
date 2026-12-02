import { useState } from 'react';
import { Check, Copy, Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { getSiteSettings, PORTFOLIO_CATEGORIES } from '../utils/contentLoader';
import { buildMailtoUrl, buildWhatsAppUrl } from '../utils/contactLinks';
import { useSEO } from '../utils/useSEO';

export default function ContactPage() {
  const site = getSiteSettings();
  const contact = site?.contact || {};

  const [name, setName] = useState('');
  const [category, setCategory] = useState('Wedding');
  const [eventDate, setEventDate] = useState('');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const composedMessage = (() => {
    const parts = [
      `Hello ${site?.brandName || 'WedStories'},`,
      name ? `My name is ${name.trim()}.` : '',
      `I am enquiring about ${category} photography.`,
      eventDate ? `Preferred date: ${eventDate.trim()}.` : '',
      location ? `Location: ${location.trim()}.` : '',
      notes ? `Details: ${notes.trim()}` : ''
    ].filter(Boolean);
    return parts.join(' ');
  })();

  const whatsappUrl = buildWhatsAppUrl(
    contact.whatsappNumber,
    name || eventDate || location || notes
      ? composedMessage
      : contact.whatsappDefaultMessage
  );

  const mailtoUrl = buildMailtoUrl({
    email: contact.email,
    subject: `${category} Photography Enquiry${name ? ` — ${name}` : ''}`,
    body: composedMessage
  });

  const handleCopyEmail = async () => {
    if (!contact.email || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Fallback ignored; direct mailto remains available
    }
  };

  useSEO({
    title: 'Contact',
    description:
      'Enquire about wedding, pre-wedding, portrait, fashion, event, or travel photography via WhatsApp, Instagram, or email.',
    path: '/contact'
  });

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
        {/* Left: Direct Studio Information */}
        <Reveal className="lg:col-span-5 space-y-10">
          <SectionHeading
            eyebrow="Enquiries & Bookings"
            title="Let’s Tell Your Story"
            description={
              contact.availabilityNote ||
              'We take on a limited number of weddings and editorial commissions each season to give every story our full attention.'
            }
          />

          <div className="space-y-6 pt-6 border-t border-[#E6E1D7]">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#8A867D] mb-2">
                Direct Messaging
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#2F3E34] text-[#FAF8F4] text-xs uppercase tracking-[0.2em] hover:bg-[#232F27] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Studio</span>
              </a>
            </div>

            {contact.instagramUrl && (
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#8A867D] mb-2">
                  Instagram DM
                </p>
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-sm text-[#1C1D1B] hover:text-[#2F3E34] transition-colors"
                >
                  <Instagram className="h-4 w-4 text-[#5C5A54]" />
                  <span>{contact.instagramHandle || 'Message on Instagram'}</span>
                </a>
              </div>
            )}

            {contact.email && (
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#8A867D] mb-2">
                  Email
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center gap-2.5 text-sm text-[#1C1D1B] hover:text-[#2F3E34] transition-colors break-all"
                  >
                    <Mail className="h-4 w-4 text-[#5C5A54] shrink-0" />
                    <span>{contact.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#E6E1D7] text-[11px] uppercase tracking-[0.16em] text-[#5C5A54] hover:border-[#1C1D1B] hover:text-[#1C1D1B] transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3 text-[#2F3E34]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {contact.phoneDisplay && (
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#8A867D] mb-1.5">
                  Telephone
                </p>
                <p className="text-sm text-[#1C1D1B]">{contact.phoneDisplay}</p>
              </div>
            )}

            {contact.location && (
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#8A867D] mb-1.5">
                  Studio Location
                </p>
                <p className="inline-flex items-center gap-2 text-sm text-[#1C1D1B]">
                  <MapPin className="h-4 w-4 text-[#5C5A54]" />
                  <span>{contact.location}</span>
                </p>
              </div>
            )}
          </div>
        </Reveal>

        {/* Right: Guided Enquiry Composer (Opens Pre-filled WhatsApp or Email) */}
        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="bg-[#F4F0E8] border border-[#E6E1D7] p-6 sm:p-10 lg:p-12">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#8A867D]">
              Quick Enquiry Builder
            </p>
            <h2 className="mt-2 font-serif-editorial text-3xl text-[#1C1D1B]">
              Prepare Your Enquiry Note
            </h2>
            <p className="mt-2 text-sm text-[#5C5A54] font-light">
              Fill in your celebration details below and launch a pre-filled
              WhatsApp chat or email directly with the studio.
            </p>

            <div className="mt-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-[11px] uppercase tracking-[0.2em] text-[#5C5A54] mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ananya & Rohan"
                    className="w-full bg-[#FAF8F4] border border-[#DFD8CA] px-4 py-3 text-sm text-[#1C1D1B] placeholder:text-[#A39E93] focus:outline-none focus:border-[#1C1D1B]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-category"
                    className="block text-[11px] uppercase tracking-[0.2em] text-[#5C5A54] mb-2"
                  >
                    Photography Category
                  </label>
                  <select
                    id="enquiry-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-[#FAF8F4] border border-[#DFD8CA] px-4 py-3 text-sm text-[#1C1D1B] focus:outline-none focus:border-[#1C1D1B]"
                  >
                    {PORTFOLIO_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="enquiry-date"
                    className="block text-[11px] uppercase tracking-[0.2em] text-[#5C5A54] mb-2"
                  >
                    Event / Shoot Date(s)
                  </label>
                  <input
                    id="enquiry-date"
                    type="text"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    placeholder="e.g. 14–16 November 2026"
                    className="w-full bg-[#FAF8F4] border border-[#DFD8CA] px-4 py-3 text-sm text-[#1C1D1B] placeholder:text-[#A39E93] focus:outline-none focus:border-[#1C1D1B]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-location"
                    className="block text-[11px] uppercase tracking-[0.2em] text-[#5C5A54] mb-2"
                  >
                    Destination / Venue
                  </label>
                  <input
                    id="enquiry-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Udaipur / Mumbai"
                    className="w-full bg-[#FAF8F4] border border-[#DFD8CA] px-4 py-3 text-sm text-[#1C1D1B] placeholder:text-[#A39E93] focus:outline-none focus:border-[#1C1D1B]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-notes"
                  className="block text-[11px] uppercase tracking-[0.2em] text-[#5C5A54] mb-2"
                >
                  Tell Us About Your Vision
                </label>
                <textarea
                  id="enquiry-notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share the atmosphere, number of events, or story you envision..."
                  className="w-full bg-[#FAF8F4] border border-[#DFD8CA] px-4 py-3 text-sm text-[#1C1D1B] placeholder:text-[#A39E93] focus:outline-none focus:border-[#1C1D1B]"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-[#1C1D1B] text-[#FAF8F4] text-xs uppercase tracking-[0.2em] hover:bg-[#2F3E34] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send via WhatsApp</span>
                </a>

                {contact.email && (
                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-4 border border-[#1C1D1B] text-[#1C1D1B] text-xs uppercase tracking-[0.2em] hover:bg-[#1C1D1B] hover:text-[#FAF8F4] transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Send via Email</span>
                  </a>
                )}

                {contact.instagramUrl && (
                  <a
                    href={contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-4 border border-[#D6CFC3] text-[#5C5A54] text-xs uppercase tracking-[0.2em] hover:border-[#1C1D1B] hover:text-[#1C1D1B] transition-colors"
                  >
                    <Instagram className="h-4 w-4" />
                    <span>Instagram</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
