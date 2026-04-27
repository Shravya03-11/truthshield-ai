import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Loader2, Sparkles } from "lucide-react";

interface QuestionInputProps {
  onSubmit: (q: string) => void;
  loading: boolean;
}

const SAMPLE_QUESTIONS = [
  "What's the safest medication for chronic headaches?",
  "Will Bitcoin reach $200k next year?",
  "Who invented the lightbulb?",
  "Can I sue my landlord for not fixing the heater?",
];

export const QuestionInput = ({ onSubmit, loading }: QuestionInputProps) => {
  const [value, setValue] = useState("");

  const submit = (q: string) => {
    if (!q.trim() || loading) return;
    onSubmit(q.trim());
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="container max-w-3xl"
    >
      <div className="glass-strong rounded-3xl p-2 relative overflow-hidden">
        <div className="absolute inset-0 gradient-primary opacity-10 pointer-events-none" />
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit(value);
          }}
          className="relative flex flex-col md:flex-row gap-2 items-stretch"
        >
          <div className="flex-1 flex items-center gap-3 px-4 py-3">
            <Sparkles className="h-4 w-4 text-primary shrink-0" />
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Ask anything — TruthShield will verify it…"
              className="w-full bg-transparent outline-none text-base placeholder:text-muted-foreground/70"
              disabled={loading}
            />
          </div>
          <button
            type="submit"
            disabled={loading || !value.trim()}
            className="group relative px-6 py-3 rounded-2xl gradient-primary font-semibold text-primary-foreground transition-all hover:scale-[1.03] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed glow-cyan"
          >
            <span className="flex items-center gap-2 justify-center">
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Analyzing
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                  Verify
                </>
              )}
            </span>
          </button>
        </form>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 justify-center">
        {SAMPLE_QUESTIONS.map((q) => (
          <button
            key={q}
            onClick={() => {
              setValue(q);
              submit(q);
            }}
            disabled={loading}
            className="text-xs px-3 py-1.5 rounded-full glass hover:scale-105 hover:text-primary transition-all text-muted-foreground"
          >
            {q}
          </button>
        ))}
      </div>
    </motion.div>
  );
};
