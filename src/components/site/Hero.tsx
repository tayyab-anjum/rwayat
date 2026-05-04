import hero from "@/assets/hero-nihari.jpg";
import { Clock, Star, ArrowRight } from "lucide-react";

export const Hero = () => {
  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden">
      <img
        src={hero}
        alt="Steaming bowl of authentic Pakistani Nihari served at Rawayat Restaurant Faisalabad"
        width={1920}
        height={1080}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0" style={{ background: "var(--gradient-overlay)" }} />
      <div className="absolute inset-0 bg-[hsl(25_40%_8%/0.35)]" />

      {/* Steam */}
      <div className="absolute left-1/2 bottom-1/3 -translate-x-1/2 hidden md:block">
        <div className="steam" style={{ animationDelay: "0s" }} />
        <div className="steam" style={{ animationDelay: "1s", marginLeft: 20 }} />
        <div className="steam" style={{ animationDelay: "2s", marginLeft: -15 }} />
      </div>

      <div className="container relative z-10 py-24">
        <div className="max-w-3xl text-white animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur border border-white/20 text-xs md:text-sm mb-6">
            <Star className="w-3.5 h-3.5 fill-accent text-accent" />
            <span className="font-medium">4.8 · 106 Google Reviews</span>
            <span className="opacity-50">·</span>
            <span className="text-white/80">Faisalabad's Beloved Breakfast Spot</span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-semibold leading-[1.05] mb-6 text-balance">
            Authentic Taste of <em className="text-accent not-italic">Tradition</em><br/>in Faisalabad
          </h1>

          <p className="text-lg md:text-xl text-white/85 max-w-xl mb-10 leading-relaxed">
            Slow-cooked Nihari, golden Halwa Puri and creamy Lassi — recipes passed down through generations, served fresh every morning at Rawayat.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <a
              href="#menu"
              className="group inline-flex items-center gap-2 bg-gradient-gold text-accent-foreground px-7 py-4 rounded-full font-semibold shadow-gold hover:scale-105 transition-smooth"
            >
              View Menu <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-smooth" />
            </a>
            <a
              href="https://www.foodpanda.pk"
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/30 text-white px-7 py-4 rounded-full font-semibold hover:bg-white/20 transition-smooth"
            >
              Order on Foodpanda
            </a>
          </div>

          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/90 backdrop-blur text-primary-foreground text-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            <Clock className="w-4 h-4" />
            <span className="font-medium">Open Now · Closes 2:00 PM</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 text-xs tracking-[0.3em] uppercase animate-float">
        Scroll
      </div>
    </section>
  );
};
