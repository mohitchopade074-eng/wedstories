import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import ImageCurtainReveal from '../components/ImageCurtainReveal';
import OptimizedImage from '../components/OptimizedImage';
import Reveal from '../components/Reveal';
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

  const eyebrow = toText(validAbout?.eyebrow);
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
          <Reveal className="lg:col-span-6 order-2 lg:order-1">
            {eyebrow && (
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#8A867D]">
                {eyebrow}
              </p>
            )}
            {heading && (
              <h1 className="mt-4 font-serif-editorial text-4xl sm:text-5xl lg:text-6xl text-[#1C1D1B] leading-[1.1]">
                {heading}
              </h1>
            )}
            {byline && (
              <p className="mt-4 text-xs uppercase tracking-[0.22em] text-[#2F3E34]">
                {byline}
              </p>
            )}
            {introduction && (
              <p className="mt-7 text-base text-[#5C5A54] font-light leading-relaxed">
                {introduction}
              </p>
            )}

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#1C1D1B] text-[#FAF8F4] text-xs uppercase tracking-[0.22em] hover:bg-[#2F3E34] transition-colors"
              >
                <span>View Portfolio</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 px-7 py-3.5 border border-[#1C1D1B] text-[#1C1D1B] text-xs uppercase tracking-[0.22em] hover:bg-[#1C1D1B] hover:text-[#FAF8F4] transition-colors"
              >
                <span>Get in Touch</span>
              </Link>
            </div>
          </Reveal>

          {portraitImage && (
            <div className="lg:col-span-6 order-1 lg:order-2">
              <ImageCurtainReveal delay={0.1}>
                <OptimizedImage
                  src={portraitImage}
                  alt={portraitAlt}
                  priority
                  aspectClass="aspect-[4/5]"
                  className="h-full w-full object-cover"
                />
              </ImageCurtainReveal>
            </div>
          )}
        </div>
      </section>

      {/* Photography Style & Pillars */}
      {hasStyleSection && (
        <section className="py-20 sm:py-28 bg-[#F4F0E8] border-y border-[#E6E1D7]">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <SectionHeading
              eyebrow="Photography Style"
              title={styleHeading}
              description={styleBody}
            />

            {pillars.length > 0 && (
              <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-10">
                {pillars.map((pillar, idx) => {
                  const pillarTitle = toText(pillar.title);
                  const pillarDetail = toText(pillar.detail);
                  return (
                    <Reveal
                      key={`${pillarTitle || 'pillar'}-${idx}`}
                      delay={idx * 0.08}
                      className="pt-6 border-t border-[#D6CFC3]"
                    >
                      <span className="text-[11px] uppercase tracking-[0.26em] text-[#8A867D]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      {pillarTitle && (
                        <h3 className="mt-3 font-serif-editorial text-2xl text-[#1C1D1B]">
                          {pillarTitle}
                        </h3>
                      )}
                      {pillarDetail && (
                        <p className="mt-3 text-sm text-[#5C5A54] font-light leading-relaxed">
                          {pillarDetail}
                        </p>
                      )}
                    </Reveal>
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
            <Reveal className="lg:col-span-5">
              <SectionHeading
                eyebrow="Experience"
                title={expHeading}
                description={expBody}
              />
            </Reveal>

            {highlights.length > 0 && (
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
                {highlights.map((item, idx) => {
                  const label = toText(item.label);
                  const value = toText(item.value);
                  return (
                    <Reveal
                      key={`${label || 'highlight'}-${idx}`}
                      delay={idx * 0.06}
                      className="p-7 border border-[#E6E1D7] bg-white/50"
                    >
                      {label && (
                        <p className="font-serif-editorial text-3xl sm:text-4xl text-[#1C1D1B]">
                          {label}
                        </p>
                      )}
                      {value && (
                        <p className="mt-2 text-sm text-[#5C5A54] font-light">
                          {value}
                        </p>
                      )}
                    </Reveal>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Contact CTA */}
      {hasCtaSection && (
        <section className="py-20 sm:py-28 bg-[#2F3E34] text-[#FAF8F4]">
          <Reveal className="mx-auto max-w-3xl px-5 sm:px-8 text-center">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#D3CFC4]">
              Begin a Conversation
            </p>
            {ctaHeading && (
              <h2 className="mt-3 font-serif-editorial text-3xl sm:text-5xl">
                {ctaHeading}
              </h2>
            )}
            {ctaDescription && (
              <p className="mt-4 text-sm sm:text-base text-[#E2DDD2] font-light leading-relaxed">
                {ctaDescription}
              </p>
            )}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#FAF8F4] text-[#1C1D1B] text-xs uppercase tracking-[0.22em] hover:bg-[#ECE7DD] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              )}
              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 px-8 py-4 border border-[#FAF8F4]/50 text-[#FAF8F4] text-xs uppercase tracking-[0.22em] hover:bg-[#FAF8F4]/10 transition-colors"
              >
                <span>Contact Details</span>
              </Link>
            </div>
          </Reveal>
        </section>
      )}
    </div>
  );
}
