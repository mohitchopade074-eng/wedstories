import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, MapPin, MessageCircle } from 'lucide-react';
import LightboxModal from '../components/LightboxModal';
import OptimizedImage from '../components/OptimizedImage';
import { ErrorState, LoadingState } from '../components/StateFeedback';
import {
  getAllProjects,
  getProjectBySlug,
  getSiteSettings
} from '../utils/contentLoader';
import { buildProjectEnquiryWhatsAppUrl } from '../utils/contactLinks';
import { useSEO } from '../utils/useSEO';

const INITIAL_BATCH_SIZE = 8;
const BATCH_INCREMENT = 8;

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const site = getSiteSettings();
  const [status, setStatus] = useState('loading');
  const [project, setProject] = useState(null);
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH_SIZE);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    setStatus('loading');
    setVisibleCount(INITIAL_BATCH_SIZE);
    setLightboxIndex(null);

    try {
      const found = getProjectBySlug(slug);
      if (!found) {
        setProject(null);
        setStatus('not-found');
        return;
      }
      setProject(found);
      setStatus('ready');
    } catch {
      setStatus('error');
    }
  }, [slug]);

  const allProjects = useMemo(() => getAllProjects(), []);
  const nextProject = useMemo(() => {
    if (!project || allProjects.length < 2) return null;
    const idx = allProjects.findIndex((p) => p.slug === project.slug);
    if (idx === -1) return null;
    return allProjects[(idx + 1) % allProjects.length];
  }, [allProjects, project]);

  const lightboxImages = useMemo(() => {
    if (!project) return [];
    const items = [];
    if (project.coverImage) {
      items.push({
        image: project.coverImage,
        alt: project.coverAlt,
        caption: project.title
      });
    }
    return [...items, ...project.gallery];
  }, [project]);

  const visibleGallery = useMemo(() => {
    if (!project) return [];
    return project.gallery.slice(0, visibleCount);
  }, [project, visibleCount]);

  useSEO({
    title: project ? project.title : 'Project Story',
    description: project?.description,
    image: project?.coverImage || '/images/logo.jpg',
    path: `/portfolio/${slug || ''}`
  });

  if (status === 'loading') {
    return <LoadingState message="Opening story..." />;
  }

  if (status === 'not-found') {
    return (
      <ErrorState
        title="Story Not Found"
        description="This photography story may have been unpublished or moved."
        actionLabel="Browse Portfolio"
        actionTo="/portfolio"
      />
    );
  }

  if (status === 'error' || !project) {
    return (
      <ErrorState
        title="Could Not Load Story"
        description="Please try refreshing the page or return to the portfolio."
      />
    );
  }

  const whatsappEnquiryUrl = buildProjectEnquiryWhatsAppUrl(site, project);
  const formattedDate = project.date
    ? new Date(`${project.date}T00:00:00`).toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric'
      })
    : '';

  return (
    <article className="pb-24">
      {/* Header & Metadata */}
      <header className="mx-auto max-w-5xl px-5 sm:px-8 pt-12 sm:pt-20 pb-12 text-center">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center justify-center gap-3 font-mono-label text-[var(--ws-text-muted)]"
        >
          <Link
            to="/portfolio"
            className="inline-flex items-center min-h-[44px] gap-1.5 hover:text-[var(--ws-ink)] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Portfolio</span>
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            to={`/portfolio?category=${encodeURIComponent(project.category)}`}
            className="inline-flex items-center min-h-[44px] hover:text-[var(--ws-ink)] transition-colors"
          >
            {project.category}
          </Link>
        </nav>

        <h1 className="mt-4 font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-[var(--ws-ink)] leading-[1.08]">
          {project.title}
        </h1>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono-label text-[var(--ws-text-muted)]">
          {project.location && (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              <span>{project.location}</span>
            </span>
          )}
          {formattedDate && (
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              <span>{formattedDate}</span>
            </span>
          )}
        </div>

        {project.description && (
          <p className="mt-7 max-w-[65ch] mx-auto text-base text-[var(--ws-text-muted)] leading-relaxed">
            {project.description}
          </p>
        )}
      </header>

      {/* Cover Photograph (preserves original proportions) */}
      {project.coverImage && (
        <section className="mx-auto max-w-6xl px-5 sm:px-8 mb-14 sm:mb-20">
          <OptimizedImage
            src={project.coverImage}
            alt={project.coverAlt}
            priority
            sizes="(max-width: 1280px) 100vw, 1152px"
            className="h-auto w-full object-contain"
            onClick={() => setLightboxIndex(0)}
          />
        </section>
      )}

      {/* Responsive Editorial Gallery (Lazy + Progressive Batching) */}
      {visibleGallery.length > 0 && (
        <section
          aria-label="Project Gallery"
          className="mx-auto max-w-6xl px-5 sm:px-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-start">
            {visibleGallery.map((item, idx) => {
              const lightboxTargetIdx = project.coverImage ? idx + 1 : idx;
              const isWide = item.span === 'wide';

              return (
                <figure
                  key={`${item.image}-${idx}`}
                  className={isWide ? 'md:col-span-2 group' : 'md:col-span-1 group'}
                >
                  <OptimizedImage
                    src={item.image}
                    alt={item.alt}
                    hoverZoom
                    sizes={
                      isWide
                        ? '(max-width: 1280px) 100vw, 1152px'
                        : '(max-width: 768px) 100vw, 560px'
                    }
                    className="h-auto w-full object-cover"
                    onClick={() => setLightboxIndex(lightboxTargetIdx)}
                  />
                  {item.caption && (
                    <figcaption className="mt-3 text-sm text-[var(--ws-text-muted)]">
                      {item.caption}
                    </figcaption>
                  )}
                </figure>
              );
            })}
          </div>

          {visibleCount < project.gallery.length && (
            <div className="mt-14 text-center">
              <button
                type="button"
                onClick={() =>
                  setVisibleCount((prev) => prev + BATCH_INCREMENT)
                }
                className="min-h-[44px] px-8 bg-[var(--ws-paper-raised)] border border-[var(--ws-edge)] text-xs font-medium uppercase tracking-[0.16em] text-[var(--ws-ink)] hover:border-[var(--ws-ink)] transition-colors cursor-pointer tabular-nums-data"
              >
                Load More Photographs (
                {project.gallery.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </section>
      )}

      {/* WhatsApp Enquiry CTA (Paper-Deep Architectural Seam) */}
      <section className="mx-auto max-w-4xl px-5 sm:px-8 mt-20 sm:mt-28">
        <div className="bg-[var(--ws-paper-deep)] border border-[var(--ws-rule)] px-6 sm:px-12 py-12 sm:py-14 text-center">
          <div
            className="mx-auto mb-6 h-[2px] w-10 bg-[var(--ws-kinpaku)]"
            aria-hidden="true"
          />
          <h2 className="font-serif-editorial text-3xl sm:text-4xl text-[var(--ws-ink)]">
            Inspired by this story?
          </h2>
          <p className="mt-3 text-base text-[var(--ws-text-muted)] max-w-[54ch] mx-auto leading-relaxed">
            Share your celebration dates and location directly with our studio on
            WhatsApp for tailored collections and availability.
          </p>
          <div className="mt-7">
            <a
              href={whatsappEnquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[48px] gap-3 px-8 bg-[var(--ws-ink)] text-[var(--ws-paper-raised)] text-xs font-medium uppercase tracking-[0.16em] hover:bg-[var(--ws-text)] transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Enquire About Similar Shoot on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Next Project Navigation */}
      {nextProject && (
        <section className="mx-auto max-w-6xl px-5 sm:px-8 mt-20 pt-12 border-t border-[var(--ws-rule)] flex items-center justify-between gap-4">
          <Link
            to="/portfolio"
            className="inline-flex items-center min-h-[44px] font-mono-label text-[var(--ws-text-muted)] hover:text-[var(--ws-ink)] transition-colors"
          >
            All Stories
          </Link>
          <Link
            to={`/portfolio/${encodeURIComponent(nextProject.slug)}`}
            className="group inline-flex items-center min-h-[44px] gap-3 text-right"
          >
            <div>
              <p className="font-mono-label text-[var(--ws-text-muted)]">
                Next Story
              </p>
              <p className="font-serif-editorial text-xl sm:text-2xl text-[var(--ws-ink)] group-hover:text-[var(--ws-patina-ink)] transition-colors">
                {nextProject.title}
              </p>
            </div>
            <ArrowRight className="h-4 w-4 text-[var(--ws-text-muted)] group-hover:translate-x-1 transition-transform" />
          </Link>
        </section>
      )}

      {/* Fullscreen Lightbox */}
      <LightboxModal
        images={lightboxImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </article>
  );
}
