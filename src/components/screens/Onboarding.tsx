import { ArrowRight, Sparkles, BookOpen, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface OnboardingProps { onDone: () => void }

const slides = [
  {
    title: "Forge knowledge\nfrom any PDF",
    body: "Upload a lecture, textbook, or research paper. StudyForge AI reads it and builds your study set.",
    icon: BookOpen,
    accent: "gradient-primary",
  },
  {
    title: "Flashcards, quizzes,\ninstant summaries",
    body: "Get adaptive flashcards, multiple-choice quizzes, true/false drills and fill-in-the-blank — all generated for you.",
    icon: Sparkles,
    accent: "gradient-forge",
  },
  {
    title: "Master with\nspaced repetition",
    body: "We schedule reviews when you're about to forget — so the things you learn actually stick.",
    icon: Brain,
    accent: "gradient-aurora",
  },
];

export const Onboarding = ({ onDone }: OnboardingProps) => {
  const [i, setI] = useState(0);
  const s = slides[i];
  const Icon = s.icon;
  const next = () => (i === slides.length - 1 ? onDone() : setI(i + 1));

  return (
    <div className="h-full w-full flex flex-col bg-background animate-fade-in">
      <div className="flex-1 relative overflow-hidden">
        <div className={`absolute -top-20 -right-20 w-80 h-80 rounded-full ${s.accent} opacity-40 blur-3xl`} />
        <div className={`absolute -bottom-32 -left-20 w-80 h-80 rounded-full ${s.accent} opacity-30 blur-3xl`} />

        <div className="relative h-full flex flex-col items-center justify-center px-8 pt-16">
          <div className={`w-28 h-28 rounded-[2rem] ${s.accent} shadow-glow flex items-center justify-center mb-10 animate-float`}>
            <Icon className="w-12 h-12 text-primary-foreground" strokeWidth={2} />
          </div>
          <h1 className="font-display text-[34px] leading-[1.05] font-bold text-center whitespace-pre-line mb-4 animate-fade-in-up">
            {s.title}
          </h1>
          <p className="text-center text-muted-foreground text-[15px] leading-relaxed max-w-[300px] animate-fade-in-up">
            {s.body}
          </p>
        </div>
      </div>

      <div className="px-8 pb-12 space-y-6">
        <div className="flex justify-center gap-1.5">
          {slides.map((_, idx) => (
            <span
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-300 ${idx === i ? "w-8 bg-primary" : "w-1.5 bg-muted"}`}
            />
          ))}
        </div>
        <Button onClick={next} size="lg" className="w-full h-14 rounded-2xl text-base font-semibold gradient-primary text-primary-foreground border-0 shadow-elevated hover:opacity-95">
          {i === slides.length - 1 ? "Get Started" : "Continue"}
          <ArrowRight className="ml-1 w-5 h-5" />
        </Button>
        <button onClick={onDone} className="w-full text-sm text-muted-foreground font-medium tap">
          Skip intro
        </button>
      </div>
    </div>
  );
};
