
import {
  Gem,
  ShoppingBag,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

const benefits = [
  {
    number: "01",
    icon: Gem,
    title: "Thoughtfully Selected",
    subtitle: "STYLE WITH PURPOSE",
    description:
      "Explore a considered collection of fashion and accessories chosen to bring personality to your everyday style.",
  },
  {
    number: "02",
    icon: ShoppingBag,
    title: "Easy to Explore",
    subtitle: "A SIMPLE EXPERIENCE",
    description:
      "Discover collections, browse product details, and find pieces that match your personal taste.",
  },
  {
    number: "03",
    icon: MessageCircle,
    title: "Personal Assistance",
    subtitle: "HERE TO HELP",
    description:
      "Get help with product questions and ordering through a simple, customer-friendly experience.",
  },
];

export default function WhyShopWithUs() {
  return (
    <section className="bg-[#F4F0E7] px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1400px]">

        {/* Section heading */}
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#A47B50]">
              The ZEMA Experience
            </p>

            <h2 className="max-w-2xl font-serif text-4xl leading-tight text-[#272A25] md:text-6xl">
              More than what
              <br />
              <span className="italic text-[#A47B50]">you wear.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#77756E]">
            Discover a shopping experience designed around personal style,
            thoughtful details, and simplicity.
          </p>
        </div>

        {/* Benefit cards */}
        <div className="grid gap-5 md:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.number}
                className="group relative flex min-h-[330px] flex-col border border-[#DED8CC] bg-[#F8F5EE] p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#A47B50] hover:shadow-xl hover:shadow-[#272A25]/5 md:p-10"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-sm text-[#A47B50]">
                    {benefit.number}
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#DED8CC] text-[#A47B50] transition-all duration-300 group-hover:border-[#272A25] group-hover:bg-[#272A25] group-hover:text-[#F4F0E7]">
                    <Icon size={20} strokeWidth={1.5} />
                  </div>
                </div>

                <div className="mt-auto pt-14">
                  <p className="mb-3 text-[9px] font-semibold tracking-[0.25em] text-[#A47B50]">
                    {benefit.subtitle}
                  </p>

                  <h3 className="font-serif text-2xl text-[#272A25] md:text-3xl">
                    {benefit.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#77756E]">
                    {benefit.description}
                  </p>
                </div>

                <ArrowUpRight
                  size={19}
                  className="absolute bottom-9 right-8 text-[#A47B50] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </div>
            );
          })}
        </div>

        {/* Bottom decorative line */}
        <div className="mt-16 flex items-center gap-4">
          <div className="h-px flex-1 bg-[#DED8CC]" />
          <span className="font-serif text-sm italic text-[#A47B50]">
            ZEMA ዜማ
          </span>
          <div className="h-px flex-1 bg-[#DED8CC]" />
        </div>
      </div>
    </section>
  );
}
