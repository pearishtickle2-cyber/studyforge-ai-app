export type Screen =
  | "onboarding"
  | "home"
  | "library"
  | "pdf-viewer"
  | "processing"
  | "decks"
  | "flashcards"
  | "quiz"
  | "stats"
  | "profile"
  | "settings";

export interface PDFItem {
  id: string;
  title: string;
  subject: string;
  pages: number;
  progress: number; // 0-100
  color: string; // tailwind gradient class
  emoji: string;
  uploadedAt: string;
  size: string;
}

export interface Deck {
  id: string;
  title: string;
  source: string;
  cardCount: number;
  mastered: number;
  due: number;
  color: string;
  emoji: string;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
}

export interface Quiz {
  id: string;
  title: string;
  source: string;
  questions: number;
  bestScore: number;
  lastTaken: string;
  type: "Mixed" | "Multiple Choice" | "True / False" | "Fill in Blank";
  emoji: string;
}

export const pdfs: PDFItem[] = [
  { id: "p1", title: "Neuroscience: Synaptic Transmission", subject: "Biology", pages: 64, progress: 78, color: "gradient-primary", emoji: "🧠", uploadedAt: "2d ago", size: "4.2 MB" },
  { id: "p2", title: "Macroeconomic Theory — Ch. 7", subject: "Economics", pages: 42, progress: 45, color: "gradient-forge", emoji: "📈", uploadedAt: "5d ago", size: "2.8 MB" },
  { id: "p3", title: "Organic Chemistry Reviewer", subject: "Chemistry", pages: 128, progress: 22, color: "gradient-cool", emoji: "🧪", uploadedAt: "1w ago", size: "9.1 MB" },
  { id: "p4", title: "World History: Cold War Era", subject: "History", pages: 56, progress: 100, color: "gradient-aurora", emoji: "🌍", uploadedAt: "2w ago", size: "3.4 MB" },
  { id: "p5", title: "Linear Algebra — Vector Spaces", subject: "Math", pages: 38, progress: 60, color: "gradient-primary", emoji: "📐", uploadedAt: "3w ago", size: "2.1 MB" },
  { id: "p6", title: "Research Paper: Quantum Entanglement", subject: "Physics", pages: 24, progress: 12, color: "gradient-cool", emoji: "⚛️", uploadedAt: "1m ago", size: "1.6 MB" },
];

export const decks: Deck[] = [
  { id: "d1", title: "Synaptic Transmission", source: "Neuroscience", cardCount: 48, mastered: 32, due: 9, color: "gradient-primary", emoji: "🧠" },
  { id: "d2", title: "Cold War Key Events", source: "World History", cardCount: 64, mastered: 64, due: 0, color: "gradient-aurora", emoji: "🌍" },
  { id: "d3", title: "Functional Groups", source: "Organic Chemistry", cardCount: 36, mastered: 12, due: 18, color: "gradient-cool", emoji: "🧪" },
  { id: "d4", title: "Vector Spaces", source: "Linear Algebra", cardCount: 28, mastered: 18, due: 6, color: "gradient-primary", emoji: "📐" },
  { id: "d5", title: "Inflation & Monetary Policy", source: "Economics", cardCount: 22, mastered: 8, due: 11, color: "gradient-forge", emoji: "📈" },
];

export const flashcards: Flashcard[] = [
  { id: "c1", front: "What is the primary neurotransmitter at the neuromuscular junction?", back: "Acetylcholine (ACh) — released by motor neurons to trigger muscle contraction via nicotinic receptors." },
  { id: "c2", front: "Define an action potential.", back: "A rapid, all-or-nothing depolarization of the neuronal membrane caused by voltage-gated sodium channel activation, followed by repolarization." },
  { id: "c3", front: "What is long-term potentiation (LTP)?", back: "A persistent strengthening of synapses based on recent activity, considered a cellular mechanism of learning and memory." },
  { id: "c4", front: "Role of the myelin sheath?", back: "Insulates axons to enable saltatory conduction — dramatically increasing the speed of action potential propagation." },
];

export const quizzes: Quiz[] = [
  { id: "q1", title: "Neuroscience Mastery Quiz", source: "Synaptic Transmission", questions: 20, bestScore: 92, lastTaken: "Yesterday", type: "Mixed", emoji: "🧠" },
  { id: "q2", title: "Cold War Rapid Recall", source: "World History", questions: 15, bestScore: 100, lastTaken: "3 days ago", type: "Multiple Choice", emoji: "🌍" },
  { id: "q3", title: "Functional Groups Drill", source: "Organic Chemistry", questions: 25, bestScore: 76, lastTaken: "Today", type: "Fill in Blank", emoji: "🧪" },
  { id: "q4", title: "Vector Space Axioms", source: "Linear Algebra", questions: 12, bestScore: 83, lastTaken: "1 week ago", type: "True / False", emoji: "📐" },
];

export const sampleQuestions = [
  {
    type: "Multiple Choice" as const,
    question: "Which ion is primarily responsible for the rapid depolarization phase of an action potential?",
    options: ["Potassium (K⁺)", "Sodium (Na⁺)", "Calcium (Ca²⁺)", "Chloride (Cl⁻)"],
    correct: 1,
  },
  {
    type: "True / False" as const,
    question: "Long-term potentiation is a temporary weakening of synaptic connections.",
    options: ["True", "False"],
    correct: 1,
  },
  {
    type: "Fill in Blank" as const,
    question: "The insulating layer that wraps around axons to speed up signal conduction is called the ______ sheath.",
    answer: "myelin",
  },
];

export const weeklyActivity = [
  { day: "Mon", minutes: 24, cards: 18 },
  { day: "Tue", minutes: 42, cards: 31 },
  { day: "Wed", minutes: 18, cards: 12 },
  { day: "Thu", minutes: 56, cards: 44 },
  { day: "Fri", minutes: 38, cards: 26 },
  { day: "Sat", minutes: 72, cards: 58 },
  { day: "Sun", minutes: 64, cards: 49 },
];
