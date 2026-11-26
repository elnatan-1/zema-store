"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

const phrases = {
  en: [
    "Style with meaning.",
    "Made to express.",
    "Discover your style.",
    "Beyond ordinary.",
  ],
  am: [
    "ትርጉም ያለው ዘይቤ።",
    "ራስን ለመግለጽ።",
    "የራስዎን ዘይቤ ያግኙ።",
    "ከተለመደው በላይ።",
  ],
};

function Typewriter({ language }: { language: "en" | "am" }) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const currentPhrases = phrases[language];

  useEffect(() => {
    setPhraseIndex(0);
    setDisplayedText("");
    setIsDeleting(false);
  }, [language]);

  useEffect(() => {
    const currentPhrase = currentPhrases[phraseIndex];
    let delay = isDeleting ? 45 : 90;

    if (!isDeleting && displayedText === currentPhrase) delay = 1700;

    if (isDeleting && displayedText === "") {
      setIsDeleting(false);
      setPhraseIndex((previous) => (previous + 1) % currentPhrases.length);
      return;
    }

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayedText === currentPhrase) {
          setIsDeleting(true);
        } else {
          setDisplayedText(currentPhrase.slice(0, displayedText.length + 1));
        }
      } else {
        setDisplayedText(currentPhrase.slice(0, displayedText.length - 1));
      }
    }, delay);

    return () => clearTimeout(timeout);
  }, [currentPhrases, displayedText, isDeleting, phraseIndex]);

  return (
    <div className="mt-5 min-h-[58px]">
      <p className="mb-1.5 text-[9px] font-semibold uppercase tracking-[3px] text-[#77756E]">
        ZEMA ዜማ
      </p>
      <p
        className="font-serif text-xl italic text-[#A47B50] sm:text-2xl md:text-3xl"
        aria-live="polite"
      >
        {displayedText}
        <span className="ml-1 inline-block h-6 w-px translate-y-1 animate-pulse bg-[#A47B50]" />
      </p>
    </div>
  );
}

