import { useState } from 'react';
import { Check, Copy, Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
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
      'Enquire about wedding, haldi, pre-wedding, baby shower, model shoot, casual, portrait, fashion, event, or travel photography via WhatsApp, Instagram, or email.',
    path: '/contact'
  });

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
        {/* Left: Direct Studio Information */}
        <div className="lg:col-span-5 space-y-10">
          <div className="max-w-[54ch]">
            <h1 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-[var(--ws-ink)] leading-[1.08]">
              Let’s Tell Your Story
            </h1>
            <p className="mt-5 text-base text-[var(--ws-text-muted)] leading-relaxed">
              {contact.availabilityNote ||
                'We take on a limited number of weddings and editorial commissions each season to give every story our full attention.'}
            </p>
          </div>

          <div className="space-y-6 pt-6 border-t border-[var(--ws-rule)]">
            <div>
              <p className="font-mono-label text-[var(--ws-text-muted)] mb-2.5">
                Direct Messaging
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] gap-3 px-6 bg-[var(--ws-ink)] text-[var(--ws-paper-raised)] text-xs font-medium uppercase tracking-[0.16em] hover:bg-[var(--ws-text)] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Studio</span>
              </a>
            </div>

            {contact.instagramUrl && (
              <div>
                <p className="font-mono-label text-[var(--ws-text-muted)] mb-1">
                  Instagram DM
                </p>
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-[44px] gap-3 text-base text-[var(--ws-ink)] hover:text-[var(--ws-patina-ink)] transition-colors"
                >
                  <Instagram className="h-4 w-4 text-[var(--ws-text-muted)]" />
                  <span>{contact.instagramHandle || 'Message on Instagram'}</span>
                </a>
              </div>
            )}

            {contact.email && (
              <div>
                <p className="font-mono-label text-[var(--ws-text-muted)] mb-1">
                  Email
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center min-h-[44px] gap-2.5 text-base text-[var(--ws-ink)] hover:text-[var(--ws-patina-ink)] transition-colors break-all"
                  >
                    <Mail className="h-4 w-4 text-[var(--ws-text-muted)] shrink-0" />
                    <span>{contact.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center min-h-[40px] gap-1.5 px-3 bg-[var(--ws-paper-raised)] border border-[var(--ws-edge)] font-mono-label text-[var(--ws-ink)] hover:border-[var(--ws-ink)] transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--ws-patina-ink)]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {contact.phoneDisplay && (
              <div>
                <p className="font-mono-label text-[var(--ws-text-muted)] mb-1">
                  Telephone
                </p>
                <p className="text-base text-[var(--ws-ink)] tabular-nums-data">
                  {contact.phoneDisplay}
                </p>
              </div>
            )}

            {contact.location && (
              <div>
                <p className="font-mono-label text-[var(--ws-text-muted)] mb-1">
                  Studio Location
                </p>
                <p className="inline-flex items-center gap-2 text-base text-[var(--ws-ink)]">
                  <MapPin className="h-4 w-4 text-[var(--ws-text-muted)]" />
                  <span>{contact.location}</span>
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right: Guided Enquiry Builder */}
        <div className="lg:col-span-7">
          <div className="bg-[var(--ws-paper-deep)] border border-[var(--ws-rule)] p-6 sm:p-10 lg:p-12">
            <h2 className="font-serif-editorial text-3xl text-[var(--ws-ink)]">
              Prepare Your Enquiry Note
            </h2>
            <p className="mt-2.5 text-base text-[var(--ws-text-muted)]">
              Fill in your celebration details below and launch a pre-filled
              WhatsApp chat or email directly with the studio.
            </p>

            <div className="mt-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block font-mono-label text-[var(--ws-text)] mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ananya & Rohan"
                    className="w-full min-h-[48px] bg-[var(--ws-paper-raised)] border border-[var(--ws-edge)] px-4 py-3 text-base text-[var(--ws-ink)] placeholder:text-[var(--ws-text-muted)] focus:outline-none focus:border-[var(--ws-ink)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-category"
                    className="block font-mono-label text-[var(--ws-text)] mb-2"
                  >
                    Photography Category
                  </label>
                  <select
                    id="enquiry-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full min-h-[48px] bg-[var(--ws-paper-raised)] border border-[var(--ws-edge)] px-4 py-3 text-base text-[var(--ws-ink)] focus:outline-none focus:border-[var(--ws-ink)]"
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
                    className="block font-mono-label text-[var(--ws-text)] mb-2"
                  >
                    Event / Shoot Date(s)
                  </label>
                  <input
                    id="enquiry-date"
                    type="text"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    placeholder="e.g. 14–16 November 2026"
                    className="w-full min-h-[48px] bg-[var(--ws-paper-raised)] border border-[var(--ws-edge)] px-4 py-3 text-base text-[var(--ws-ink)] placeholder:text-[var(--ws-text-muted)] focus:outline-none focus:border-[var(--ws-ink)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-location"
                    className="block font-mono-label text-[var(--ws-text)] mb-2"
                  >
                    Destination / Venue
                  </label>
                  <input
                    id="enquiry-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Udaipur / Mumbai"
                    className="w-full min-h-[48px] bg-[var(--ws-paper-raised)] border border-[var(--ws-edge)] px-4 py-3 text-base text-[var(--ws-ink)] placeholder:text-[var(--ws-text-muted)] focus:outline-none focus:border-[var(--ws-ink)]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-notes"
                  className="block font-mono-label text-[var(--ws-text)] mb-2"
                >
                  Tell Us About Your Vision
                </label>
                <textarea
                  id="enquiry-notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share the atmosphere, number of events, or story you envision..."
                  className="w-full bg-[var(--ws-paper-raised)] border border-[var(--ws-edge)] px-4 py-3 text-base text-[var(--ws-ink)] placeholder:text-[var(--ws-text-muted)] focus:outline-none focus:border-[var(--ws-ink)]"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 bg-[var(--ws-ink)] text-[var(--ws-paper-raised)] text-xs font-medium uppercase tracking-[0.16em] hover:bg-[var(--ws-text)] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send via WhatsApp</span>
                </a>

                {contact.email && (
                  <a
                    href={mailtoUrl}
                    className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 bg-[var(--ws-paper-raised)] border border-[var(--ws-edge)] text-[var(--ws-ink)] text-xs font-medium uppercase tracking-[0.16em] hover:border-[var(--ws-ink)] transition-colors"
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
                    className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 bg-[var(--ws-paper-raised)] border border-[var(--ws-edge)] text-[var(--ws-ink)] text-xs font-medium uppercase tracking-[0.16em] hover:border-[var(--ws-ink)] transition-colors"
                  >
                    <Instagram className="h-4 w-4" />
                    <span>Instagram</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
