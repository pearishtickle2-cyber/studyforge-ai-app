import { useState } from "react";
import { ArrowLeft, Clock, Check, X } from "lucide-react";
import { sampleQuestions, type Screen } from "@/lib/study-data";

interface Props { go: (s: Screen) => void }

export const QuizScreen = ({ go }: Props) => {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [filled, setFilled] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = sampleQuestions[idx];
  const isFill = q.type === "Fill in Blank";
  const progress = ((idx) / sampleQuestions.length) * 100;

  const submit = () => {
    if (revealed) {
      // next
      if (idx === sampleQuestions.length - 1) {
        setDone(true);
      } else {
        setIdx(idx + 1);
        setSelected(null);
        setFilled("");
        setRevealed(false);
      }
      return;
    }
    let correct = false;
    if (isFill) {
      correct = filled.trim().toLowerCase() === (q as any).answer.toLowerCase();
    } else {
      correct = selected === (q as any).correct;
    }
    if (correct) setScore(s => s + 1);
    setRevealed(true);
  };

  const canSubmit = revealed || (isFill ? filled.trim().length > 0 : selected !== null);

  if (done) {
    const pct = Math.round((score / sampleQuestions.length) * 100);
    return (
      <div className="h-full flex flex-col bg-background animate-fade-in">
        <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
          <div className="relative mb-8">
            <div className="absolute inset-0 gradient-aurora opacity-40 blur-3xl rounded-full" />
            <div className="relative w-32 h-32 rounded-full gradient-aurora flex items-center justify-center shadow-glow">
              <span className="font-display text-4xl font-bold text-primary-foreground">{pct}%</span>
            </div>
          </div>
          <h1 className="font-display text-3xl font-bold mb-2">
            {pct >= 80 ? "Brilliant!" : pct >= 60 ? "Great work!" : "Keep going!"}
          </h1>
          <p className="text-muted-foreground text-sm mb-8 max-w-[280px]">
            You answered {score} of {sampleQuestions.length} questions correctly.
          </p>
          <div className="w-full grid grid-cols-3 gap-2 mb-8">
            <Stat n={`${score}`} l="Correct" />
            <Stat n={`${sampleQuestions.length - score}`} l="Missed" />
            <Stat n="2:14" l="Time" />
          </div>
        </div>
        <div className="px-6 pb-10 space-y-2">
          <button onClick={() => { setIdx(0); setScore(0); setDone(false); setRevealed(false); setSelected(null); setFilled(""); }} className="w-full h-13 py-3.5 rounded-2xl gradient-primary text-primary-foreground font-semibold shadow-elevated tap">
            Retry quiz
          </button>
          <button onClick={() => go("decks")} className="w-full h-13 py-3.5 rounded-2xl bg-secondary font-semibold tap">
            Back to study
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-background animate-fade-in">
      <header className="px-6 pt-14 pb-3">
        <div className="flex items-center justify-between mb-3">
          <button onClick={() => go("decks")} className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center tap">
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-1.5 px-3 h-9 rounded-full bg-secondary">
            <Clock className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-xs font-semibold">02:14</span>
          </div>
        </div>
        <div className="h-1.5 rounded-full bg-muted overflow-hidden">
          <div className="h-full gradient-primary transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
        <p className="text-[11px] text-muted-foreground font-semibold mt-2">Question {idx + 1} of {sampleQuestions.length} · {q.type}</p>
      </header>

      <div className="flex-1 overflow-y-auto scroll-hide px-6 pt-3">
        <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full gradient-primary text-primary-foreground mb-3">{q.type}</span>
        <p className="font-display text-xl font-bold leading-snug mb-6">{q.question}</p>

        {isFill ? (
          <div>
            <input
              value={filled}
              onChange={(e) => !revealed && setFilled(e.target.value)}
              placeholder="Type your answer…"
              className="w-full h-14 rounded-2xl bg-secondary border-2 border-transparent px-4 text-base font-semibold focus:outline-none focus:border-primary/40"
            />
            {revealed && (
              <div className={`mt-3 p-3 rounded-xl ${filled.trim().toLowerCase() === (q as any).answer.toLowerCase() ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"}`}>
                <p className="text-xs font-bold uppercase tracking-wide mb-0.5">Correct answer</p>
                <p className="text-sm font-semibold">{(q as any).answer}</p>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-2.5">
            {q.options!.map((opt, i) => {
              const isPicked = selected === i;
              const isCorrect = revealed && i === (q as any).correct;
              const isWrong = revealed && isPicked && i !== (q as any).correct;
              return (
                <button
                  key={i}
                  onClick={() => !revealed && setSelected(i)}
                  className={`w-full p-4 rounded-2xl border-2 text-left flex items-center gap-3 tap transition-all ${
                    isCorrect ? "border-success bg-success/10" :
                    isWrong ? "border-destructive bg-destructive/10" :
                    isPicked ? "border-primary bg-primary/5" :
                    "border-border bg-card hover:border-primary/30"
                  }`}
                >
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                    isCorrect ? "bg-success text-success-foreground" :
                    isWrong ? "bg-destructive text-destructive-foreground" :
                    isPicked ? "gradient-primary text-primary-foreground" :
                    "bg-secondary text-muted-foreground"
                  }`}>
                    {isCorrect ? <Check className="w-4 h-4" /> : isWrong ? <X className="w-4 h-4" /> : String.fromCharCode(65 + i)}
                  </div>
                  <span className="text-sm font-medium">{opt}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="px-6 pb-10 pt-3">
        <button
          onClick={submit}
          disabled={!canSubmit}
          className="w-full h-13 py-3.5 rounded-2xl gradient-primary text-primary-foreground font-semibold shadow-elevated tap disabled:opacity-40"
        >
          {revealed ? (idx === sampleQuestions.length - 1 ? "Finish quiz" : "Next question") : "Check answer"}
        </button>
      </div>
    </div>
  );
};

const Stat = ({ n, l }: { n: string; l: string }) => (
  <div className="bg-secondary rounded-xl py-3 text-center">
    <p className="font-display font-bold text-xl">{n}</p>
    <p className="text-[10px] text-muted-foreground uppercase tracking-wide font-semibold">{l}</p>
  </div>
);
