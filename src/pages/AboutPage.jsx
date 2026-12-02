import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import OptimizedImage from '../components/OptimizedImage';
import SectionHeading from '../components/SectionHeading';
import { ErrorState } from '../components/StateFeedback';
import { getAboutContent, getSiteSettings } from '../utils/contentLoader';
import { buildWhatsAppUrl } from '../utils/contactLinks';
import { useSEO } from '../utils/useSEO';

const toText = (value) => (typeof value === 'string' ? value.trim() : '');
const isPlainObject = (value) =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

export default function AboutPage() {
  let about = null;
  let site = null;
  let loadFailed = false;

  try {
    about = getAboutContent();
    site = getSiteSettings();
  } catch {
    loadFailed = true;
  }

  const validAbout = isPlainObject(about) ? about : null;
  const validSite = isPlainObject(site) ? site : {};

  const heading = toText(validAbout?.heading);
  const photographerName = toText(validAbout?.photographerName);
  const role = toText(validAbout?.role);
  const byline = [photographerName, role].filter(Boolean).join(' — ');
  const introduction = toText(validAbout?.introduction);
  const portraitImage = toText(validAbout?.portraitImage);
  const portraitAlt =
    toText(validAbout?.portraitAlt) || photographerName || 'Photographer portrait';

  const pillars = Array.isArray(validAbout?.style?.pillars)
    ? validAbout.style.pillars.filter(
        (item) => isPlainObject(item) && (toText(item.title) || toText(item.detail))
      )
    : [];

  const highlights = Array.isArray(validAbout?.experience?.highlights)
    ? validAbout.experience.highlights.filter(
        (item) => isPlainObject(item) && (toText(item.label) || toText(item.value))
      )
    : [];

  const styleHeading = toText(validAbout?.style?.heading);
  const styleBody = toText(validAbout?.style?.body);
  const hasStyleSection = Boolean(styleHeading || styleBody || pillars.length > 0);

  const expHeading = toText(validAbout?.experience?.heading);
  const expBody = toText(validAbout?.experience?.body);
  const hasExperienceSection = Boolean(
    expHeading || expBody || highlights.length > 0
  );

  const ctaHeading = toText(validAbout?.contactCta?.heading);
  const ctaDescription = toText(validAbout?.contactCta?.description);
  const hasCtaSection = Boolean(ctaHeading || ctaDescription);

  const rawWhatsapp = toText(validSite?.contact?.whatsappNumber).replace(/\D/g, '');
  const whatsappUrl = rawWhatsapp
    ? buildWhatsAppUrl(
        rawWhatsapp,
        toText(validSite?.contact?.whatsappDefaultMessage)
      )
    : '';

  useSEO({
    title: 'About',
    description: introduction || undefined,
    image: portraitImage || '/images/logo.jpg',
    path: '/about'
  });

  if (loadFailed || !validAbout || (!heading && !introduction && !portraitImage)) {
    return (
      <ErrorState
        title="Unable to load About page"
        description="Studio profile details are currently unavailable. Please check content/pages/about.json or return to the portfolio."
        actionLabel="Browse Portfolio"
        actionTo="/portfolio"
      />
    );
  }

  return (
    <div>
      {/* Editorial Intro Split */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            {heading && (
              <h1 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl text-[var(--ws-ink)] leading-[1.08]">
                {heading}
              </h1>
            )}
            {byline && (
              <p className="mt-5 font-mono-label text-[var(--ws-patina-ink)]">
                {byline}
              </p>
            )}
            {introduction && (
              <p className="mt-7 text-base text-[var(--ws-text-muted)] leading-relaxed max-w-[60ch]">
                {introduction}
              </p>
            )}

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/portfolio"
                className="inline-flex items-center min-h-[44px] gap-3 px-7 bg-[var(--ws-ink)] text-[var(--ws-paper-raised)] text-xs font-medium uppercase tracking-[0.16em] hover:bg-[var(--ws-text)] transition-colors"
              >
                <span>View Portfolio</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center min-h-[44px] gap-3 px-7 bg-[var(--ws-paper-raised)] border border-[var(--ws-edge)] text-[var(--ws-ink)] text-xs font-medium uppercase tracking-[0.16em] hover:border-[var(--ws-ink)] transition-colors"
              >
                <span>Get in Touch</span>
              </Link>
            </div>
          </div>

          {portraitImage && (
            <div className="lg:col-span-6 order-1 lg:order-2">
              <OptimizedImage
                src={portraitImage}
                alt={portraitAlt}
                priority
                aspectClass="aspect-[4/5]"
                className="h-full w-full object-cover"
              />
            </div>
          )}
        </div>
      </section>

      {/* Photography Style & Pillars */}
      {hasStyleSection && (
        <section className="py-20 sm:py-28 bg-[var(--ws-paper-deep)] border-y border-[var(--ws-rule)]">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <SectionHeading title={styleHeading} description={styleBody} />

            {pillars.length > 0 && (
              <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-10">
                {pillars.map((pillar, idx) => {
                  const pillarTitle = toText(pillar.title);
                  const pillarDetail = toText(pillar.detail);
                  return (
                    <div
                      key={`${pillarTitle || 'pillar'}-${idx}`}
                      className="pt-6 border-t border-[var(--ws-edge)]"
                    >
                      {pillarTitle && (
                        <h3 className="font-serif-editorial text-2xl text-[var(--ws-ink)]">
                          {pillarTitle}
                        </h3>
                      )}
                      {pillarDetail && (
                        <p className="mt-3 text-base text-[var(--ws-text-muted)] leading-relaxed">
                          {pillarDetail}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Experience & Highlights */}
      {hasExperienceSection && (
        <section className="py-20 sm:py-28 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <SectionHeading title={expHeading} description={expBody} />
            </div>

            {highlights.length > 0 && (
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
                {highlights.map((item, idx) => {
                  const label = toText(item.label);
                  const value = toText(item.value);
                  return (
                    <div
                      key={`${label || 'highlight'}-${idx}`}
                      className="p-7 border border-[var(--ws-rule)] bg-[var(--ws-paper-raised)]"
                    >
                      {label && (
                        <p className="font-serif-editorial text-3xl sm:text-4xl text-[var(--ws-ink)] tabular-nums-data">
                          {label}
                        </p>
                      )}
                      {value && (
                        <p className="mt-2 text-base text-[var(--ws-text-muted)]">
                          {value}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Contact CTA (Neutral Paper-Deep Seam) */}
      {hasCtaSection && (
        <section className="py-20 sm:py-28 bg-[var(--ws-paper-deep)] border-t border-[var(--ws-rule)]">
          <div className="mx-auto max-w-[62ch] px-5 sm:px-8 text-center">
            <div
              className="mx-auto mb-6 h-[2px] w-12 bg-[var(--ws-kinpaku)]"
              aria-hidden="true"
            />
            {ctaHeading && (
              <h2 className="font-serif-editorial text-3xl sm:text-5xl text-[var(--ws-ink)]">
                {ctaHeading}
              </h2>
            )}
            {ctaDescription && (
              <p className="mt-4 text-base text-[var(--ws-text-muted)] leading-relaxed">
                {ctaDescription}
              </p>
            )}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-[44px] gap-2.5 px-8 bg-[var(--ws-ink)] text-[var(--ws-paper-raised)] text-xs font-medium uppercase tracking-[0.16em] hover:bg-[var(--ws-text)] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              )}
              <Link
                to="/contact"
                className="inline-flex items-center min-h-[44px] gap-2.5 px-7 bg-[var(--ws-paper-raised)] border border-[var(--ws-edge)] text-[var(--ws-ink)] text-xs font-medium uppercase tracking-[0.16em] hover:border-[var(--ws-ink)] transition-colors"
              >
                <span>Contact Details</span>
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
