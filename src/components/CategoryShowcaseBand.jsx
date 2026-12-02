import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import ImageCurtainReveal from './ImageCurtainReveal';
import OptimizedImage from './OptimizedImage';
import Reveal from './Reveal';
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

  const secondaryY = useTransform(scrollYProgress, [0, 1], [26, -26]);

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

  const sectionNumber = String(index + 1).padStart(2, '0');
  const sectionId = `section-${section.category.toLowerCase().replace(/\s+/g, '-')}`;

  const whatsappUrl = buildWhatsAppUrl(
    site?.contact?.whatsappNumber,
    `Hello ${site?.brandName || 'WedStories'}, I would love to enquire about ${section.category} photography.`
  );

  return (
    <section
      id={sectionId}
      ref={containerRef}
      className={`py-20 sm:py-28 border-b border-[#E6E1D7] overflow-hidden ${
        isTinted ? 'bg-[#F4F0E8]' : 'bg-[#FAF8F4]'
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Story & Links */}
          <Reveal
            className={`lg:col-span-5 ${
              isReversed ? 'lg:order-2 lg:pl-4' : 'lg:order-1 lg:pr-4'
            }`}
          >
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#8A867D]">
              <span className="text-[#2F3E34] font-medium">{sectionNumber}</span>
              <span className="h-px w-8 bg-[#D6CFC3]" aria-hidden="true" />
              <span>{section.eyebrow || section.category}</span>
            </div>

            <h2 className="mt-4 font-serif-editorial text-4xl sm:text-5xl text-[#1C1D1B] leading-[1.08]">
              {section.heading || section.category}
            </h2>

            {section.description && (
              <p className="mt-5 text-sm sm:text-base text-[#5C5A54] font-light leading-relaxed">
                {section.description}
              </p>
            )}

            {/* Published Stories Preview List */}
            {projects.length > 0 && (
              <div className="mt-8 pt-6 border-t border-[#DFD8CA] space-y-3">
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#8A867D]">
                  Recent {section.category} Stories
                </p>
                <ul className="space-y-2.5">
                  {projects.slice(0, 3).map((proj) => (
                    <li key={proj.slug}>
                      <Link
                        to={`/portfolio/${encodeURIComponent(proj.slug)}`}
                        className="group flex items-center justify-between py-1.5 text-sm text-[#1C1D1B] hover:text-[#2F3E34] transition-colors"
                      >
                        <span className="font-serif-editorial text-xl">
                          {proj.title}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-[#8A867D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1C1D1B]" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to={`/portfolio?category=${encodeURIComponent(section.category)}`}
                className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#1C1D1B] text-[#FAF8F4] text-xs uppercase tracking-[0.22em] hover:bg-[#2F3E34] transition-colors"
              >
                <span>Explore {section.category}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 border border-[#D6CFC3] text-xs uppercase tracking-[0.2em] text-[#1C1D1B] hover:border-[#1C1D1B] transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Book {section.category}</span>
              </a>
            </div>
          </Reveal>

          {/* Editorial Asymmetric Photography Showcase with Parallax Detail */}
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
                <ImageCurtainReveal>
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
                </ImageCurtainReveal>
              </div>

              {secondaryImage && (
                <motion.div
                  style={prefersReducedMotion ? undefined : { y: secondaryY }}
                  className="hidden sm:block sm:col-span-4 pb-6"
                >
                  <ImageCurtainReveal delay={0.14}>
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
                  </ImageCurtainReveal>
                  <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-[#8A867D]">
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
