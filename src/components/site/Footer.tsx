export function Footer() {
  return (
    <footer id="contact" className="bg-charcoal text-ivory">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 grid md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <div className="font-display text-3xl">Too Classic</div>
          <p className="text-xs tracking-[0.3em] uppercase text-gold mt-1">Salon · Atelier</p>
          <p className="mt-6 text-ivory/70 max-w-sm leading-relaxed text-sm">
            Where classic beauty meets contemporary artistry. Open by appointment,
            seven days a week.
          </p>
        </div>
        <div>
          <p className="eyebrow text-ivory/50">Visit</p>
          <p className="mt-4 text-sm leading-relaxed text-ivory/80">
            42 Mercer Street<br />
            Suite 3, NYC 10013<br />
            <a className="gold-underline" href="tel:+12125550199">+1 (212) 555 0199</a>
          </p>
        </div>
        <div>
          <p className="eyebrow text-ivory/50">Hours</p>
          <p className="mt-4 text-sm leading-relaxed text-ivory/80">
            Tue – Fri · 10–8<br />
            Sat · 9–7<br />
            Sun · 11–5
          </p>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row justify-between gap-3 text-xs text-ivory/50 tracking-wide">
          <p>© {new Date().getFullYear()} Too Classic Salon. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="gold-underline">Instagram</a>
            <a href="#" className="gold-underline">Privacy</a>
            <a href="#" className="gold-underline">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
