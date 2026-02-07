"use client";

import React from "react";
import { motion } from "framer-motion";
import { Tag, HelpCircle, Calendar, Repeat } from "lucide-react";
import { GlowCard } from "@/components/ui/glow-card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const cases = [
  {
    icon: <Tag className="w-6 h-6" />,
    title: "Sales enquiries",
    text: "Respond to pricing, availability, and product questions instantly.",
    color: "blue" as const,
  },
  {
    icon: <HelpCircle className="w-6 h-6" />,
    title: "Customer support",
    text: "Handle FAQs and route complex issues to human agents.",
    color: "indigo" as const,
  },
  {
    icon: <Calendar className="w-6 h-6" />,
    title: "Bookings & requests",
    text: "Collect appointment details before you even join the chat.",
    color: "violet" as const,
  },
  {
    icon: <Repeat className="w-6 h-6" />,
    title: "Follow-ups",
    text: "Keep conversations moving without manual chasing.",
    color: "purple" as const,
  },
];

export default function UseCases() {
  return (
    <section id="use-cases" className="py-24 bg-slate-50 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100/40 via-transparent to-transparent -z-10" />

      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="outline" className="mb-4 bg-white/50 backdrop-blur-sm border-slate-200">
              VERSATILITY
            </Badge>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 max-w-2xl"
          >
            Built for everyday business conversations
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {cases.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
              whileHover={{ y: -5 }}
              className="h-full"
            >
              <GlowCard
                glowColor={item.color as any}
                className="h-full p-6 flex flex-col items-start bg-white border-slate-200/60 shadow-sm hover:shadow-md transition-all duration-300"
                customSize={true}
                width="100%"
              >
                <div
                  className={cn(
                    "w-12 h-12 rounded-lg flex items-center justify-center mb-6 transition-transform duration-300",
                    {
                      "bg-blue-100 text-blue-600": item.color === "blue",
                      "bg-indigo-100 text-indigo-600": item.color === "indigo",
                      "bg-violet-100 text-violet-600": item.color === "violet",
                      "bg-purple-100 text-purple-600": item.color === "purple",
                    }
                  )}
                >
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.text}
                </p>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
