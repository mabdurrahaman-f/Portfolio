import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";

const POSTS = [
  {
    category: "AI Marketing",
    title: "10 AI Marketing Strategies Dominating 2025",
    excerpt: "How predictive modeling and LLMs are fundamentally altering campaign structures and budget allocation.",
    readTime: "5 min read",
    color: "bg-primary/20 text-primary border-primary/30"
  },
  {
    category: "Google Ads",
    title: "Why Your Google Ads Aren't Converting (And How to Fix It)",
    excerpt: "The exact audit framework we use to identify ad waste, fix attribution gaps, and revive stalled campaigns.",
    readTime: "8 min read",
    color: "bg-secondary/20 text-secondary border-secondary/30"
  },
  {
    category: "SEO",
    title: "The Ultimate SEO Playbook for E-Commerce Brands",
    excerpt: "Moving beyond basic keywords: how to construct topical maps that capture high-intent transactional search.",
    readTime: "12 min read",
    color: "bg-emerald-500/20 text-emerald-500 border-emerald-500/30"
  }
];

export default function BlogSection() {
  return (
    <section id="blog" className="py-24 border-t border-border bg-card/10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Strategic Insights</h2>
            <p className="text-xl text-muted-foreground">Tactical breakdowns from the frontlines of digital growth.</p>
          </div>
          <button className="text-primary font-medium hover:underline flex items-center gap-2 group">
            View All Intel <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {POSTS.map((post, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel rounded-2xl border border-card-border overflow-hidden group cursor-pointer hover:border-muted-foreground/50 transition-colors flex flex-col h-full"
            >
              <div className="h-48 bg-muted relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-card to-muted z-10" />
                {/* Abstract pattern placeholder */}
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)', backgroundSize: '20px 20px' }} />
                <div className={`absolute top-4 left-4 z-20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${post.color}`}>
                  {post.category}
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4 font-medium">
                  <Clock className="w-3 h-3" /> {post.readTime}
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors leading-tight">{post.title}</h3>
                <p className="text-muted-foreground leading-relaxed flex-1">{post.excerpt}</p>
                
                <div className="mt-6 flex items-center gap-2 text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                  Read Intel <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
