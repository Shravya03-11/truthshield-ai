import { motion } from "framer-motion";
import { ScanText, TrendingUp, TrendingDown, Minus } from "lucide-react";
import type { SentenceSignal, SignalKind } from "@/lib/verify";

interface SentenceExplainabilityProps {
  signals: SentenceSignal[];
}

const KIND_STYLE: Record<SignalKind, { bg: string; text: string; ring: string; label: string }> = {
  "risk-high": {
    bg: "bg-destructive/20",
    text: "text-destructive",
    ring: "ring-destructive/50",
    label: "high-risk",
  },
  "risk-medium": {
    bg: "bg-warning/20",
    text: "text-warning",
    ring: "ring-warning/40",
    label: "topical",
  },
  hallucination: {
    bg: "bg-destructive/25",
    text: "text-destructive",
    ring: "ring-destructive/60",
    label: "absolute",
  },
  hedge: {
    bg: "bg-success/20",
    text: "text-success",
    ring: "ring-success/40",
    label: "hedge",
  },
  number: {
    bg: "bg-primary/20",
    text: "text-primary",
    ring: "ring-primary/40",
    label: "number",
  },
};

function renderHighlighted(signal: SentenceSignal) {
  const { text, hits } = signal;
  if (!hits.length) return <span>{text}</span>;

  const parts: JSX.Element[] = [];
  let cursor = 0;
  hits.forEach((h, i) => {
    if (h.start < cursor) return; // skip overlaps
    if (h.start > cursor) {
      parts.push(<span key={`t-${i}`}>{text.slice(cursor, h.start)}</span>);
    }
    const s = KIND_STYLE[h.kind];
    parts.push(
      <span
        key={`h-${i}`}
        title={s.label}
        className={`px-1 py-0.5 rounded-md font-medium ${s.bg} ${s.text} ring-1 ${s.ring}`}
      >
        {text.slice(h.start, h.end)}
      </span>
    );
    cursor = h.end;
  });
  if (cursor < text.length) parts.push(<span key="end">{text.slice(cursor)}</span>);
  return <>{parts}</>;
}

function DeltaBadge({ value, kind }: { value: number; kind: "risk" | "confidence" }) {
  const isZero = value === 0;
  const positive = value > 0;
  // For risk: positive = bad. For confidence: positive = good.
  const good = kind === "confidence" ? positive : !positive && !isZero;
  const Icon = isZero ? Minus : positive ? TrendingUp : TrendingDown;
  const color = isZero
    ? "text-muted-foreground bg-muted/30"
    : good
    ? "text-success bg-success/10"
    : "text-destructive bg-destructive/10";
  const sign = value > 0 ? "+" : "";
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold ${color}`}>
      <Icon className="h-3 w-3" />
      {kind === "risk" ? "risk" : "conf"} {sign}{value}
    </span>
  );
}

export const SentenceExplainability = ({ signals }: SentenceExplainabilityProps) => {
  const legend: { kind: SignalKind; label: string }[] = [
    { kind: "risk-high", label: "High-risk term" },
    { kind: "risk-medium", label: "Topical term" },
    { kind: "hallucination", label: "Absolute language" },
    { kind: "hedge", label: "Hedge word" },
    { kind: "number", label: "Number / stat" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="glass-strong rounded-3xl p-6 md:p-8"
    >
      <div className="flex items-center gap-2 mb-2">
        <ScanText className="h-4 w-4 text-primary" />
        <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-muted-foreground">
          Sentence-level explainability
        </h3>
        <span className="text-xs font-mono text-muted-foreground ml-auto">
          {signals.length} sentences
        </span>
      </div>
      <p className="text-xs text-muted-foreground mb-4">
        Highlighted keywords show what drove the risk and confidence scores for each sentence.
      </p>

      <div className="flex flex-wrap gap-2 mb-5">
        {legend.map((l) => {
          const s = KIND_STYLE[l.kind];
          return (
            <span
              key={l.kind}
              className={`text-[10px] font-mono uppercase tracking-wider px-2 py-1 rounded-md ${s.bg} ${s.text} ring-1 ${s.ring}`}
            >
              {l.label}
            </span>
          );
        })}
      </div>

      <div className="space-y-3">
        {signals.map((sig, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.06 }}
            className="p-4 rounded-2xl border border-border/40 bg-background/30 hover:bg-background/50 transition-colors"
          >
            <div className="flex items-start gap-3">
              <span className="text-xs font-mono text-muted-foreground mt-0.5 shrink-0">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm leading-relaxed text-foreground/90">
                  {renderHighlighted(sig)}
                </p>
                <div className="flex flex-wrap items-center gap-2 mt-3">
                  <DeltaBadge value={sig.riskDelta} kind="risk" />
                  <DeltaBadge value={sig.confidenceDelta} kind="confidence" />
                </div>
                <ul className="mt-2 space-y-1">
                  {sig.rationale.map((r, ri) => (
                    <li key={ri} className="text-xs text-muted-foreground flex gap-2">
                      <span className="text-primary font-mono">▸</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
