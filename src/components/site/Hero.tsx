import hero from "@/assets/hero.jpg";

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-end overflow-hidden bg-charcoal">
      <img
        src={hero}
        alt="Editorial portrait of glossy hair styled at Too Classic salon"
        width={1920}
        height={1280}
        className="absolute inset-0 h-full w-full object-cover opacity-90"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-charcoal/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/70 via-transparent to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-10 pb-20 pt-32 text-ivory">
        <div className="max-w-2xl">
          <p className="eyebrow text-gold mb-6 fade-up in">
            <span className="gold-rule" />
            Est. Atelier of Hair & Beauty
          </p>
          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.95] tracking-tight fade-up in">
            Timeless Beauty,
            <br />
            <em className="not-italic text-gold">Modern</em>{" "}
            <span className="italic font-light">Artistry.</span>
          </h1>
          <p className="mt-8 text-base sm:text-lg text-ivory/75 max-w-lg leading-relaxed fade-up in">
            Where classic beauty meets contemporary craft — personalised consultations,
            master stylists, and the kind of finish you'll want to photograph.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 fade-up in">
            <a
              href="#book"
              className="inline-flex items-center justify-center bg-gold text-charcoal px-8 py-4 text-xs tracking-[0.3em] uppercase font-medium hover:bg-ivory transition-colors duration-300"
            >
              Book Your Experience
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center border border-ivory/40 text-ivory px-8 py-4 text-xs tracking-[0.3em] uppercase hover:border-gold hover:text-gold transition-colors duration-300"
            >
              Explore Services
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 right-6 lg:right-10 z-10 hidden sm:flex items-center gap-3 text-ivory/70 text-xs tracking-[0.3em] uppercase">
        <span className="h-px w-10 bg-ivory/40" />
        Scroll
      </div>
    </section>
  );
}
