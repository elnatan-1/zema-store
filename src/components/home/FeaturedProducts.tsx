"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

const products = [
  {
    id: "01",
    name: "The Modern Essential",
    amharic: "ዘመናዊ የሴቶች ልብስ",
    category: { en: "WOMEN'S WEAR", am: "የሴቶች ልብስ" },
    price: "2,850",
    label: { en: "NEW ARRIVAL", am: "አዲስ መጤ" },
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1600&q=90",
    alt: {
      en: "Contemporary women's fashion",
      am: "ዘመናዊ የሴቶች ፋሽን",
    },
  },
  {
    id: "02",
    name: "Everyday Elegance",
    amharic: "የዕለት ተዕለት ውበት",
    category: { en: "MEN'S WEAR", am: "የወንዶች ልብስ" },
    price: "3,200",
    label: { en: "POPULAR", am: "ተወዳጅ" },
    image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=1600&q=90",
    alt: {
      en: "Modern men's fashion",
      am: "ዘመናዊ የወንዶች ፋሽን",
    },
  },
  {
    id: "03",
    name: "The Signature Bag",
    amharic: "ልዩ የእጅ ቦርሳ",
    category: { en: "ACCESSORIES", am: "መለዋወጫዎች" },
    price: "4,500",
    label: { en: "EDITOR'S PICK", am: "የአርታኢ ምርጫ" },
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1600&q=90",
    alt: {
      en: "Elegant leather handbag",
      am: "ውብ የቆዳ ቦርሳ",
    },
  },
  {
    id: "04",
    name: "Timeless Collection",
    amharic: "ዘላቂ ውበት",
    category: { en: "WOMEN'S WEAR", am: "የሴቶች ልብስ" },
    price: "2,400",
    label: { en: "NEW ARRIVAL", am: "አዲስ መጤ" },
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=90",
    alt: {
      en: "Contemporary fashion collection",
      am: "ዘመናዊ የፋሽን ስብስብ",
    },
  },
];

