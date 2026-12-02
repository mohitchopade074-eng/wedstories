import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import OptimizedImage from './OptimizedImage';

export default function ProjectCard({ project, aspectClass = 'aspect-[4/5]' }) {
  return (
    <article className="group">
      <Link
        to={`/portfolio/${encodeURIComponent(project.slug)}`}
        className="block"
      >
        <OptimizedImage
          src={project.coverImage}
          alt={project.coverAlt}
          hoverZoom
          aspectClass={aspectClass}
          className="h-full object-cover"
          wrapperClassName="w-full"
        />

        <div className="mt-4 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 font-mono-label text-[var(--ws-text-muted)]">
              <span>{project.category}</span>
              {project.location && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{project.location}</span>
                </>
              )}
            </div>
            <h3 className="mt-1.5 font-serif-editorial text-2xl sm:text-[28px] text-[var(--ws-ink)] leading-snug group-hover:text-[var(--ws-patina-ink)] transition-colors">
              {project.title}
            </h3>
          </div>

          <span
            aria-hidden="true"
            className="mt-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--ws-rule)] bg-[var(--ws-paper-raised)] text-[var(--ws-ink)] transition-colors duration-200 group-hover:border-[var(--ws-ink)] group-hover:bg-[var(--ws-ink)] group-hover:text-[var(--ws-paper-raised)]"
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </Link>
    </article>
  );
}
