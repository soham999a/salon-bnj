import p1 from "@/assets/portfolio-1.jpg";
import p2 from "@/assets/portfolio-2.jpg";
import p3 from "@/assets/portfolio-3.jpg";
import p4 from "@/assets/portfolio-4.jpg";
import p5 from "@/assets/portfolio-5.jpg";
import p6 from "@/assets/portfolio-6.jpg";

const items = [
  { img: p1, service: "Balayage", stylist: "Elena R.", span: "lg:row-span-2" },
  { img: p2, service: "Precision Bob", stylist: "Marcus T.", span: "" },
  { img: p3, service: "Volume Styling", stylist: "Sofia A.", span: "lg:row-span-2" },
  { img: p4, service: "Bridal Updo", stylist: "Elena R.", span: "" },
  { img: p5, service: "Men's Tailored", stylist: "Marcus T.", span: "" },
  { img: p6, service: "Copper Transformation", stylist: "Sofia A.", span: "" },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="bg-charcoal text-ivory">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-32">
        <div className="text-center mb-16 fade-up">
          <p className="eyebrow"><span className="gold-rule" />The Portfolio<span className="gold-rule" /></p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl mt-4">
            Six recent <em className="text-gold">obsessions.</em>
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 auto-rows-[260px] lg:auto-rows-[300px] gap-4 lg:gap-6">
          {items.map((it, i) => (
            <figure
              key={i}
              className={`fade-up relative overflow-hidden group cursor-pointer ${it.span}`}
            >
              <img
                src={it.img}
                alt={`${it.service} by ${it.stylist}`}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/10 to-transparent opacity-60 group-hover:opacity-95 transition-opacity duration-500" />
              <figcaption className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <p className="eyebrow text-gold">{it.service}</p>
                <p className="font-display text-xl mt-1">By {it.stylist}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="text-center mt-14 fade-up">
          <a
            href="#book"
            className="inline-flex items-center gap-3 border border-gold/60 text-gold px-8 py-4 text-xs tracking-[0.3em] uppercase hover:bg-gold hover:text-charcoal transition-colors duration-300"
          >
            View Full Gallery
          </a>
        </div>
      </div>
    </section>
  );
}
