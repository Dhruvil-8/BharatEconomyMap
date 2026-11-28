import { ArrowRight, ChevronLeft, ChevronRight, Compass, FileText } from "lucide-react";
import { useEffect, useRef } from "react";
import { SOURCES } from "@/data/sources";
import { STORIES } from "@/data/stories";
import { useAtlasStore } from "@/lib/store";

export function StoryEngine() {
  const perspective = useAtlasStore((s) => s.perspective);
  const activeStoryId = useAtlasStore((s) => s.activeStoryId);
  const activeChapterIndex = useAtlasStore((s) => s.activeChapterIndex);

  const setStoryChapter = useAtlasStore((s) => s.setStoryChapter);
  const openBrief = useAtlasStore((s) => s.openBrief);
  const setLens = useAtlasStore((s) => s.setLens);
  const setTimelineEnabled = useAtlasStore((s) => s.setTimelineEnabled);
  const setTimelineYear = useAtlasStore((s) => s.setTimelineYear);
  const flyTo = useAtlasStore((s) => s.flyTo);
  const setPerspective = useAtlasStore((s) => s.setPerspective);

  const chapterRefs = useRef<Array<HTMLElement | null>>([]);
  const story = STORIES.find((s) => s.id === activeStoryId) ?? STORIES[0];
  const chapter = story.chapters[activeChapterIndex] ?? story.chapters[0];

  // Sync map camera, lens, and timeline whenever active story chapter changes
  useEffect(() => {
    if (perspective !== "stories" || !chapter) return;
    setLens(chapter.lens);
    setTimelineEnabled(chapter.timelineEnabled);
    setTimelineYear(chapter.timelineYear);
    flyTo({
      lng: chapter.camera.lng,
      lat: chapter.camera.lat,
      zoom: chapter.camera.zoom,
      pitch: chapter.camera.pitch,
      bearing: chapter.camera.bearing,
    });
  }, [perspective, chapter, setLens, setTimelineEnabled, setTimelineYear, flyTo]);

  if (perspective !== "stories") return null;

  const selectChapter = (idx: number) => {
    const clamped = Math.max(0, Math.min(story.chapters.length - 1, idx));
    setStoryChapter(story.id, clamped);
    chapterRefs.current[clamped]?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const exploreInAtlas = () => {
    setPerspective("atlas");
  };

  return (
    <aside
      aria-label="Guided economic flow stories"
      className="editorial-panel fixed inset-x-3 bottom-3 z-20 flex max-h-[58vh] flex-col overflow-hidden rounded-lg sm:inset-x-auto sm:top-16 sm:bottom-4 sm:left-4 sm:max-h-none sm:w-[390px]"
    >
      {/* Story Selector Strip */}
      <div className="border-b border-[var(--border-panel)] px-3.5 py-2.5">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
            Visual Briefings ({STORIES.length})
          </span>
          <span className="font-mono-tabular text-[10px] text-[var(--text-muted)]">
            {story.readMinutes} min read
          </span>
        </div>

        <div className="thin-scroll flex gap-1.5 overflow-x-auto pb-1">
          {STORIES.map((st, idx) => (
            <button
              key={st.id}
              type="button"
              onClick={() => setStoryChapter(st.id, 0)}
              className={`shrink-0 rounded border px-2 py-1 text-[11px] font-medium transition-colors ${
                st.id === story.id
                  ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-panel-solid)]"
                  : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
              }`}
            >
              0{idx + 1}. {st.title.split(":")[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Scroll / Step Chapters */}
      <div className="thin-scroll flex-1 space-y-3 overflow-y-auto px-4 py-3.5">
        <div>
          <h2 className="font-serif-editorial text-xl leading-snug font-semibold text-[var(--text-primary)]">
            {story.title}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">{story.subtitle}</p>
        </div>

        <div className="space-y-3">
          {story.chapters.map((ch, idx) => {
            const isActive = idx === activeChapterIndex;
            const sources = ch.sourceIds
              .map((sid) => SOURCES[sid]?.publisher)
              .filter(Boolean)
              .slice(0, 2)
              .join(" · ");
            return (
              <article
                key={ch.id}
                ref={(el) => {
                  chapterRefs.current[idx] = el;
                }}
                onClick={() => selectChapter(idx)}
                className={`cursor-pointer rounded-md border p-3.5 transition-all ${
                  isActive
                    ? "border-[var(--text-primary)] bg-[var(--bg-panel-solid)] shadow-sm"
                    : "border-[var(--border-panel)] bg-[var(--bg-subtle)] opacity-70 hover:opacity-100"
                }`}
              >
                <div className="font-mono-tabular text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                  {ch.eyebrow}
                </div>
                <h3 className="font-serif-editorial mt-1 text-base leading-snug font-semibold text-[var(--text-primary)]">
                  {ch.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {ch.body}
                </p>

                <div className="mt-3 flex items-center justify-between border-t border-[var(--border-panel)] pt-2">
                  <div>
                    <div className="text-[10px] text-[var(--text-muted)]">{ch.keyStatLabel}</div>
                    <div className="font-mono-tabular text-xs font-semibold text-[var(--text-primary)]">
                      {ch.keyStatValue}
                    </div>
                  </div>
                  <div className="max-w-[160px] truncate text-right text-[10px] text-[var(--text-muted)]">
                    {sources}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Bottom Step Navigation & Unlock in Atlas */}
      <div className="flex items-center justify-between gap-2 border-t border-[var(--border-panel)] px-3.5 py-2.5">
        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={activeChapterIndex <= 0}
            onClick={() => selectChapter(activeChapterIndex - 1)}
            className="rounded border border-[var(--border-hairline)] p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] disabled:opacity-35"
            aria-label="Previous chapter"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <span className="font-mono-tabular px-1.5 text-[11px] text-[var(--text-muted)]">
            {activeChapterIndex + 1} / {story.chapters.length}
          </span>
          <button
            type="button"
            disabled={activeChapterIndex >= story.chapters.length - 1}
            onClick={() => selectChapter(activeChapterIndex + 1)}
            className="rounded border border-[var(--border-hairline)] p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] disabled:opacity-35"
            aria-label="Next chapter"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          {chapter?.briefId && (
            <button
              type="button"
              onClick={() => chapter.briefId && openBrief(chapter.briefId)}
              className="inline-flex items-center gap-1 rounded border border-[var(--pillar-city)]/40 bg-[var(--pillar-city)]/10 px-2.5 py-1.5 text-[11px] font-medium text-[var(--pillar-city)] hover:bg-[var(--pillar-city)]/18"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Open Brief</span>
            </button>
          )}
          <button
            type="button"
            onClick={exploreInAtlas}
            className="inline-flex items-center gap-1.5 rounded bg-[var(--text-primary)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--bg-panel-solid)] hover:opacity-90"
          >
            <Compass className="h-3.5 w-3.5" />
            <span>Explore in Atlas</span>
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      </div>
    </aside>
  );
}

export default StoryEngine;
