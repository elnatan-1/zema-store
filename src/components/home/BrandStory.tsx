
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function BrandStory() {
  return (
    <section className="relative overflow-hidden bg-[#20231F] py-24 text-[#F4F0E7] md:py-32">

      {/* Decorative background circle */}
      <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-20 top-32 h-72 w-72 rounded-full border border-white/10" />

      <div className="mx-auto max-w-[1600px] px-5 md:px-12">

        {/* Top label */}
        <div className="mb-16 flex items-center justify-between">

          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-[#C19A6B]" />

            <p className="text-[9px] uppercase tracking-[3px] text-[#C19A6B]">
              More than fashion
            </p>
          </div>

          <p className="text-[9px] uppercase tracking-[3px] text-white/50">
            ZEMA · ዜማ
          </p>

        </div>

        {/* Main story layout */}
        <div className="grid items-center gap-14 md:grid-cols-2 md:gap-20">

          {/* Photography */}
          <div className="relative">

            <div className="relative h-[480px] overflow-hidden bg-[#48483F] sm:h-[600px] md:h-[680px]">

              <Image
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1400&q=90"
                alt="Fashion portrait for the ZEMA brand story"
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-1000 hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/20" />

              {/* Image caption */}
              <div className="absolute bottom-7 left-7">

                <p className="text-[9px] uppercase tracking-[3px] text-white/80">
                  Our identity · Our expression
                </p>

                <p className="mt-2 font-serif text-3xl italic text-white">
                  Beautifully individual.
                </p>

              </div>

            </div>

            {/* Ethiopian flag color decoration */}
            <div className="absolute -bottom-3 -right-3 flex h-24 w-3 flex-col">
              <span className="h-1/3 bg-[#078930]" />
              <span className="h-1/3 bg-[#FCDD09]" />
              <span className="h-1/3 bg-[#DA121A]" />
            </div>

            {/* Image number */}
            <div className="absolute -left-5 top-10 hidden h-16 w-16 items-center justify-center rounded-full border border-[#C19A6B]/70 bg-[#20231F] font-serif text-xl text-[#C19A6B] md:flex">
              01
            </div>

          </div>

          {/* Story content */}
          <div className="relative z-10 py-6">

            <p className="font-serif text-2xl italic text-[#C19A6B]">
              ከማንነታችን የመነጨ
            </p>

            <h2 className="mt-7 font-serif text-5xl font-normal leading-[1.05] tracking-[-2px] sm:text-6xl md:text-7xl lg:text-[82px]">

              Rooted in
              <br />

              <span className="italic text-[#C19A6B]">
                identity.
              </span>

              <br />

              Designed for
              <br />

              tomorrow.

            </h2>

            <div className="my-9 flex items-center gap-3">

              <span className="h-px w-12 bg-[#078930]" />
              <span className="h-px w-12 bg-[#FCDD09]" />
              <span className="h-px w-12 bg-[#DA121A]" />

            </div>

            <p className="max-w-lg text-sm leading-8 text-white/65 md:text-base">

              We believe fashion is more than what we wear.
              It is a reflection of who we are, what inspires us,
              and how we express ourselves.

            </p>

            <p className="mt-5 max-w-lg text-sm leading-8 text-white/65 md:text-base">

              Inspired by Ethiopia's rich cultural heritage
              and shaped by contemporary creativity, ZEMA
              celebrates individuality and a new perspective
              on everyday style.

            </p>

            {/* Amharic message */}
            <div className="mt-8 border-l-2 border-[#C19A6B] pl-5">

              <p className="font-serif text-xl leading-relaxed text-[#F4F0E7]">
                ባህላችንን እናከብራለን።
                ወደፊትንም እንፈጥራለን።
              </p>

              <p className="mt-2 text-[9px] uppercase tracking-[2px] text-white/45">
                Honoring our roots. Creating our future.
              </p>

            </div>

            {/* Story link */}
            <Link
              href="/about"
              className="group mt-10 inline-flex items-center gap-6 border-b border-[#C19A6B] pb-3 text-[10px] font-semibold uppercase tracking-[2px] text-[#F4F0E7] transition-colors hover:text-[#C19A6B]"
            >

              Discover Our Story

              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />

            </Link>

          </div>

        </div>

        {/* Bottom brand statement */}
        <div className="mt-24 border-t border-white/15 pt-10">

          <div className="grid gap-10 md:grid-cols-3">

            <div>
              <p className="font-serif text-3xl text-[#C19A6B]">
                Heritage
              </p>

              <p className="mt-3 text-xs leading-6 text-white/50">
                Inspired by the richness of Ethiopian identity.
              </p>
            </div>

            <div>
              <p className="font-serif text-3xl text-[#C19A6B]">
                Creativity
              </p>

              <p className="mt-3 text-xs leading-6 text-white/50">
                Expressing individuality through modern design.
              </p>
            </div>

            <div>
              <p className="font-serif text-3xl text-[#C19A6B]">
                Tomorrow
              </p>

              <p className="mt-3 text-xs leading-6 text-white/50">
                Building a fresh perspective on Ethiopian fashion.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
