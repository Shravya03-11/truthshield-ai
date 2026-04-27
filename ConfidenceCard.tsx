import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { TrendingUp } from "lucide-react";

interface ConfidenceCardProps {
  score: number;
}

export const ConfidenceCard = ({ score }: ConfidenceCardProps) => {
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    let raf: number;
    const start = performance.now();
    const duration = 1200;
    const animate = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplayScore(Math.round(score * eased));
      if (p < 1) raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [score]);

  const color = score >= 75 ? "success" : score >= 50 ? "warning" : "destructive";
  const gradientClass = color === "success" ? "gradient-success" : color === "warning" ? "gradient-warning" : "gradient-danger";
  const glowClass = color === "success" ? "glow-success" : color === "warning" ? "glow-warning" : "glow-danger";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-strong rounded-3xl p-6 hover:scale-[1.02] transition-transform"
    >
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="h-4 w-4 text-primary" />
        <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-muted-foreground">
          Confidence
        </h3>
      </div>

      <div className="flex items-end gap-2 mb-4">
        <span className="font-display text-5xl font-bold tabular-nums neon-text">
          {displayScore}
        </span>
        <span className="text-xl text-muted-foreground mb-2 font-mono">%</span>
      </div>

      <div className="relative h-3 rounded-full bg-muted overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className={`h-full rounded-full ${gradientClass} ${glowClass} relative`}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
        </motion.div>
      </div>

      <p className="mt-3 text-xs text-muted-foreground">
        {score >= 75 ? "High confidence in this response." : score >= 50 ? "Moderate confidence — verify key facts." : "Low confidence — treat with caution."}
      </p>
    </motion.div>
  );
};
