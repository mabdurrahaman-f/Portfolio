import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, Target, Share2, Filter, Mail, BarChart2, Layers } from "lucide-react";

const SERVICES = [
  { icon: TrendingUp, title: "SEO Growth Strategy", desc: "Rank #1 and capture organic traffic that converts" },
  { icon: Target, title: "Google Ads", desc: "ROI-focused campaigns that turn clicks into customers" },
  { icon: Share2, title: "Facebook/Instagram Ads", desc: "Social ads that scale revenue predictably" },
  { icon: Filter, title: "Funnel Optimization", desc: "Convert more visitors without spending more on traffic" },
  { icon: Mail, title: "Email Marketing", desc: "Automated sequences that nurture and sell 24/7" },
  { icon: BarChart2, title: "CRO", desc: "Data-driven testing that increases conversion rates" },
  { icon: Layers, title: "Brand Strategy", desc: "Build a brand that commands premium pricing" }
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Growth Architecture</h2>
          <p className="text-xl text-muted-foreground">Elite capabilities engineered for one outcome: maximizing your bottom line.</p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {SERVICES.map((srv, i) => {
            const Icon = srv.icon;
            return (
              <motion.div 
                key={i} 
                variants={itemVariants}
                className="group relative h-full"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative h-full glass-panel p-8 rounded-2xl border border-card-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 cursor-default flex flex-col">
                  <div className="w-14 h-14 rounded-xl bg-card border border-border flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary/20 group-hover:text-primary transition-all duration-300 shadow-sm">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{srv.title}</h3>
                  <p className="text-muted-foreground leading-relaxed flex-1">{srv.desc}</p>
                </div>
              </motion.div>
            );
          })}
          
          {/* CTA Card to fill grid */}
          <motion.div variants={itemVariants} className="h-full">
            <div className="h-full rounded-2xl bg-gradient-to-br from-primary to-secondary p-[1px]">
              <div className="h-full rounded-[15px] bg-card p-8 flex flex-col items-center justify-center text-center">
                <h3 className="text-xl font-bold mb-4">Need a Custom Strategy?</h3>
                <p className="text-muted-foreground mb-6">Every business is unique. Let's architect a bespoke plan.</p>
                <button className="text-primary font-semibold hover:underline flex items-center gap-2">
                  Book Consultation <TrendingUp className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
