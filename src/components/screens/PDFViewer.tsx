import { ArrowLeft, Bookmark, Share2, Sparkles, Highlighter, MessageSquare } from "lucide-react";
import type { Screen } from "@/lib/study-data";

interface Props { go: (s: Screen) => void }

export const PDFViewer = ({ go }: Props) => {
  return (
    <div className="h-full flex flex-col bg-background animate-fade-in">
      <header className="px-4 pt-14 pb-3 flex items-center justify-between border-b border-border/50">
        <button onClick={() => go("library")} className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center tap">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex-1 text-center px-3">
          <p className="text-[11px] text-muted-foreground font-medium">Biology · p. 24 / 64</p>
          <p className="font-semibold text-sm truncate">Synaptic Transmission</p>
        </div>
        <div className="flex gap-1.5">
          <button className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center tap">
            <Bookmark className="w-4 h-4" />
          </button>
          <button className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center tap">
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Page canvas */}
      <div className="flex-1 overflow-y-auto scroll-hide bg-muted/40 px-4 py-5">
        <div className="bg-card rounded-2xl shadow-soft p-6 mx-auto" style={{ maxWidth: 340 }}>
          <h2 className="font-display text-lg font-bold mb-2">3.2 The Action Potential</h2>
          <p className="text-[11px] text-muted-foreground mb-4">Chapter 3 · Neurophysiology</p>

          <p className="text-[13px] leading-relaxed text-foreground/90 mb-3">
            Neurons communicate through brief electrical impulses called <span className="bg-accent/30 rounded px-1">action potentials</span>. When the membrane potential reaches a threshold of approximately <span className="font-semibold">−55 mV</span>, voltage-gated sodium channels open and Na⁺ rushes into the cell.
          </p>
          <p className="text-[13px] leading-relaxed text-foreground/90 mb-3">
            This causes rapid depolarization. Within a millisecond, potassium channels open, restoring the resting potential and creating the characteristic <span className="bg-accent/30 rounded px-1">spike</span> seen on an oscilloscope.
          </p>
          <div className="rounded-xl bg-primary/8 border border-primary/20 p-3 my-4">
            <p className="text-[11px] font-bold text-primary uppercase tracking-wide mb-1">Key insight</p>
            <p className="text-[12px] text-foreground/90 leading-relaxed">The all-or-nothing principle: once threshold is reached, the action potential always fires at full amplitude.</p>
          </div>
          <p className="text-[13px] leading-relaxed text-foreground/90">
            Propagation along myelinated axons occurs by <span className="bg-accent/30 rounded px-1">saltatory conduction</span>, jumping between Nodes of Ranvier and dramatically increasing conduction velocity…
          </p>
        </div>
      </div>

      {/* AI toolbar */}
      <div className="px-4 pb-6 pt-3 border-t border-border/50 bg-card">
        <div className="flex items-center gap-2 mb-3">
          <button className="flex-1 h-11 rounded-xl bg-secondary flex items-center justify-center gap-2 tap">
            <Highlighter className="w-4 h-4" />
            <span className="text-xs font-semibold">Highlight</span>
          </button>
          <button className="flex-1 h-11 rounded-xl bg-secondary flex items-center justify-center gap-2 tap">
            <MessageSquare className="w-4 h-4" />
            <span className="text-xs font-semibold">Ask AI</span>
          </button>
        </div>
        <button onClick={() => go("processing")} className="w-full h-12 rounded-2xl gradient-primary text-primary-foreground font-semibold text-sm flex items-center justify-center gap-2 shadow-elevated tap">
          <Sparkles className="w-4 h-4" />
          Generate study set from this PDF
        </button>
      </div>
    </div>
  );
};
