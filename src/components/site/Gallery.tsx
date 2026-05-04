import { useState } from "react";
import { X } from "lucide-react";
import interior from "@/assets/gallery-interior.jpg";
import chef from "@/assets/gallery-chef.jpg";
import spread from "@/assets/gallery-spread.jpg";
import nihari from "@/assets/dish-nihari.jpg";
import halwa from "@/assets/dish-halwapuri.jpg";
import lassi from "@/assets/dish-lassi.jpg";

const images = [
  { src: spread, alt: "Pakistani breakfast spread", className: "md:col-span-2 md:row-span-2" },
  { src: nihari, alt: "Nihari close-up", className: "" },
  { src: interior, alt: "Restaurant interior", className: "" },
  { src: chef, alt: "Chef cooking nihari", className: "md:col-span-2" },
  { src: halwa, alt: "Halwa Puri plate", className: "" },
  { src: lassi, alt: "Sweet Lassi", className: "" },
];

export const Gallery = () => {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-24 md:py-32 bg-background">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-accent font-medium tracking-[0.25em] uppercase text-xs">Gallery</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold mt-4 text-balance">
            A taste of the <em className="text-primary not-italic">Rawayat</em> experience
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[180px] md:auto-rows-[220px]">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setOpen(img.src)}
              className={`relative overflow-hidden rounded-xl group ${img.className}`}
            >
              <img src={img.src} alt={img.alt} loading="lazy" className="w-full h-full object-cover transition-smooth group-hover:scale-110" />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-smooth" />
            </button>
          ))}
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-md grid place-items-center p-4 animate-fade-in" onClick={() => setOpen(null)}>
          <button className="absolute top-6 right-6 w-12 h-12 rounded-full bg-card grid place-items-center shadow-card" aria-label="Close">
            <X />
          </button>
          <img src={open} alt="Preview" className="max-w-full max-h-[88vh] rounded-2xl shadow-warm animate-scale-in" />
        </div>
      )}
    </section>
  );
};
