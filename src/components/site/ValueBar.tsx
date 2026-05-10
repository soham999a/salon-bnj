import { Scissors, Sparkles, MessageCircleHeart } from "lucide-react";

const items = [
  { icon: Scissors, title: "Expert Stylists", desc: "A team trained at the world's leading academies." },
  { icon: Sparkles, title: "Premium Products", desc: "Curated, professional-grade, ethically sourced." },
  { icon: MessageCircleHeart, title: "Personal Consultation", desc: "Every appointment begins with a conversation." },
];

export function ValueBar() {
  return (
    <section className="bg-ivory border-y border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 grid md:grid-cols-3 gap-10 md:gap-16">
        {items.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="fade-up flex items-start gap-5">
            <div className="shrink-0 w-12 h-12 rounded-full border border-gold/50 flex items-center justify-center text-gold">
              <Icon className="w-5 h-5" strokeWidth={1.25} />
            </div>
            <div>
              <h3 className="font-display text-xl">{title}</h3>
              <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
