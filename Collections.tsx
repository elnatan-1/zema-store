"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
    image: "/images/collections/collections-women.jpg",
    alt: {
      en: "Woman wearing an Ethiopian white dress with gold embroidery",
      am: "በወርቅ ጥልፍ ያጌጠ ነጭ የኢትዮጵያ ቀሚስ የለበሰች ሴት",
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
    image: "/images/collections/collections-men.jpg",
    alt: {
      en: "Ethiopian man wearing a traditional white outfit with colorful woven trim",
      am: "ባለቀለም የሽመና ጌጥ ያለው ነጭ ባህላዊ ልብስ የለበሰ ኢትዮጵያዊ ወንድ",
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
    image: "/images/collections/collections-accessories.jpg",
    alt: {
      en: "Ethiopian woven basket, embroidered leather bag and traditional accessories",
      am: "የኢትዮጵያ የተሸመነ ቅርጫት፣ የቆዳ ቦርሳ እና ባህላዊ መለዋወጫዎች",
    },
    href: "/shop?category=accessories",
  },
];

export default function Collections() {
  const { language } = useLanguage();
  const isAmharic = language === "am";

  const copy = {
    eyebrow: isAmharic ? "የዜማ ስብስቦች" : "The ZEMA Collections",
    headingFirst: isAmharic ? "የራስዎን" : "Find your",
    headingSecond: isAmharic ? "ዘይቤ።" : "style.",
    subline: isAmharic
      ? "የራስዎን ዘይቤ በራስዎ መንገድ።"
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

  return (
    <section className="relative isolate overflow-hidden bg-[#F4F0E7] py-20 md:py-28">
      <div className="relative z-10 mx-auto max-w-[1600px] px-5 md:px-12">
        <div className="mb-12 flex flex-col justify-between gap-8 md:mb-16 md:flex-row md:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-9 bg-[#A47B50]" />
              <p className="text-[9px] font-medium uppercase tracking-[3px] text-[#A47B50]">
                {copy.eyebrow}
              </p>
            </div>

            <h2
              className={`font-serif leading-tight text-[#20231F] ${
                isAmharic
                  ? "text-4xl tracking-normal sm:text-5xl md:text-6xl"
                  : "text-5xl tracking-[-2px] sm:text-6xl md:text-7xl"
              }`}
            >
              {copy.headingFirst}
              <span className="ml-3 italic text-[#A47B50]">
                {copy.headingSecond}
              </span>
            </h2>

            <p className="mt-4 font-serif text-xl italic text-[#A47B50]">
              {copy.subline}
            </p>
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
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent transition-all duration-500 group-hover:from-black/90" />

                <div className="pointer-events-none absolute inset-3 border border-white/45 transition-all duration-500 group-hover:inset-4 group-hover:border-white/70" />

                <div className="absolute left-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/70 text-[10px] text-white">
                  {collection.number}
                </div>

                <div className="absolute right-6 top-6 flex h-9 w-1 flex-col">
                  <span className="h-1/3 bg-[#078930]" />
                  <span className="h-1/3 bg-[#FCDD09]" />
                  <span className="h-1/3 bg-[#DA121A]" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-7 text-white md:p-8">
                  <p className="mb-3 text-[9px] uppercase tracking-[3px] text-white/80">
                    {copy.collectionLabel}
                  </p>

                  <h3 className="font-serif text-4xl leading-tight sm:text-5xl">
                    {collection.title[language]}
                  </h3>

                  {language === "en" && (
                    <p className="mt-2 text-lg text-white/85">
                      {collection.title.am}
                    </p>
                  )}

                  <p className="mt-4 text-xs text-white/85">
                    {collection.description[language]}
                  </p>

                  <div className="mt-7 flex items-center justify-between border-t border-white/45 pt-5">
                    <span className="text-[9px] font-medium uppercase tracking-[2px]">
                      {copy.explore}
                    </span>

                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/70 transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-[#20231F]">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center gap-3 border-t border-[#DED8CC] pt-10 text-center">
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
