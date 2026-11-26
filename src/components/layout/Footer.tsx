"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Camera,
  Users,
  Send,
  MessageCircle,
  Music2,
} from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

const footerLinks = {
  explore: [
    { label: { en: "Shop All", am: "ሁሉንም ይመልከቱ" }, href: "/shop" },
    { label: { en: "New Arrivals", am: "አዲስ ምርቶች" }, href: "/shop?sort=new" },
    { label: { en: "Collections", am: "ስብስቦች" }, href: "/#collections" },
  ],
  support: [
    { label: { en: "Contact Us", am: "ያግኙን" }, href: "/#contact" },
  ],
};

export default function Footer() {
  const { language } = useLanguage();
  const isAmharic = language === "am";

  const copy = {
    description: isAmharic
      ? "ለዘመናዊ ፋሽን አዲስ እይታ። ከማንነት ተነስቶ፣ በፈጠራ የተቀረጸ፣ ለዛሬው አኗኗር የተዘጋጀ።"
      : "A new perspective on contemporary fashion. Inspired by identity, shaped by creativity, and made for the way we live.",
    tagline: isAmharic
      ? "ዘመናዊ የኢትዮጵያ ፈጠራ"
      : "Contemporary Ethiopian Creativity",
    explore: isAmharic ? "ይመልከቱ" : "Explore",
    support: isAmharic ? "ድጋፍ" : "Contact",
    follow: isAmharic ? "ዜማን ይከታተሉ" : "Follow ZEMA",
    socialDescription: isAmharic
      ? "አዳዲስ ስብስቦችን፣ ሀሳቦችን እና የፈጠራ አገላለጾችን ይመልከቱ።"
      : "Follow our journey and discover new collections, inspiration, and creative expressions.",
    socialNote: isAmharic
      ? "የማሳያ ማህበራዊ ሚዲያ አገናኞች · በኋላ ይገናኛሉ"
      : "Social profiles will be connected soon",
    copyright: isAmharic
      ? "© 2026 ZEMA. የማሳያ ብራንድ። መብቱ የተጠበቀ ነው።"
      : "© 2026 ZEMA. Demo brand. All rights reserved.",
    made: isAmharic ? "በዓላማ የተፈጠረ" : "Made with intention",
  };

  const socialItems = [
    { name: "Instagram", Icon: Camera },
    { name: "TikTok", Icon: Music2 },
    { name: "Facebook", Icon: Users },
    { name: "Telegram", Icon: Send },
    { name: "WhatsApp", Icon: MessageCircle },
  ];

  return (
    <footer className="relative isolate overflow-hidden bg-[#20231F] px-5 text-[#F4F0E7] md:px-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 -top-48 z-0 h-[520px] w-[520px] rounded-full border border-[#C69A63]/[0.09]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-32 z-0 h-[360px] w-[360px] rounded-full border border-[#C69A63]/[0.07]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-px w-1/3 bg-gradient-to-r from-[#C69A63]/40 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-[1400px]">
        <div className="grid gap-12 border-b border-white/15 py-16 sm:grid-cols-2 md:grid-cols-[1.5fr_1fr_0.8fr_1.2fr] md:gap-10 md:py-20">
          <div>
            <Link
              href="/"
              aria-label="ZEMA home"
              className="group inline-flex items-baseline gap-2"
            >
              <span className="font-serif text-4xl tracking-[0.06em] transition-colors duration-300 group-hover:text-[#C69A63]">
                ZEMA
              </span>
              <span className="font-serif text-3xl text-[#C69A63]">ዜማ</span>
            </Link>

            <p className="mt-6 max-w-xs text-sm leading-7 text-white/55">
              {copy.description}
            </p>

            <p className="mt-6 text-[8px] font-medium uppercase tracking-[2.5px] text-[#C69A63]">
              {copy.tagline}
            </p>

            <div className="mt-7 flex items-center gap-1.5" aria-hidden="true">
              <span className="h-[2px] w-8 bg-[#078930]" />
              <span className="h-[2px] w-8 bg-[#FCDD09]" />
              <span className="h-[2px] w-8 bg-[#DA121A]" />
            </div>
          </div>

          <nav aria-label={isAmharic ? "ይመልከቱ" : "Explore"}>
            <h3 className="mb-7 text-[9px] font-semibold uppercase tracking-[2.5px] text-[#C69A63]">
              {copy.explore}
            </h3>
            <ul className="space-y-5">
              {footerLinks.explore.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/60 transition-colors duration-300 hover:text-[#F4F0E7]"
                  >
                    {link.label[language]}
                    <ArrowUpRight
                      size={13}
                      aria-hidden="true"
                      className="text-[#C69A63] opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={isAmharic ? "ያግኙን" : "Contact"}>
            <h3 className="mb-7 text-[9px] font-semibold uppercase tracking-[2.5px] text-[#C69A63]">
              {copy.support}
            </h3>
            <ul className="space-y-5">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/60 transition-colors duration-300 hover:text-[#F4F0E7]"
                  >
                    {link.label[language]}
                    <ArrowUpRight
                      size={13}
                      aria-hidden="true"
                      className="text-[#C69A63] opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="mb-7 text-[9px] font-semibold uppercase tracking-[2.5px] text-[#C69A63]">
              {copy.follow}
            </h3>

            <p className="mb-6 max-w-xs text-sm leading-7 text-white/55">
              {copy.socialDescription}
            </p>

            <div className="flex flex-wrap gap-3">
              {socialItems.map(({ name, Icon }) => (
                <span
                  key={name}
                  title={name}
                  role="img"
                  aria-label={name}
                  className="group flex h-11 w-11 items-center justify-center border border-white/20 text-[#C69A63] transition-all duration-300 hover:-translate-y-1 hover:border-[#C69A63] hover:bg-[#C69A63] hover:text-[#20231F]"
                >
                  <Icon
                    size={19}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:scale-110"
                  />
                </span>
              ))}
            </div>

            <p className="mt-4 text-[8px] leading-5 text-white/35">
              {copy.socialNote}
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5 py-7 text-[8px] uppercase tracking-[1.5px] text-white/40 sm:flex-row sm:items-center">
          <p>{copy.copyright}</p>

          <div className="flex items-center gap-4">
            <span>{copy.made}</span>
            <span
              className="flex items-center gap-1.5"
              aria-label="Ethiopian colors"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#078930]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#FCDD09]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#DA121A]" />
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
