import { useState } from 'react';
import { SITE_META } from '../data/portfolio';
import { Reveal } from './Reveal';

export function AboutSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 sm:px-10 sm:py-28 lg:px-12"
    >
      <div className="border-t border-[#292522]/15 pt-14 sm:pt-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <figure className="relative mx-auto max-w-[400px] lg:mx-0">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 -left-3 right-3 bottom-10 border border-[#D8C4A7]"
              />
              <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#292522]/12 bg-[#E9DFCE]">
                {!imageError ? (
                  <img
                    src={SITE_META.aboutPortrait}
                    alt={SITE_META.aboutPortraitAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.025]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                    <span className="font-serif text-3xl text-[#292522]">
                      Divyanshi Singh
                    </span>
                    <span className="mt-2 font-script text-2xl text-[#641E24]">
                      Graphic &amp; Communication Designer
                    </span>
                  </div>
                )}
              </div>
              <figcaption className="mt-3 flex items-center justify-between text-xs tracking-[0.14em] text-[#5D5650]">
                <span>DIVYANSHI SINGH</span>
                <span>DEHRADUN · INDIA</span>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.24em] text-[#641E24]">
              <span aria-hidden="true">✦</span>
              <span>PERSPECTIVE</span>
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-[#292522] sm:text-5xl">
              A Little About Me
            </h2>
            <p className="mt-2 font-script text-[2.25rem] leading-[1.15] text-[#641E24] sm:text-[2.6rem]">
              Concept, culture &amp; visual craft
            </p>

            <div className="mt-8 space-y-6 text-base leading-[1.8] text-[#292522]/85 sm:text-[17px]">
              <p>
                I am Divyanshi Singh, a Graphic &amp; Communication Design
                student at UPES, Dehradun. I enjoy exploring the intersection
                of design, culture and communication. From developing visual
                identities to creating editorial layouts and social media
                campaigns, I approach every project with curiosity, concept and
                attention to detail.
              </p>
              <p className="font-serif text-2xl italic leading-[1.45] text-[#641E24] sm:text-[26px]">
                I believe good design is not only about aesthetics; it is about
                communicating an idea and making people feel something.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#292522]/12 pt-6 text-xs tracking-[0.14em] text-[#5D5650]">
              <span>UPES, DEHRADUN</span>
              <span aria-hidden="true">·</span>
              <span>B.DES GRAPHICS &amp; COMMUNICATION</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">2023–2027</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
