import interior from "@/assets/salon-interior.jpg";

export function Atelier() {
  return (
    <section id="atelier" className="bg-ivory">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-32 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div className="fade-up relative">
          <img
            src={interior}
            alt="Inside the Too Classic atelier"
            loading="lazy"
            className="w-full aspect-[4/5] object-cover"
          />
          <div className="absolute -bottom-6 -right-6 hidden md:block bg-gold text-charcoal px-8 py-6">
            <div className="font-display text-4xl leading-none">12+</div>
            <div className="text-xs tracking-[0.25em] uppercase mt-2">Years of Craft</div>
          </div>
        </div>

        <div className="fade-up">
          <p className="eyebrow"><span className="gold-rule" />The Atelier</p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl mt-4 leading-tight">
            We don't follow trends.
            <br />
            <em className="text-gold">We refine timeless beauty.</em>
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Too Classic was founded on a simple belief: that hair is one of the most personal
            forms of self-expression, and it deserves to be treated that way. Every guest is met
            with a private consultation, a curated soundtrack, and a stylist whose only goal is to
            make you feel unmistakably yourself.
          </p>
          <ul className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
            {[
              "Master-level stylists",
              "Eco-conscious products",
              "Private consultation suite",
              "Complimentary styling refresh",
            ].map((f) => (
              <li key={f} className="flex items-center gap-3">
                <span className="h-px w-6 bg-gold" />
                {f}
              </li>
            ))}
          </ul>
          <a href="#book" className="inline-block mt-10 gold-underline text-sm tracking-[0.25em] uppercase">
            Meet the Team →
          </a>
        </div>
      </div>
    </section>
  );
}
