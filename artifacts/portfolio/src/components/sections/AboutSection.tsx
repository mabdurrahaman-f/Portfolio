import React from "react";
import { motion } from "framer-motion";
import { Briefcase, TrendingUp, ShieldCheck, Trophy } from "lucide-react";

const MILESTONES = [
  { year: "2018", title: "Started Digital Marketing Career at Top Agency", icon: Briefcase },
  { year: "2020", title: "Scaled 50+ Global Brands to 7-Figure Revenue", icon: TrendingUp },
  { year: "2022", title: "Founded Independent Marketing Consultancy", icon: ShieldCheck },
  { year: "2024", title: "$50M+ in Client Revenue Generated", icon: Trophy }
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 border-y border-border/50 bg-background/50 relative">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left: Image Placeholder */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-2xl blur-2xl" />
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-2xl glass-panel overflow-hidden border border-card-border p-2">
              <div className="w-full h-full rounded-xl bg-gradient-to-br from-card to-background flex flex-col items-center justify-center relative overflow-hidden">
                {/* Decorative grid */}
                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
                
                <div className="text-8xl font-serif font-bold bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/20">
                  AM
                </div>
                <div className="mt-8 text-muted-foreground uppercase tracking-widest text-sm font-medium">
                  Chief Strategist
                </div>
              </div>
            </div>
            
            {/* Floating badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -right-4 top-1/4 glass-panel p-4 rounded-xl border border-primary/30 shadow-xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  <Trophy className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Experience</div>
                  <div className="font-bold text-foreground">10+ Years</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Content & Timeline */}
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">The Strategist Behind the Revenue</h2>
            <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
              I don't sell vanity metrics. Clicks and impressions are meaningless unless they convert into pipeline and profit. For the past decade, I've engineered customer acquisition systems that turn ad spend into predictable revenue growth for the world's most ambitious brands.
            </p>

            <div className="relative border-l-2 border-primary/30 pl-8 space-y-12 ml-4">
              {MILESTONES.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ delay: i * 0.15 }}
                    className="relative"
                  >
                    <div className="absolute -left-[43px] top-0 w-8 h-8 rounded-full bg-background border-2 border-primary flex items-center justify-center text-primary shadow-[0_0_10px_rgba(0,212,255,0.3)]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="text-sm font-bold text-primary mb-1">{item.year}</div>
                    <h3 className="text-xl font-semibold text-foreground">{item.title}</h3>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-12 p-6 glass-panel rounded-xl border-l-4 border-l-secondary inline-block">
              <p className="text-xl font-serif italic text-foreground/90">
                "I don't just run campaigns — I build revenue machines."
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
