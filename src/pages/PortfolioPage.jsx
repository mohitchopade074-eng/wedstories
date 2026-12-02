import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import ProjectCard from '../components/ProjectCard';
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
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[var(--ws-rule)]">
        <div className="max-w-[65ch]">
          <h1 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-[var(--ws-ink)] leading-[1.08]">
            Portfolio
          </h1>
          <p className="mt-4 text-base text-[var(--ws-text-muted)] leading-relaxed">
            Explore weddings, vibrant Haldi rituals, baby showers, editorial model
            shoots, and relaxed casual stories.
          </p>
        </div>

        <p className="font-mono-label text-[var(--ws-text-muted)] shrink-0">
          {filteredProjects.length}{' '}
          {filteredProjects.length === 1 ? 'Story' : 'Stories'}
        </p>
      </div>

      {/* Category Filter Segmented Track */}
      <nav
        aria-label="Portfolio Categories"
        className="mt-8 mb-14 overflow-x-auto pb-2"
      >
        <div className="ws-track inline-flex items-center gap-1 p-1.5 rounded-[10px]">
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                aria-pressed={isActive}
                className={`relative shrink-0 min-h-[44px] px-4 rounded-[8px] text-xs font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[var(--ws-ink)]'
                    : 'text-[var(--ws-text-muted)] hover:text-[var(--ws-ink)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={
                      prefersReducedMotion ? undefined : 'portfolioActiveCap'
                    }
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    aria-hidden="true"
                    className="ws-cap-raised absolute inset-0 rounded-[8px]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  {isActive && <span className="ws-led-dot" aria-hidden="true" />}
                  <span>{category}</span>
                </span>
              </button>
            );
          })}
        </div>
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
          <p className="font-serif-editorial text-3xl text-[var(--ws-ink)]">
            No published stories in {activeCategory} yet.
          </p>
          <p className="mt-3 text-base text-[var(--ws-text-muted)]">
            Explore another category or add new projects directly from the studio CMS.
          </p>
          <button
            type="button"
            onClick={() => handleCategoryChange('All')}
            className="mt-6 min-h-[44px] px-6 bg-[var(--ws-ink)] text-[var(--ws-paper-raised)] text-xs font-medium uppercase tracking-[0.16em] hover:bg-[var(--ws-text)] transition-colors cursor-pointer"
          >
            View All Categories
          </button>
        </div>
      )}

      {status === 'ready' && filteredProjects.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              aspectClass="aspect-[4/5]"
            />
          ))}
        </div>
      )}
    </div>
  );
}
