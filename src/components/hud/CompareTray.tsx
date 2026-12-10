import { ArrowUpRight, GitCompare, X } from "lucide-react";
import { memo } from "react";
import { nodeById } from "@/lib/graphIndex";
import { useAtlasStore } from "@/lib/store";

function CompareTrayImpl() {
  const compareNodeIds = useAtlasStore((s) => s.compareNodeIds);
  const perspective = useAtlasStore((s) => s.perspective);
  const timelineEnabled = useAtlasStore((s) => s.timelineEnabled);
  const selected = useAtlasStore((s) => s.selected);
  const toggleCompareNode = useAtlasStore((s) => s.toggleCompareNode);
  const clearCompare = useAtlasStore((s) => s.clearCompare);
  const setSelected = useAtlasStore((s) => s.setSelected);
  const setCompareMatrixOpen = useAtlasStore((s) => s.setCompareMatrixOpen);
  const flyTo = useAtlasStore((s) => s.flyTo);

  if (perspective !== "atlas" || compareNodeIds.length === 0) return null;

  const nodes = compareNodeIds
    .map((id) => nodeById.get(id))
    .filter((n): n is NonNullable<typeof n> => Boolean(n));

  return (
    <div
      className={`editorial-panel fixed left-1/2 z-20 hidden w-[560px] max-w-[92vw] -translate-x-1/2 rounded-xl px-3.5 py-2.5 md:block ${
        timelineEnabled ? "bottom-32" : "bottom-16"
      } ${selected ? "lg:left-[calc(50%-210px)]" : ""}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
          <GitCompare className="h-3.5 w-3.5 text-[var(--pillar-city)]" />
          <span>Compare ({nodes.length}/3)</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {nodes.map((node) => (
            <span
              key={node.id}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-panel)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-primary)]"
            >
              <button
                type="button"
                onClick={() => {
                  setSelected({ kind: "node", id: node.id });
                  flyTo({ lng: node.lng, lat: node.lat, zoom: 6.2, pitch: 24 });
                }}
                className="max-w-[130px] truncate hover:underline"
              >
                {node.name.split("(")[0]?.trim()}
              </button>
              <button
                type="button"
                onClick={() => toggleCompareNode(node.id)}
                aria-label={`Remove ${node.name} from comparison`}
                className="text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCompareMatrixOpen(true)}
            className="inline-flex items-center gap-1 rounded-full bg-[var(--text-primary)] px-2.5 py-1 text-[11px] font-medium text-[var(--bg-panel-solid)] hover:opacity-90"
          >
            <span>Open Matrix</span>
            <ArrowUpRight className="h-3 w-3" />
          </button>
          <button
            type="button"
            onClick={clearCompare}
            className="text-[11px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}

export const CompareTray = memo(CompareTrayImpl);
