import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle } from "lucide-react";

interface HallucinationAlertProps {
  show: boolean;
}

export const HallucinationAlert = ({ show }: HallucinationAlertProps) => {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: -10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.95 }}
          className="glass-strong rounded-2xl p-4 border border-destructive/40 flex items-center gap-3 glow-danger"
        >
          <div className="relative shrink-0">
            <div className="absolute inset-0 rounded-lg gradient-danger blur-md opacity-70 animate-pulse-glow" />
            <div className="relative h-9 w-9 rounded-lg gradient-danger flex items-center justify-center">
              <AlertTriangle className="h-5 w-5 text-white" />
            </div>
          </div>
          <div className="flex-1">
            <p className="font-semibold text-sm text-destructive">Possible hallucination detected</p>
            <p className="text-xs text-muted-foreground">
              The model used absolute language or made low-confidence claims. Verify before trusting.
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