export default function FeaturedProducts() {
  const { language } = useLanguage();
  const isAmharic = language === "am";

  const copy = {
    eyebrow: isAmharic ? "በጥንቃቄ የተመረጡልዎ" : "Carefully selected for you",
    headingFirst: isAmharic ? "የተመረጡ" : "Selected",
    headingSecond: isAmharic ? "ምርቶች።" : "pieces.",
    subtitle: isAmharic
      ? "የተመረጡ ምርቶች"
      : "A considered edit. A personal expression.",
    description: isAmharic
      ? "ግለሰባዊነትን፣ ዘመናዊ ንድፍን እና ዘላቂ ውበትን የሚያጣምሩ ምርቶችን ያግኙ።"
      : "Discover pieces that bring together individuality, contemporary design and timeless expression.",
    viewProduct: isAmharic ? "ምርቱን ይመልከቱ" : "View Product",
    exploreAll: isAmharic ? "ሁሉንም ምርቶች ይመልከቱ" : "Explore All Products",
  };

  return (
    <section
      id="featured-products"
      className="relative isolate overflow-hidden bg-[#F4F0E7] py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 top-16 h-[420px] w-[420px] rounded-full border border-[#DED8CC]/70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-28 h-[300px] w-[300px] rounded-full border border-[#DED8CC]/50"
      />

      <div className="relative z-10 mx-auto max-w-[1600px] px-5 md:px-12">
        <div className="mb-11 flex flex-col justify-between gap-7 md:mb-14 md:flex-row md:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="relative flex h-7 w-7 shrink-0 rotate-45 items-center justify-center border border-[#A47B50]/70"
              >
                <span className="-rotate-45 font-serif text-[13px] italic leading-none text-[#A47B50]">
                  Z
                </span>
                <span className="absolute -right-[3px] -top-[3px] h-1.5 w-1.5 bg-[#A47B50]" />
              </span>
              <span className="h-px w-7 bg-[#A47B50]" />
              <p className="text-[9px] font-medium uppercase tracking-[3px] text-[#A47B50]">
                {copy.eyebrow}
              </p>
            </div>

            <h2
              className={`font-serif leading-[1.04] text-[#20231F] ${
                isAmharic
                  ? "text-4xl tracking-normal sm:text-5xl md:text-6xl"
                  : "text-5xl tracking-[-2.5px] sm:text-6xl md:text-7xl"
              }`}
            >
              {copy.headingFirst}
              <span className="ml-3 italic text-[#A47B50]">
                {copy.headingSecond}
              </span>
            </h2>

            <p className="mt-4 font-serif text-lg italic text-[#A47B50] md:text-xl">
              {copy.subtitle}
            </p>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#77756E] md:pb-1">
            {copy.description}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-4 md:gap-x-6 md:gap-y-12">
          {products.map((product) => (
            <Link
              href={`/shop?product=${product.id}`}
              key={product.id}
              className="group block min-w-0"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#E8E1D5]">
                <Image
                  src={product.image}
                  alt={product.alt[language]}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#20231F]/20 via-transparent to-transparent opacity-50 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="absolute left-3 top-3 bg-[#F4F0E7] px-3 py-2 md:left-4 md:top-4">
                  <span className="text-[8px] font-semibold tracking-[1.4px] text-[#20231F] md:text-[9px]">
                    {product.label[language]}
                  </span>
                </div>

                <div className="absolute right-3 top-3 flex h-8 w-1 flex-col overflow-hidden md:right-4 md:top-4">
                  <span className="h-1/3 bg-[#078930]" />
                  <span className="h-1/3 bg-[#FCDD09]" />
                  <span className="h-1/3 bg-[#DA121A]" />
                </div>

                <div className="absolute bottom-3 left-3 right-3 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 md:bottom-4 md:left-4 md:right-4">
                  <div className="flex items-center justify-between bg-[#F4F0E7] px-3 py-3 md:px-4 md:py-4">
                    <span className="text-[8px] font-semibold uppercase tracking-[1.3px] text-[#20231F] md:text-[9px]">
                      {copy.viewProduct}
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="text-[#20231F] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 md:pt-5">
                <p className="text-[8px] font-medium uppercase tracking-[1.8px] text-[#A47B50] md:text-[9px]">
                  {product.category[language]}
                </p>

                <h3 className="mt-2 font-serif text-base leading-snug text-[#20231F] transition-colors duration-300 group-hover:text-[#A47B50] sm:text-lg md:text-xl">
                  {product.name}
                </h3>

                <p className="mt-1 text-[11px] text-[#77756E] md:text-xs">
                  {product.amharic}
                </p>

                <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#DED8CC] pt-3">
                  <p className="text-xs font-semibold tracking-wide text-[#20231F] md:text-sm">
                    ETB {product.price}
                  </p>
                  <span className="text-[8px] uppercase tracking-[1.5px] text-[#A47B50] md:text-[9px]">
                    ZEMA
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-14 flex justify-center md:mt-16">
          <Link
            href="/shop"
            className="group inline-flex min-h-[56px] items-center gap-8 border border-[#20231F] px-7 py-4 text-[9px] font-semibold uppercase tracking-[2px] text-[#20231F] transition-all duration-300 hover:bg-[#20231F] hover:text-[#F4F0E7] md:px-8 md:text-[10px]"
          >
            {copy.exploreAll}
            <ArrowRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-2"
            />
          </Link>
        </div>

        <div className="mt-16 flex items-center justify-center gap-2.5" aria-hidden="true">
          <span className="h-[2px] w-10 bg-[#078930]" />
          <span className="h-[2px] w-10 bg-[#FCDD09]" />
          <span className="h-[2px] w-10 bg-[#DA121A]" />
        </div>
      </div>
    </section>
  );
}
