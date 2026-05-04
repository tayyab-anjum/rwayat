import { Flame, Leaf, HeartHandshake } from "lucide-react";
import chef from "@/assets/gallery-chef.jpg";

const features = [
  { icon: Leaf, title: "Fresh Ingredients", desc: "Sourced daily from local Faisalabad markets." },
  { icon: Flame, title: "Slow-Cooked Tradition", desc: "Recipes simmered overnight in copper degs." },
  { icon: HeartHandshake, title: "A Local Favorite", desc: "Trusted by 100+ families every single morning." },
];

export const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-gradient-cream pattern-mughal">
      <div className="container grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div className="relative">
          <img
            src={chef}
            alt="Chef preparing traditional Nihari in a large copper deg at Rawayat"
            width={1024} height={768} loading="lazy"
            className="rounded-2xl shadow-warm w-full object-cover aspect-[4/5]"
          />
          <div className="absolute -bottom-6 -right-6 bg-gradient-warm text-primary-foreground p-6 rounded-2xl shadow-gold max-w-[200px] hidden md:block">
            <div className="font-display text-4xl font-semibold leading-none">25+</div>
            <div className="text-sm opacity-90 mt-1">Years of authentic desi flavour</div>
          </div>
        </div>

        <div>
          <span className="text-accent font-medium tracking-[0.25em] uppercase text-xs">Our Story</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold mt-4 mb-6 text-balance">
            A family recipe, served with <em className="text-primary not-italic">heart</em>.
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-5">
            Rawayat began as a humble family kitchen in Zia Colony, where every degh of Nihari was stirred with patience and pride. Today, we've grown into Faisalabad's go-to breakfast destination — but the soul stays the same.
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed mb-10">
            From the first bite of crisp Halwa Puri to the last sip of chilled Sweet Lassi, every dish carries the warmth of home and the depth of tradition.
          </p>

          <div className="grid sm:grid-cols-3 gap-5">
            {features.map((f) => (
              <div key={f.title} className="bg-card rounded-xl p-5 shadow-card border border-border/50">
                <div className="w-10 h-10 rounded-lg bg-gradient-warm grid place-items-center mb-3">
                  <f.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <h3 className="font-semibold mb-1 text-base">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