function TextileMark() {
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" className="h-full w-full">
      <path d="M50 4 96 50 50 96 4 50 50 4Z" stroke="currentColor" strokeWidth="2" />
      <path d="m50 20 30 30-30 30-30-30 30-30Z" stroke="currentColor" strokeWidth="2" />
      <path d="M50 4v92M4 50h92M20 20l60 60M80 20 20 80" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function AnimatedZemaMark() {
  return (
    <div
      aria-label="ZEMA"
      role="img"
      className="pointer-events-none absolute -right-1 top-0 z-0 h-20 w-32 opacity-35 sm:h-24 sm:w-36 md:-right-1 md:top-[-30px] md:h-28 md:w-44 lg:h-32 lg:w-48"
    >
      <svg
        viewBox="0 0 360 125"
        fill="none"
        className="h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="zema-gold-glint" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F4D99A" />
            <stop offset="0.5" stopColor="#A47B50" />
            <stop offset="1" stopColor="#F4D99A" />
          </linearGradient>
        </defs>
        <style>{`
          @keyframes zema-mark-draw {
            0% { stroke-dashoffset: 360; fill-opacity: 0; opacity: 0.35; }
            68% { stroke-dashoffset: 0; fill-opacity: 0; opacity: 1; }
            100% { stroke-dashoffset: 0; fill-opacity: 1; opacity: 1; }
          }
          @keyframes zema-mark-glint {
            0%, 72% { opacity: 0; transform: translateX(-14px); }
            82% { opacity: .9; }
            100% { opacity: 0; transform: translateX(14px); }
          }
          .zema-mark-letter {
            font-family: Georgia, 'Times New Roman', serif;
            font-size: 94px;
            font-style: italic;
            font-weight: 600;
            stroke: currentColor;
            stroke-width: 0.9;
            stroke-linejoin: round;
            stroke-dasharray: 360;
            stroke-dashoffset: 360;
            fill: currentColor;
            fill-opacity: 0;
            animation: zema-mark-draw 720ms cubic-bezier(.2,.7,.2,1) forwards;
          }
          .zema-mark-z { animation-delay: 0ms; }
          .zema-mark-e { animation-delay: 520ms; }
          .zema-mark-m { animation-delay: 1040ms; }
          .zema-mark-a { animation-delay: 1560ms; }
          @media (prefers-reduced-motion: reduce) {
            .zema-mark-letter { animation: none; stroke-dashoffset: 0; fill-opacity: 1; opacity: 1; }
          }
        `}</style>

        <text x="5" y="94" className="zema-mark-letter zema-mark-z" style={{ color: "#078930" }}>Z</text>
        <text x="83" y="94" className="zema-mark-letter zema-mark-e" style={{ color: "#DA121A" }}>E</text>
        <text x="151" y="94" className="zema-mark-letter zema-mark-m" style={{ color: "#D6A900" }}>M</text>
        <text x="260" y="94" className="zema-mark-letter zema-mark-a" style={{ color: "#2878B8" }}>A</text>

        <path
          d="M14 111 C92 120 230 120 335 108"
          stroke="url(#zema-gold-glint)"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.42"
        />
        <path
          d="M14 111 C92 120 230 120 335 108"
          stroke="#F4D99A"
          strokeWidth="1.8"
          strokeLinecap="round"
          className="origin-center"
          style={{ animation: "zema-mark-glint 3.2s ease-in-out 2.1s infinite" }}
        />
      </svg>
    </div>
  );
}

export default function Hero() {
  const { language } = useLanguage();
  const isAmharic = language === "am";

  const copy = {
    eyebrow: isAmharic ? "ልዩ የአገላለጽ መንገድ" : "A different kind of expression",
    headlineFirst: isAmharic ? "ከተለመደው" : "Beyond",
    headlineSecond: isAmharic ? "በላይ።" : "ordinary.",
    description: isAmharic
      ? "የዘመናዊ ፋሽን አዲስ እይታ። ከማንነታችን ተነስቶ፣ በፈጠራ የተቀረጸ እና ለዕለት ተዕለት ኑሮአችን የተዘጋጀ።"
      : "A new perspective on contemporary fashion. Inspired by identity, shaped by creativity, and made for the way we live.",
    explore: isAmharic ? "ምርቶቹን ይመልከቱ" : "Explore Collection",
    story: isAmharic ? "ስለ እኛ" : "Our Story",
    identity: isAmharic ? "ማንነት" : "Identity",
    creativity: isAmharic ? "ፈጠራ" : "Creativity",
    expression: isAmharic ? "አገላለጽ" : "Expression",
    campaign: isAmharic ? "ዘመቻ 001" : "Campaign 001",
    campaignTitle: isAmharic ? "አዲስ ጅማሬ።" : "A new beginning.",
    verticalCaption: isAmharic
      ? "ዘመናዊ የኢትዮጵያ ፈጠራ"
      : "Contemporary Ethiopian Creativity",
    bottomLeft: isAmharic ? "በዓላማ የተነደፈ።" : "Designed with intention.",
    bottomRight: isAmharic ? "ለሁሉም የተዘጋጀ።" : "Made for everyone.",
    independent: isAmharic
      ? "ገለልተኛ ፋሽን · አዲስ አበባ"
      : "Independent Fashion · Addis Ababa",
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#F1E8D9]">
      {/* Soft editorial light and fine framing details. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_52%_42%,rgba(255,250,240,0.34),transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-36 h-80 w-80 rounded-full border border-[#DED8CC]/70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[4%] top-[12%] hidden h-14 w-14 text-[#C69A63]/35 md:block"
      >
        <TextileMark />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[13%] left-[3%] hidden h-12 w-12 text-[#C69A63]/30 md:block"
      >
        <TextileMark />
      </div>

      {/* Individual transparent fashion PNGs placed around the editorial composition. */}
      <div aria-hidden="true" className="pointer-events-none absolute left-[-0.8%] top-[27%] z-0 hidden h-[220px] w-[118px] opacity-40 lg:block">
        <Image
          src="/images/zema/zema-dress.png"
          alt=""
          width={501}
          height={1002}
          className="h-full w-full object-contain"
        />
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute right-[2.5%] top-[10%] z-0 hidden h-[90px] w-[170px] opacity-45 lg:block">
        <Image
          src="/images/zema/zema-sunglasses.png"
          alt=""
          width={618}
          height={323}
          className="h-full w-full object-contain"
        />
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute left-[34%] bottom-[11%] z-0 hidden h-[125px] w-[145px] opacity-45 lg:block">
        <Image
          src="/images/zema/zema-handbag.png"
          alt=""
          width={650}
          height={574}
          className="h-full w-full object-contain"
        />
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute right-[1%] bottom-[7%] z-0 hidden h-[105px] w-[150px] opacity-45 xl:block">
        <Image
          src="/images/zema/zema-heels.png"
          alt=""
          width={541}
          height={383}
          className="h-full w-full object-contain"
        />
      </div>


      <div className="relative z-10 mx-auto max-w-[1780px] px-5 pb-7 pt-8 sm:px-8 md:px-12 md:pb-9 md:pt-10 xl:px-16">
        {/* Campaign information */}
        <div className="mb-8 flex items-center justify-between md:mb-10">
          <p className="text-[8px] font-medium uppercase tracking-[3px] text-[#77756E] sm:text-[9px]">
            {copy.independent}
          </p>
          <p className="text-[8px] uppercase tracking-[3px] text-[#77756E] sm:text-[9px]">
            Est. 2026
          </p>
        </div>

        {/* Main editorial composition */}
        <div className="grid items-center gap-9 md:grid-cols-[0.88fr_1.12fr] md:gap-8 xl:gap-12">
          <div className="relative isolate py-3 md:py-8 lg:py-10">
            {/* Animated ZEMA wordmark replaces the former colour brush strokes. */}
            <AnimatedZemaMark />

            <div className="relative z-10">
              <div className="mb-6 flex items-center gap-3 md:mb-7">
                <span className="h-px w-10 bg-[#A47B50]" />
                <p className="text-[9px] font-medium uppercase tracking-[2.5px] text-[#A47B50] sm:text-[10px] sm:tracking-[3px]">
                  {copy.eyebrow}
                </p>
              </div>

              <h1
                className={`font-serif font-normal leading-[0.91] text-[#20231F] ${
                  isAmharic
                    ? "text-[46px] tracking-normal sm:text-6xl md:text-[68px] lg:text-[82px]"
                    : "text-[58px] tracking-[-2.8px] sm:text-7xl md:text-[76px] lg:text-[96px] xl:text-[108px]"
                }`}
              >
                {copy.headlineFirst}
                <br />
                <span className="italic text-[#A47B50]">{copy.headlineSecond}</span>
              </h1>

              <Typewriter language={language} />

              <p className="mt-5 max-w-[440px] text-[13px] leading-6 text-[#68665F] sm:text-sm sm:leading-7 md:mt-6">
                {copy.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 md:mt-8">
                <Link
                  href="/shop"
                  className="group inline-flex min-h-[52px] min-w-[220px] items-center justify-between gap-7 bg-[#20231F] px-6 py-3.5 text-white shadow-[0_8px_22px_rgba(32,35,31,0.10)] transition-colors duration-300 hover:bg-[#A47B50] sm:min-w-[235px]"
                >
                  <span className="text-[9px] font-semibold uppercase tracking-[1.8px] text-white sm:text-[10px]">
                    {copy.explore}
                  </span>
                  <ArrowRight size={18} className="shrink-0 text-white transition-transform duration-300 group-hover:translate-x-2" />
                </Link>


              </div>

              <div className="mt-10 hidden items-center gap-6 border-t border-[#DED8CC] pt-5 md:flex lg:mt-12 lg:gap-8">
                {[
                  { number: "01", label: copy.identity },
                  { number: "02", label: copy.creativity },
                  { number: "03", label: copy.expression },
                ].map((item, index) => (
                  <div key={item.number} className="flex items-center gap-6 lg:gap-8">
                    {index > 0 && <span className="h-8 w-px bg-[#DED8CC]" />}
                    <div>
                      <p className="font-serif text-xl text-[#20231F]">{item.number}</p>
                      <p className="mt-1 text-[8px] uppercase tracking-[2px] text-[#77756E]">{item.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Campaign photograph: same source and campaign identity, with a more editorial crop. */}
          <div className="relative md:pr-3">
            <div className="relative h-[390px] overflow-hidden bg-[#D9CFC0] sm:h-[480px] md:h-[500px] lg:h-[540px] xl:h-[570px]">
              <Image
                src="/images/zema-ethiopian-fashion-hero-new.jpg"
                alt="Model wearing a white Ethiopian traditional dress with gold embroidery"
                fill
                priority
                unoptimized
                sizes="(max-width: 768px) 100vw, 58vw"
                className="object-cover object-top transition-transform duration-1000 hover:scale-[1.015]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/[0.04]" />

              <div className="absolute bottom-6 left-6 text-white sm:bottom-7 sm:left-7">
                <p className="text-[8px] uppercase tracking-[3px] sm:text-[9px]">
                  ZEMA / {copy.campaign}
                </p>
                <p className="mt-2 font-serif text-xl italic sm:text-2xl">{copy.campaignTitle}</p>
              </div>

              <div className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/70 bg-black/10 text-[9px] text-white backdrop-blur-[2px] sm:h-14 sm:w-14 sm:text-[10px]">
                01 / 03
              </div>

              <div className="absolute bottom-0 left-0 flex h-1 w-full">
                <div className="h-full w-1/3 bg-[#078930]" />
                <div className="h-full w-1/3 bg-[#FCDD09]" />
                <div className="h-full w-1/3 bg-[#DA121A]" />
              </div>
            </div>

            <div className="absolute -right-5 top-0 hidden h-full items-center md:flex">
              <p className="text-[8px] uppercase tracking-[3px] text-[#77756E] [writing-mode:vertical-rl]">
                {copy.verticalCaption}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-9 flex items-center justify-between border-t border-[#DED8CC] pt-5 md:mt-10 md:pt-6">
          <p className="text-[8px] uppercase tracking-[1.8px] text-[#77756E] sm:text-[9px] sm:tracking-[2px]">
            {copy.bottomLeft}
          </p>
          <p className="text-[8px] uppercase tracking-[1.8px] text-[#77756E] sm:text-[9px] sm:tracking-[2px]">
            {copy.bottomRight}
          </p>
        </div>
      </div>
    </section>
  );
}
