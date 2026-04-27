import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { QuestionInput } from "@/components/QuestionInput";
import { LoadingState } from "@/components/LoadingState";
import { Results } from "@/components/Results";
import { HistoryPanel } from "@/components/HistoryPanel";
import { Footer } from "@/components/Footer";
import { BackgroundOrbs } from "@/components/BackgroundOrbs";
import { verifyAnswer, type VerificationResult } from "@/lib/verify";

const Index = () => {
  const [isDark, setIsDark] = useState(true);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [history, setHistory] = useState<VerificationResult[]>([]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const handleSubmit = async (q: string) => {
    setLoading(true);
    setResult(null);
    await new Promise((r) => setTimeout(r, 1600));
    const r = verifyAnswer(q);
    setResult(r);
    setHistory((prev) => [r, ...prev.filter((h) => h.question !== q)].slice(0, 3));
    setLoading(false);
    setTimeout(() => {
      document.getElementById("results")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <BackgroundOrbs />
      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((v) => !v)} />

      <main className="flex-1 flex flex-col gap-10 pb-12">
        <Hero />
        <QuestionInput onSubmit={handleSubmit} loading={loading} />

        <HistoryPanel
          history={history}
          onSelect={(h) => {
            setResult(h);
            setTimeout(() => {
              document.getElementById("results")?.scrollIntoView({ behavior: "smooth" });
            }, 50);
          }}
        />

        <div id="results" className="scroll-mt-20">
          <AnimatePresence mode="wait">
            {loading && (
              <motion.div key="loading" exit={{ opacity: 0 }}>
                <LoadingState />
              </motion.div>
            )}
            {!loading && result && (
              <motion.div key={result.timestamp}>
                <Results result={result} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
