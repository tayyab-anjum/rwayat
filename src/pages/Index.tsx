import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Dishes } from "@/components/site/Dishes";
import { Menu } from "@/components/site/Menu";
import { Gallery } from "@/components/site/Gallery";
import { Reviews } from "@/components/site/Reviews";
import { PopularTimes } from "@/components/site/PopularTimes";
import { OrderCTA } from "@/components/site/OrderCTA";
import { Visit } from "@/components/site/Visit";
import { Footer } from "@/components/site/Footer";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    document.title = "Rawayat Restaurant & Caterers — Best Breakfast in Faisalabad";
    const desc = "Authentic Pakistani breakfast in Faisalabad. Famous for Nihari, Halwa Puri, Murgh Channay & Sweet Lassi. Dine-in, takeout & Foodpanda delivery.";
    let m = document.querySelector('meta[name="description"]');
    if (!m) { m = document.createElement('meta'); m.setAttribute('name', 'description'); document.head.appendChild(m); }
    m.setAttribute('content', desc);

    const ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Restaurant",
      "name": "Rawayat Restaurant & Caterers",
      "image": "/og.jpg",
      "address": { "@type": "PostalAddress", "streetAddress": "208 Chak 208 Rd, Zia Colony", "addressLocality": "Faisalabad", "postalCode": "38000", "addressCountry": "PK" },
      "telephone": "+92-322-8046767",
      "servesCuisine": ["Pakistani", "Breakfast", "Desi"],
      "priceRange": "Rs 1–1,000",
      "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.8", "reviewCount": "106" },
      "openingHours": "Mo-Su 06:00-14:00"
    });
    document.head.appendChild(ld);
    return () => { document.head.removeChild(ld); };
  }, []);

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Dishes />
      <Menu />
      <Reviews />
      <Gallery />
      <PopularTimes />
      <OrderCTA />
      <Visit />
      <Footer />
    </main>
  );
};

export default Index;
