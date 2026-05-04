import { Flame } from "lucide-react";

export const OrderCTA = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-warm text-primary-foreground p-10 md:p-16 shadow-warm">
          <div className="absolute inset-0 pattern-mughal opacity-25" />
          <div className="absolute -right-10 -top-10 w-64 h-64 rounded-full bg-accent/20 blur-3xl" />
          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur px-4 py-1.5 rounded-full text-xs font-medium mb-5">
                <Flame className="w-4 h-4 text-accent" /> Hot & Fresh — Delivered to You
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-semibold leading-tight text-balance mb-4">
                Craving Nihari? Order in <em className="not-italic text-accent">two taps.</em>
              </h2>
              <p className="opacity-90 text-lg leading-relaxed">
                Skip the wait. Get Rawayat delivered straight to your door via Foodpanda — fresh, fast, and full of flavour.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row md:flex-col gap-4 md:items-end">
              <a
                href="https://www.foodpanda.pk"
                target="_blank" rel="noopener noreferrer"
                className="inline-flex justify-center items-center gap-2 bg-accent text-accent-foreground px-8 py-5 rounded-full text-lg font-semibold shadow-gold hover:scale-105 transition-smooth"
              >
                Order on Foodpanda →
              </a>
              <a
                href="tel:+923228046767"
                className="inline-flex justify-center items-center gap-2 bg-white/10 backdrop-blur border border-white/30 px-8 py-5 rounded-full text-lg font-semibold hover:bg-white/20 transition-smooth"
              >
                Call +92 322 8046767
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
