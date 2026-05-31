import React from "react";
import { motion } from "framer-motion";
import { 
  SiGoogleads, SiMeta, SiGoogleanalytics, SiGoogletagmanager, 
  SiSemrush, SiHubspot, SiMailchimp, SiZapier, SiLooker 
} from "react-icons/si";
import { Search } from "lucide-react";

const TOOLS = [
  { icon: SiGoogleads, name: "Google Ads" },
  { icon: SiMeta, name: "Meta Ads" },
  { icon: SiGoogleanalytics, name: "GA4" },
  { icon: SiGoogletagmanager, name: "GTM" },
  { icon: SiSemrush, name: "SEMrush" },
  { icon: Search, name: "Ahrefs" },
  { icon: SiHubspot, name: "HubSpot" },
  { icon: SiMailchimp, name: "Mailchimp" },
  { icon: SiZapier, name: "Zapier" },
  { icon: SiLooker, name: "Looker Studio" }
];

export default function ToolsSection() {
  return (
    <section id="tools" className="py-24 border-y border-border bg-card/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">The Tech Stack</h2>
          <p className="text-muted-foreground">Enterprise-grade tools for enterprise-grade growth.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 max-w-5xl mx-auto">
          {TOOLS.map((tool, i) => {
            const Icon = tool.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="flex items-center gap-3 px-6 py-4 rounded-xl glass-panel border border-card-border hover:border-primary/50 hover:shadow-[0_0_20px_rgba(0,212,255,0.2)] transition-all cursor-default"
              >
                <Icon className="w-6 h-6 text-foreground/80" />
                <span className="font-medium text-foreground/90">{tool.name}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
