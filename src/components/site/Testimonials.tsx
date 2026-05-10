import { useEffect, useState } from "react";
import { Star } from "lucide-react";

const reviews = [
  {
    quote:
      "I've never had a colourist understand my hair so quickly. Three appointments in and I genuinely look forward to going.",
    name: "Amelia W.",
    service: "Balayage with Elena",
  },
  {
    quote:
      "The atelier feels like a private members' club. The cut is the best I've had in fifteen years — and I've tried everywhere.",
    name: "Priya S.",
    service: "Cut & Style with Marcus",
  },
  {
    quote:
      "Sofia did my bridal trial and I cried. In the best way. Booked her on the spot for the wedding.",
    name: "Charlotte D.",
    service: "Bridal with Sofia",
  },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % reviews.length), 8000);
    return () => clearInterval(t);
  }, []);

  const r = reviews[i];

  return (
    <section id="reviews" className="bg-blush/40">
      <div className="max-w-4xl mx-auto px-6 lg:px-10 py-24 lg:py-32 text-center">
        <div className="fade-up">
          <p className="eyebrow"><span className="gold-rule" />In Their Words<span className="gold-rule" /></p>
          <div className="mt-6 flex justify-center gap-1 text-gold">
            {Array.from({ length: 5 }).map((_, k) => (
              <Star key={k} className="w-4 h-4 fill-gold" strokeWidth={0} />
            ))}
          </div>
          <blockquote
            key={i}
            className="font-display italic text-2xl sm:text-3xl lg:text-4xl leading-relaxed mt-8 min-h-[180px] sm:min-h-[160px] animate-[fade-in_600ms_ease]"
          >
            “{r.quote}”
          </blockquote>
          <div className="mt-8">
            <p className="font-medium tracking-wide">{r.name}</p>
            <p className="text-xs tracking-[0.25em] uppercase text-muted-foreground mt-1">
              {r.service}
            </p>
          </div>

          <div className="mt-10 flex justify-center gap-3">
            {reviews.map((_, k) => (
              <button
                key={k}
                onClick={() => setI(k)}
                aria-label={`Review ${k + 1}`}
                className={`h-1.5 transition-all duration-500 ${
                  k === i ? "w-10 bg-gold" : "w-5 bg-charcoal/20"
                }`}
              />
            ))}
          </div>

          <p className="mt-10 text-xs tracking-[0.3em] uppercase text-muted-foreground">
            4.9 ★ across 380+ Google Reviews ·{" "}
            <a href="#" className="gold-underline text-charcoal">Read more</a>
          </p>
        </div>
      </div>
    </section>
  );
}
