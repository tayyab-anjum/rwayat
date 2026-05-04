import nihari from "@/assets/dish-nihari.jpg";
import halwapuri from "@/assets/dish-halwapuri.jpg";
import murgh from "@/assets/dish-murgh.jpg";
import naan from "@/assets/dish-naan.jpg";
import lassi from "@/assets/dish-lassi.jpg";

const dishes = [
  { img: nihari, name: "Nihari", desc: "Slow-simmered beef stew, our crown jewel.", popular: true },
  { img: halwapuri, name: "Halwa Puri", desc: "Crisp puris, sweet halwa & spicy channay.", popular: true },
  { img: murgh, name: "Murgh Channay", desc: "Tender chicken with chickpea curry.", popular: false },
  { img: naan, name: "Roghni Naan", desc: "Soft, sesame-topped, fresh from the tandoor.", popular: false },
  { img: lassi, name: "Sweet Lassi", desc: "Creamy, frothy, served chilled.", popular: true },
];

export const Dishes = () => {
  return (
    <section id="dishes" className="py-24 md:py-32 bg-background">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-accent font-medium tracking-[0.25em] uppercase text-xs">Signature Plates</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold mt-4 text-balance">
            Dishes that built our <em className="text-primary not-italic">reputation</em>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {dishes.map((d, i) => (
            <article
              key={d.name}
              className="group relative overflow-hidden rounded-2xl bg-card shadow-card border border-border/40 transition-smooth hover:shadow-warm hover:-translate-y-2"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={d.img}
                  alt={`${d.name} at Rawayat Restaurant Faisalabad`}
                  width={800} height={600} loading="lazy"
                  className="w-full h-full object-cover transition-smooth group-hover:scale-110"
                />
              </div>
              {d.popular && (
                <span className="absolute top-4 right-4 bg-gradient-gold text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full shadow-gold">
                  ★ Popular
                </span>
              )}
              <div className="p-6">
                <h3 className="font-display text-2xl font-semibold mb-1.5">{d.name}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{d.desc}</p>
              </div>
              <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-warm scale-x-0 group-hover:scale-x-100 origin-left transition-smooth" />
            </article>
          ))}

          <a href="#menu" className="hidden lg:flex items-center justify-center rounded-2xl border-2 border-dashed border-primary/40 p-10 text-center hover:bg-primary/5 transition-smooth group">
            <div>
              <div className="font-display text-3xl text-primary mb-2 group-hover:scale-110 transition-smooth">→</div>
              <div className="font-medium text-foreground">Explore the full menu</div>
              <div className="text-sm text-muted-foreground mt-1">30+ traditional dishes</div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};
