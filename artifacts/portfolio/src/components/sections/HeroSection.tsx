import React, { useState, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePosition({
      x: e.clientX,
      y: e.clientY,
    });
  };

  const headline = "AI-Powered Digital Marketing That Scales Revenue, Not Just Traffic".split(" ");

  return (
    <section 
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Background elements */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          background: `radial-gradient(circle 800px at ${mousePosition.x}px ${mousePosition.y}px, hsl(var(--primary) / 0.15), transparent 40%)`
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-background to-background" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Marketing Intelligence Platform
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            {headline.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="inline-block mr-3"
              >
                {word}
              </motion.span>
            ))}
          </h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
          >
            I don't just run campaigns — I build revenue machines. Partner with an elite strategist to transform your customer acquisition.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button size="lg" className="h-14 px-8 text-lg bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto shadow-[0_0_20px_rgba(0,212,255,0.3)]">
              Get Your Free Audit
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg w-full sm:w-auto glass-panel">
              View Case Studies
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Floating KPI Cards */}
      <div className="absolute top-1/4 left-[5%] hidden lg:block">
        <motion.div 
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="glass-panel p-4 rounded-xl border-primary/20 shadow-[0_0_15px_rgba(0,212,255,0.1)]"
        >
          <div className="text-sm text-muted-foreground font-medium">ROAS</div>
          <div className="text-2xl font-bold text-foreground">5.4x</div>
        </motion.div>
      </div>

      <div className="absolute bottom-1/3 right-[5%] hidden lg:block">
        <motion.div 
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="glass-panel p-4 rounded-xl border-secondary/20 shadow-[0_0_15px_rgba(124,58,237,0.1)]"
        >
          <div className="text-sm text-muted-foreground font-medium">Conv. Rate</div>
          <div className="text-2xl font-bold text-foreground">8.7%</div>
        </motion.div>
      </div>
    </section>
  );
}
