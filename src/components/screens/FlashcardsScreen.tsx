import { useState } from "react";
import { ArrowLeft, RotateCw, X, Check, Volume2, Sparkles } from "lucide-react";
import { flashcards, type Screen } from "@/lib/study-data";

interface Props { go: (s: Screen) => void }

export const FlashcardsScreen = ({ go }: Props) => {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const card = flashcards[idx];
  const progress = ((idx) / flashcards.length) * 100;

  const next = () => {
    setFlipped(false);
    setTimeout(() => {
      if (idx < flashcards.length - 1) setIdx(idx + 1);
      else setIdx(0);
    }, 150);
  };

  return (
    <div className="h-full flex flex-col bg-background animate-fade-in">
      <header className="px-6 pt-14 pb-3">
        <div className="flex items-center justify-between mb-4">
          <button onClick={() => go("decks")} className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center tap">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="text-center">
            <p className="text-[11px] text-muted-foreground font-semibold uppercase tracking-wide">Synaptic Transmission</p>
            <p className="font-semibold text-sm">{idx + 1} / {flashcards.length}</p>
          </div>
          <button className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center tap">
            <Volume2 className="w-4 h-4" />
          </button>
        </div>
        <div className="h-1.5 rounded-full bg-muted overflow-hidden">
          <div className="h-full gradient-primary transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
      </header>

      {/* Card */}
      <div className="flex-1 px-6 flex items-center justify-center" style={{ perspective: "1200px" }}>
        <button
          onClick={() => setFlipped(f => !f)}
          className="relative w-full aspect-[3/4] max-h-[480px] tap"
          style={{ transformStyle: "preserve-3d", transform: flipped ? "rotateY(180deg)" : "rotateY(0)", transition: "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)" }}
        >
          {/* Front */}
          <div className="absolute inset-0 rounded-3xl bg-card border border-border/60 shadow-elevated p-7 flex flex-col" style={{ backfaceVisibility: "hidden" }}>
            <div className="flex items-center justify-between mb-6">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-primary/10 text-primary">Question</span>
              <Sparkles className="w-4 h-4 text-primary/60" />
            </div>
            <div className="flex-1 flex items-center justify-center">
              <p className="font-display text-xl font-semibold text-center leading-snug">{card.front}</p>
            </div>
            <p className="text-center text-[11px] text-muted-foreground font-medium">Tap to reveal answer</p>
          </div>
          {/* Back */}
          <div className="absolute inset-0 rounded-3xl gradient-aurora shadow-elevated p-7 flex flex-col text-primary-foreground" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
            <div className="flex items-center justify-between mb-6">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/25 backdrop-blur">Answer</span>
              <RotateCw className="w-4 h-4 opacity-70" />
            </div>
            <div className="flex-1 flex items-center justify-center">
              <p className="text-[15px] font-medium text-center leading-relaxed">{card.back}</p>
            </div>
            <p className="text-center text-[11px] opacity-80 font-medium">Tap to flip back</p>
          </div>
        </button>
      </div>

      {/* SRS controls */}
      <div className="px-6 pb-10 pt-5">
        <p className="text-center text-[11px] text-muted-foreground font-semibold uppercase tracking-wide mb-3">How well did you know it?</p>
        <div className="grid grid-cols-4 gap-2">
          <SRSButton label="Again" sub="<1m" color="bg-destructive/15 text-destructive border-destructive/20" onClick={next} />
          <SRSButton label="Hard" sub="6m" color="bg-warning/15 text-warning border-warning/20" onClick={next} />
          <SRSButton label="Good" sub="1d" color="bg-primary/15 text-primary border-primary/20" onClick={next} />
          <SRSButton label="Easy" sub="4d" color="bg-success/15 text-success border-success/20" onClick={next} />
        </div>
      </div>
    </div>
  );
};

const SRSButton = ({ label, sub, color, onClick }: { label: string; sub: string; color: string; onClick: () => void }) => (
  <button onClick={onClick} className={`h-16 rounded-2xl border font-semibold text-xs tap flex flex-col items-center justify-center ${color}`}>
    <span>{label}</span>
    <span className="text-[10px] opacity-70 mt-0.5">{sub}</span>
  </button>
);
