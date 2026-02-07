"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Sliders, History, UserCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    title: "Decide Automation",
    text: "You set the rules for what gets answered automatically.",
    icon: <Sliders className="w-6 h-6" />,
  },
  {
    title: "Review Anytime",
    text: "Check history and intervene in conversations at any moment.",
    icon: <History className="w-6 h-6" />,
  },
  {
    title: "Human Takeover",
    text: "Switch to manual mode instantly for sensitive chats.",
    icon: <UserCheck className="w-6 h-6" />,
  },
];

export default function TrustSection() {
  return (
    <section className="py-24 bg-white border-t border-slate-100 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex p-3 rounded-full bg-green-50 text-green-600 ring-1 ring-green-100"
          >
            <ShieldCheck size={32} />
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4"
          >
            You stay in control
          </motion.h2>
          <motion.p
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.5, delay: 0.2 }}
             className="text-slate-600 max-w-xl mx-auto"
          >
              Automation shouldn't be scary. We give you full visibility and the power to step in whenever you need.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
              className="text-center group"
            >
              <div className="bg-slate-50 w-16 h-16 rounded-2xl mx-auto flex items-center justify-center mb-6 text-slate-700 transition-colors duration-300 group-hover:bg-indigo-50 group-hover:text-indigo-600">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-slate-600 leading-relaxed px-4">
                {feature.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
