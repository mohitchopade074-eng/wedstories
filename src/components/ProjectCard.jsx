import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import OptimizedImage from './OptimizedImage';

export default function ProjectCard({ project, aspectClass = 'aspect-[4/5]' }) {
  return (
    <article className="group">
      <Link
        to={`/portfolio/${encodeURIComponent(project.slug)}`}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F3E34]"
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
          <div>
            <div className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.22em] text-[#8A867D]">
              <span>{project.category}</span>
              {project.location && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{project.location}</span>
                </>
              )}
            </div>
            <h3 className="mt-1.5 font-serif-editorial text-2xl sm:text-[26px] text-[#1C1D1B] leading-snug group-hover:text-[#2F3E34] transition-colors">
              {project.title}
            </h3>
          </div>

          <span
            aria-hidden="true"
            className="mt-2 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E6E1D7] text-[#5C5A54] transition-all duration-300 group-hover:border-[#2F3E34] group-hover:bg-[#2F3E34] group-hover:text-[#FAF8F4]"
          >
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </Link>
    </article>
  );
}
