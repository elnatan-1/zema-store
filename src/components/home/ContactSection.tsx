"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const { language } = useLanguage();
  const isAmharic = language === "am";

  const copy = {
    eyebrow: isAmharic ? "ያግኙን" : "Get in Touch",
    headingFirst: isAmharic ? "እንጀምር" : "Let's start",
    headingSecond: isAmharic ? "ውይይት።" : "a conversation.",
    description: isAmharic
      ? "ስለ ስብስቦቻችን ጥያቄ ካለዎት ወይም የሚፈልጉትን ለማግኘት እገዛ ከፈለጉ መልዕክት ይላኩልን።"
      : "Have a question about a collection or need help finding something special? We'd love to hear from you.",
    identity: isAmharic ? "ማንነታችን" : "Our identity",
    identityLine: isAmharic
      ? "ዘመናዊ የኢትዮጵያ ፈጠራ"
      : "Contemporary Ethiopian Creativity",
    formEyebrow: isAmharic ? "መልዕክት ይላኩ" : "Send a Message",
    formHeading: isAmharic ? "እንዴት ልንርዳዎት?" : "How can we help?",
    name: isAmharic ? "ሙሉ ስም" : "Your Name",
    namePlaceholder: isAmharic ? "ስምዎን ያስገቡ" : "Enter your name",
    email: isAmharic ? "የኢሜይል አድራሻ" : "Email Address",
    emailPlaceholder: isAmharic ? "ኢሜይልዎን ያስገቡ" : "Enter your email",
    subject: isAmharic ? "ርዕስ" : "Subject",
    subjectPlaceholder: isAmharic
      ? "መልዕክትዎ ስለ ምንድን ነው?"
      : "What is your message about?",
    message: isAmharic ? "መልዕክትዎ" : "Your Message",
    messagePlaceholder: isAmharic
      ? "መልዕክትዎን እዚህ ይጻፉ..."
      : "Write your message here...",
    send: isAmharic ? "መልዕክት ይላኩ" : "Send Message",
    submitted: isAmharic ? "የሙከራ መልዕክት ተቀብሏል" : "Demo message received",
    demoNote: isAmharic
      ? "ይህ የማሳያ ቅጽ ነው። መልዕክትዎ አልተላከም፤ የኢሜይል ወይም የመልዕክት አገልግሎት ገና አልተገናኘም።"
      : "Demo form · Not yet connected to an email or messaging service.",
    submittedNote: isAmharic
      ? "ይህ የማሳያ ቅጽ ነው። ምንም መልዕክት አልተላከም።"
      : "This is a demonstration form. No message has been sent. Contact integration will be added later.",
  };

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  const labelClass =
    "mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-[#77756E]";
  const inputClass =
    "w-full border-b border-[#DED8CC] bg-transparent px-0 py-3 text-sm text-[#272A25] outline-none placeholder:text-[#A5A095] transition-colors focus:border-[#A47B50] focus:ring-0";

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-[#F4F0E7] px-5 py-20 md:px-10 md:py-28"
    >
      {/* Quiet paper details only — no smoke overlay. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-[-7rem] h-[360px] w-[360px] rounded-full border border-[#DED8CC]/70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-[-10rem] h-[440px] w-[440px] rounded-full border border-[#DED8CC]/60"
      />

      <div className="relative z-10 mx-auto grid max-w-[1400px] overflow-hidden bg-[#272A25] shadow-[0_24px_80px_rgba(39,42,37,0.10)] md:grid-cols-[0.85fr_1.15fr]">
        {/* Left information panel */}
        <div className="relative flex min-h-[480px] flex-col justify-between overflow-hidden p-8 text-[#F4F0E7] sm:p-10 md:min-h-[620px] md:p-14 lg:p-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full border border-[#C69A63]/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full border border-[#C69A63]/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 h-px w-1/3 bg-gradient-to-l from-[#C69A63]/60 to-transparent"
          />

          <div className="relative z-10">
            <p className="mb-8 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#C69A63]">
              {copy.eyebrow}
            </p>

            <h2 className="font-serif text-5xl leading-[1.12] sm:text-6xl">
              {copy.headingFirst}
              <br />
              <span className="italic text-[#C69A63]">
                {copy.headingSecond}
              </span>
            </h2>

            <p className="mt-8 max-w-sm text-sm leading-7 text-white/65">
              {copy.description}
            </p>
          </div>

          <div className="relative z-10 mt-16 border-t border-white/15 pt-7">
            <p className="text-[9px] uppercase tracking-[0.25em] text-white/45">
              {copy.identity}
            </p>
            <p className="mt-3 font-serif text-3xl text-[#C69A63]">
              ZEMA ዜማ
            </p>
            <p className="mt-2 text-xs text-white/55">
              {copy.identityLine}
            </p>
          </div>
        </div>

        {/* Contact form panel */}
        <div className="relative overflow-hidden bg-[#F8F5EE] p-8 sm:p-10 md:p-14 lg:p-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-28 -top-32 h-80 w-80 rounded-full border border-[#DED8CC]/55"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-px w-2/3 bg-gradient-to-r from-[#A47B50]/25 to-transparent"
          />

          <div className="relative z-10">
            <div className="mb-9">
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A47B50]">
                {copy.formEyebrow}
              </p>
              <h3 className="mt-3 font-serif text-3xl text-[#272A25] sm:text-4xl">
                {copy.formHeading}
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className={labelClass}>
                    {copy.name}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    required
                    type="text"
                    placeholder={copy.namePlaceholder}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className={labelClass}>
                    {copy.email}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    autoComplete="email"
                    required
                    type="email"
                    placeholder={copy.emailPlaceholder}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className={labelClass}>
                  {copy.subject}
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  required
                  type="text"
                  placeholder={copy.subjectPlaceholder}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="contact-message" className={labelClass}>
                  {copy.message}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  placeholder={copy.messagePlaceholder}
                  className={`${inputClass} min-h-[112px] resize-y`}
                />
              </div>

              <button
                type="submit"
                className="group inline-flex min-h-[56px] w-full items-center justify-between bg-[#272A25] px-7 text-sm font-semibold text-[#F4F0E7] transition-colors duration-300 hover:bg-[#A47B50] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A47B50]"
              >
                <span>{submitted ? copy.submitted : copy.send}</span>
                {submitted ? (
                  <ArrowUpRight size={18} />
                ) : (
                  <Send
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                )}
              </button>

              {submitted ? (
                <p
                  role="status"
                  className="text-xs leading-6 text-[#A47B50]"
                >
                  {copy.submittedNote}
                </p>
              ) : (
                <p className="text-[10px] leading-5 text-[#999287]">
                  {copy.demoNote}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
