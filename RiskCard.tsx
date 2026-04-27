import { motion } from "framer-motion";
import { ShieldAlert, ShieldCheck, ShieldQuestion } from "lucide-react";
import type { RiskLevel } from "@/lib/verify";

interface RiskCardProps {
  risk: RiskLevel;
}

const CONFIG: Record<RiskLevel, { icon: typeof ShieldCheck; gradient: string; glow: string; desc: string; color: string }> = {
  Low: {
    icon: ShieldCheck,
    gradient: "gradient-success",
    glow: "glow-success",
    desc: "Generally safe topic. Standard verification applied.",
    color: "text-success",
  },
  Medium: {
    icon: ShieldQuestion,
    gradient: "gradient-warning",
    glow: "glow-warning",
    desc: "Topic may contain debated facts. Cross-check sources.",
    color: "text-warning",
  },
  High: {
    icon: ShieldAlert,
    gradient: "gradient-danger",
    glow: "glow-danger",
    desc: "High-stakes topic (medical/legal/financial). Verify with experts.",
    color: "text-destructive",
  },
};

export const RiskCard = ({ risk }: RiskCardProps) => {
  const cfg = CONFIG[risk];
  const Icon = cfg.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 }}
      className="glass-strong rounded-3xl p-6 hover:scale-[1.02] transition-transform"
    >
      <div className="flex items-center gap-2 mb-4">
        <ShieldAlert className="h-4 w-4 text-primary" />
        <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-muted-foreground">
          Risk level
        </h3>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <div className={`absolute inset-0 rounded-2xl ${cfg.gradient} blur-xl opacity-60`} />
          <div className={`relative h-16 w-16 rounded-2xl ${cfg.gradient} flex items-center justify-center ${cfg.glow}`}>
            <Icon className="h-7 w-7 text-white" />
          </div>
        </div>
        <div>
          <p className={`font-display text-3xl font-bold ${cfg.color}`}>{risk}</p>
          <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">Risk tier</p>
        </div>
      </div>

      <p className="mt-4 text-xs text-muted-foreground">{cfg.desc}</p>
    </motion.div>
  );
};
