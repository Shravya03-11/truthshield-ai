import { motion } from "framer-motion";
import { History, RotateCcw } from "lucide-react";
import type { VerificationResult } from "@/lib/verify";

interface HistoryPanelProps {
  history: VerificationResult[];
  onSelect: (item: VerificationResult) => void;
}

export const HistoryPanel = ({ history, onSelect }: HistoryPanelProps) => {
  if (!history.length) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="container max-w-5xl"
    >
      <div className="glass rounded-3xl p-5">
        <div className="flex items-center gap-2 mb-3">
          <History className="h-4 w-4 text-primary" />
          <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-muted-foreground">
            Recent queries
          </h3>
        </div>
        <div className="grid gap-2 md:grid-cols-3">
          {history.map((h) => (
            <button
              key={h.timestamp}
              onClick={() => onSelect(h)}
              className="group text-left p-3 rounded-2xl bg-muted/30 border border-border/50 hover:border-primary/50 hover:scale-[1.02] transition-all"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-mono text-muted-foreground">
                  {h.confidence}% · {h.risk}
                </span>
                <RotateCcw className="h-3 w-3 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <p className="text-sm line-clamp-2 text-foreground/90">{h.question}</p>
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
