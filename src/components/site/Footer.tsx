import { Facebook, Instagram, MessageCircle } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-[hsl(25_40%_8%)] text-white/80 pt-16 pb-8">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-10 h-10 rounded-full bg-gradient-warm grid place-items-center text-primary-foreground font-display text-2xl font-bold">R</span>
              <span className="font-display text-2xl font-semibold text-white">Rawayat</span>
            </div>
            <p className="text-sm leading-relaxed max-w-md">
              Faisalabad's beloved breakfast destination — serving authentic Pakistani flavours with the warmth of family tradition since day one.
            </p>
            <div className="flex gap-3 mt-6">
              {[Facebook, Instagram, MessageCircle].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-accent hover:text-accent-foreground grid place-items-center transition-smooth" aria-label="Social">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg text-white mb-4">Hours</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex justify-between gap-4"><span>Mon – Fri</span><span>6 AM – 2 PM</span></li>
              <li className="flex justify-between gap-4"><span>Sat – Sun</span><span>6 AM – 2 PM</span></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {["Menu", "About", "Gallery", "Reviews", "Visit"].map((l) => (
                <li key={l}><a href={`#${l.toLowerCase()}`} className="hover:text-accent transition-smooth">{l}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row justify-between gap-3 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Rawayat Restaurant & Caterers · Faisalabad, Pakistan</p>
          <p>Crafted with love & a lot of nihari ❤️</p>
        </div>
      </div>
    </footer>
  );
};
