"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MoveRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { Badge } from "../ui/badge";

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);

  const rotatingPhrases = useMemo(
    () => ["Responding", "Organizing", "Following up"],
    [],
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) =>
        prev === rotatingPhrases.length - 1 ? 0 : prev + 1,
      );
    }, 2200);

    return () => clearInterval(interval);
  }, [rotatingPhrases.length]);
  return (
    <section className="w-full min-h-screen flex flex-col justify-center items-center pt-30 pb-10 overflow-hidden relative">
      <div className="container mx-auto px-4">
        <motion.div
          className="flex flex-col items-center gap-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, staggerChildren: 0.1 }}
        >
          <motion.h1
            className="text-4xl md:text-7xl font-medium tracking-tight max-w-5xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex items-center gap-2 justify-center mb-4">
              <span className="text-xl font-bold text-primary hover:opacity-80 transition-opacity">
                Yankhase
              </span>
              <Badge variant="default" className="hidden sm:flex">
                Beta
              </Badge>
            </div>
            Manage Customer Messages Without Being Online All Day
            <span className="relative block h-[1.2em] overflow-hidden mt-2">
              {rotatingPhrases.map((phrase, index) => (
                <motion.span
                  key={phrase}
                  className="absolute inset-0 flex items-center justify-center font-semibold"
                  initial={{ opacity: 0, y: 40 }}
                  animate={
                    index === titleIndex
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: -40 }
                  }
                  transition={{ duration: 0.4 }}
                >
                  {phrase}
                </motion.span>
              ))}
            </span>
          </motion.h1>

          <motion.p
            className="text-base md:text-lg text-muted-foreground max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            Yankhase helps service businesses handle customer conversations
            automatically, while keeping full control when it matters.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Button size="lg" variant="primary">
              Get Started <MoveRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="secondary">
              See how it works
            </Button>
          </motion.div>
        </motion.div>
      </div>
      <BackgroundBeams />
    </section>
  );
}
