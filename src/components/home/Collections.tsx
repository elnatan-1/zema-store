"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";

const collections = [
  {
    number: "01",
    title: {
      en: "Women's Edit",
      am: "የሴቶች ስብስብ",
    },
    description: {
      en: "Express yourself without limits.",
      am: "ራስዎን ያለ ገደብ ይግለጹ።",
    },
    // Restored to the original working Unsplash image ID from your source.
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=90",
    alt: {
      en: "Women's contemporary fashion collection",
      am: "የሴቶች ዘመናዊ የፋሽን ስብስብ",
    },
    href: "/shop?category=women",
  },
  {
    number: "02",
    title: {
      en: "Men's Edit",
      am: "የወንዶች ስብስብ",
    },
    description: {
      en: "Confidence in every detail.",
      am: "በእያንዳንዱ ዝርዝር ውስጥ በራስ መተማመን።",
    },
    image:
      "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=1600&q=90",
    alt: {
      en: "Men's contemporary fashion collection",
      am: "የወንዶች ዘመናዊ የፋሽን ስብስብ",
    },
    href: "/shop?category=men",
  },
  {
    number: "03",
    title: {
      en: "Accessories",
      am: "መለዋወጫዎች",
    },
    description: {
      en: "The details make the difference.",
      am: "ልዩነቱን የሚፈጥሩት ዝርዝሮች ናቸው።",
    },
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=90",
    alt: {
      en: "Fashion accessories collection",
      am: "የፋሽን መለዋወጫዎች ስብስብ",
    },
    href: "/shop?category=accessories",
  },
];

const headlineWords = [
  { text: "Find", className: "text-[#078930]" },
  { text: "your", className: "text-[#D6A900]" },
  { text: "style", className: "text-[#DA121A] italic" },
  { text: "in", className: "text-[#A47B50]" },
  { text: "ZEMA.", className: "italic" },
];

