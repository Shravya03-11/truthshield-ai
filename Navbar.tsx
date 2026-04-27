import { Moon, Sun, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export const Navbar = ({ isDark, onToggleTheme }: NavbarProps) => {
  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="container flex items-center justify-between py-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 rounded-xl gradient-primary blur-lg opacity-60 animate-pulse-glow" />
            <div className="relative h-10 w-10 rounded-xl gradient-primary flex items-center justify-center">
              <ShieldCheck className="h-5 w-5 text-primary-foreground" />
            </div>
          </div>
          <div>
            <p className="font-display font-bold text-lg leading-none">TruthShield</p>
            <p className="text-xs text-muted-foreground font-mono">AI verification engine</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleTheme}
          className="glass rounded-full hover:scale-110 transition-transform"
          aria-label="Toggle theme"
        >
          {isDark ? <Sun className="h-4 w-4 text-warning" /> : <Moon className="h-4 w-4 text-primary" />}
        </Button>
      </div>
    </header>
  );
};
