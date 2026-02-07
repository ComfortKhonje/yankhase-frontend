"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { GlowCard } from "@/components/ui/glow-card";
import { Badge } from "@/components/ui/badge";
import { Clock, MessageSquare, MessageCircle, AlertCircle } from "lucide-react";

const problems = [
  {
    title: "Response Delays",
    description:
      "When staff are busy or offline, customers wait longer than they should — and some never get a reply.",
    icon: <Clock className="w-6 h-6" />,
    color: "blue" as const,
  },
  {
    title: "Leads Getting Lost",
    description:
      "Sales, support, and follow-ups all land in the same inbox with no structure or priority.",
    icon: <MessageSquare className="w-6 h-6" />,
    color: "purple" as const,
  },
  {
    title: "Inconsistent Support",
    description:
      "Different people reply differently, making it hard to maintain quality and trust at scale.",
    icon: <MessageCircle className="w-6 h-6" />,
    color: "green" as const,
  },
];

export default function ProblemSection() {
  return (
    <section className="py-24 relative overflow-hidden bg-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent" />
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mb-4"
          >
            <Badge variant="neutral" className="px-3 py-1 text-sm font-medium border-primary/20 bg-primary/5 text-primary">
              CHALLENGES
            </Badge>
          </motion.div>

          <motion.h2
            className="text-3xl md:text-5xl font-bold tracking-tight mb-6 max-w-3xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Customer Communication is Hard to Manage
          </motion.h2>

          <motion.p
            className="text-lg text-slate-600 max-w-2xl leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Growing businesses struggle with thousands of messages. Without the right system, 
            customer experience and sales conversion suffer.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              whileHover={{ y: -8 }}
              className="h-full group"
            >
              <GlowCard
                glowColor={problem.color}
                className="h-full p-8 flex flex-col items-start transition-all duration-300 bg-white border-gray-100 hover:border-primary/30"
                customSize={true}
                width="100%"
              >
                {/* Icon Container */}
                <div
                  className={cn(
                    "w-12 h-12 rounded-lg flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110",
                    {
                      "bg-blue-500/10 text-blue-500": problem.color === "blue",
                      "bg-purple-500/10 text-purple-500": problem.color === "purple",
                      "bg-green-500/10 text-green-500": problem.color === "green",
                    },
                  )}
                >
                  {problem.icon}
                </div>

                <div className="flex flex-col gap-3">
                  <h3 className="text-xl font-semibold text-foreground">
                    {problem.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-sm md:text-base font-medium">
                    {problem.description}
                  </p>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
