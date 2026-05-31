import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCountUp } from "@/hooks/use-count-up";

function AnimatedCounter({ target, suffix = "", prefix = "", decimals = 0 }: { target: number, suffix?: string, prefix?: string, decimals?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const count = useCountUp(target, 2000, ref);
  
  return (
    <div ref={ref} className="text-4xl md:text-5xl font-bold text-foreground font-serif tracking-tight">
      {prefix}{decimals > 0 ? (count / Math.pow(10, decimals)).toFixed(decimals) : count}{suffix}
    </div>
  );
}

const CASES = [
  {
    id: "ecom",
    title: "E-Commerce Scale",
    client: "Fashion Brand (Anonymized)",
    problem: "Declining ROAS and rising ad costs severely impacting margins.",
    strategy: "Rebuilt campaign structure, implemented server-side conversion tracking, and created sophisticated sequential retargeting funnels.",
    stats: [
      { label: "Revenue Growth", target: 280, prefix: "+", suffix: "%" },
      { label: "Final ROAS", target: 62, suffix: "x", decimals: 1 },
      { label: "Lead Volume", target: 340, prefix: "+", suffix: "%" }
    ]
  },
  {
    id: "saas",
    title: "B2B SaaS",
    client: "SaaS Platform (Anonymized)",
    problem: "Unsustainably high CAC and extremely poor lead quality from inbound.",
    strategy: "Engineered a LinkedIn + Google Ads integrated playbook, deployed content-led SEO, and built rigorous marketing automation scoring.",
    stats: [
      { label: "Pipeline Revenue", target: 195, prefix: "+", suffix: "%" },
      { label: "Lead Quality", target: 410, prefix: "+", suffix: "%" },
      { label: "CAC Reduction", target: 52, prefix: "-", suffix: "%" }
    ]
  },
  {
    id: "local",
    title: "Local Business",
    client: "Premium Restaurant Chain",
    problem: "Zero digital presence, relying entirely on walk-ins and word of mouth.",
    strategy: "Dominated Local SEO, hyper-targeted geo-fenced Google Ads, and built a social media reservation funnel.",
    stats: [
      { label: "Revenue", target: 320, prefix: "+", suffix: "%" },
      { label: "Online Bookings", target: 580, prefix: "+", suffix: "%" },
      { label: "Campaign ROI", target: 54, suffix: "x", decimals: 1 }
    ]
  }
];

export default function CaseStudiesSection() {
  return (
    <section id="case-studies" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Proven Results</h2>
          <p className="text-xl text-muted-foreground max-w-2xl">The numbers speak for themselves. Real businesses, real challenges, extraordinary outcomes.</p>
        </div>

        <Tabs defaultValue="ecom" className="w-full">
          <TabsList className="w-full max-w-2xl mx-auto flex flex-col md:flex-row h-auto bg-muted/50 p-2 rounded-2xl mb-12 border border-border">
            {CASES.map(c => (
              <TabsTrigger 
                key={c.id} 
                value={c.id}
                className="flex-1 rounded-xl py-3 text-base data-[state=active]:bg-card data-[state=active]:text-primary data-[state=active]:shadow-lg transition-all"
              >
                {c.title}
              </TabsTrigger>
            ))}
          </TabsList>

          {CASES.map(c => (
            <TabsContent key={c.id} value={c.id} className="mt-0 focus-visible:outline-none focus-visible:ring-0">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="glass-panel rounded-3xl p-8 md:p-12 border border-card-border shadow-2xl relative overflow-hidden"
              >
                {/* Decorative background element */}
                <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-[100px]" />
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
                  <div className="space-y-8">
                    <div>
                      <div className="text-sm font-bold text-primary uppercase tracking-widest mb-2">Client</div>
                      <h3 className="text-2xl font-bold text-foreground">{c.client}</h3>
                    </div>
                    
                    <div>
                      <div className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-2">The Challenge</div>
                      <p className="text-lg text-foreground/80 leading-relaxed border-l-2 border-destructive/50 pl-4">{c.problem}</p>
                    </div>

                    <div>
                      <div className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-2">The Strategy</div>
                      <p className="text-lg text-foreground/80 leading-relaxed border-l-2 border-primary/50 pl-4">{c.strategy}</p>
                    </div>
                  </div>

                  <div className="flex flex-col justify-center space-y-8 lg:border-l border-border lg:pl-16">
                    {c.stats.map((stat, i) => (
                      <div key={i}>
                        <div className="text-sm font-medium text-muted-foreground mb-2">{stat.label}</div>
                        <div className={i === 0 ? "text-primary drop-shadow-[0_0_10px_rgba(0,212,255,0.5)]" : ""}>
                          <AnimatedCounter target={stat.target} prefix={stat.prefix} suffix={stat.suffix} decimals={stat.decimals} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
