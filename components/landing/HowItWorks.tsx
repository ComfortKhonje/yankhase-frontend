"use client";

import React from "react";
import { motion } from "framer-motion";
import { Smartphone, Settings, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const steps = [
  {
    icon: <Smartphone size={32} />,
    title: "Connect your messaging channel",
    text: "Link your business messaging account to Yankhase in seconds.",
  },
  {
    icon: <Settings size={32} />,
    title: "Set your rules and responses",
    text: "Define what customers ask often and how you want to respond.",
  },
  {
    icon: <Zap size={32} />,
    title: "Yankhase handles the rest",
    text: "Customers get instant, consistent replies automatically 24/7.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center justify-center mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="secondary" className="mb-4">
              PROCESS
            </Badge>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900"
          >
            How it works
          </motion.h2>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {/* Connecting Line (Desktop Only) */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-[2px] bg-slate-100 z-0" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 + 0.2 }}
              className="relative z-10 flex flex-col items-center text-center group"
            >
              <div className="w-24 h-24 rounded-full bg-white border border-slate-100 shadow-xl shadow-slate-200/50 flex items-center justify-center mb-6 text-indigo-600 transition-transform duration-300 group-hover:scale-110 group-hover:border-indigo-100 group-hover:shadow-indigo-200/50">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {step.title}
              </h3>
              <p className="text-slate-600 max-w-xs mx-auto leading-relaxed">
                {step.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
