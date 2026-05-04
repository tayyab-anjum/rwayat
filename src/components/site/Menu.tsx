import { useState } from "react";

type Item = { name: string; desc: string; price: number };
const menu: Record<string, Item[]> = {
  Breakfast: [
    { name: "Nihari (Beef)", desc: "Slow-cooked overnight, served with naan", price: 450 },
    { name: "Halwa Puri Plate", desc: "Halwa, puri & channay — full set", price: 350 },
    { name: "Murgh Channay", desc: "Chicken with spiced chickpeas", price: 400 },
    { name: "Siri Paye", desc: "Traditional slow-cooked trotters", price: 550 },
    { name: "Anda Paratha", desc: "Egg with crispy paratha", price: 250 },
  ],
  Breads: [
    { name: "Roghni Naan", desc: "Sesame & nigella, tandoor-fresh", price: 80 },
    { name: "Tandoori Roti", desc: "Soft, fluffy, made to order", price: 30 },
    { name: "Kulcha", desc: "Crisp on the outside, soft inside", price: 60 },
  ],
  Drinks: [
    { name: "Sweet Lassi", desc: "Creamy, chilled, with pistachios", price: 180 },
    { name: "Salted Lassi", desc: "Refreshing yogurt classic", price: 160 },
    { name: "Kashmiri Chai", desc: "Pink tea with crushed nuts", price: 200 },
    { name: "Doodh Patti", desc: "Strong milk tea", price: 120 },
  ],
  Specials: [
    { name: "Mutton Karahi (Half)", desc: "Friday & Sunday only", price: 950 },
    { name: "Catering Platter", desc: "Family-size, serves 6–8", price: 2500 },
  ],
};

export const Menu = () => {
  const cats = Object.keys(menu);
  const [active, setActive] = useState(cats[0]);

  return (
    <section id="menu" className="py-24 md:py-32 bg-secondary/40">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-accent font-medium tracking-[0.25em] uppercase text-xs">Our Menu</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold mt-4 text-balance">
            Fresh, fragrant, <em className="text-primary not-italic">affordable</em>
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-12">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-5 md:px-7 py-2.5 rounded-full font-medium text-sm transition-smooth ${
                active === c
                  ? "bg-gradient-warm text-primary-foreground shadow-warm"
                  : "bg-card text-foreground/70 hover:text-foreground border border-border"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="max-w-3xl mx-auto bg-card rounded-2xl shadow-card border border-border/50 p-6 md:p-10 animate-fade-in" key={active}>
          <ul className="divide-y divide-border/60">
            {menu[active].map((item) => (
              <li key={item.name} className="py-5 flex gap-6 items-baseline">
                <div className="flex-1">
                  <h3 className="font-display text-xl font-semibold">{item.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
                </div>
                <div className="flex-shrink-0 text-right">
                  <span className="font-semibold text-primary text-lg">Rs {item.price}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
