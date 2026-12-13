import { ArrowUpRight, Download } from 'lucide-react';
import { CONTACT_INFO, SITE_META } from '../data/portfolio';
import { Reveal } from './Reveal';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-[#292522]/15 bg-[#E9DFCE]/85"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.24em] text-[#641E24]">
              <span aria-hidden="true">✦</span>
              <span>INQUIRIES</span>
            </p>
            <h2 className="mt-3 font-serif text-5xl font-normal leading-[1.02] tracking-tight text-[#292522] sm:text-6xl">
              Let&apos;s Connect.
            </h2>
            <p className="mt-2 font-script text-[2.25rem] leading-[1.15] text-[#641E24] sm:text-[2.6rem]">
              Always open to thoughtful collaborations
            </p>
            <p className="mt-6 max-w-md text-base leading-[1.75] text-[#5D5650] sm:text-[17px]">
              Have a project, an idea or an opportunity in mind? I&apos;d love
              to hear from you.
            </p>

            <div className="mt-10">
              <a
                href={SITE_META.cvPath}
                download={SITE_META.cvFilename}
                className="group inline-flex min-h-[48px] items-center gap-3 bg-[#641E24] px-7 py-3.5 text-xs font-medium tracking-[0.18em] text-[#F4EBDD] transition-colors duration-200 hover:bg-[#292522] whitespace-nowrap shrink-0"
              >
                <Download
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
                <span>DOWNLOAD MY CV</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="divide-y divide-[#292522]/15 border-t border-b border-[#292522]/15">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="group flex min-h-[68px] items-center justify-between gap-4 py-5 transition-colors hover:text-[#641E24]"
              >
                <div>
                  <span className="block text-xs tracking-[0.18em] text-[#5D5650]">
                    EMAIL
                  </span>
                  <span className="mt-1 block text-base text-[#292522] transition-colors group-hover:text-[#641E24] sm:text-lg">
                    {CONTACT_INFO.email}
                  </span>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#5D5650] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#641E24]"
                  aria-hidden="true"
                />
              </a>

              <a
                href={CONTACT_INFO.phoneHref}
                className="group flex min-h-[68px] items-center justify-between gap-4 py-5 transition-colors hover:text-[#641E24]"
              >
                <div>
                  <span className="block text-xs tracking-[0.18em] text-[#5D5650]">
                    PHONE
                  </span>
                  <span className="mt-1 block text-base tabular-nums text-[#292522] transition-colors group-hover:text-[#641E24] sm:text-lg">
                    {CONTACT_INFO.phoneDisplay}
                  </span>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#5D5650] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#641E24]"
                  aria-hidden="true"
                />
              </a>

              <a
                href={CONTACT_INFO.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[68px] items-center justify-between gap-4 py-5 transition-colors hover:text-[#641E24]"
              >
                <div>
                  <span className="block text-xs tracking-[0.18em] text-[#5D5650]">
                    BEHANCE
                  </span>
                  <span className="mt-1 block text-base text-[#292522] transition-colors group-hover:text-[#641E24] sm:text-lg">
                    behance.net/divyanshisingh41
                  </span>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#5D5650] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#641E24]"
                  aria-hidden="true"
                />
              </a>

              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[68px] items-center justify-between gap-4 py-5 transition-colors hover:text-[#641E24]"
              >
                <div>
                  <span className="block text-xs tracking-[0.18em] text-[#5D5650]">
                    LINKEDIN
                  </span>
                  <span className="mt-1 block text-base text-[#292522] transition-colors group-hover:text-[#641E24] sm:text-lg">
                    linkedin.com/in/divyanshi-singh-407868349
                  </span>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#5D5650] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#641E24]"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
