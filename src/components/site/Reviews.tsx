import { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const reviews = [
  { name: "Muhammad Mohsin Nadeem", role: "Local Guide · 237 reviews", text: "Ordered Channay with Roghni Naan and Sweet Lassi. Served on time, everything was delicious and freshly made. Highly recommended!", rating: 5 },
  { name: "Zaid Rizwan", role: "Local Guide · 45 reviews", text: "Had a great experience. The nihari, murgh channey, halwa puri and lassi — everything was good and authentic.", rating: 5 },
  { name: "Abdullah Behram", role: "Local Guide · 11 reviews", text: "One of the best breakfast points in Faisalabad. Strongly recommended. Great taste at a great price.", rating: 5 },
];

export const Reviews = () => {
  const [i, setI] = useState(0);
  const r = reviews[i];

  return (
    <section id="reviews" className="py-24 md:py-32 bg-gradient-warm text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 pattern-mughal opacity-30" />
      <div className="container relative">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-accent font-medium tracking-[0.25em] uppercase text-xs">Loved by Faisalabad</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold mt-4 text-balance">
            4.8 stars from <em className="not-italic text-accent">106 reviews</em>
          </h2>
          <div className="flex justify-center gap-1 mt-5">
            {[...Array(5)].map((_, k) => <Star key={k} className="w-6 h-6 fill-accent text-accent" />)}
          </div>
        </div>

        <div className="max-w-3xl mx-auto bg-background/10 backdrop-blur-sm border border-white/15 rounded-3xl p-8 md:p-12 relative">
          <Quote className="absolute -top-5 left-8 w-12 h-12 text-accent fill-accent" />
          <p className="text-xl md:text-2xl font-display leading-relaxed text-balance min-h-[120px]" key={i}>
            "{r.text}"
          </p>
          <div className="mt-8 flex items-center justify-between gap-4">
            <div>
              <div className="font-semibold">{r.name}</div>
              <div className="text-sm opacity-75">{r.role}</div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setI((i - 1 + reviews.length) % reviews.length)} className="w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 grid place-items-center transition-smooth" aria-label="Previous">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button onClick={() => setI((i + 1) % reviews.length)} className="w-11 h-11 rounded-full bg-accent text-accent-foreground hover:scale-105 grid place-items-center transition-smooth" aria-label="Next">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 max-w-4xl mx-auto mt-20 text-center">
          {[
            { n: "100+", l: "Happy Customers Daily" },
            { n: "4.8★", l: "Google Rating" },
            { n: "25+", l: "Years of Tradition" },
            { n: "30+", l: "Authentic Dishes" },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-display text-4xl md:text-5xl font-semibold text-accent">{s.n}</div>
              <div className="text-sm opacity-80 mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
