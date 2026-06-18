import { Search, Plus, Filter, FileText, MoreVertical } from "lucide-react";
import { pdfs, type Screen } from "@/lib/study-data";
import { useState } from "react";

interface Props { go: (s: Screen) => void }

const filters = ["All", "Biology", "Chemistry", "Math", "History", "Economics"];

export const LibraryScreen = ({ go }: Props) => {
  const [filter, setFilter] = useState("All");
  const [q, setQ] = useState("");

  const filtered = pdfs.filter(p =>
    (filter === "All" || p.subject === filter) &&
    (q === "" || p.title.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <div className="h-full overflow-y-auto scroll-hide pb-32 animate-fade-in">
      <header className="px-6 pt-16 pb-3 sticky top-0 z-30 bg-background/90 backdrop-blur-xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="font-display text-3xl font-bold">Library</h1>
            <p className="text-xs text-muted-foreground">{pdfs.length} documents · 312 cards generated</p>
          </div>
          <button onClick={() => go("processing")} className="w-11 h-11 rounded-full gradient-primary flex items-center justify-center text-primary-foreground shadow-elevated tap">
            <Plus className="w-5 h-5" />
          </button>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search documents"
            className="w-full h-12 pl-11 pr-12 rounded-2xl bg-secondary border-0 text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl bg-card flex items-center justify-center tap">
            <Filter className="w-4 h-4" />
          </button>
        </div>

        <div className="flex gap-2 mt-4 overflow-x-auto scroll-hide -mx-6 px-6 pb-1">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`shrink-0 px-4 h-9 rounded-full text-xs font-semibold tap transition-colors ${
                filter === f ? "gradient-primary text-primary-foreground shadow-soft" : "bg-secondary text-foreground/80"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </header>

      <div className="px-6 pt-4 space-y-3">
        {filtered.map((p, i) => (
          <button
            key={p.id}
            onClick={() => go("pdf-viewer")}
            style={{ animationDelay: `${i * 50}ms` }}
            className="w-full bg-card rounded-2xl p-3 flex items-center gap-3 shadow-soft border border-border/50 tap animate-fade-in-up text-left"
          >
            <div className={`relative w-14 h-16 rounded-xl ${p.color} flex items-center justify-center shrink-0 overflow-hidden`}>
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
              <span className="text-2xl relative">{p.emoji}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{p.subject}</p>
              <p className="font-semibold text-[14px] leading-snug truncate">{p.title}</p>
              <div className="flex items-center gap-2 mt-1.5">
                <div className="flex-1 h-1 rounded-full bg-muted overflow-hidden">
                  <div className={`h-full ${p.progress === 100 ? "bg-success" : "gradient-primary"}`} style={{ width: `${p.progress}%` }} />
                </div>
                <span className="text-[10px] text-muted-foreground font-medium">{p.progress}%</span>
              </div>
              <div className="flex items-center gap-3 mt-1.5 text-[10px] text-muted-foreground">
                <span className="flex items-center gap-1"><FileText className="w-3 h-3" /> {p.pages}p</span>
                <span>{p.size}</span>
                <span>{p.uploadedAt}</span>
              </div>
            </div>
            <button className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center tap shrink-0">
              <MoreVertical className="w-4 h-4 text-muted-foreground" />
            </button>
          </button>
        ))}

        {/* Upload tile */}
        <button onClick={() => go("processing")} className="w-full mt-4 rounded-2xl border-2 border-dashed border-border p-6 flex flex-col items-center justify-center gap-2 tap hover:border-primary/50 hover:bg-primary/5 transition-colors">
          <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
            <Plus className="w-6 h-6 text-primary-foreground" />
          </div>
          <p className="font-semibold text-sm">Import a PDF</p>
          <p className="text-xs text-muted-foreground">PDF, DOCX or paste a link · max 50MB</p>
        </button>
      </div>
    </div>
  );
};
