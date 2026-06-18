import { Search, Bell, Plus, Flame, Clock, BookOpen, Sparkles, ChevronRight, Zap } from "lucide-react";
import { pdfs, decks, type Screen } from "@/lib/study-data";

interface Props { go: (s: Screen) => void }

export const HomeScreen = ({ go }: Props) => {
  const recent = pdfs.slice(0, 3);
  const dueDecks = decks.filter(d => d.due > 0).slice(0, 3);

  return (
    <div className="h-full overflow-y-auto scroll-hide pb-32 animate-fade-in">
      {/* Header */}
      <header className="px-6 pt-16 pb-4">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-xs text-muted-foreground font-medium">Good morning</p>
            <h1 className="font-display text-2xl font-bold">Alex Chen ✨</h1>
          </div>
          <div className="flex gap-2">
            <button className="w-11 h-11 rounded-full glass flex items-center justify-center tap relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-accent" />
            </button>
            <div className="w-11 h-11 rounded-full gradient-aurora flex items-center justify-center text-primary-foreground font-bold">A</div>
          </div>
        </div>

        {/* Search */}
        <button onClick={() => go("library")} className="w-full glass rounded-2xl px-4 h-12 flex items-center gap-3 text-muted-foreground tap">
          <Search className="w-4 h-4" />
          <span className="text-sm">Search PDFs, decks, quizzes…</span>
        </button>
      </header>

      {/* Streak banner */}
      <div className="px-6 mb-6">
        <div className="relative overflow-hidden rounded-3xl gradient-aurora p-5 shadow-elevated">
          <div className="absolute -right-6 -top-6 w-32 h-32 rounded-full bg-white/10 blur-2xl" />
          <div className="relative flex items-center justify-between text-primary-foreground">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Flame className="w-5 h-5" />
                <span className="text-sm font-semibold opacity-90">12-day streak</span>
              </div>
              <p className="font-display text-2xl font-bold leading-tight">You're on fire!</p>
              <p className="text-xs opacity-80 mt-1">8 cards due today · 25 min goal</p>
            </div>
            <button onClick={() => go("flashcards")} className="bg-white/20 backdrop-blur-md rounded-2xl px-4 py-3 text-sm font-semibold tap hover:bg-white/30 transition-colors">
              Review
            </button>
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="px-6 mb-7">
        <div className="grid grid-cols-2 gap-3">
          <button onClick={() => go("processing")} className="bg-card rounded-2xl p-4 text-left shadow-soft border border-border/50 tap">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center mb-3">
              <Plus className="w-5 h-5 text-primary-foreground" />
            </div>
            <p className="font-semibold text-sm">Import PDF</p>
            <p className="text-xs text-muted-foreground">Generate study set</p>
          </button>
          <button onClick={() => go("quiz")} className="bg-card rounded-2xl p-4 text-left shadow-soft border border-border/50 tap">
            <div className="w-10 h-10 rounded-xl gradient-forge flex items-center justify-center mb-3">
              <Zap className="w-5 h-5 text-primary-foreground" />
            </div>
            <p className="font-semibold text-sm">Quick Quiz</p>
            <p className="text-xs text-muted-foreground">Test your recall</p>
          </button>
        </div>
      </div>

      {/* Due today */}
      <Section title="Due today" actionLabel="See all" onAction={() => go("decks")}>
        <div className="space-y-2.5">
          {dueDecks.map((d, i) => (
            <button
              key={d.id}
              onClick={() => go("flashcards")}
              style={{ animationDelay: `${i * 60}ms` }}
              className="w-full bg-card rounded-2xl p-4 flex items-center gap-3 shadow-soft border border-border/50 tap animate-fade-in-up text-left"
            >
              <div className={`w-12 h-12 rounded-xl ${d.color} flex items-center justify-center text-xl shrink-0`}>
                {d.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate">{d.title}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Clock className="w-3 h-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">{d.due} cards · {d.source}</span>
                </div>
              </div>
              <div className="px-2.5 py-1 rounded-full bg-accent/15 text-accent-foreground/90">
                <span className="text-xs font-bold text-accent">{d.due}</span>
              </div>
            </button>
          ))}
        </div>
      </Section>

      {/* Continue reading */}
      <Section title="Continue reading" actionLabel="Library" onAction={() => go("library")}>
        <div className="flex gap-3 overflow-x-auto scroll-hide -mx-6 px-6 pb-2">
          {recent.map((p, i) => (
            <button
              key={p.id}
              onClick={() => go("pdf-viewer")}
              style={{ animationDelay: `${i * 80}ms` }}
              className="shrink-0 w-44 bg-card rounded-2xl overflow-hidden shadow-soft border border-border/50 tap animate-fade-in-up text-left"
            >
              <div className={`h-28 ${p.color} relative flex items-end p-3`}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <span className="text-3xl relative">{p.emoji}</span>
              </div>
              <div className="p-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{p.subject}</p>
                <p className="font-semibold text-sm leading-tight line-clamp-2 mt-1 mb-2">{p.title}</p>
                <div className="h-1 rounded-full bg-muted overflow-hidden">
                  <div className="h-full gradient-primary" style={{ width: `${p.progress}%` }} />
                </div>
                <p className="text-[10px] text-muted-foreground mt-1">{p.progress}% read</p>
              </div>
            </button>
          ))}
        </div>
      </Section>

      {/* AI suggestion */}
      <div className="px-6">
        <div className="relative overflow-hidden rounded-3xl bg-card border border-border/50 p-5 shadow-soft">
          <div className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full gradient-primary opacity-15 blur-2xl" />
          <div className="relative flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-semibold text-primary mb-1">AI Suggestion</p>
              <p className="font-display font-semibold text-[15px] leading-snug">Build a mock exam from your Neuroscience deck?</p>
              <p className="text-xs text-muted-foreground mt-1">20 questions · est. 12 min</p>
              <button onClick={() => go("quiz")} className="mt-3 flex items-center gap-1 text-sm font-semibold text-primary tap">
                Generate <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Section = ({ title, actionLabel, onAction, children }: { title: string; actionLabel?: string; onAction?: () => void; children: React.ReactNode }) => (
  <section className="mb-7">
    <div className="px-6 flex items-center justify-between mb-3">
      <h2 className="font-display text-lg font-bold">{title}</h2>
      {actionLabel && (
        <button onClick={onAction} className="text-xs font-semibold text-primary flex items-center gap-0.5 tap">
          {actionLabel} <ChevronRight className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
    <div className="px-6">{children}</div>
  </section>
);
