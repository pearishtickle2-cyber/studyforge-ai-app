import { Flame, Trophy, Target, TrendingUp, Award } from "lucide-react";
import { weeklyActivity, type Screen } from "@/lib/study-data";

interface Props { go: (s: Screen) => void }

export const StatsScreen = ({ go }: Props) => {
  const max = Math.max(...weeklyActivity.map(d => d.minutes));
  const total = weeklyActivity.reduce((s, d) => s + d.minutes, 0);
  const cards = weeklyActivity.reduce((s, d) => s + d.cards, 0);

  return (
    <div className="h-full overflow-y-auto scroll-hide pb-32 animate-fade-in">
      <header className="px-6 pt-16 pb-4">
        <h1 className="font-display text-3xl font-bold">Progress</h1>
        <p className="text-xs text-muted-foreground">Your study journey this week</p>
      </header>

      {/* Big stats */}
      <div className="px-6 mb-5">
        <div className="rounded-3xl gradient-aurora p-5 shadow-elevated text-primary-foreground relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
          <div className="relative flex items-center gap-2 mb-1">
            <Flame className="w-4 h-4" />
            <span className="text-xs font-semibold opacity-90">Current streak</span>
          </div>
          <p className="relative font-display text-5xl font-bold leading-none">12<span className="text-2xl opacity-80 ml-2">days</span></p>
          <p className="relative text-xs opacity-80 mt-2">Personal best: 23 days</p>
        </div>
      </div>

      {/* KPI tiles */}
      <div className="px-6 mb-6 grid grid-cols-2 gap-3">
        <KPI icon={Target} label="Study time" value={`${Math.round(total / 60)}h ${total % 60}m`} sub="this week" color="text-primary" />
        <KPI icon={Trophy} label="Cards reviewed" value={`${cards}`} sub="this week" color="text-accent" />
        <KPI icon={TrendingUp} label="Accuracy" value="87%" sub="+4% vs last week" color="text-success" />
        <KPI icon={Award} label="Mastered" value="134" sub="across 5 decks" color="text-primary" />
      </div>

      {/* Weekly chart */}
      <section className="px-6 mb-6">
        <div className="bg-card rounded-3xl p-5 border border-border/50 shadow-soft">
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="font-display font-bold text-base">Weekly activity</p>
              <p className="text-[11px] text-muted-foreground">Minutes studied per day</p>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-success/15 text-success">+22%</span>
          </div>
          <div className="flex items-end justify-between h-36 gap-2">
            {weeklyActivity.map((d, i) => {
              const h = (d.minutes / max) * 100;
              const isToday = i === 6;
              return (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex-1 flex items-end">
                    <div
                      style={{ height: `${h}%`, animationDelay: `${i * 60}ms` }}
                      className={`w-full rounded-t-xl rounded-b-md ${isToday ? "gradient-aurora" : "bg-muted"} animate-fade-in-up`}
                    />
                  </div>
                  <span className={`text-[10px] font-bold ${isToday ? "text-primary" : "text-muted-foreground"}`}>{d.day}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quiz history */}
      <section className="px-6 mb-6">
        <p className="font-display font-bold text-base mb-3">Recent quiz results</p>
        <div className="space-y-2">
          {[
            { t: "Neuroscience Mastery", s: "Yesterday", score: 92, color: "text-success" },
            { t: "Functional Groups Drill", s: "Today", score: 76, color: "text-accent" },
            { t: "Cold War Rapid Recall", s: "3 days ago", score: 100, color: "text-success" },
            { t: "Vector Space Axioms", s: "1 week ago", score: 83, color: "text-primary" },
          ].map((r, i) => (
            <div key={i} className="bg-card rounded-2xl p-3.5 border border-border/50 flex items-center justify-between">
              <div>
                <p className="font-semibold text-sm">{r.t}</p>
                <p className="text-[11px] text-muted-foreground">{r.s}</p>
              </div>
              <p className={`font-display font-bold text-lg ${r.color}`}>{r.score}%</p>
            </div>
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section className="px-6">
        <p className="font-display font-bold text-base mb-3">Achievements</p>
        <div className="grid grid-cols-3 gap-3">
          {[
            { e: "🔥", t: "Streak Starter", sub: "7 days" },
            { e: "🎯", t: "Sharpshooter", sub: "90%+ quiz" },
            { e: "📚", t: "Bookworm", sub: "10 PDFs" },
            { e: "⚡", t: "Speed Demon", sub: "50 cards/day" },
            { e: "🧠", t: "Mastermind", sub: "100 mastered" },
            { e: "🏆", t: "Champion", sub: "Locked", locked: true },
          ].map((a, i) => (
            <div key={i} className={`aspect-square rounded-2xl border border-border/50 flex flex-col items-center justify-center text-center p-2 ${a.locked ? "bg-muted/50 opacity-50" : "bg-card shadow-soft"}`}>
              <span className="text-2xl mb-1">{a.e}</span>
              <p className="text-[10px] font-bold leading-tight">{a.t}</p>
              <p className="text-[9px] text-muted-foreground">{a.sub}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const KPI = ({ icon: Icon, label, value, sub, color }: any) => (
  <div className="bg-card rounded-2xl p-4 border border-border/50 shadow-soft">
    <Icon className={`w-4 h-4 ${color} mb-2`} />
    <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
    <p className="font-display font-bold text-xl mt-0.5">{value}</p>
    <p className="text-[10px] text-muted-foreground mt-0.5">{sub}</p>
  </div>
);
