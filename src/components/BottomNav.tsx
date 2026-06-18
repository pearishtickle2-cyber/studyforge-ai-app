import { Home, Library, Brain, BarChart3, User } from "lucide-react";
import type { Screen } from "@/lib/study-data";
import { cn } from "@/lib/utils";

interface BottomNavProps {
  active: Screen;
  onChange: (s: Screen) => void;
}

const items: { id: Screen; label: string; icon: typeof Home }[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "library", label: "Library", icon: Library },
  { id: "decks", label: "Study", icon: Brain },
  { id: "stats", label: "Stats", icon: BarChart3 },
  { id: "profile", label: "Profile", icon: User },
];

export const BottomNav = ({ active, onChange }: BottomNavProps) => {
  return (
    <nav className="absolute bottom-0 left-0 right-0 px-3 pb-6 pt-2 z-40">
      <div className="glass rounded-3xl shadow-elevated px-2 py-2 flex items-center justify-between">
        {items.map(({ id, label, icon: Icon }) => {
          const isActive = active === id || (id === "decks" && (active === "flashcards" || active === "quiz"));
          return (
            <button
              key={id}
              onClick={() => onChange(id)}
              className={cn(
                "relative flex flex-col items-center justify-center flex-1 py-2 rounded-2xl tap transition-colors",
                isActive ? "text-primary" : "text-muted-foreground"
              )}
            >
              {isActive && (
                <span className="absolute inset-0 gradient-primary opacity-10 rounded-2xl" />
              )}
              <Icon className={cn("w-5 h-5 mb-0.5 transition-transform", isActive && "scale-110")} strokeWidth={isActive ? 2.5 : 2} />
              <span className={cn("text-[10px] font-semibold tracking-wide", isActive ? "opacity-100" : "opacity-80")}>{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
