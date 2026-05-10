export function CTA() {
  return (
    <section id="book" className="bg-gradient-to-b from-ivory to-blush/30">
      <div className="max-w-5xl mx-auto px-6 lg:px-10 py-28 lg:py-40 text-center">
        <p className="eyebrow fade-up"><span className="gold-rule" />Reserve Your Seat<span className="gold-rule" /></p>
        <h2 className="fade-up font-display text-5xl sm:text-6xl lg:text-7xl mt-6 leading-[1.05]">
          Ready to redefine
          <br />
          <em className="text-gold">your look?</em>
        </h2>
        <p className="fade-up mt-6 text-muted-foreground max-w-xl mx-auto leading-relaxed">
          Personalised consultations with our master stylists. Three taps from
          here to a confirmed appointment.
        </p>
        <div className="fade-up mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#"
            className="inline-flex items-center justify-center bg-charcoal text-ivory px-10 py-4 text-xs tracking-[0.3em] uppercase hover:bg-gold hover:text-charcoal transition-colors duration-300"
          >
            Book Online
          </a>
          <a
            href="tel:+10000000000"
            className="inline-flex items-center justify-center border border-charcoal/40 text-charcoal px-10 py-4 text-xs tracking-[0.3em] uppercase hover:border-gold hover:text-gold transition-colors duration-300"
          >
            Call the Atelier
          </a>
        </div>
      </div>
    </section>
  );
}
