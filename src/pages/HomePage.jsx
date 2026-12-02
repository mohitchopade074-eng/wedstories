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
import ImageCurtainReveal from '../components/ImageCurtainReveal';
import OptimizedImage from '../components/OptimizedImage';
import ProjectCard from '../components/ProjectCard';
import Reveal from '../components/Reveal';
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

  const heroImageY = useTransform(heroScroll, [0, 1], ['0%', '16%']);
  const heroImageScale = useTransform(heroScroll, [0, 1], [1.02, 1.1]);
  const heroTextY = useTransform(heroScroll, [0, 1], ['0%', '18%']);
  const heroTextOpacity = useTransform(heroScroll, [0, 0.75], [1, 0]);

  const home = getHomeContent();
  const site = getSiteSettings();
  const featuredProjects = getFeaturedProjects(4);
  const allProjects = getAllProjects();

  const categorySections = Array.isArray(home?.categorySections)
    ? home.categorySections
    : [];

  // Build selected work frames dynamically from published CMS projects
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
      {/* 1. Premium Full-Bleed Hero Section with Parallax & Editorial Entrance */}
      <section
        ref={heroRef}
        aria-label="Hero"
        className="relative w-full h-[88vh] min-h-[560px] max-h-[960px] overflow-hidden bg-[#1C1D1B]"
      >
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { y: heroImageY, scale: heroImageScale }
          }
          initial={prefersReducedMotion ? false : { scale: 1.08, opacity: 0.7 }}
          animate={{ scale: 1.02, opacity: 1 }}
          transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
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

        {/* Subtle editorial scrim for legible light typography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#141513]/80 via-[#141513]/30 to-[#141513]/20"
        />

        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { y: heroTextY, opacity: heroTextOpacity }
          }
          className="relative z-10 h-full mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 pb-14 sm:pb-20 flex items-end justify-between gap-8"
        >
          <div className="max-w-2xl text-[#FAF8F4]">
            {home?.hero?.eyebrow && (
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="text-[11px] uppercase tracking-[0.3em] text-[#E6DFD3] mb-4"
              >
                {home.hero.eyebrow}
              </motion.p>
            )}

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif-editorial text-4xl sm:text-6xl lg:text-[72px] font-normal leading-[1.04] tracking-tight"
            >
              {home?.hero?.headline}
            </motion.h1>

            {home?.hero?.subheadline && (
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 text-sm sm:text-base text-[#EAE4D9] font-light leading-relaxed max-w-xl"
              >
                {home.hero.subheadline}
              </motion.p>
            )}

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#FAF8F4] text-[#1C1D1B] text-xs uppercase tracking-[0.22em] hover:bg-[#ECE7DD] transition-colors"
              >
                <span>{home?.hero?.ctaLabel || 'Explore Portfolio'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-[#FAF8F4]/60 text-[#FAF8F4] text-xs uppercase tracking-[0.22em] hover:bg-[#FAF8F4]/10 transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Enquire Now</span>
              </a>
            </motion.div>
          </div>

          {/* Animated Scroll Cue */}
          <div className="hidden md:flex flex-col items-center gap-3 pb-2 text-[#E6DFD3]">
            <span className="text-[10px] uppercase tracking-[0.3em] [writing-mode:vertical-rl]">
              Scroll
            </span>
            <div className="relative h-14 w-px bg-white/25 overflow-hidden">
              {!prefersReducedMotion && (
                <motion.span
                  aria-hidden="true"
                  animate={{ y: ['-100%', '100%'] }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                  className="absolute inset-x-0 top-0 h-1/2 bg-[#FAF8F4]"
                />
              )}
            </div>
          </div>
        </motion.div>
      </section>

      {/* 2. Photographer Introduction & Specialty Index Bar */}
      <section className="py-20 sm:py-28 px-5 sm:px-8 lg:px-12 border-b border-[#E6E1D7]">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#8A867D]">
            {home?.intro?.eyebrow}
          </p>
          <h2 className="mt-4 font-serif-editorial text-3xl sm:text-4xl lg:text-5xl text-[#1C1D1B] leading-[1.18]">
            {home?.intro?.heading}
          </h2>
          <p className="mt-6 text-base sm:text-lg text-[#5C5A54] font-light leading-relaxed">
            {home?.intro?.body}
          </p>
          {home?.intro?.signature && (
            <p className="mt-8 text-xs uppercase tracking-[0.28em] text-[#2F3E34]">
              — {home.intro.signature}
            </p>
          )}
        </Reveal>

        {/* Quick-Jump Collection Strip */}
        {categorySections.length > 0 && (
          <Reveal delay={0.12} className="mx-auto max-w-6xl mt-16 pt-10 border-t border-[#E6E1D7]">
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
              {categorySections.map((sec, idx) => {
                const targetId = `section-${sec.category
                  .toLowerCase()
                  .replace(/\s+/g, '-')}`;
                return (
                  <a
                    key={sec.category}
                    href={`#${targetId}`}
                    className="group inline-flex items-center gap-2.5 px-5 py-2.5 border border-[#E6E1D7] bg-white/60 hover:bg-[#1C1D1B] hover:border-[#1C1D1B] hover:text-[#FAF8F4] transition-all duration-300"
                  >
                    <span className="text-[10px] tracking-[0.24em] text-[#8A867D] group-hover:text-[#C9C3B8]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-xs uppercase tracking-[0.2em]">
                      {sec.category}
                    </span>
                  </a>
                );
              })}
            </div>
          </Reveal>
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
            eyebrow={home?.featuredSection?.eyebrow}
            title={home?.featuredSection?.heading}
            description={home?.featuredSection?.description}
          />
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#1C1D1B] border-b border-[#1C1D1B] pb-1 self-start md:self-auto hover:text-[#2F3E34] hover:border-[#2F3E34] transition-colors"
          >
            <span>View All Stories</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {featuredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
            {featuredProjects.map((project, index) => (
              <Reveal
                key={project.slug}
                delay={index * 0.08}
                className={index % 2 === 1 ? 'md:mt-14' : ''}
              >
                <ImageCurtainReveal delay={index * 0.06}>
                  <ProjectCard
                    project={project}
                    aspectClass={index % 2 === 0 ? 'aspect-[4/5]' : 'aspect-[5/6]'}
                  />
                </ImageCurtainReveal>
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="text-sm text-[#5C5A54]">
            Publish projects in the studio CMS to showcase them here.
          </p>
        )}
      </section>

      {/* 5. Selected Work Gallery */}
      {selectedFrames.length > 0 && (
        <section className="py-24 sm:py-28 bg-[#F4F0E8] border-y border-[#E6E1D7]">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <SectionHeading
              eyebrow={home?.selectedWork?.eyebrow}
              title={home?.selectedWork?.heading}
              description={home?.selectedWork?.description}
              align="center"
              className="mb-14"
            />

            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              {selectedFrames.map((frame, idx) => (
                <ImageCurtainReveal
                  key={`${frame.slug}-${idx}`}
                  delay={(idx % 3) * 0.08}
                  className="break-inside-avoid"
                >
                  <Link
                    to={`/portfolio/${encodeURIComponent(frame.slug)}`}
                    className="group block overflow-hidden"
                  >
                    <OptimizedImage
                      src={frame.src}
                      alt={frame.alt}
                      hoverZoom
                      className="h-auto w-full object-cover"
                    />
                    <div className="mt-2.5 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#8A867D]">
                      <span className="truncate group-hover:text-[#1C1D1B] transition-colors">
                        {frame.projectTitle}
                      </span>
                      <span>{frame.category}</span>
                    </div>
                  </Link>
                </ImageCurtainReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. About Preview Section */}
      <section className="py-24 sm:py-32 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <ImageCurtainReveal>
              <OptimizedImage
                src={home?.aboutPreview?.image}
                alt={home?.aboutPreview?.imageAlt || 'Lead photographer portrait'}
                aspectClass="aspect-[4/5]"
                className="h-full w-full object-cover"
              />
            </ImageCurtainReveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7 lg:pl-6">
            <SectionHeading
              eyebrow={home?.aboutPreview?.eyebrow}
              title={home?.aboutPreview?.heading}
            />
            <p className="mt-6 text-base text-[#5C5A54] font-light leading-relaxed max-w-xl">
              {home?.aboutPreview?.body}
            </p>
            <div className="mt-9">
              <Link
                to="/about"
                className="inline-flex items-center gap-3 px-7 py-3.5 border border-[#1C1D1B] text-xs uppercase tracking-[0.22em] text-[#1C1D1B] hover:bg-[#1C1D1B] hover:text-[#FAF8F4] transition-colors"
              >
                <span>About the Studio</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Testimonials */}
      {Array.isArray(home?.testimonials) && home.testimonials.length > 0 && (
        <section className="py-24 sm:py-28 border-t border-[#E6E1D7]">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <SectionHeading
              eyebrow="Kind Words"
              title="Notes from Couples & Collaborators"
              align="center"
              className="mb-16"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
              {home.testimonials.map((item, idx) => (
                <Reveal
                  key={`${item.clientName}-${idx}`}
                  delay={idx * 0.08}
                  className="pt-8 border-t border-[#D6CFC3] flex flex-col justify-between"
                >
                  <blockquote className="font-serif-editorial text-2xl text-[#1C1D1B] leading-snug italic">
                    “{item.quote}”
                  </blockquote>
                  <div className="mt-8">
                    <p className="text-xs uppercase tracking-[0.22em] text-[#1C1D1B] font-medium">
                      {item.clientName}
                    </p>
                    <p className="mt-1 text-xs text-[#8A867D]">
                      {item.eventType}
                      {item.location ? ` · ${item.location}` : ''}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. Contact CTA */}
      <section className="py-24 sm:py-32 bg-[#2F3E34] text-[#FAF8F4]">
        <Reveal className="mx-auto max-w-3xl px-5 sm:px-8 text-center">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#D3CFC4]">
            {home?.contactCta?.eyebrow}
          </p>
          <h2 className="mt-4 font-serif-editorial text-3xl sm:text-5xl font-normal leading-[1.15]">
            {home?.contactCta?.heading}
          </h2>
          <p className="mt-5 text-sm sm:text-base text-[#E2DDD2] font-light leading-relaxed max-w-xl mx-auto">
            {home?.contactCta?.description}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#FAF8F4] text-[#1C1D1B] text-xs uppercase tracking-[0.22em] hover:bg-[#ECE7DD] transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{home?.contactCta?.buttonLabel || 'Enquire on WhatsApp'}</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 px-8 py-4 border border-[#FAF8F4]/50 text-[#FAF8F4] text-xs uppercase tracking-[0.22em] hover:bg-[#FAF8F4]/10 transition-colors"
            >
              <span>All Contact Options</span>
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
