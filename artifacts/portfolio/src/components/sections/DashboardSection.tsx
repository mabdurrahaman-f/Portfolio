import React from "react";
import { motion } from "framer-motion";

export default function DashboardSection() {
  return (
    <section id="dashboard" className="py-24 bg-background relative z-10">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="glass-panel rounded-2xl p-6 md:p-10 border border-card-border"
        >
          <div className="flex flex-col md:flex-row items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold mb-2">Live Marketing Intelligence</h2>
              <p className="text-muted-foreground">Aggregated performance across client portfolio</p>
            </div>
            <div className="flex items-center gap-2 mt-4 md:mt-0">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <span className="text-sm font-medium">System Online</span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {[
              { label: "Revenue Growth", value: "+320%", color: "text-primary" },
              { label: "Ad ROI", value: "5.4x", color: "text-secondary" },
              { label: "Leads Generated", value: "12,500+", color: "text-primary" },
              { label: "Avg. Conv. Rate", value: "8.7%", color: "text-secondary" },
            ].map((stat, i) => (
              <div key={i} className="p-4 rounded-xl bg-muted/30 border border-border">
                <div className="text-sm text-muted-foreground mb-1">{stat.label}</div>
                <div className={`text-3xl font-bold ${stat.color}`}>{stat.value}</div>
              </div>
            ))}
          </div>

          {/* Placeholders for Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-64">
            <div className="lg:col-span-2 rounded-xl bg-muted/20 border border-border p-4 flex flex-col">
              <div className="text-sm font-medium mb-4">Revenue Trajectory</div>
              <div className="flex-1 w-full bg-gradient-to-t from-primary/10 to-transparent rounded-lg border-b-2 border-primary relative flex items-end">
                <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/50">Chart Visualization</div>
              </div>
            </div>
            <div className="rounded-xl bg-muted/20 border border-border p-4 flex flex-col">
              <div className="text-sm font-medium mb-4">Traffic Sources</div>
              <div className="flex-1 flex items-center justify-center">
                <div className="w-32 h-32 rounded-full border-8 border-primary border-t-secondary border-r-secondary/50"></div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
