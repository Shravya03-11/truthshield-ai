import { ShieldCheck } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="container py-10 mt-16">
      <div className="glass rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg gradient-primary flex items-center justify-center">
            <ShieldCheck className="h-4 w-4 text-primary-foreground" />
          </div>
          <div>
            <p className="font-display font-semibold text-sm">TruthShield AI</p>
            <p className="text-xs text-muted-foreground">Prototype for AI trust verification</p>
          </div>
        </div>
        <p className="text-xs text-muted-foreground font-mono">
          Built for transparency · Not a substitute for human expertise
        </p>
      </div>
    </footer>
  );
};
