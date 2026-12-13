import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';
import { Reveal } from './Reveal';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const [imageError, setImageError] = useState(false);
  const isReversed = index % 2 === 1;

  return (
    <Reveal delay={0.05}>
      <article className="group relative grid grid-cols-1 items-center gap-8 border-t border-[#292522]/15 py-12 transition-colors duration-300 sm:py-16 lg:grid-cols-12 lg:gap-14 lg:py-20 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#641E24] has-[:focus-visible]:ring-offset-4 has-[:focus-visible]:ring-offset-[#F4EBDD]">
        {/* Large Exhibition Media Frame */}
        <div
          className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
        >
          <div
            className={`relative ${project.aspectClass} w-full overflow-hidden border border-[#292522]/15 ${
              project.imageSurface === 'dark'
                ? 'bg-[#161412]'
                : project.imageSurface === 'ivory'
                ? 'bg-[#F6F4EF]'
                : 'bg-[#E9DFCE]'
            }`}
          >
            {project.image && !imageError ? (
              <img
                src={project.image}
                alt={project.imageAlt}
                loading={index < 2 ? 'eager' : 'lazy'}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
                  project.imageFit === 'contain'
                    ? 'object-contain object-center'
                    : 'object-cover object-center'
                }`}
              />
            ) : (
              <div className="flex h-full w-full flex-col justify-between bg-[#E9DFCE] p-8">
                <span className="text-xs tracking-[0.18em] text-[#5D5650]">
                  PROJECT {project.number} · {project.category.toUpperCase()}
                </span>
                <span className="font-serif text-3xl text-[#292522]">
                  {project.title}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Editorial Case Study Details */}
        <div
          className={`flex flex-col justify-between lg:col-span-5 ${
            isReversed ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <div>
            <div className="flex items-center justify-between gap-4 border-b border-[#292522]/12 pb-4 text-xs tracking-[0.16em] text-[#5D5650]">
              <span className="tabular-nums font-medium text-[#641E24]">
                {project.number}
              </span>
              <span className="truncate">{project.category}</span>
            </div>

            <h3 className="mt-6 font-serif text-4xl font-normal leading-[1.08] tracking-tight text-[#292522] sm:text-[44px]">
              <a
                href={project.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="after:absolute after:inset-0 after:z-0 focus-visible:outline-none"
              >
                {project.title}
              </a>
            </h3>

            {project.subtitle && (
              <p className="mt-2 font-serif text-xl italic text-[#641E24]">
                {project.subtitle}
              </p>
            )}

            <p className="mt-5 text-base leading-[1.75] text-[#5D5650]">
              {project.description}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-2">
            <a
              href={project.behanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} on Behance`}
              className="relative z-10 inline-flex min-h-[44px] items-center gap-2.5 border border-[#292522]/30 px-5 py-2.5 text-xs font-medium tracking-[0.16em] text-[#292522] transition-colors duration-200 hover:border-[#641E24] hover:bg-[#641E24] hover:text-[#F4EBDD] whitespace-nowrap shrink-0"
            >
              <span>VIEW ON BEHANCE</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <span className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] text-[#641E24] transition-transform duration-200 group-hover:translate-x-1 whitespace-nowrap shrink-0">
              <span>Explore Project</span>
              <span aria-hidden="true">↗</span>
            </span>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
