import { MapPin, Phone, Clock, Navigation } from "lucide-react";

export const Visit = () => {
  return (
    <section id="visit" className="py-24 md:py-32 bg-secondary/40">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-accent font-medium tracking-[0.25em] uppercase text-xs">Visit Us</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold mt-4 text-balance">
            Find your way to <em className="text-primary not-italic">Rawayat</em>
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2 bg-card rounded-2xl p-8 shadow-card border border-border/50 space-y-6">
            <div className="flex gap-4">
              <div className="w-11 h-11 rounded-lg bg-gradient-warm grid place-items-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Address</h3>
                <p className="text-muted-foreground">208 Chak 208 Rd, Zia Colony,<br/>Faisalabad, 38000, Pakistan</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-11 h-11 rounded-lg bg-gradient-warm grid place-items-center flex-shrink-0">
                <Phone className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Call</h3>
                <a href="tel:+923228046767" className="text-muted-foreground hover:text-primary transition-smooth">+92 322 8046767</a>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-11 h-11 rounded-lg bg-gradient-warm grid place-items-center flex-shrink-0">
                <Clock className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Hours</h3>
                <p className="text-muted-foreground">Daily · 6:00 AM – 2:00 PM</p>
                <p className="text-xs text-primary mt-1 font-medium">● Open Now</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Rawayat+Restaurant+Faisalabad"
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-gradient-warm text-primary-foreground px-4 py-3 rounded-full text-sm font-semibold hover:scale-105 transition-smooth"
              >
                <Navigation className="w-4 h-4" /> Directions
              </a>
              <a
                href="tel:+923228046767"
                className="inline-flex items-center justify-center gap-2 border border-border bg-card px-4 py-3 rounded-full text-sm font-semibold hover:border-primary hover:text-primary transition-smooth"
              >
                <Phone className="w-4 h-4" /> Call
              </a>
            </div>
          </div>

          <div className="lg:col-span-3 rounded-2xl overflow-hidden shadow-card border border-border/50 min-h-[400px]">
            <iframe
              title="Rawayat Restaurant location"
              src="https://www.google.com/maps?q=Rawayat+Restaurant+208+Chak+Zia+Colony+Faisalabad&output=embed"
              className="w-full h-full min-h-[400px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
