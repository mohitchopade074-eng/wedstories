import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform
} from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import CategoryShowcaseBand from '../components/CategoryShowcaseBand';
import OptimizedImage from '../components/OptimizedImage';
import ProjectCard from '../components/ProjectCard';
import SectionHeading from '../components/SectionHeading';
import {
  getAllProjects,
  getFeaturedProjects,
  getHomeContent,
  getProjectsByCategory,
  getSiteSettings
} from '../utils/contentLoader';
import { buildWhatsAppUrl } from '../utils/contactLinks';
import { useSEO } from '../utils/useSEO';

export default function HomePage() {
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });

  const heroImageY = useTransform(heroScroll, [0, 1], ['0%', '14%']);
  const heroImageScale = useTransform(heroScroll, [0, 1], [1.01, 1.08]);
  const heroTextY = useTransform(heroScroll, [0, 1], ['0%', '14%']);

  const home = getHomeContent();
  const site = getSiteSettings();
  const featuredProjects = getFeaturedProjects(4);
  const allProjects = getAllProjects();

  const categorySections = Array.isArray(home?.categorySections)
    ? home.categorySections
    : [];

  const selectedFrames = allProjects
    .flatMap((project) => {
      const frames = [];
      if (project.coverImage) {
        frames.push({
          src: project.coverImage,
          alt: project.coverAlt,
          projectTitle: project.title,
          category: project.category,
          slug: project.slug
        });
      }
      if (project.gallery?.[0]?.image) {
        frames.push({
          src: project.gallery[0].image,
          alt: project.gallery[0].alt,
          projectTitle: project.title,
          category: project.category,
          slug: project.slug
        });
      }
      return frames;
    })
    .slice(0, 6);

  const whatsappUrl = buildWhatsAppUrl(
    site?.contact?.whatsappNumber,
    site?.contact?.whatsappDefaultMessage
  );

  useSEO({
    title: site?.seo?.defaultTitle
      ? undefined
      : 'Fine Art Wedding & Editorial Photography',
    description: site?.seo?.defaultDescription,
    image: home?.hero?.backgroundImage || '/images/logo.jpg',
    path: '/'
  });

  return (
    <div>
      {/* 1. Authored Focal Hero: Artifact Leads from the First Viewport */}
      <section
        ref={heroRef}
        aria-label="Hero"
        className="relative w-full h-[86vh] min-h-[540px] max-h-[920px] overflow-hidden bg-[var(--ws-ink)]"
      >
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { y: heroImageY, scale: heroImageScale }
          }
          className="absolute inset-0 h-full w-full"
        >
          <OptimizedImage
            src={home?.hero?.backgroundImage}
            alt={
              home?.hero?.backgroundAlt || 'WedStories featured wedding photograph'
            }
            priority
            sizes="100vw"
            wrapperClassName="h-full w-full"
            className="h-full w-full object-cover object-center"
          />
        </motion.div>

        {/* Legibility scrim calibrated for >= 4.5:1 text contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/15"
        />

        <motion.div
          style={prefersReducedMotion ? undefined : { y: heroTextY }}
          className="relative z-10 h-full mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 pb-12 sm:pb-16 lg:pb-20 flex items-end justify-between gap-8"
        >
          <div className="max-w-2xl text-[var(--ws-paper-raised)]">
            <h1 className="font-serif-editorial text-4xl sm:text-6xl lg:text-[72px] font-normal leading-[1.04] tracking-tight text-[var(--ws-paper-raised)]">
              {home?.hero?.headline}
            </h1>

            {home?.hero?.subheadline && (
              <p className="mt-5 text-base text-[var(--ws-paper-deep)] leading-relaxed max-w-[54ch]">
                {home.hero.subheadline}
              </p>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/portfolio"
                className="inline-flex items-center min-h-[44px] gap-3 px-7 bg-[var(--ws-paper-raised)] text-[var(--ws-ink)] text-xs font-medium uppercase tracking-[0.16em] hover:bg-[var(--ws-paper-deep)] transition-colors"
              >
                <span>{home?.hero?.ctaLabel || 'Explore Portfolio'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] gap-2.5 px-6 border border-white/60 bg-black/25 text-[var(--ws-paper-raised)] text-xs font-medium uppercase tracking-[0.16em] hover:bg-black/45 transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Enquire Now</span>
              </a>
            </div>
          </div>

          {/* Minimal Scroll Indicator */}
          <div className="hidden md:flex flex-col items-center gap-3 pb-2 text-[var(--ws-paper-deep)]">
            <span className="font-mono-label [writing-mode:vertical-rl]">
              Scroll
            </span>
            <div className="relative h-14 w-px bg-white/30 overflow-hidden">
              {!prefersReducedMotion && (
                <motion.span
                  aria-hidden="true"
                  animate={{ y: ['-100%', '100%'] }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                  className="absolute inset-x-0 top-0 h-1/2 bg-[var(--ws-kinpaku)]"
                />
              )}
            </div>
          </div>
        </motion.div>
      </section>

      {/* 2. Studio Philosophy & Specialty Instrument Strip */}
      <section className="py-20 sm:py-28 px-5 sm:px-8 lg:px-12 border-b border-[var(--ws-rule)] bg-[var(--ws-paper)]">
        <div className="mx-auto max-w-[65ch] text-center">
          <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl text-[var(--ws-ink)] leading-[1.16]">
            {home?.intro?.heading}
          </h2>
          <p className="mt-6 text-base text-[var(--ws-text-muted)] leading-relaxed">
            {home?.intro?.body}
          </p>
          {home?.intro?.signature && (
            <div className="mt-8 flex items-center justify-center gap-3">
              <span className="ws-led-dot" aria-hidden="true" />
              <p className="font-mono-label text-[var(--ws-ink)]">
                {home.intro.signature}
              </p>
            </div>
          )}
        </div>

        {/* Impeccable Recessed Segmented Jump Strip for Specialty Sections */}
        {categorySections.length > 0 && (
          <div className="mx-auto max-w-5xl mt-14 flex justify-center">
            <nav
              aria-label="Photography Collections"
              className="ws-track inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-[10px]"
            >
              {categorySections.map((sec) => {
                const targetId = `section-${sec.category
                  .toLowerCase()
                  .replace(/\s+/g, '-')}`;
                return (
                  <a
                    key={sec.category}
                    href={`#${targetId}`}
                    className="group inline-flex items-center min-h-[44px] gap-2 px-4 rounded-[8px] text-xs font-medium uppercase tracking-[0.14em] text-[var(--ws-text)] hover:bg-[var(--ws-paper-raised)] hover:shadow-[var(--ws-cap-lift)] transition-all"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[var(--ws-gray-2)] group-hover:bg-[var(--ws-kinpaku)] transition-colors"
                      aria-hidden="true"
                    />
                    <span>{sec.category}</span>
                  </a>
                );
              })}
            </nav>
          </div>
        )}
      </section>

      {/* 3. Dedicated Specialty Sections: Wedding, Haldi, Baby Shower, Model Shoot, Casual */}
      {categorySections.map((section, index) => {
        const categoryProjects = getProjectsByCategory(section.category);
        return (
          <CategoryShowcaseBand
            key={section.category}
            index={index}
            section={section}
            projects={categoryProjects}
            site={site}
          />
        );
      })}

      {/* 4. Featured Photography Projects */}
      <section className="py-24 sm:py-28 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <SectionHeading
            title={home?.featuredSection?.heading}
            description={home?.featuredSection?.description}
          />
          <Link
            to="/portfolio"
            className="inline-flex items-center min-h-[44px] gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[var(--ws-ink)] border-b border-[var(--ws-ink)] pb-1 self-start md:self-auto hover:text-[var(--ws-patina-ink)] hover:border-[var(--ws-patina-ink)] transition-colors"
          >
            <span>View All Stories</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {featuredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
            {featuredProjects.map((project, index) => (
              <div
                key={project.slug}
                className={index % 2 === 1 ? 'md:mt-14' : ''}
              >
                <ProjectCard
                  project={project}
                  aspectClass={index % 2 === 0 ? 'aspect-[4/5]' : 'aspect-[5/6]'}
                />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-base text-[var(--ws-text-muted)]">
            Publish projects in the studio CMS to showcase them here.
          </p>
        )}
      </section>

      {/* 5. Selected Work Gallery */}
      {selectedFrames.length > 0 && (
        <section className="py-24 sm:py-28 bg-[var(--ws-paper-deep)] border-y border-[var(--ws-rule)]">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <SectionHeading
              title={home?.selectedWork?.heading}
              description={home?.selectedWork?.description}
              align="center"
              className="mb-14"
            />

            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              {selectedFrames.map((frame, idx) => (
                <Link
                  key={`${frame.slug}-${idx}`}
                  to={`/portfolio/${encodeURIComponent(frame.slug)}`}
                  className="group block break-inside-avoid overflow-hidden"
                >
                  <OptimizedImage
                    src={frame.src}
                    alt={frame.alt}
                    hoverZoom
                    className="h-auto w-full object-cover"
                  />
                  <div className="mt-3 flex items-center justify-between gap-3 font-mono-label text-[var(--ws-text-muted)]">
                    <span className="truncate group-hover:text-[var(--ws-ink)] transition-colors">
                      {frame.projectTitle}
                    </span>
                    <span className="shrink-0">{frame.category}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. About Preview Section */}
      <section className="py-24 sm:py-32 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <OptimizedImage
              src={home?.aboutPreview?.image}
              alt={home?.aboutPreview?.imageAlt || 'Lead photographer portrait'}
              aspectClass="aspect-[4/5]"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="lg:col-span-7 lg:pl-6">
            <SectionHeading title={home?.aboutPreview?.heading} />
            <p className="mt-6 text-base text-[var(--ws-text-muted)] leading-relaxed max-w-[60ch]">
              {home?.aboutPreview?.body}
            </p>
            <div className="mt-9">
              <Link
                to="/about"
                className="inline-flex items-center min-h-[44px] gap-3 px-7 bg-[var(--ws-paper-raised)] border border-[var(--ws-edge)] text-xs font-medium uppercase tracking-[0.16em] text-[var(--ws-ink)] hover:border-[var(--ws-ink)] transition-colors"
              >
                <span>About the Studio</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Testimonials */}
      {Array.isArray(home?.testimonials) && home.testimonials.length > 0 && (
        <section className="py-24 sm:py-28 border-t border-[var(--ws-rule)]">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <SectionHeading
              title="Notes from Couples & Collaborators"
              align="center"
              className="mb-16"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
              {home.testimonials.map((item, idx) => (
                <article
                  key={`${item.clientName}-${idx}`}
                  className="pt-8 border-t border-[var(--ws-edge)] flex flex-col justify-between"
                >
                  <blockquote className="font-serif-editorial text-2xl text-[var(--ws-ink)] leading-snug italic">
                    “{item.quote}”
                  </blockquote>
                  <div className="mt-8">
                    <p className="font-mono-label text-[var(--ws-ink)]">
                      {item.clientName}
                    </p>
                    <p className="mt-1.5 text-sm text-[var(--ws-text-muted)]">
                      {item.eventType}
                      {item.location ? ` · ${item.location}` : ''}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. Contact CTA (Neutral Paper-Deep Seam + Kinpaku Jewelry Hairline — One Light Theme) */}
      <section className="py-24 sm:py-28 bg-[var(--ws-paper-deep)] border-t border-[var(--ws-rule)]">
        <div className="mx-auto max-w-[62ch] px-5 sm:px-8 text-center">
          <div
            className="mx-auto mb-8 h-[2px] w-12 bg-[var(--ws-kinpaku)]"
            aria-hidden="true"
          />
          <h2 className="font-serif-editorial text-3xl sm:text-5xl font-normal leading-[1.12] text-[var(--ws-ink)]">
            {home?.contactCta?.heading}
          </h2>
          <p className="mt-5 text-base text-[var(--ws-text-muted)] leading-relaxed">
            {home?.contactCta?.description}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[44px] gap-2.5 px-8 bg-[var(--ws-ink)] text-[var(--ws-paper-raised)] text-xs font-medium uppercase tracking-[0.16em] hover:bg-[var(--ws-text)] transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{home?.contactCta?.buttonLabel || 'Enquire on WhatsApp'}</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center min-h-[44px] gap-2.5 px-7 bg-[var(--ws-paper-raised)] border border-[var(--ws-edge)] text-[var(--ws-ink)] text-xs font-medium uppercase tracking-[0.16em] hover:border-[var(--ws-ink)] transition-colors"
            >
              <span>All Contact Options</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
