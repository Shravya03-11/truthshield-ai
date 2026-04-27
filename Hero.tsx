import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export const Hero = () => {
  return (
    <section className="container pt-12 pb-8 text-center relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-6"
      >
        <Sparkles className="h-3.5 w-3.5 text-primary" />
        <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
          Trust layer for AI answers
        </span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="font-display text-5xl md:text-7xl font-bold tracking-tight"
      >
        <span className="neon-text">TruthShield AI</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mt-5 max-w-2xl mx-auto text-base md:text-lg text-muted-foreground"
      >
        Verify any AI-generated answer in real time. Get a confidence score, claim-level
        analysis, hallucination alerts, and a safer, filtered response — all in one glance.
      </motion.p>
    </section>
  );
};
