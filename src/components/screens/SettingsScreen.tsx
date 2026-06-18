import { ArrowLeft, Globe, Bell, Lock, Database, Sparkles, ChevronRight } from "lucide-react";
import type { Screen } from "@/lib/study-data";

interface Props { go: (s: Screen) => void }

export const SettingsScreen = ({ go }: Props) => {
  return (
    <div className="h-full overflow-y-auto scroll-hide pb-32 animate-fade-in">
      <header className="px-6 pt-14 pb-4 flex items-center gap-3">
        <button onClick={() => go("profile")} className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center tap">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="font-display text-2xl font-bold">Settings</h1>
      </header>

      <Group title="AI">
        <Row icon={Sparkles} label="Generation quality" value="Balanced" />
        <Row icon={Database} label="Card density" value="Medium" />
        <Row icon={Globe} label="Language" value="English (US)" />
      </Group>

      <Group title="Notifications">
        <ToggleRow icon={Bell} label="Daily reminders" sub="Weekdays at 6:00 PM" on />
        <ToggleRow icon={Bell} label="Streak warnings" sub="If you risk losing streak" on />
        <ToggleRow icon={Bell} label="New features" sub="Updates and tips" />
      </Group>

      <Group title="Study">
        <Row icon={Database} label="Spaced repetition" value="SM-2 algorithm" />
        <Row icon={Database} label="Cards per session" value="20" />
        <Row icon={Database} label="Auto-play audio" value="Off" />
      </Group>

      <Group title="Privacy">
        <Row icon={Lock} label="Data & privacy" />
        <Row icon={Lock} label="Export my data" />
        <Row icon={Lock} label="Delete account" danger />
      </Group>
    </div>
  );
};

const Group = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="px-6 mb-5">
    <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2 px-2">{title}</p>
    <div className="bg-card rounded-2xl border border-border/50 shadow-soft overflow-hidden divide-y divide-border/50">{children}</div>
  </div>
);

const Row = ({ icon: Icon, label, value, danger }: any) => (
  <div className="flex items-center gap-3 p-4">
    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${danger ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary"}`}>
      <Icon className="w-4 h-4" />
    </div>
    <p className={`flex-1 font-semibold text-sm ${danger ? "text-destructive" : ""}`}>{label}</p>
    {value && <span className="text-xs text-muted-foreground font-medium">{value}</span>}
    {!danger && <ChevronRight className="w-4 h-4 text-muted-foreground" />}
  </div>
);

import { useState } from "react";
const ToggleRow = ({ icon: Icon, label, sub, on: initial }: any) => {
  const [on, setOn] = useState(!!initial);
  return (
    <div className="flex items-center gap-3 p-4">
      <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
        <Icon className="w-4 h-4" />
      </div>
      <div className="flex-1">
        <p className="font-semibold text-sm">{label}</p>
        {sub && <p className="text-[11px] text-muted-foreground">{sub}</p>}
      </div>
      <button onClick={() => setOn(!on)} className={`w-11 h-6 rounded-full p-0.5 transition-colors ${on ? "gradient-primary" : "bg-muted"}`}>
        <div className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${on ? "translate-x-5" : ""}`} />
      </button>
    </div>
  );
};
