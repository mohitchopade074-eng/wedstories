import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import OptimizedImage from './OptimizedImage';
import { buildWhatsAppUrl } from '../utils/contactLinks';

export default function CategoryShowcaseBand({
  index = 0,
  section,
  projects = [],
  site
}) {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const isReversed = index % 2 === 1;
  const isTinted = index % 2 === 1;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  const secondaryY = useTransform(scrollYProgress, [0, 1], [22, -22]);

  const primaryProject = projects[0] || null;
  const secondaryProject = projects[1] || null;

  const primaryImage =
    primaryProject?.coverImage ||
    primaryProject?.gallery?.[0]?.image ||
    section?.fallbackImage;
  const primaryAlt =
    primaryProject?.coverAlt || `${section.category} photography by WedStories`;

  const secondaryImage =
    secondaryProject?.coverImage ||
    primaryProject?.gallery?.[0]?.image ||
    '';
  const secondaryAlt =
    secondaryProject?.coverAlt ||
    primaryProject?.gallery?.[0]?.alt ||
    `${section.category} detail frame`;

  const sectionId = `section-${section.category.toLowerCase().replace(/\s+/g, '-')}`;

  const whatsappUrl = buildWhatsAppUrl(
    site?.contact?.whatsappNumber,
    `Hello ${site?.brandName || 'WedStories'}, I would love to enquire about ${section.category} photography.`
  );

  return (
    <section
      id={sectionId}
      ref={containerRef}
      className={`py-20 sm:py-28 border-b border-[var(--ws-rule)] overflow-hidden ${
        isTinted ? 'bg-[var(--ws-paper-deep)]' : 'bg-[var(--ws-paper)]'
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Story & Links */}
          <div
            className={`lg:col-span-5 ${
              isReversed ? 'lg:order-2 lg:pl-4' : 'lg:order-1 lg:pr-4'
            }`}
          >
            <h2 className="font-serif-editorial text-4xl sm:text-5xl text-[var(--ws-ink)] leading-[1.08]">
              {section.heading || section.category}
            </h2>

            {section.description && (
              <p className="mt-5 text-base text-[var(--ws-text-muted)] leading-relaxed max-w-[54ch]">
                {section.description}
              </p>
            )}

            {/* Published Stories Preview List */}
            {projects.length > 0 && (
              <div className="mt-8 pt-6 border-t border-[var(--ws-rule)] space-y-2">
                <p className="font-mono-label text-[var(--ws-text-muted)]">
                  Recent {section.category} Stories
                </p>
                <ul className="divide-y divide-[var(--ws-rule)]">
                  {projects.slice(0, 3).map((proj) => (
                    <li key={proj.slug}>
                      <Link
                        to={`/portfolio/${encodeURIComponent(proj.slug)}`}
                        className="group min-h-[48px] py-2 flex items-center justify-between gap-4 text-[var(--ws-ink)] hover:text-[var(--ws-patina-ink)] transition-colors"
                      >
                        <span className="font-serif-editorial text-xl sm:text-2xl">
                          {proj.title}
                        </span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--ws-text-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ws-ink)]" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to={`/portfolio?category=${encodeURIComponent(section.category)}`}
                className="inline-flex items-center min-h-[44px] gap-3 px-6 bg-[var(--ws-ink)] text-[var(--ws-paper-raised)] text-xs font-medium uppercase tracking-[0.14em] hover:bg-[var(--ws-text)] transition-colors"
              >
                <span>Explore {section.category}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] gap-2 px-5 bg-[var(--ws-paper-raised)] border border-[var(--ws-edge)] text-xs font-medium uppercase tracking-[0.14em] text-[var(--ws-ink)] hover:border-[var(--ws-ink)] transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Book {section.category}</span>
              </a>
            </div>
          </div>

          {/* Editorial Asymmetric Photography Showcase */}
          <div
            className={`lg:col-span-7 relative ${
              isReversed ? 'lg:order-1' : 'lg:order-2'
            }`}
          >
            <div className="grid grid-cols-12 gap-4 sm:gap-6 items-end">
              <div
                className={
                  secondaryImage ? 'col-span-12 sm:col-span-8' : 'col-span-12'
                }
              >
                <Link
                  to={
                    primaryProject
                      ? `/portfolio/${encodeURIComponent(primaryProject.slug)}`
                      : `/portfolio?category=${encodeURIComponent(section.category)}`
                  }
                  className="group block"
                >
                  <OptimizedImage
                    src={primaryImage}
                    alt={primaryAlt}
                    hoverZoom
                    aspectClass="aspect-[4/5]"
                    className="h-full w-full object-cover"
                  />
                </Link>
              </div>

              {secondaryImage && (
                <motion.div
                  style={prefersReducedMotion ? undefined : { y: secondaryY }}
                  className="hidden sm:block sm:col-span-4 pb-6"
                >
                  <Link
                    to={
                      secondaryProject
                        ? `/portfolio/${encodeURIComponent(secondaryProject.slug)}`
                        : primaryProject
                        ? `/portfolio/${encodeURIComponent(primaryProject.slug)}`
                        : `/portfolio?category=${encodeURIComponent(section.category)}`
                    }
                    className="group block"
                  >
                    <OptimizedImage
                      src={secondaryImage}
                      alt={secondaryAlt}
                      hoverZoom
                      aspectClass="aspect-[3/4]"
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <p className="mt-3 font-mono-label text-[var(--ws-text-muted)]">
                    {primaryProject?.location || section.category}
                  </p>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
