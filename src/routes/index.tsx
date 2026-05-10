import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { ValueBar } from "@/components/site/ValueBar";
import { Services } from "@/components/site/Services";
import { Portfolio } from "@/components/site/Portfolio";
import { Atelier } from "@/components/site/Atelier";
import { Testimonials } from "@/components/site/Testimonials";
import { CTA } from "@/components/site/CTA";
import { Footer } from "@/components/site/Footer";
import { StickyBook } from "@/components/site/StickyBook";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="min-h-screen bg-ivory text-charcoal">
      <Nav />
      <main>
        <Hero />
        <ValueBar />
        <Services />
        <Portfolio />
        <Atelier />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
      <StickyBook />
    </div>
  );
}
