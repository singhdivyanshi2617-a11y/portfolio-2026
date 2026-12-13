import { motion } from 'motion/react';
import { assetUrl } from '../data/portfolio';

const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function FourPointStar({
  className = 'h-6 w-6 text-[#641E24]',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6L12 1Z" />
    </svg>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F4EBDD] paper-grain"
    >
      {/* Subtle drafting grid on left half */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[44%] drafting-grid opacity-80"
      />

      {/* ================= DESKTOP & TABLET COMPOSITION (md+) ================= */}
      {/* Mirrors the 16:9 reference layout from y=0 seamlessly beneath the fixed transparent navbar */}
      <div className="relative mx-auto hidden aspect-[16/9] w-full max-w-[1440px] md:block">
        {/* Sweeping orbital hairline curve */}
        <motion.svg
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.15, delay: 0.2, ease: EDITORIAL_EASE }}
          viewBox="0 0 1600 900"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        >
          <path
            d="M 255 585 C 100 540, 120 270, 445 205 C 655 162, 920 170, 1265 225 C 1410 250, 1455 340, 1340 465"
            stroke="#641E24"
            strokeWidth="1.2"
            strokeOpacity="0.72"
          />
        </motion.svg>

        {/* Orbit 4-point burgundy star on right arc */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.52, ease: EDITORIAL_EASE }}
          className="pointer-events-none absolute left-[86.2%] top-[28.2%] z-20 animate-subtle-float"
        >
          <FourPointStar className="h-[clamp(22px,2.4vw,34px)] w-[clamp(22px,2.4vw,34px)] text-[#641E24]" />
        </motion.div>

        {/* Three stacked color palette swatches (left of top of burgundy circle) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.3, ease: EDITORIAL_EASE }}
          aria-hidden="true"
          className="absolute left-[33%] top-[14.5%] z-20 flex w-[2.85%] flex-col gap-[3px]"
        >
          <div className="aspect-square w-full bg-[#641E24]" />
          <div className="aspect-square w-full bg-[#B08B70]" />
          <div className="aspect-square w-full bg-[#292522]" />
        </motion.div>

        {/* Typography Specimen Bounding Box "Aa" */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: EDITORIAL_EASE }}
          aria-hidden="true"
          className="absolute left-[20.3%] top-[32.4%] z-20 flex aspect-[1.28] w-[14.1%] items-center justify-center border border-[#292522]/50 bg-[#F4EBDD]/35"
        >
          <span className="absolute -top-1 -left-1 h-1.5 w-1.5 bg-[#292522]" />
          <span className="absolute -top-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 border border-[#292522] bg-[#F4EBDD]" />
          <span className="absolute -top-1 -right-1 h-1.5 w-1.5 bg-[#292522]" />
          <span className="absolute top-1/2 -left-1 h-1.5 w-1.5 -translate-y-1/2 border border-[#292522] bg-[#F4EBDD]" />
          <span className="absolute top-1/2 -right-1 h-1.5 w-1.5 -translate-y-1/2 border border-[#292522] bg-[#F4EBDD]" />
          <span className="absolute -bottom-1 -left-1 h-1.5 w-1.5 bg-[#292522]" />
          <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 border border-[#292522] bg-[#F4EBDD]" />
          <span className="absolute -bottom-1 -right-1 h-1.5 w-1.5 bg-[#292522]" />
          <span className="font-serif italic font-normal text-[clamp(2.5rem,5.4vw,4.9rem)] leading-none tracking-tight text-[#292522]">
            Aa
          </span>
        </motion.div>

        {/* Left decorative swatches & geometric paper blocks */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.38 }}
          aria-hidden="true"
          className="pointer-events-none"
        >
          <div className="absolute left-[30.6%] top-[53%] z-10 aspect-square w-[3.8%] bg-[#D8C4A7]/75" />
          <div className="absolute left-[30.6%] top-[60%] z-10 h-[10.5%] w-[5%] bg-[#641E24]/92" />
          <div className="absolute left-[9.8%] top-[73.5%] z-10 aspect-square w-[4.4%] bg-[#D8C4A7]/75" />
          <div className="absolute left-[13.1%] top-[69.2%] z-10 h-[15.5%] w-[2.6%] bg-[#641E24]" />
        </motion.div>

        {/* Lucknow Architectural Photograph (left) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.34, ease: EDITORIAL_EASE }}
          className="absolute left-[14.8%] top-[47%] z-20 w-[15.3%]"
        >
          <img
            src={assetUrl('assets/hero/lucknow_hero.png')}
            alt="Lucknow architectural heritage gateway"
            referrerPolicy="no-referrer"
            className="h-auto w-full select-none object-contain transition-transform duration-700 ease-out hover:scale-[1.03]"
          />
        </motion.div>

        {/* Central Deep Burgundy Textured Circle */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.1, ease: EDITORIAL_EASE }}
          aria-hidden="true"
          className="absolute left-[53.7%] top-[47%] z-10 aspect-square w-[40.5%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full bg-[#641E24] shadow-[inset_0_0_65px_rgba(25,6,8,0.48)]"
        >
          <div className="h-full w-full paper-grain opacity-65" />
        </motion.div>

        {/* Right vertical paper & charcoal strips behind theatre photo */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.38, ease: EDITORIAL_EASE }}
          aria-hidden="true"
          className="pointer-events-none"
        >
          <div className="absolute left-[74.4%] top-[18.2%] z-10 h-[22%] w-[5.8%] -rotate-[7deg] bg-[#DFD2BD] paper-grain shadow-xs" />
          <div className="absolute left-[78.6%] top-[39.8%] z-10 h-[23%] w-[5.1%] bg-[#292522]/88 paper-grain" />
          <div className="absolute left-[77.2%] top-[57.8%] z-10 h-[10%] w-[14.2%] rotate-[17deg] bg-[#641E24]" />
        </motion.div>

        {/* Framed Theatre Interior Photograph (right) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.42, ease: EDITORIAL_EASE }}
          className="absolute left-[63.8%] top-[26.8%] z-20 w-[15.2%] -rotate-[2.5deg] bg-[#F4EBDD] p-[3px] shadow-[0_12px_28px_rgba(41,37,34,0.22)] transition-transform duration-500 ease-out hover:scale-[1.03]"
        >
          <div className="relative overflow-hidden bg-[#161412]">
            <img
              src={assetUrl('assets/hero/theatre_photo.png')}
              alt="Monochrome theatre auditorium under a single spotlight"
              referrerPolicy="no-referrer"
              className="h-auto w-full select-none object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-6 right-4 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(244,235,221,0.75)_0%,transparent_70%)] animate-spotlight-breathe"
            />
          </div>
        </motion.div>

        {/* Central Portrait — Original B&W Photograph (Head-to-Shoulder Scale) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.16, ease: EDITORIAL_EASE }}
          className="pointer-events-none absolute left-[50%] top-[4.2%] z-20 w-[28.2%] -translate-x-1/2"
        >
          <img
            src={assetUrl('assets/hero/portrait_hero.png')}
            alt="Black and white portrait of Divyanshi Singh"
            referrerPolicy="no-referrer"
            className="h-auto w-full select-none object-contain [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)]"
          />
        </motion.div>

        {/* Hand-Torn Cotton Paper Foreground with Real SVG Deckle Edge Filter */}
        <svg
          viewBox="0 0 1600 360"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 z-30 h-[40%] w-full"
        >
          <defs>
            <filter id="deckle-tear" x="-5%" y="-15%" width="110%" height="130%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.035"
                numOctaves="4"
                seed="7"
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale="14"
                xChannelSelector="R"
                yChannelSelector="G"
                result="torn"
              />
              <feDropShadow
                dx="0"
                dy="-3"
                stdDeviation="5"
                floodColor="#292522"
                floodOpacity="0.16"
              />
            </filter>
          </defs>
          {/* Warm cream torn deckle edge */}
          <path
            d="M0,360 L0,335 C120,315 215,280 310,235 C415,186 495,120 585,95 C675,70 760,72 865,70 C940,68 995,46 1060,26 C1135,3 1255,44 1385,78 C1475,102 1545,118 1600,126 L1600,360 Z"
            fill="#E4D6C1"
            filter="url(#deckle-tear)"
          />
          {/* Main warm ivory foreground */}
          <path
            d="M0,360 L0,342 C135,322 230,290 325,246 C430,196 510,134 600,108 C690,84 772,84 878,82 C952,80 1005,58 1072,38 C1148,14 1265,54 1395,88 C1485,112 1550,126 1600,134 L1600,360 Z"
            fill="#F4EBDD"
          />
        </svg>

        {/* Centered Editorial Name & Intro Lockup */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.4, ease: EDITORIAL_EASE }}
          className="absolute left-[49%] bottom-[5.8%] z-40 w-[44%] -translate-x-1/2 text-center"
        >
          <p className="text-[clamp(9px,0.9vw,13px)] font-medium tracking-[0.34em] text-[#292522]">
            A CREATIVE PORTFOLIO BY
          </p>
          <h1 className="mt-1.5 font-serif italic font-normal text-[clamp(2.35rem,4.9vw,4.6rem)] leading-[0.88] tracking-[0.02em] text-[#641E24]">
            <span className="block">DIVYANSHI</span>
            <span className="mt-0.5 inline-flex items-center justify-center gap-[0.18em]">
              <span>SINGH</span>
              <FourPointStar className="h-[0.44em] w-[0.44em] text-[#641E24]" />
            </span>
          </h1>
          <div
            aria-hidden="true"
            className="mx-auto mt-3 h-[1.5px] w-[clamp(80px,8.8vw,140px)] bg-[#641E24]"
          />
        </motion.div>

        {/* Open Branding Sketchbook + Pen (bottom-right) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.48, ease: EDITORIAL_EASE }}
          className="absolute left-[64.1%] top-[57.5%] z-40 w-[26.2%] animate-subtle-float"
        >
          <img
            src={assetUrl('assets/hero/sketchbook.png')}
            alt="Open sketchbook showing packaging, monogram B, lotus logo, and colour palette sketches"
            referrerPolicy="no-referrer"
            className="h-auto w-full select-none object-contain drop-shadow-[0_14px_24px_rgba(41,37,34,0.22)] transition-transform duration-500 ease-out hover:scale-[1.02]"
          />
        </motion.div>
      </div>

      {/* ================= MOBILE ADAPTED COMPOSITION (< md) ================= */}
      <div className="relative mx-auto max-w-md px-5 pt-20 pb-12 md:hidden">
        {/* Top Mobile Row: Aa + Swatches */}
        <div className="flex items-center justify-between pb-2">
          <div
            aria-hidden="true"
            className="relative flex h-14 w-20 items-center justify-center border border-[#292522]/45 bg-[#F4EBDD]/75"
          >
            <span className="absolute -top-0.5 -left-0.5 h-1 w-1 bg-[#292522]" />
            <span className="absolute -top-0.5 -right-0.5 h-1 w-1 bg-[#292522]" />
            <span className="absolute -bottom-0.5 -left-0.5 h-1 w-1 bg-[#292522]" />
            <span className="absolute -bottom-0.5 -right-0.5 h-1 w-1 bg-[#292522]" />
            <span className="font-serif italic text-3xl leading-none text-[#292522]">
              Aa
            </span>
          </div>

          <div aria-hidden="true" className="flex items-center gap-2">
            <FourPointStar className="mr-1 h-4 w-4 text-[#641E24]" />
            <div className="h-5 w-5 bg-[#641E24]" />
            <div className="h-5 w-5 bg-[#B08B70]" />
            <div className="h-5 w-5 bg-[#292522]" />
          </div>
        </div>

        {/* Central Portrait + Deep Burgundy Circle */}
        <div className="relative mx-auto mt-1 flex w-full max-w-[320px] items-end justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
            aria-hidden="true"
            className="absolute top-6 left-1/2 z-0 aspect-square w-[230px] -translate-x-[46%] rounded-full bg-[#641E24] shadow-[inset_0_0_40px_rgba(25,6,8,0.45)]"
          />

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: EDITORIAL_EASE }}
            className="relative z-10 w-[235px]"
          >
            <img
              src={assetUrl('assets/hero/portrait_hero.png')}
              alt="Black and white portrait of Divyanshi Singh"
              referrerPolicy="no-referrer"
              className="h-auto w-full object-contain [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)]"
            />
          </motion.div>
        </div>

        {/* Mobile Hero Title Lockup */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease: EDITORIAL_EASE }}
          className="relative z-20 -mt-3 border-t border-[#D8C4A7] bg-[#F4EBDD]/95 pt-5 text-center"
        >
          <p className="text-[10px] font-medium tracking-[0.3em] text-[#292522]">
            A CREATIVE PORTFOLIO BY
          </p>
          <h1 className="mt-1.5 font-serif italic font-normal text-[2.75rem] leading-[0.9] tracking-[0.02em] text-[#641E24]">
            <span className="block">DIVYANSHI</span>
            <span className="inline-flex items-center justify-center gap-2">
              <span>SINGH</span>
              <FourPointStar className="h-5 w-5 text-[#641E24]" />
            </span>
          </h1>
          <div
            aria-hidden="true"
            className="mx-auto mt-3 h-[1.5px] w-24 bg-[#641E24]"
          />
        </motion.div>

        {/* Supporting Editorial Artifacts Strip on Mobile */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.3, ease: EDITORIAL_EASE }}
          className="mt-8 grid grid-cols-3 items-center gap-3 pt-2"
        >
          <div className="flex justify-center">
            <img
              src={assetUrl('assets/hero/lucknow_hero.png')}
              alt="Lucknow architectural gateway"
              referrerPolicy="no-referrer"
              className="w-24 object-contain"
            />
          </div>
          <div className="flex justify-center">
            <div className="-rotate-2 bg-[#F4EBDD] p-1 shadow-md border border-[#292522]/12">
              <img
                src={assetUrl('assets/hero/theatre_photo.png')}
                alt="Monochrome theatre auditorium under spotlight"
                referrerPolicy="no-referrer"
                className="w-24 object-cover"
              />
            </div>
          </div>
          <div className="flex justify-center">
            <img
              src={assetUrl('assets/hero/sketchbook.png')}
              alt="Open branding and packaging sketchbook"
              referrerPolicy="no-referrer"
              className="w-28 object-contain drop-shadow-md"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
