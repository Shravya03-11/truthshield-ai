import { motion } from "framer-motion";
import { CheckCircle2, AlertTriangle, XCircle, ListChecks } from "lucide-react";
import type { Claim } from "@/lib/verify";

interface ClaimsListProps {
  claims: Claim[];
}

const LABEL_CONFIG = {
  Verified: { icon: CheckCircle2, color: "text-success", bg: "bg-success/10", border: "border-success/30", glow: "glow-success" },
  Uncertain: { icon: AlertTriangle, color: "text-warning", bg: "bg-warning/10", border: "border-warning/30", glow: "glow-warning" },
  "Possibly False": { icon: XCircle, color: "text-destructive", bg: "bg-destructive/10", border: "border-destructive/30", glow: "glow-danger" },
} as const;

export const ClaimsList = ({ claims }: ClaimsListProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="glass-strong rounded-3xl p-6 md:p-8"
    >
      <div className="flex items-center gap-2 mb-5">
        <ListChecks className="h-4 w-4 text-primary" />
        <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-muted-foreground">
          Claim breakdown
        </h3>
        <span className="text-xs font-mono text-muted-foreground ml-auto">
          {claims.length} claims
        </span>
      </div>

      <div className="grid gap-3">
        {claims.map((claim, i) => {
          const cfg = LABEL_CONFIG[claim.label];
          const Icon = cfg.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.07 }}
              className={`group p-4 rounded-2xl ${cfg.bg} border ${cfg.border} hover:scale-[1.01] transition-all`}
            >
              <div className="flex items-start gap-3">
                <Icon className={`h-5 w-5 ${cfg.color} shrink-0 mt-0.5`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className={`text-xs font-mono uppercase tracking-wider font-semibold ${cfg.color}`}>
                      {claim.label}
                    </span>
                    <span className="text-xs font-mono text-muted-foreground">
                      {claim.confidence}% confidence
                    </span>
                  </div>
                  <p className="text-sm text-foreground/90">{claim.text}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};
