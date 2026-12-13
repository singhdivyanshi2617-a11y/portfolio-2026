import { CERTIFICATION, EDUCATION, SKILL_GROUPS } from '../data/portfolio';
import { Reveal } from './Reveal';

export function CredentialsSection() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-8 sm:px-10 sm:py-12 lg:px-12">
      {/* Section 6: Education */}
      <section
        id="education"
        className="scroll-mt-20 border-t border-[#292522]/15 py-16 sm:py-24"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal className="lg:sticky lg:top-28">
              <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.24em] text-[#641E24]">
                <span aria-hidden="true">✦</span>
                <span>ACADEMIC FOUNDATION</span>
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-[#292522] sm:text-5xl">
                Education
              </h2>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:col-span-8 lg:gap-12">
            {EDUCATION.map((edu, index) => (
              <Reveal key={edu.degree} delay={index * 0.06}>
                <article className="border-t border-[#292522]/20 pt-6">
                  <p className="text-xs font-medium tracking-[0.16em] text-[#641E24] tabular-nums">
                    {edu.period}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-normal leading-snug text-[#292522] sm:text-[26px]">
                    {edu.degree}
                  </h3>
                  <p className="mt-2 text-base text-[#292522]/85">
                    {edu.institution}
                  </p>
                  {edu.details && (
                    <p className="mt-1 text-sm text-[#5D5650]">{edu.details}</p>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Skills & Tools */}
      <section
        id="skills"
        className="scroll-mt-20 border-t border-[#292522]/15 py-16 sm:py-24"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal className="lg:sticky lg:top-28">
              <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.24em] text-[#641E24]">
                <span aria-hidden="true">✦</span>
                <span>CAPABILITIES</span>
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal leading-tight tracking-tight text-[#292522] sm:text-5xl">
                Things I Work With
              </h2>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:col-span-8 lg:gap-12">
            {SKILL_GROUPS.map((group, index) => (
              <Reveal key={group.label} delay={index * 0.05}>
                <div className="border-t border-[#292522]/20 pt-5">
                  <h3 className="text-xs font-medium tracking-[0.18em] text-[#641E24] uppercase">
                    {group.label}
                  </h3>
                  <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-[#292522]">
                    {group.items.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Certification */}
      <section
        id="certification"
        className="scroll-mt-20 border-t border-[#292522]/15 py-16 sm:py-20"
      >
        <Reveal>
          <div className="grid grid-cols-1 items-baseline gap-4 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.24em] text-[#641E24]">
                <span aria-hidden="true">✦</span>
                <span>CERTIFICATION</span>
              </p>
            </div>
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline lg:col-span-8">
              <h3 className="font-serif text-2xl font-normal text-[#292522] sm:text-3xl">
                {CERTIFICATION.title}
              </h3>
              <span className="text-sm tracking-[0.12em] text-[#5D5650] tabular-nums whitespace-nowrap shrink-0">
                {CERTIFICATION.date}
              </span>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
