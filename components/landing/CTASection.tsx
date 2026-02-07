"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden bg-slate-900 border-t border-slate-800">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-indigo-500/20 rounded-full blur-[100px] -mt-64 z-0 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[800px] h-[400px] bg-purple-500/10 rounded-full blur-[80px] -mb-32 z-0 pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-8 leading-tight">
            Spend less time replying.<br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400 bg-[200%_auto] animate-gradient">
                More time running your business.
            </span>
          </h2>
          
          <div className="flex flex-col items-center gap-6 mt-12">
            <Link href="/dashboard/inbox">
               <Button 
                size="lg" 
                className="h-14 px-8 text-lg rounded-full shadow-2xl shadow-indigo-500/20"
               >
                 Get Started
               </Button>
            </Link>
            <p className="text-slate-400 text-sm">
               No credit card required
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
