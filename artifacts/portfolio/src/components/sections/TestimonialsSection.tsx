import React, { useEffect, useState, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Star, ShieldCheck } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Sarah M.",
    role: "CEO, TechVentures",
    quote: "Alex tripled our ROAS in 60 days. Best marketing investment we've made.",
    initials: "SM",
    color: "from-blue-500 to-cyan-500"
  },
  {
    name: "James K.",
    role: "Founder, EcomBrand",
    quote: "Our revenue grew 280% in 6 months. Absolutely extraordinary results that changed our trajectory.",
    initials: "JK",
    color: "from-violet-500 to-purple-500"
  },
  {
    name: "Priya S.",
    role: "CMO, SaaSCo",
    quote: "The SEO strategy alone generated $2M in pipeline in 90 days. A true master of the craft.",
    initials: "PS",
    color: "from-orange-500 to-red-500"
  },
  {
    name: "Robert L.",
    role: "Owner, Restaurant Group",
    quote: "From zero digital presence to full bookings every weekend. He built our entire digital engine.",
    initials: "RL",
    color: "from-emerald-500 to-teal-500"
  }
];

const BADGES = [
  "Google Partner", "Meta Business Partner", "HubSpot Certified", "Shopify Expert"
];

export default function TestimonialsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    const timer = setInterval(() => {
      scrollNext();
    }, 4000);
    return () => clearInterval(timer);
  }, [scrollNext]);

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-secondary/5 via-background to-background pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Client Verdicts</h2>
          <p className="text-xl text-muted-foreground">What happens when you align strategy with execution.</p>
        </div>

        <div className="max-w-5xl mx-auto overflow-hidden py-10" ref={emblaRef}>
          <div className="flex -ml-4">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%] pl-4 min-w-0">
                <div className="glass-panel p-8 rounded-2xl border border-card-border h-full flex flex-col justify-between hover:border-secondary/50 transition-colors">
                  <div>
                    <div className="flex gap-1 mb-6 text-yellow-400">
                      {[1, 2, 3, 4, 5].map(star => <Star key={star} fill="currentColor" className="w-4 h-4" />)}
                    </div>
                    <p className="text-lg italic text-foreground/90 mb-8">"{t.quote}"</p>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center font-bold text-white shadow-lg`}>
                      {t.initials}
                    </div>
                    <div>
                      <div className="font-bold">{t.name}</div>
                      <div className="text-sm text-muted-foreground">{t.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-4">
          {BADGES.map((badge, i) => (
            <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm font-medium">
              <ShieldCheck className="w-4 h-4" />
              {badge}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