export default function Collections() {
  const { language } = useLanguage();
  const isAmharic = language === "am";
  const [typedCharacters, setTypedCharacters] = useState(0);

  const fullHeadline = headlineWords.map((word) => word.text).join(" ");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTypedCharacters(fullHeadline.length);
      return;
    }

    let count = 0;
    let typingTimer: number | undefined;
    let pauseTimer: number | undefined;
    let blankTimer: number | undefined;

    const typeNextCharacter = () => {
      count += 1;
      setTypedCharacters(count);

      if (count < fullHeadline.length) {
        typingTimer = window.setTimeout(typeNextCharacter, 82);
        return;
      }

      // Hold the complete phrase, then clear it in one instant.
      pauseTimer = window.setTimeout(() => {
        count = 0;
        setTypedCharacters(0);

        // Leave the line completely blank before starting again.
        blankTimer = window.setTimeout(() => {
          typeNextCharacter();
        }, 750);
      }, 3100);
    };

    typingTimer = window.setTimeout(typeNextCharacter, 450);

    return () => {
      if (typingTimer !== undefined) window.clearTimeout(typingTimer);
      if (pauseTimer !== undefined) window.clearTimeout(pauseTimer);
      if (blankTimer !== undefined) window.clearTimeout(blankTimer);
    };
  }, [fullHeadline]);

  const copy = {
    eyebrow: isAmharic ? "የዜማ ስብስቦች" : "The ZEMA Collections",
    subline: isAmharic
      ? "የራስዎን ዘይቤ በራስዎ መንገድ ይግለጹ።"
      : "A wardrobe, your own language.",
    sectionDescription: isAmharic
      ? "በግለሰባዊነት፣ በፈጠራ እና በዘመናዊ አገላለጽ ላይ የተመሠረቱ ስብስቦችን ይመልከቱ።"
      : "Explore considered collections shaped by individuality, creativity and contemporary expression.",
    collectionLabel: isAmharic ? "የዜማ ስብስብ" : "ZEMA COLLECTION",
    explore: isAmharic ? "ስብስቡን ይመልከቱ" : "Explore Collection",
    bottomMessage: isAmharic
      ? "ዘይቤ ድንበር የለውም።"
      : "Style has no boundaries.",
    footer: isAmharic
      ? "ዜማ · ዘመናዊ የኢትዮጵያ ፋሽን"
      : "ZEMA ዜማ · Contemporary Ethiopian Fashion",
  };

  let remaining = typedCharacters;
  const visibleHeadline = headlineWords.map((word, index) => {
    const visibleCount = Math.max(0, Math.min(word.text.length, remaining));
    remaining -= word.text.length + (index < headlineWords.length - 1 ? 1 : 0);
    return { ...word, visibleText: word.text.slice(0, visibleCount) };
  });

  // Identify the word currently being typed so the cursor never references
  // an undefined variable during rendering.
  const caretPartIndex = visibleHeadline.findIndex(
    (word) =>
      word.visibleText.length > 0 &&
      word.visibleText.length < word.text.length,
  );
  const lastVisiblePartIndex = visibleHeadline.reduce(
    (last, word, index) => (word.visibleText.length > 0 ? index : last),
    -1,
  );
  const activeCaretIndex =
    caretPartIndex >= 0 ? caretPartIndex : lastVisiblePartIndex;

  return (
    <section className="relative isolate overflow-hidden bg-[#F4F0E7] py-24 md:py-32">
      {/* Quiet paper detail only. The smoke artwork has been removed. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-44 z-0 h-[430px] w-[430px] rounded-full border border-[#DED8CC]/60"
      />

      <div className="relative z-10 mx-auto max-w-[1600px] px-5 md:px-12">
        <div className="mb-12 flex flex-col justify-between gap-8 md:mb-16 md:flex-row md:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-9 bg-[#A47B50]" />
              <p className="text-[9px] font-medium uppercase tracking-[3px] text-[#A47B50]">
                {copy.eyebrow}
              </p>
            </div>

            {isAmharic ? (
              <h2 className="font-serif text-4xl leading-tight tracking-normal text-[#20231F] sm:text-5xl md:text-6xl">
                የራስዎን{" "}
                <span className="italic text-[#A47B50]">ዘይቤ በዜማ።</span>
              </h2>
            ) : (
              <h2
                aria-label={fullHeadline}
                className="relative flex min-h-[1.18em] w-full items-baseline whitespace-nowrap font-serif text-[clamp(1.65rem,5.1vw,4.65rem)] leading-[1.08] tracking-[-0.055em]"
              >
                {visibleHeadline.map((word, index) => (
                  <span
                    key={word.text}
                    className={`${word.className} inline-block`}
                  >
                    {word.text === "ZEMA." ? (
                      <svg
                        aria-label={word.visibleText}
                        role="img"
                        viewBox="0 0 330 100"
                        className="inline-block h-[1.02em] w-[3.9em] translate-y-[0.08em] overflow-visible"
                        preserveAspectRatio="xMinYMid meet"
                      >
                        <style>{`
                          @keyframes zema-serif-draw {
                            0% {
                              stroke-dashoffset: 260;
                              fill-opacity: 0;
                            }
                            72% {
                              stroke-dashoffset: 0;
                              fill-opacity: 0;
                            }
                            100% {
                              stroke-dashoffset: 0;
                              fill-opacity: 1;
                            }
                          }
                          .zema-serif-letter {
                            fill: currentColor;
                            fill-opacity: 0;
                            stroke: currentColor;
                            stroke-width: 1.25;
                            stroke-linejoin: round;
                            stroke-dasharray: 260;
                            stroke-dashoffset: 260;
                            animation: zema-serif-draw 420ms ease-in-out forwards;
                          }
                          @media (prefers-reduced-motion: reduce) {
                            .zema-serif-letter {
                              animation: none;
                              stroke-dashoffset: 0;
                              fill-opacity: 1;
                            }
                          }
                        `}</style>
                        {word.visibleText.includes("Z") && (
                          <text
                            x="2"
                            y="78"
                            fontFamily="Georgia, 'Times New Roman', serif"
                            fontStyle="italic"
                            fontSize="88"
                            className="zema-serif-letter text-[#078930]"
                            style={{ animationDelay: "0ms" }}
                          >
                            Z
                          </text>
                        )}
                        {word.visibleText.includes("E") && (
                          <text
                            x="67"
                            y="78"
                            fontFamily="Georgia, 'Times New Roman', serif"
                            fontStyle="italic"
                            fontSize="88"
                            className="zema-serif-letter text-[#D6A900]"
                            style={{ animationDelay: "0ms" }}
                          >
                            E
                          </text>
                        )}
                        {word.visibleText.includes("M") && (
                          <text
                            x="127"
                            y="78"
                            fontFamily="Georgia, 'Times New Roman', serif"
                            fontStyle="italic"
                            fontSize="88"
                            className="zema-serif-letter text-[#DA121A]"
                            style={{ animationDelay: "0ms" }}
                          >
                            M
                          </text>
                        )}
                        {word.visibleText.includes("A") && (
                          <text
                            x="213"
                            y="78"
                            fontFamily="Georgia, 'Times New Roman', serif"
                            fontStyle="italic"
                            fontSize="88"
                            className="zema-serif-letter text-[#A47B50]"
                            style={{ animationDelay: "0ms" }}
                          >
                            A
                          </text>
                        )}
                        {word.visibleText.includes(".") && (
                          <circle
                            cx="294"
                            cy="73"
                            r="5"
                            className="fill-[#20231F]"
                            style={{ opacity: 1 }}
                          />
                        )}
                      </svg>
                    ) : (
                      word.visibleText
                    )}
                    {index < visibleHeadline.length - 1 && (
                      <span className="inline-block w-[0.24em]">&nbsp;</span>
                    )}
                  </span>
                ))}
                {typedCharacters > 0 && typedCharacters < fullHeadline.length && (
                  <span
                    aria-hidden="true"
                    className="ml-[0.04em] inline-block h-[0.78em] w-[2px] shrink-0 translate-y-[0.06em] animate-pulse bg-[#A47B50]"
                  />
                )}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-3 left-0 h-[3px] w-full origin-left scale-x-100 bg-gradient-to-r from-[#078930] via-[#FCDD09] to-[#DA121A]"
                />
              </h2>
            )}

            <p className="mt-6 font-serif text-xl italic text-[#A47B50]">
              {copy.subline}
            </p>
            <div className="mt-4 flex items-center gap-2" aria-hidden="true">
              <span className="h-[3px] w-8 rounded-full bg-[#078930]" />
              <span className="h-[3px] w-8 rounded-full bg-[#FCDD09]" />
              <span className="h-[3px] w-8 rounded-full bg-[#DA121A]" />
              <span className="ml-1 text-[8px] uppercase tracking-[3px] text-[#A47B50]">
                MADE IN THE SPIRIT OF ETHIOPIA
              </span>
            </div>
          </div>

          <p className="max-w-xs text-sm leading-7 text-[#77756E]">
            {copy.sectionDescription}
          </p>
        </div>

        <div className="grid items-start gap-5 md:grid-cols-3 md:gap-6">
          {collections.map((collection, index) => (
            <Link
              key={collection.number}
              href={collection.href}
              className={`group relative block self-start overflow-hidden bg-[#DED8CC] ${
                index === 0 ? "md:mt-0" : "md:mt-12"
              }`}
            >
              <div
                className={`relative h-[470px] w-full overflow-hidden sm:h-[550px] ${
                  index === 0 ? "md:h-[640px]" : "md:h-[592px]"
                }`}
              >
                <Image
                  src={collection.image}
                  alt={collection.alt[language]}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/10 transition-all duration-500 group-hover:from-black/85" />
                <div className="pointer-events-none absolute inset-3 border border-white/35 transition-all duration-500 group-hover:inset-4 group-hover:border-white/55" />

                <div className="absolute left-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/60 text-[10px] text-white backdrop-blur-sm">
                  {collection.number}
                </div>

                <div className="absolute right-6 top-6 flex h-9 w-1 flex-col overflow-hidden">
                  <span className="h-1/3 bg-[#078930]" />
                  <span className="h-1/3 bg-[#FCDD09]" />
                  <span className="h-1/3 bg-[#DA121A]" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-7 text-white md:p-8">
                  <p className="mb-3 text-[9px] uppercase tracking-[3px] text-white/70">
                    {copy.collectionLabel}
                  </p>

                  <h3 className="font-serif text-4xl leading-tight sm:text-5xl">
                    {collection.title[language]}
                  </h3>

                  {language === "en" && (
                    <p className="mt-2 text-lg text-white/80">
                      {collection.title.am}
                    </p>
                  )}

                  <p className="mt-4 text-xs text-white/75">
                    {collection.description[language]}
                  </p>

                  <div className="mt-7 flex items-center justify-between border-t border-white/40 pt-5">
                    <span className="text-[9px] font-medium uppercase tracking-[2px]">
                      {copy.explore}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/60 transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-[#20231F]">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center gap-3 border-t border-[#DED8CC]/80 pt-10 text-center">
          <p className="font-serif text-2xl italic text-[#A47B50]">
            {copy.bottomMessage}
          </p>
          <p className="text-[9px] uppercase tracking-[3px] text-[#77756E]">
            {copy.footer}
          </p>
        </div>
      </div>


    </section>
  );
}
