import { Settings, ChevronRight, Crown, BookOpen, Brain, Target, Share2, LogOut, Bell, Moon, HelpCircle, Sparkles } from "lucide-react";
import { useTheme } from "next-themes";
import type { Screen } from "@/lib/study-data";

interface Props { go: (s: Screen) => void }

export const ProfileScreen = ({ go }: Props) => {
  return (
    <div className="h-full overflow-y-auto scroll-hide pb-32 animate-fade-in">
      <header className="px-6 pt-16 pb-4 flex items-center justify-between">
        <h1 className="font-display text-3xl font-bold">Profile</h1>
        <button onClick={() => go("settings")} className="w-11 h-11 rounded-full bg-secondary flex items-center justify-center tap">
          <Settings className="w-5 h-5" />
        </button>
      </header>

      {/* Profile card */}
      <div className="px-6 mb-5">
        <div className="bg-card rounded-3xl p-5 border border-border/50 shadow-soft text-center">
          <div className="relative inline-block mb-3">
            <div className="w-20 h-20 rounded-full gradient-aurora flex items-center justify-center text-3xl font-bold text-primary-foreground shadow-glow">A</div>
            <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full gradient-forge flex items-center justify-center border-2 border-card">
              <Crown className="w-3.5 h-3.5 text-primary-foreground" />
            </div>
          </div>
          <p className="font-display font-bold text-xl">Alex Chen</p>
          <p className="text-xs text-muted-foreground">alex.chen@university.edu</p>
          <div className="flex items-center justify-center gap-2 mt-2">
            <span className="text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full gradient-forge text-primary-foreground">Pro Scholar</span>
            <span className="text-[10px] text-muted-foreground">· Pre-med · Year 3</span>
          </div>

          <div className="grid grid-cols-3 gap-2 mt-5">
            <MiniStat icon={BookOpen} n="6" l="PDFs" />
            <MiniStat icon={Brain} n="198" l="Cards" />
            <MiniStat icon={Target} n="87%" l="Acc" />
          </div>
        </div>
      </div>

      {/* Upgrade banner */}
      <div className="px-6 mb-6">
        <div className="relative overflow-hidden rounded-2xl gradient-forge p-4 shadow-elevated text-primary-foreground">
          <div className="absolute -right-6 -top-6 w-28 h-28 bg-white/15 rounded-full blur-2xl" />
          <div className="relative flex items-center gap-3">
            <Sparkles className="w-7 h-7" />
            <div className="flex-1">
              <p className="font-display font-bold text-sm">Unlock AI Tutor Plus</p>
              <p className="text-[11px] opacity-90">Unlimited generations & voice mode</p>
            </div>
            <button className="bg-white/25 backdrop-blur rounded-xl px-3 py-2 text-xs font-bold tap">Upgrade</button>
          </div>
        </div>
      </div>

      <Group title="Study">
        <Row icon={Brain} label="My decks" sub="5 active decks" onClick={() => go("decks")} />
        <Row icon={Target} label="Daily goal" sub="25 min · 8 / 25 done" />
        <Row icon={Bell} label="Reminders" sub="Weekdays · 6:00 PM" />
      </Group>

      <Group title="Preferences">
        <ThemeRow />
        <Row icon={HelpCircle} label="Help & support" />
        <Row icon={Share2} label="Invite friends" sub="Get 1 month Pro free" />
      </Group>

      <Group title="Account">
        <Row icon={LogOut} label="Sign out" danger />
      </Group>

      <p className="text-center text-[10px] text-muted-foreground mt-6 mb-4">StudyForge AI · v2.4.1</p>
    </div>
  );
};

const MiniStat = ({ icon: Icon, n, l }: any) => (
  <div className="bg-secondary rounded-xl py-2.5">
    <Icon className="w-3.5 h-3.5 mx-auto text-primary mb-1" />
    <p className="font-display font-bold text-sm">{n}</p>
    <p className="text-[9px] uppercase text-muted-foreground font-semibold">{l}</p>
  </div>
);

const Group = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="px-6 mb-5">
    <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2 px-2">{title}</p>
    <div className="bg-card rounded-2xl border border-border/50 shadow-soft overflow-hidden divide-y divide-border/50">
      {children}
    </div>
  </div>
);

const Row = ({ icon: Icon, label, sub, danger, onClick }: any) => (
  <button onClick={onClick} className="w-full flex items-center gap-3 p-4 tap text-left hover:bg-secondary/50 transition-colors">
    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${danger ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary"}`}>
      <Icon className="w-4 h-4" />
    </div>
    <div className="flex-1 min-w-0">
      <p className={`font-semibold text-sm ${danger ? "text-destructive" : ""}`}>{label}</p>
      {sub && <p className="text-[11px] text-muted-foreground">{sub}</p>}
    </div>
    {!danger && <ChevronRight className="w-4 h-4 text-muted-foreground" />}
  </button>
);

const ThemeRow = () => {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";
  return (
    <button onClick={() => setTheme(isDark ? "light" : "dark")} className="w-full flex items-center gap-3 p-4 tap text-left hover:bg-secondary/50 transition-colors">
      <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
        <Moon className="w-4 h-4" />
      </div>
      <div className="flex-1">
        <p className="font-semibold text-sm">Appearance</p>
        <p className="text-[11px] text-muted-foreground">{isDark ? "Dark mode" : "Light mode"}</p>
      </div>
      <div className={`w-11 h-6 rounded-full p-0.5 transition-colors ${isDark ? "gradient-primary" : "bg-muted"}`}>
        <div className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${isDark ? "translate-x-5" : ""}`} />
      </div>
    </button>
  );
};
