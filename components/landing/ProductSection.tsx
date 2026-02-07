"use client";

import React, { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle2, Zap, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const features = [
  "Automated replies to common questions",
  "Smart conversation routing",
  "Customer data captured automatically",
  "Works with messaging platforms you already use",
];

export default function ProductSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isInView = useInView(videoRef, { amount: 0.5 });

  useEffect(() => {
    if (isInView && videoRef.current) {
      videoRef.current.play().catch(e => console.log("Autoplay blocked:", e));
    } else if (videoRef.current) {
      videoRef.current.pause();
    }
  }, [isInView]);

  return (
    <section id="product" className="py-24 relative overflow-hidden bg-[#1E2328] text-white">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/20 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-primary/10 blur-[100px] rounded-full" />
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mb-6"
          >
            <Badge variant="neutral" className="bg-white/10 text-white border-white/20 hover:bg-white/20 transition-colors px-4 py-1">
              PRODUCT DEMO
            </Badge>
          </motion.div>

          <motion.h2
            className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight max-w-4xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            One system for handling <br />
            <span className="text-primary italic">customer conversations</span>
          </motion.h2>
          
          <motion.p
            className="text-lg text-gray-400 mb-10 leading-relaxed max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Experience how Yankhase orchestrates your customer interactions instantly, 
            providing a digital front desk that never sleeps.
          </motion.p>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-5xl mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {features.map((feature, idx) => (
              <div key={idx} className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span className="text-sm text-gray-300 font-medium">{feature}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Full Width Video Demo Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative group"
        >
          <div className="relative aspect-video w-full max-w-7xl mx-auto rounded-[2rem] overflow-hidden border border-white/10 bg-black shadow-2xl shadow-primary/10 group-hover:border-primary/30 transition-all duration-500">
            {/* Browser Header Visual */}
            <div className="absolute top-0 left-0 w-full h-10 bg-white/5 backdrop-blur-md border-b border-white/10 flex items-center px-6 gap-2 z-20">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-400/50" />
                <div className="w-3 h-3 rounded-full bg-green-400/50" />
              </div>
              <div className="flex-1 mx-4 h-6 rounded-md bg-white/5 border border-white/5 flex items-center px-3">
                <div className="w-32 h-2 rounded-full bg-white/10" />
              </div>
            </div>

            {/* Video Element */}
            <video
              ref={videoRef}
              muted
              playsInline
              loop
              className="w-full h-full object-cover pt-10"
              poster="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
            >
              <source src="/demo-video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {/* Overlay Play Indicator */}
            {!isInView && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] z-10">
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="w-20 h-20 rounded-full bg-primary/20 backdrop-blur-xl border border-primary/50 flex items-center justify-center shadow-[0_0_50px_rgba(31,138,122,0.5)]"
                >
                  <Play className="w-8 h-8 text-primary fill-primary" />
                </motion.div>
              </div>
            )}

            {/* Decorative Pulse */}
            <div className="absolute -bottom-2 -left-2 w-24 h-24 bg-primary/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          </div>

          {/* Floating Feature Label */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 right-10 hidden lg:flex items-center gap-3 px-6 py-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl z-30"
          >
            <div className="w-3 h-3 rounded-full bg-primary animate-ping" />
            <span className="text-sm font-semibold">Live System Demo</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
