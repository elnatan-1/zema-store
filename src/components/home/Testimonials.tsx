"use client";

import { Star, Quote } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

const testimonials = [
  {
    quote: {
      en: "I love how easy it is to explore the collection. The presentation makes finding a style feel effortless.",
      am: "ስብስቡን ማሰስ በጣም ቀላል ነው። የቀረበበት መንገድ የራስዎን ዘይቤ ማግኘትን ቀላል ያደርገዋል።",
    },
    name: {
      en: "Sample Customer 01",
      am: "ምሳሌ ደንበኛ 01",
    },
    detail: {
      en: "Illustrative review",
      am: "ምሳሌያዊ አስተያየት",
    },
  },
  {
    quote: {
      en: "The attention to detail makes the whole shopping experience feel thoughtful and special.",
      am: "ለዝርዝሮች የተሰጠው ትኩረት የግዢ ልምዱን ልዩ እና የተለየ ያደርገዋል።",
    },
    name: {
      en: "Sample Customer 02",
      am: "ምሳሌ ደንበኛ 02",
    },
    detail: {
      en: "Illustrative review",
      am: "ምሳሌያዊ አስተያየት",
    },
  },
  {
    quote: {
      en: "A beautiful collection and a clean shopping experience. Everything feels carefully presented.",
      am: "ውብ ስብስብ እና ቀላል የግዢ ልምድ። ሁሉም ነገር በጥንቃቄ የቀረበ ይመስላል።",
    },
    name: {
      en: "Sample Customer 03",
      am: "ምሳሌ ደንበኛ 03",
    },
    detail: {
      en: "Illustrative review",
      am: "ምሳሌያዊ አስተያየት",
    },
  },
];

export default function Testimonials() {
  const { language } = useLanguage();
  const isAmharic = language === "am";

  const copy = {
    eyebrow: isAmharic ? "ቃላት እና ስሜቶች" : "Words & Impressions",
    headingFirst: isAmharic ? "የዘይቤዎ" : "The feeling of",
    headingSecond: isAmharic ? "ውበት።" : "finding your style.",
    description: isAmharic
      ? "እያንዳንዱ ዝርዝር ወሳኝ ነው። የደንበኞች አስተያየቶች በመደብርዎ ላይ እምነትን እና ልዩ ስሜትን እንዴት እንደሚጨምሩ ይመልከቱ።"
      : "Every detail matters. Customer stories can bring confidence and personality to an online store.",
    demoLabel: isAmharic
      ? "ምሳሌያዊ አስተያየቶች · የማሳያ ይዘት ብቻ"
      : "Example reviews · Demo content only",
    bottom: isAmharic
      ? "ለእውነተኛ የደንበኞች አስተያየት የተዘጋጀ"
      : "Designed for real customer feedback",
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#272A25] px-5 py-24 text-[#F4F0E7] md:px-10 md:py-32">
      {/* Subtle charcoal-to-black depth; no smoke artwork. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[#30332D] via-[#272A25] to-[#20231F]"
      />

      {/* Quiet editorial line details. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 top-16 z-0 h-[520px] w-[520px] rounded-full border border-[#C69A63]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-28 z-0 h-[360px] w-[360px] rounded-full border border-[#C69A63]/[0.07]"
      />

      <div className="relative z-10 mx-auto max-w-[1400px]">
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#C69A63]">
              {copy.eyebrow}
            </p>

            <h2 className="font-serif text-4xl leading-tight md:text-6xl">
              {copy.headingFirst}
              <br />
              <span className="italic text-[#C69A63]">
                {copy.headingSecond}
              </span>
            </h2>
          </div>

          <div className="max-w-sm">
            <p className="text-sm leading-7 text-white/65">
              {copy.description}
            </p>
            <p className="mt-4 text-[9px] uppercase tracking-[0.2em] text-[#C69A63]">
              {copy.demoLabel}
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((review, index) => (
            <article
              key={review.name.en}
              className={`group flex min-h-[330px] flex-col border p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#C69A63]/60 hover:bg-[#F4F0E7]/[0.07] md:p-10 ${
                index === 1
                  ? "border-[#C69A63]/55 bg-[#F4F0E7]/[0.065]"
                  : "border-white/15 bg-[#F4F0E7]/[0.035]"
              }`}
            >
              <div className="flex items-center justify-between">
                <div
                  className="flex gap-1 text-[#C69A63]"
                  aria-label="5 out of 5 sample rating"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={13}
                      fill="currentColor"
                      strokeWidth={1}
                    />
                  ))}
                </div>

                <Quote
                  size={28}
                  strokeWidth={1}
                  className="text-[#C69A63]/60 transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              <p className="mt-10 flex-1 font-serif text-xl leading-relaxed text-[#F4F0E7] md:text-2xl">
                “{review.quote[language]}”
              </p>

              <div className="mt-10 border-t border-white/15 pt-6">
                <p className="text-sm font-medium">
                  {review.name[language]}
                </p>
                <p className="mt-2 text-[9px] uppercase tracking-[0.2em] text-white/45">
                  {review.detail[language]}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-between border-t border-white/15 pt-6">
          <p className="text-[9px] uppercase tracking-[0.2em] text-white/45">
            {copy.bottom}
          </p>
          <span className="font-serif text-sm italic text-[#C69A63]">
            ZEMA ዜማ
          </span>
        </div>
      </div>
    </section>
  );
}
