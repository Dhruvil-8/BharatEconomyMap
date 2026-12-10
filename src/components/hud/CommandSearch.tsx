import { Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { SEARCH_INDEX, type SearchCandidate } from "@/lib/graphIndex";
import { searchCandidates } from "@/lib/search";
import { useAtlasStore } from "@/lib/store";

export function CommandSearch() {
  const searchOpen = useAtlasStore((s) => s.searchOpen);
  const setSearchOpen = useAtlasStore((s) => s.setSearchOpen);
  const setSelected = useAtlasStore((s) => s.setSelected);
  const setPerspective = useAtlasStore((s) => s.setPerspective);
  const flyTo = useAtlasStore((s) => s.flyTo);

  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const results = useMemo(() => {
    if (!query.trim()) return SEARCH_INDEX.slice(0, 10);
    return searchCandidates(SEARCH_INDEX, query, 12).map((scored) => scored.candidate);
  }, [query]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === "Escape") {
        const st = useAtlasStore.getState();
        if (searchOpen) {
          setSearchOpen(false);
        } else if (st.analyticsOpen) {
          st.setAnalyticsOpen(false);
        } else if (st.researchOpen) {
          st.setResearchOpen(false);
        } else if (st.compareMatrixOpen) {
          st.setCompareMatrixOpen(false);
        } else if (st.showMethodology) {
          st.setShowMethodology(false);
        } else {
          st.setSelected(null);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen, setSearchOpen]);

  useEffect(() => {
    if (searchOpen) {
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [searchOpen]);

  const handleChoose = (item: SearchCandidate) => {
    setPerspective("atlas");
    if (item.kind === "state") {
      setSelected({ kind: "state", id: item.id, name: item.title });
    } else {
      setSelected({ kind: item.kind, id: item.id });
    }
    if (item.lng !== undefined && item.lat !== undefined) {
      flyTo({
        lng: item.lng,
        lat: item.lat,
        zoom: item.kind === "node" ? 6.4 : 5.4,
        pitch: 24,
      });
    }
    setSearchOpen(false);
    setQuery("");
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setSearchOpen(true)}
        className="flex items-center gap-2 rounded-full border border-[var(--border-panel)] bg-[var(--bg-subtle)] px-3 py-1 text-left text-xs text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
        aria-label="Open search (Ctrl+K)"
      >
        <Search className="h-3.5 w-3.5 shrink-0" />
        <span className="hidden sm:inline">Search state, company, IIT, port...</span>
        <span className="sm:hidden">Search</span>
        <kbd className="font-mono-tabular ml-1 hidden rounded border border-[var(--border-hairline)] bg-[var(--bg-panel-solid)] px-1.5 py-0.5 text-[10px] text-[var(--text-muted)] md:inline">
          Ctrl K
        </kbd>
      </button>

      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/25 px-4 pt-20 backdrop-blur-[2px]"
          onClick={() => setSearchOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Search Bharat Economy Map"
        >
          <div
            className="editorial-panel w-full max-w-lg overflow-hidden rounded-xl bg-[var(--bg-panel-solid)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 border-b border-[var(--border-panel)] px-4 py-3">
              <Search className="h-4 w-4 text-[var(--text-muted)]" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIdx(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActiveIdx((i) => Math.min(results.length - 1, i + 1));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActiveIdx((i) => Math.max(0, i - 1));
                  } else if (e.key === "Enter" && results[activeIdx]) {
                    e.preventDefault();
                    handleChoose(results[activeIdx]);
                  }
                }}
                placeholder="Search state, Tata Steel, Foxconn, BITS Pilani, Vadhavan..."
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded p-1 text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
                aria-label="Close search"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {query.trim() && (
              <div className="border-b border-[var(--border-hairline)] px-4 py-1.5 text-[10px] text-[var(--text-muted)]">
                Ranked by title/keyword matches with place-name aliases (e.g. Madras = Chennai,
                Bangalore = Bengaluru) and typo tolerance.
              </div>
            )}
            <div className="thin-scroll max-h-80 overflow-y-auto py-1">
              {results.length === 0 ? (
                <div className="px-4 py-6 text-center text-xs text-[var(--text-muted)]">
                  No matching state, hub, company, institution, or corridor found.
                </div>
              ) : (
                results.map((item, idx) => (
                  <button
                    key={`${item.kind}-${item.id}`}
                    type="button"
                    onClick={() => handleChoose(item)}
                    onMouseEnter={() => setActiveIdx(idx)}
                    className={`flex w-full items-center justify-between px-4 py-2 text-left transition-colors ${
                      idx === activeIdx
                        ? "bg-[var(--bg-hover)] text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)]"
                    }`}
                  >
                    <div className="min-w-0 pr-3">
                      <div className="truncate text-xs font-medium">{item.title}</div>
                      <div className="truncate text-[11px] text-[var(--text-muted)]">
                        {item.subtitle}
                      </div>
                    </div>
                    <span className="font-mono-tabular shrink-0 rounded border border-[var(--border-hairline)] px-1.5 py-0.5 text-[10px] uppercase text-[var(--text-muted)]">
                      {item.kind}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
