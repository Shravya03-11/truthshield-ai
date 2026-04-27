import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

const STAGES = [
  "Parsing question…",
  "Generating answer…",
  "Extracting claims…",
  "Cross-checking facts…",
  "Scoring confidence…",
];

export const LoadingState = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="container max-w-3xl"
    >
      <div className="glass-strong rounded-3xl p-8 text-center">
        <div className="relative inline-flex">
          <div className="absolute inset-0 rounded-full gradient-primary blur-2xl opacity-60 animate-pulse-glow" />
          <div className="relative h-16 w-16 rounded-full gradient-primary flex items-center justify-center">
            <Loader2 className="h-7 w-7 animate-spin text-primary-foreground" />
          </div>
        </div>
        <div className="mt-6 space-y-2">
          {STAGES.map((s, i) => (
            <motion.p
              key={s}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.25 }}
              className="text-sm font-mono text-muted-foreground"
            >
              <span className="text-primary">→</span> {s}
            </motion.p>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
