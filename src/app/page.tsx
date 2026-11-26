import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/home/Hero";
import Collections from "@/components/home/Collections";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import Testimonials from "@/components/home/Testimonials";
import ContactSection from "@/components/home/ContactSection";

function ZemaPatternDivider() {
  return (
    <div
      aria-hidden="true"
      className="h-8 w-full bg-[url('/images/zema-signature-pattern.svg')] bg-[length:180px_45px] bg-center bg-repeat-x opacity-70"
    />
  );
}

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />

      <ZemaPatternDivider />
      <Collections />

      <ZemaPatternDivider />
      <FeaturedProducts />

      <ZemaPatternDivider />
      <Testimonials />

      <ZemaPatternDivider />
      <ContactSection />

      <ZemaPatternDivider />
      <Footer />
    </main>
  );
}
