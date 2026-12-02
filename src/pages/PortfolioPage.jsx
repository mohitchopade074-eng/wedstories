import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import ImageCurtainReveal from '../components/ImageCurtainReveal';
import ProjectCard from '../components/ProjectCard';
import SectionHeading from '../components/SectionHeading';
import { ErrorState, LoadingState } from '../components/StateFeedback';
import {
  getAllProjects,
  PORTFOLIO_CATEGORIES
} from '../utils/contentLoader';
import { useSEO } from '../utils/useSEO';

export default function PortfolioPage() {
  const prefersReducedMotion = useReducedMotion();
  const [searchParams, setSearchParams] = useSearchParams();
  const [status, setStatus] = useState('loading');
  const [projects, setProjects] = useState([]);

  const activeCategory = useMemo(() => {
    const param = searchParams.get('category');
    if (param && PORTFOLIO_CATEGORIES.includes(param)) {
      return param;
    }
    return 'All';
  }, [searchParams]);

  useEffect(() => {
    try {
      const loaded = getAllProjects();
      setProjects(loaded);
      setStatus('ready');
    } catch {
      setStatus('error');
    }
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter(
      (project) =>
        project.category.toLowerCase() === activeCategory.toLowerCase()
    );
  }, [projects, activeCategory]);

  const handleCategoryChange = (category) => {
    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  useSEO({
    title:
      activeCategory === 'All'
        ? 'Portfolio'
        : `${activeCategory} Portfolio`,
    description:
      'Browse curated wedding, haldi, pre-wedding, baby shower, model shoot, casual, portrait, fashion, event, and travel photography stories by WedStories.',
    path: '/portfolio'
  });

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#E6E1D7]">
        <SectionHeading
          eyebrow="Curated Archive"
          title="Portfolio"
          description="Explore weddings, vibrant Haldi rituals, baby showers, editorial model shoots, and relaxed casual stories."
        />

        <p className="text-xs uppercase tracking-[0.24em] text-[#8A867D] shrink-0">
          {filteredProjects.length}{' '}
          {filteredProjects.length === 1 ? 'Story' : 'Stories'}
        </p>
      </div>

      {/* Category Filter Bar with Animated Active Indicator */}
      <nav
        aria-label="Portfolio Categories"
        className="mt-8 mb-14 flex items-center gap-2 sm:gap-3 overflow-x-auto pb-2"
      >
        {PORTFOLIO_CATEGORIES.map((category) => {
          const isActive = category === activeCategory;
          return (
            <button
              key={category}
              type="button"
              onClick={() => handleCategoryChange(category)}
              aria-pressed={isActive}
              className={`relative shrink-0 px-5 py-2.5 text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer border ${
                isActive
                  ? 'text-[#FAF8F4] border-[#1C1D1B]'
                  : 'bg-transparent text-[#5C5A54] border-[#E6E1D7] hover:border-[#1C1D1B] hover:text-[#1C1D1B]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId={
                    prefersReducedMotion ? undefined : 'portfolioActiveCategory'
                  }
                  transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#1C1D1B]"
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </nav>

      {/* States & Gallery Grid */}
      {status === 'loading' && <LoadingState />}

      {status === 'error' && (
        <ErrorState
          title="Unable to load portfolio"
          description="There was an issue reading the published projects."
          actionLabel="Return Home"
          actionTo="/"
        />
      )}

      {status === 'ready' && filteredProjects.length === 0 && (
        <div className="py-20 text-center max-w-md mx-auto">
          <p className="font-serif-editorial text-3xl text-[#1C1D1B]">
            No published stories in {activeCategory} yet.
          </p>
          <p className="mt-3 text-sm text-[#5C5A54]">
            Explore another category or add new projects directly from the studio CMS.
          </p>
          <button
            type="button"
            onClick={() => handleCategoryChange('All')}
            className="mt-6 px-6 py-3 border border-[#1C1D1B] text-xs uppercase tracking-[0.2em] hover:bg-[#1C1D1B] hover:text-[#FAF8F4] transition-colors cursor-pointer"
          >
            View All Categories
          </button>
        </div>
      )}

      {status === 'ready' && filteredProjects.length > 0 && (
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14"
          >
            {filteredProjects.map((project, idx) => (
              <ImageCurtainReveal
                key={project.slug}
                delay={(idx % 3) * 0.06}
              >
                <ProjectCard project={project} aspectClass="aspect-[4/5]" />
              </ImageCurtainReveal>
            ))}
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}
