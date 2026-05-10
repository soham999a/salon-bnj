import color from "@/assets/service-color.jpg";
import cut from "@/assets/service-cut.jpg";
import bridal from "@/assets/service-bridal.jpg";
import treatment from "@/assets/service-treatment.jpg";
import { ArrowUpRight } from "lucide-react";

const services = [
  { img: color, title: "Hair Colouring", desc: "Balayage, foil, gloss & tonal artistry.", price: 180 },
  { img: cut, title: "Cuts & Styling", desc: "Precision cuts tailored to your face & lifestyle.", price: 95 },
  { img: bridal, title: "Bridal & Events", desc: "Trial, day-of styling, on-location available.", price: 320 },
  { img: treatment, title: "Restorative Treatments", desc: "K18, Olaplex & deep-conditioning rituals.", price: 75 },
];

export function Services() {
  return (
    <section id="services" className="bg-ivory">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-32">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div className="fade-up max-w-xl">
            <p className="eyebrow"><span className="gold-rule" />The Services</p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl mt-4 leading-tight">
              A considered menu, <em className="text-gold">crafted for you.</em>
            </h2>
          </div>
          <a href="#book" className="fade-up gold-underline text-sm tracking-[0.25em] uppercase self-start lg:self-end">
            View Full Menu →
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((s) => (
            <article
              key={s.title}
              className="fade-up group bg-card border border-border overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_25px_60px_-30px_rgba(26,26,26,0.35)]"
            >
              <div className="aspect-[4/5] overflow-hidden bg-muted">
                <img
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl">{s.title}</h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{s.desc}</p>
                <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                  <span className="text-xs tracking-widest uppercase text-muted-foreground">
                    From <span className="text-gold font-medium">${s.price}</span>
                  </span>
                  <a href="#book" className="inline-flex items-center gap-1 text-xs tracking-[0.2em] uppercase gold-underline">
                    Book <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
