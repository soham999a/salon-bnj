import { useEffect, useState } from "react";

const links = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Atelier", href: "#atelier" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ivory/85 backdrop-blur border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        <a href="#top" className="flex items-baseline gap-2">
          <span className="font-display text-2xl tracking-tight">Too Classic</span>
          <span className="hidden sm:inline text-[0.6rem] tracking-[0.3em] uppercase text-gold">Salon</span>
        </a>

        <nav className="hidden md:flex items-center gap-9 text-sm">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="gold-underline tracking-wide">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href="#book"
            className="inline-flex items-center gap-2 bg-charcoal text-ivory px-5 py-2.5 text-xs tracking-[0.25em] uppercase hover:bg-gold hover:text-charcoal transition-colors duration-300"
          >
            Book Now
          </a>
        </div>

        <button
          aria-label="Menu"
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`h-px w-6 bg-charcoal transition ${open ? "translate-y-1.5 rotate-45" : ""}`} />
          <span className={`h-px w-6 bg-charcoal transition ${open ? "opacity-0" : ""}`} />
          <span className={`h-px w-6 bg-charcoal transition ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-ivory border-t border-border">
          <nav className="flex flex-col px-6 py-6 gap-5 text-sm">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="tracking-wide">
                {l.label}
              </a>
            ))}
            <a
              href="#book"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex justify-center bg-charcoal text-ivory px-5 py-3 text-xs tracking-[0.25em] uppercase"
            >
              Book Now
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
