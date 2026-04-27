import { motion } from "framer-motion";
import { Bot, Copy, Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface AnswerCardProps {
  question: string;
  answer: string;
}

export const AnswerCard = ({ question, answer }: AnswerCardProps) => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(answer);
    setCopied(true);
    toast.success("Answer copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-strong rounded-3xl p-6 md:p-8 relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />

      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 rounded-xl gradient-primary blur-md opacity-60" />
            <div className="relative h-10 w-10 rounded-xl gradient-primary flex items-center justify-center">
              <Bot className="h-5 w-5 text-primary-foreground" />
            </div>
          </div>
          <div>
            <p className="font-display font-semibold">AI Answer</p>
            <p className="text-xs text-muted-foreground font-mono">Generated response</p>
          </div>
        </div>
        <button
          onClick={copy}
          className="p-2 rounded-xl glass hover:scale-110 transition-transform"
          aria-label="Copy answer"
        >
          {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
        </button>
      </div>

      <div className="mb-4 p-3 rounded-2xl bg-muted/50 border border-border/50">
        <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider mb-1">Question</p>
        <p className="text-sm">{question}</p>
      </div>

      <p className="text-base leading-relaxed text-foreground/90">{answer}</p>
    </motion.div>
  );
};
