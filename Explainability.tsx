import { motion } from "framer-motion";
import { Lightbulb } from "lucide-react";

interface ExplainabilityProps {
  notes: string[];
}

export const Explainability = ({ notes }: ExplainabilityProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="glass-strong rounded-3xl p-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb className="h-4 w-4 text-primary" />
        <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-muted-foreground">
          Why this score?
        </h3>
      </div>
      <ul className="space-y-2">
        {notes.map((n, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25 + i * 0.05 }}
            className="flex items-start gap-2 text-sm text-foreground/85"
          >
            <span className="text-primary font-mono mt-0.5">▸</span>
            <span>{n}</span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
};
