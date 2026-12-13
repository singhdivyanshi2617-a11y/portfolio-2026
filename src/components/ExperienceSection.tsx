import { EXPERIENCES } from '../data/portfolio';
import { Reveal } from './Reveal';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 sm:px-10 sm:py-24 lg:px-12"
    >
      <div className="border-t border-[#292522]/15 pt-14 sm:pt-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal className="lg:sticky lg:top-28">
              <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.24em] text-[#641E24]">
                <span aria-hidden="true">✦</span>
                <span>BACKGROUND</span>
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal leading-tight tracking-tight text-[#292522] sm:text-5xl">
                Experience &amp; Journey
              </h2>
              <p className="mt-4 max-w-xs text-sm leading-[1.7] text-[#5D5650]">
                Studio, brand identity, and community communication work across
                print and digital media.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#292522]/12 border-t border-b border-[#292522]/12">
              {EXPERIENCES.map((exp, index) => (
                <Reveal
                  key={`${exp.organization}-${exp.period}`}
                  delay={index * 0.06}
                >
                  <article className="py-9 first:pt-2 sm:py-10 sm:first:pt-2">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                      <h3 className="text-xs font-medium tracking-[0.18em] text-[#292522]">
                        {exp.role}
                      </h3>
                      <span className="text-xs font-medium tracking-[0.16em] text-[#641E24] tabular-nums whitespace-nowrap shrink-0">
                        {exp.period}
                      </span>
                    </div>

                    <p className="mt-2 font-serif text-2xl font-normal text-[#292522] sm:text-[28px]">
                      {exp.organization}
                      <span className="ml-2 font-sans text-sm text-[#5D5650]">
                        — {exp.location}
                      </span>
                    </p>

                    <ul className="mt-5 space-y-2.5 text-sm leading-[1.75] text-[#292522]/85 sm:text-[15px]">
                      {exp.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-px w-3 shrink-0 bg-[#A66C52]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
