import { useEffect, useState } from "react";
import { Sparkles, Check, Loader2, FileText, Brain, ListChecks, BookOpen } from "lucide-react";
import type { Screen } from "@/lib/study-data";

interface Props { go: (s: Screen) => void }

const steps = [
  { label: "Extracting text", icon: FileText, target: 25 },
  { label: "Analyzing concepts", icon: Brain, target: 55 },
  { label: "Generating flashcards", icon: Sparkles, target: 78 },
  { label: "Building quizzes", icon: ListChecks, target: 95 },
  { label: "Writing summary", icon: BookOpen, target: 100 },
];

export const ProcessingScreen = ({ go }: Props) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(t);
          return 100;
        }
        return Math.min(100, p + 1.2);
      });
    }, 70);
    return () => clearInterval(t);
  }, []);

  const currentStepIdx = steps.findIndex(s => progress < s.target);
  const activeIdx = currentStepIdx === -1 ? steps.length - 1 : currentStepIdx;

  return (
    <div className="h-full overflow-y-auto scroll-hide bg-background animate-fade-in">
      <div className="px-6 pt-16 pb-6">
        <button onClick={() => go("library")} className="text-sm text-muted-foreground font-medium tap">Cancel</button>
      </div>

      <div className="px-6 flex flex-col items-center text-center mb-8">
        <div className="relative mb-6">
          <div className="absolute inset-0 gradient-aurora opacity-50 blur-3xl rounded-full animate-pulse-glow" />
          <div className="relative w-28 h-28 rounded-[2rem] gradient-aurora flex items-center justify-center shadow-glow">
            <Sparkles className="w-12 h-12 text-primary-foreground" />
          </div>
        </div>

        <h1 className="font-display text-2xl font-bold mb-2">Forging your study set</h1>
        <p className="text-sm text-muted-foreground max-w-[280px] leading-relaxed">
          Reading <span className="font-semibold text-foreground">Synaptic Transmission.pdf</span> · 64 pages
        </p>

        {/* Progress ring */}
        <div className="mt-8 w-full max-w-[300px]">
          <div className="flex items-end justify-between mb-2">
            <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wide">Progress</span>
            <span className="font-display font-bold text-2xl gradient-text">{Math.round(progress)}%</span>
          </div>
          <div className="h-2.5 rounded-full bg-muted overflow-hidden">
            <div className="h-full gradient-aurora transition-all duration-200" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      <div className="px-6 space-y-2.5 mb-8">
        {steps.map((s, i) => {
          const done = progress >= s.target;
          const active = i === activeIdx && !done;
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className={`flex items-center gap-3 p-3.5 rounded-2xl border transition-all ${
                done ? "bg-success/10 border-success/20" : active ? "bg-primary/10 border-primary/30 shadow-soft" : "bg-card border-border/50 opacity-60"
              }`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                done ? "bg-success text-success-foreground" : active ? "gradient-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              }`}>
                {done ? <Check className="w-5 h-5" /> : active ? <Loader2 className="w-5 h-5 animate-spin" /> : <Icon className="w-5 h-5" />}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm">{s.label}</p>
                <p className="text-[11px] text-muted-foreground">{done ? "Complete" : active ? "Working…" : "Waiting"}</p>
              </div>
            </div>
          );
        })}
      </div>

      {progress >= 100 && (
        <div className="px-6 pb-12 animate-fade-in-up">
          <div className="rounded-3xl bg-card border border-border/50 p-5 shadow-elevated mb-4">
            <p className="font-display font-bold text-lg mb-3">✨ Your study set is ready</p>
            <div className="grid grid-cols-3 gap-2 mb-4">
              <Stat n="48" l="Cards" />
              <Stat n="20" l="Quiz Qs" />
              <Stat n="6" l="Summary" />
            </div>
            <button onClick={() => go("flashcards")} className="w-full h-12 rounded-2xl gradient-primary text-primary-foreground font-semibold text-sm shadow-elevated tap">
              Start studying
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const Stat = ({ n, l }: { n: string; l: string }) => (
  <div className="bg-secondary rounded-xl py-3 text-center">
    <p className="font-display font-bold text-xl">{n}</p>
    <p className="text-[10px] text-muted-foreground uppercase tracking-wide font-semibold">{l}</p>
  </div>
);
