import { useState } from "react";
import { ThemeProvider, useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { PhoneFrame } from "@/components/PhoneFrame";
import { BottomNav } from "@/components/BottomNav";
import { Onboarding } from "@/components/screens/Onboarding";
import { HomeScreen } from "@/components/screens/HomeScreen";
import { LibraryScreen } from "@/components/screens/LibraryScreen";
import { PDFViewer } from "@/components/screens/PDFViewer";
import { ProcessingScreen } from "@/components/screens/ProcessingScreen";
import { DecksScreen } from "@/components/screens/DecksScreen";
import { FlashcardsScreen } from "@/components/screens/FlashcardsScreen";
import { QuizScreen } from "@/components/screens/QuizScreen";
import { StatsScreen } from "@/components/screens/StatsScreen";
import { ProfileScreen } from "@/components/screens/ProfileScreen";
import { SettingsScreen } from "@/components/screens/SettingsScreen";
import type { Screen } from "@/lib/study-data";

const Stage = () => {
  const [screen, setScreen] = useState<Screen>("onboarding");
  const { theme, setTheme } = useTheme();

  const showNav = !["onboarding", "pdf-viewer", "processing", "flashcards", "quiz", "settings"].includes(screen);

  return (
    <div className="min-h-screen w-full relative overflow-hidden flex flex-col items-center justify-center py-10 px-4"
      style={{ background: "var(--gradient-surface)" }}>
      {/* Ambient backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full gradient-primary opacity-20 blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full gradient-forge opacity-15 blur-[120px]" />
        <div className="absolute top-1/3 right-10 w-72 h-72 rounded-full gradient-cool opacity-10 blur-[100px]" />
      </div>

      {/* Branding */}
      <div className="relative text-center mb-8 max-w-md hidden md:block">
        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground mb-3">
          <span className="w-1.5 h-1.5 rounded-full gradient-primary" />
          Mobile Preview
        </p>
        <h1 className="font-display text-5xl font-bold leading-tight mb-2">
          <span className="gradient-text">StudyForge</span> AI
        </h1>
        <p className="text-muted-foreground text-sm max-w-sm mx-auto">
          A premium mobile study companion — turn any PDF into flashcards, quizzes and summaries.
        </p>
      </div>

      {/* Theme toggle */}
      <button
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="absolute top-6 right-6 z-10 w-11 h-11 rounded-full glass shadow-soft flex items-center justify-center tap"
        aria-label="Toggle theme"
      >
        {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
      </button>

      <div className="relative">
        <PhoneFrame>
          {screen === "onboarding" && <Onboarding onDone={() => setScreen("home")} />}
          {screen === "home" && <HomeScreen go={setScreen} />}
          {screen === "library" && <LibraryScreen go={setScreen} />}
          {screen === "pdf-viewer" && <PDFViewer go={setScreen} />}
          {screen === "processing" && <ProcessingScreen go={setScreen} />}
          {screen === "decks" && <DecksScreen go={setScreen} />}
          {screen === "flashcards" && <FlashcardsScreen go={setScreen} />}
          {screen === "quiz" && <QuizScreen go={setScreen} />}
          {screen === "stats" && <StatsScreen go={setScreen} />}
          {screen === "profile" && <ProfileScreen go={setScreen} />}
          {screen === "settings" && <SettingsScreen go={setScreen} />}

          {showNav && <BottomNav active={screen} onChange={setScreen} />}
        </PhoneFrame>
      </div>

      <p className="relative text-[11px] text-muted-foreground mt-8 font-medium">
        Tap around — every screen is interactive ✨
      </p>
    </div>
  );
};

const Index = () => (
  <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
    <Stage />
  </ThemeProvider>
);

export default Index;
