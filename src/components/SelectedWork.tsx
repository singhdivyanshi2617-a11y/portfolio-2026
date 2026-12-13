import { SELECTED_PROJECTS } from '../data/portfolio';
import { ProjectCard } from './ProjectCard';
import { Reveal } from './Reveal';

export function SelectedWork() {
  return (
    <section
      id="work"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 sm:px-10 sm:py-28 lg:px-12"
    >
      <div className="border-t border-[#292522]/15 pt-14 sm:pt-16">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.24em] text-[#641E24]">
                <span aria-hidden="true">✦</span>
                <span>CURATED ARCHIVE</span>
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-[#292522] sm:text-5xl">
                Selected Work
              </h2>
            </div>
            <div className="lg:col-span-6 lg:pb-1">
              <p className="max-w-lg text-base leading-[1.75] text-[#5D5650]">
                A collection of ideas, stories and visual explorations brought
                to life through design.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 border-b border-[#292522]/15 lg:mt-16">
          {SELECTED_PROJECTS.map((project, index) => (
            <ProjectCard key={project.number} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
