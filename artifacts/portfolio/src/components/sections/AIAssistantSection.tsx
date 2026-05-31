import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, User, Send, Sparkles } from "lucide-react";

type Message = {
  id: string;
  role: "user" | "ai";
  content: string;
  isTyping?: boolean;
};

const SUGGESTIONS = [
  { text: "How can I increase my sales?", reply: "To scale sales, we optimize the full funnel. First, we identify high-intent keywords to capture active buyers. Next, we deploy rigorous A/B testing on landing pages to maximize conversion rates. Finally, a robust retargeting strategy captures users who didn't buy on the first visit, bringing them back at a lower CPA." },
  { text: "Why is my ad not converting?", reply: "Low conversion often stems from a disconnect between the ad creative and the landing page experience. We analyze audience targeting precision, ensure the ad messaging directly addresses their pain points, and optimize the landing page for friction-less checkout or lead capture. Speed and clarity are paramount." },
  { text: "SEO strategy for my business?", reply: "A winning SEO strategy requires three pillars: Technical excellence (fast load times, perfect mobile experience), high-authority content that answers specific search intent, and a strategic backlink acquisition plan. We build content clusters that position your domain as the undisputed authority in your niche." },
  { text: "What is a good ROAS?", reply: "A 'good' ROAS depends entirely on your profit margins, but our baseline target for e-commerce is typically 4x-6x, and for B2B lead gen, we measure pipeline ROI rather than strict ROAS. We calculate your break-even point and engineer campaigns to consistently deliver profitable scale." }
];

export default function AIAssistantSection() {
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", role: "ai", content: "I'm Alex's AI strategist. Ask me anything about scaling your revenue, or select a question below." }
  ]);
  const [inputValue, setInputValue] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (text: string, predefinedReply?: string) => {
    if (!text.trim()) return;
    
    const newMsg: Message = { id: Date.now().toString(), role: "user", content: text };
    setMessages(prev => [...prev, newMsg]);
    setInputValue("");

    // Add typing indicator
    const typingId = (Date.now() + 1).toString();
    setMessages(prev => [...prev, { id: typingId, role: "ai", content: "", isTyping: true }]);

    setTimeout(() => {
      setMessages(prev => prev.filter(m => m.id !== typingId));
      const finalReply = predefinedReply || "That's an excellent question. While I'm an AI, Alex specializes in crafting bespoke strategies for challenges exactly like this. Let's schedule a call to dive deep into your specific unit economics.";
      setMessages(prev => [...prev, { id: (Date.now() + 2).toString(), role: "ai", content: finalReply }]);
    }, 1500);
  };

  return (
    <section id="ai-assistant" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4 text-primary">
              <Sparkles className="w-6 h-6" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ask My Marketing AI</h2>
            <p className="text-muted-foreground">Get instant strategic insights based on my proprietary playbooks.</p>
          </div>

          <div className="glass-panel rounded-2xl border border-card-border overflow-hidden flex flex-col h-[600px] shadow-[0_0_40px_rgba(0,0,0,0.5)]">
            {/* Header */}
            <div className="p-4 border-b border-card-border bg-card/40 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/50 text-primary">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold">Strategy AI</h3>
                <div className="text-xs text-green-400 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-green-500 inline-block animate-pulse" /> Online
                </div>
              </div>
            </div>

            {/* Chat area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6" ref={scrollRef}>
              {messages.map((msg) => (
                <div key={msg.id} className={`flex gap-4 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                    msg.role === "ai" 
                      ? "bg-primary/20 text-primary border border-primary/30" 
                      : "bg-secondary/20 text-secondary border border-secondary/30"
                  }`}>
                    {msg.role === "ai" ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                  </div>
                  
                  <div className={`max-w-[80%] rounded-2xl p-4 ${
                    msg.role === "user" 
                      ? "bg-secondary text-secondary-foreground rounded-tr-sm" 
                      : "bg-muted/50 border border-border rounded-tl-sm text-foreground"
                  }`}>
                    {msg.isTyping ? (
                      <div className="flex items-center gap-1 h-6">
                        <motion.div className="w-2 h-2 bg-primary/60 rounded-full" animate={{ y: [0, -5, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0 }} />
                        <motion.div className="w-2 h-2 bg-primary/60 rounded-full" animate={{ y: [0, -5, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }} />
                        <motion.div className="w-2 h-2 bg-primary/60 rounded-full" animate={{ y: [0, -5, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }} />
                      </div>
                    ) : (
                      <p className="leading-relaxed">{msg.content}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Suggestions */}
            {messages.length < 3 && (
              <div className="p-4 border-t border-card-border bg-card/20">
                <div className="text-xs text-muted-foreground mb-3 font-medium uppercase tracking-wider">Suggested Queries</div>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s, i) => (
                    <Button 
                      key={i} 
                      variant="outline" 
                      size="sm" 
                      onClick={() => handleSend(s.text, s.reply)}
                      className="bg-background/50 border-primary/20 hover:bg-primary/20 hover:text-primary transition-all text-xs"
                    >
                      {s.text}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Input area */}
            <div className="p-4 bg-card/60 border-t border-card-border">
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSend(inputValue); }}
                className="relative"
              >
                <Input 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask a strategic question..." 
                  className="w-full bg-background border-input pr-12 h-12 focus-visible:ring-primary"
                />
                <Button 
                  type="submit" 
                  size="icon" 
                  disabled={!inputValue.trim()}
                  className="absolute right-1 top-1 h-10 w-10 bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
