import { Plus, Brain, ListChecks, ChevronRight, Search } from "lucide-react";
import { decks, quizzes, type Screen } from "@/lib/study-data";
import { useState } from "react";

interface Props { go: (s: Screen) => void }

export const DecksScreen = ({ go }: Props) => {
  const [tab, setTab] = useState<"decks" | "quizzes">("decks");

  return (
    <div className="h-full overflow-y-auto scroll-hide pb-32 animate-fade-in">
      <header className="px-6 pt-16 pb-4">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h1 className="font-display text-3xl font-bold">Study</h1>
            <p className="text-xs text-muted-foreground">{decks.length} decks · {quizzes.length} quizzes</p>
          </div>
          <button className="w-11 h-11 rounded-full gradient-primary flex items-center justify-center text-primary-foreground shadow-elevated tap">
            <Plus className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="bg-secondary rounded-2xl p-1 flex">
          <button
            onClick={() => setTab("decks")}
            className={`flex-1 h-10 rounded-xl text-sm font-semibold tap transition-all flex items-center justify-center gap-2 ${
              tab === "decks" ? "bg-card shadow-soft" : "text-muted-foreground"
            }`}
          >
            <Brain className="w-4 h-4" /> Flashcards
          </button>
          <button
            onClick={() => setTab("quizzes")}
            className={`flex-1 h-10 rounded-xl text-sm font-semibold tap transition-all flex items-center justify-center gap-2 ${
              tab === "quizzes" ? "bg-card shadow-soft" : "text-muted-foreground"
            }`}
          >
            <ListChecks className="w-4 h-4" /> Quizzes
          </button>
        </div>
      </header>

      {tab === "decks" ? (
        <div className="px-6 pt-2 space-y-3">
          {decks.map((d, i) => {
            const pct = Math.round((d.mastered / d.cardCount) * 100);
            return (
              <button
                key={d.id}
                onClick={() => go("flashcards")}
                style={{ animationDelay: `${i * 50}ms` }}
                className="w-full bg-card rounded-2xl overflow-hidden shadow-soft border border-border/50 tap animate-fade-in-up text-left"
              >
                <div className="flex items-stretch">
                  <div className={`w-2 ${d.color}`} />
                  <div className="flex-1 p-4">
                    <div className="flex items-start gap-3">
                      <div className={`w-12 h-12 rounded-xl ${d.color} flex items-center justify-center text-xl shrink-0`}>
                        {d.emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm leading-snug truncate">{d.title}</p>
                        <p className="text-[11px] text-muted-foreground mt-0.5">{d.source}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
                            <div className={`h-full ${pct === 100 ? "bg-success" : "gradient-primary"}`} style={{ width: `${pct}%` }} />
                          </div>
                          <span className="text-[10px] font-bold text-muted-foreground">{pct}%</span>
                        </div>
                        <div className="flex gap-3 mt-2 text-[10px] text-muted-foreground font-medium">
                          <span>{d.cardCount} cards</span>
                          <span>·</span>
                          <span>{d.mastered} mastered</span>
                          {d.due > 0 && (
                            <>
                              <span>·</span>
                              <span className="text-accent font-bold">{d.due} due</span>
                            </>
                          )}
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground self-center" />
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="px-6 pt-2 space-y-3">
          {quizzes.map((q, i) => (
            <button
              key={q.id}
              onClick={() => go("quiz")}
              style={{ animationDelay: `${i * 50}ms` }}
              className="w-full bg-card rounded-2xl p-4 shadow-soft border border-border/50 tap animate-fade-in-up text-left"
            >
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-xl gradient-forge flex items-center justify-center text-xl shrink-0">
                  {q.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm leading-snug">{q.title}</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">{q.source} · {q.questions} questions</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary">{q.type}</span>
                    <span className="text-[10px] text-muted-foreground">Last: {q.lastTaken}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-muted-foreground font-semibold uppercase">Best</p>
                  <p className={`font-display font-bold text-lg ${q.bestScore >= 90 ? "text-success" : q.bestScore >= 75 ? "text-primary" : "text-accent"}`}>
                    {q.bestScore}%
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
