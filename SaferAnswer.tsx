import { motion } from "framer-motion";
import { Shield, Copy, Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface SaferAnswerProps {
  text: string;
}

export const SaferAnswer = ({ text }: SaferAnswerProps) => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success("Safer answer copied");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="glass-strong rounded-3xl p-6 md:p-8 relative overflow-hidden border border-success/30"
    >
      <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full gradient-success opacity-20 blur-3xl" />

      <div className="relative flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 rounded-xl gradient-success blur-md opacity-60" />
            <div className="relative h-10 w-10 rounded-xl gradient-success flex items-center justify-center glow-success">
              <Shield className="h-5 w-5 text-white" />
            </div>
          </div>
          <div>
            <p className="font-display font-semibold">Safer answer</p>
            <p className="text-xs text-muted-foreground font-mono">Verified claims only</p>
          </div>
        </div>
        <button
          onClick={copy}
          className="p-2 rounded-xl glass hover:scale-110 transition-transform"
          aria-label="Copy safer answer"
        >
          {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
        </button>
      </div>

      <p className="relative text-base leading-relaxed text-foreground/90">{text}</p>
    </motion.div>
  );
};
