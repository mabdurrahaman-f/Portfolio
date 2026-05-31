import React from "react";
import Navbar from "@/components/sections/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import DashboardSection from "@/components/sections/DashboardSection";
import AIAssistantSection from "@/components/sections/AIAssistantSection";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import CaseStudiesSection from "@/components/sections/CaseStudiesSection";
import ToolsSection from "@/components/sections/ToolsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ContactSection from "@/components/sections/ContactSection";
import BlogSection from "@/components/sections/BlogSection";
import Footer from "@/components/sections/Footer";
import WhatsAppButton from "@/components/sections/WhatsAppButton";

export default function HomePage() {
  return (
    <div className="relative w-full min-h-screen bg-background text-foreground selection:bg-primary/30">
      <Navbar />
      <main>
        <HeroSection />
        <DashboardSection />
        <AIAssistantSection />
        <AboutSection />
        <ServicesSection />
        <CaseStudiesSection />
        <ToolsSection />
        <TestimonialsSection />
        <ContactSection />
        <BlogSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
