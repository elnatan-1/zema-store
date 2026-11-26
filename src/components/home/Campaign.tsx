"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function Campaign() {
  const { language } = useLanguage();
  const isAmharic = language === "am";

  const copy = {
    eyebrow: isAmharic ? "የዜማ ልዩ ስብስብ" : "THE ZEMA SPECIAL EDIT",
    lineOne: isAmharic ? "ልዩ ነገር" : "Something",
    lineTwo: isAmharic ? "ለእርስዎ።" : "special.",
    lineThree: isAmharic ? "ለእርስዎ ብቻ።" : "Just for you.",
    description: isAmharic
      ? "ከአዲሱ ስብስባችን በጥንቃቄ የተመረጡ ልብሶችን ይመልከቱ፤ የራስዎን ልዩ ዘይቤ ያግኙ።"
      : "Discover selected pieces from our latest collection and find something that feels uniquely yours.",
    offerLabel: isAmharic ? "ልዩ ዘመቻ" : "SPECIAL CAMPAIGN",
    offerCaption: isAmharic ? "በተመረጡ ምርቶች ላይ" : "OFF SELECTED ITEMS",
    offerNote: isAmharic
      ? "ለዜማ ማሳያ የተዘጋጀ ምሳሌያዊ ቅናሽ።"
      : "An example promotional offer for the ZEMA demo.",
    button: isAmharic ? "ቅናሹን ይመልከቱ" : "Discover the Offer",
    demo: isAmharic
      ? "ምሳሌያዊ ዘመቻ · የማሳያ ብራንድ"
      : "Illustrative campaign · Demo brand",
    imageEyebrow: "ZEMA / SPECIAL EDITION",
    imageCaption: isAmharic ? "የራስዎን ውበት ይግለጹ።" : "A little more you.",
  };

  return (
    <section className="bg-[#F4F0E7] px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto grid max-w-[1600px] overflow-hidden bg-[#252821] md:grid-cols-[0.94fr_1.06fr]">
        {/* Campaign story */}
        <div className="relative isolate flex flex-col justify-center overflow-hidden px-7 py-14 text-[#F4F0E7] sm:px-10 md:px-14 md:py-20 lg:px-20">
          {/* Quiet editorial geometry; no smoke artwork. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full border border-[#C69A63]/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-[#C69A63]/15"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-px w-2/3 bg-gradient-to-r from-[#078930]/80 via-[#FCDD09]/70 to-[#DA121A]/80"
          />

          <div className="relative z-10">
            <p className="mb-9 flex items-center gap-3 text-[9px] font-medium uppercase tracking-[0.32em] text-[#C69A63] md:mb-10 md:text-[10px]">
              <Sparkles size={14} strokeWidth={1.5} />
              {copy.eyebrow}
            </p>

            <h2 className="max-w-xl font-serif text-[clamp(2.8rem,5.2vw,5.3rem)] leading-[0.98] tracking-[-0.045em]">
              {copy.lineOne}
              <br />
              <span className="relative inline-block italic text-[#C69A63]">
                {copy.lineTwo}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-[#C69A63] transition-transform duration-700 group-hover:scale-x-100"
                />
              </span>
              <br />
              <span className="text-[#F4F0E7]/90">{copy.lineThree}</span>
            </h2>

            <p className="mt-7 max-w-md text-[13px] leading-7 text-white/65 md:mt-8 md:text-sm">
              {copy.description}
            </p>

            <div className="my-9 border-y border-white/15 py-6 md:my-10 md:py-7">
              <div className="flex items-center gap-5 md:gap-7">
                <div className="shrink-0">
                  <p className="mb-2 text-[8px] uppercase tracking-[0.24em] text-white/55 md:text-[9px]">
                    {copy.offerLabel}
                  </p>
                  <p className="font-serif text-5xl leading-none text-[#C69A63] md:text-6xl">
                    20<span className="text-3xl">%</span>
                  </p>
                </div>

                <div className="h-14 w-px bg-white/20 md:h-16" />

                <div className="min-w-0">
                  <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-white md:text-xs">
                    {copy.offerCaption}
                  </p>
                  <p className="mt-2 max-w-[220px] text-[10px] leading-5 text-white/50 md:text-[11px]">
                    {copy.offerNote}
                  </p>
                </div>
              </div>
            </div>

            <Link
              href="/shop?campaign=special"
              className="group inline-flex min-h-[56px] w-fit items-center justify-center gap-6 bg-[#C69A63] px-7 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#20231F] transition-all duration-300 hover:bg-[#F4F0E7] md:min-h-[60px] md:px-8"
            >
              <span>{copy.button}</span>
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>

            <p className="mt-5 text-[8px] uppercase tracking-[0.2em] text-white/35">
              {copy.demo}
            </p>
          </div>
        </div>

        {/* Campaign photograph */}
        <div className="group relative min-h-[430px] overflow-hidden bg-[#D8CFC0] sm:min-h-[540px] md:min-h-[680px]">
          <Image
            src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1800&q=90"
            alt="Fashion campaign editorial"
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, 54vw"
            className="object-cover object-center transition-transform duration-[1400ms] ease-out group-hover:scale-[1.035]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#171914]/65 via-transparent to-[#171914]/10" />
          <div className="pointer-events-none absolute inset-4 border border-white/30 transition-all duration-700 group-hover:inset-6 group-hover:border-white/50 md:inset-6" />

          <div className="absolute bottom-8 left-8 right-8 text-white md:bottom-10 md:left-10 md:right-10">
            <p className="text-[8px] font-semibold uppercase tracking-[0.32em] text-white/75 md:text-[9px]">
              {copy.imageEyebrow}
            </p>
            <p className="mt-3 font-serif text-2xl italic md:text-3xl">
              {copy.imageCaption}
            </p>
          </div>

          <div className="absolute right-8 top-8 flex h-9 w-1 flex-col overflow-hidden md:right-10 md:top-10">
            <span className="h-1/3 bg-[#078930]" />
            <span className="h-1/3 bg-[#FCDD09]" />
            <span className="h-1/3 bg-[#DA121A]" />
          </div>
        </div>
      </div>

      {/* Restrained Ethiopian tricolor finish */}
      <div className="mx-auto flex h-[3px] max-w-[1600px]">
        <span className="w-1/3 bg-[#078930]" />
        <span className="w-1/3 bg-[#FCDD09]" />
        <span className="w-1/3 bg-[#DA121A]" />
      </div>
    </section>
  );
}
