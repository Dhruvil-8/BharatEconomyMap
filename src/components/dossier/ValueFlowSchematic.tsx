import { nodeById } from "@/lib/graphIndex";
import type { EconomicFlow, EconomicNode } from "@/lib/schemas";
import { useAtlasStore } from "@/lib/store";

interface ValueFlowSchematicProps {
  centerNode: EconomicNode;
  incoming: EconomicFlow[];
  outgoing: EconomicFlow[];
}

function shortLabel(name: string): string {
  const clean = name.split("(")[0]?.trim() ?? name;
  return clean.length > 20 ? `${clean.slice(0, 18)}..` : clean;
}

function colorForPillar(pillar: EconomicNode["pillar"]): string {
  switch (pillar) {
    case "resources":
      return "var(--pillar-resources)";
    case "industry":
      return "var(--pillar-industry)";
    case "education":
      return "var(--pillar-education)";
    case "city_gateway":
      return "var(--pillar-city)";
  }
}

export function ValueFlowSchematic({ centerNode, incoming, outgoing }: ValueFlowSchematicProps) {
  const setSchematicHoveredNodeId = useAtlasStore((s) => s.setSchematicHoveredNodeId);
  const setSelected = useAtlasStore((s) => s.setSelected);
  const flyTo = useAtlasStore((s) => s.flyTo);

  const leftItems = incoming.slice(0, 5);
  const rightItems = outgoing.slice(0, 5);
  const rows = Math.max(leftItems.length, rightItems.length, 1);
  const svgHeight = Math.max(128, rows * 38 + 24);
  const centerY = svgHeight / 2;

  const handleJump = (node: EconomicNode) => {
    setSchematicHoveredNodeId(null);
    setSelected({ kind: "node", id: node.id });
    flyTo({ lng: node.lng, lat: node.lat, zoom: 6.2, pitch: 24 });
  };

  if (leftItems.length === 0 && rightItems.length === 0) {
    return (
      <div className="rounded border border-[var(--border-panel)] bg-[var(--bg-subtle)] px-3 py-2.5 text-[11px] text-[var(--text-muted)]">
        No inter-regional flow edges directly attached to this node yet.
      </div>
    );
  }

  return (
    <div className="rounded-md border border-[var(--border-panel)] bg-[var(--bg-subtle)] p-2.5">
      <div className="mb-1.5 flex items-center justify-between text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
        <span>Feeders &amp; Talent</span>
        <span>Hub</span>
        <span>Outflows &amp; Exits</span>
      </div>

      <svg
        viewBox={`0 0 380 ${svgHeight}`}
        className="w-full overflow-visible"
        role="img"
        aria-label={`Value and flow schematic for ${centerNode.name}`}
      >
        {/* Left curves */}
        {leftItems.map((flow, idx) => {
          const y = ((idx + 1) / (leftItems.length + 1)) * svgHeight;
          const isModeled = flow.provenance.confidence === "modeled";
          return (
            <path
              key={`in-${flow.id}`}
              d={`M 114 ${y} C 138 ${y}, 136 ${centerY}, 152 ${centerY}`}
              fill="none"
              stroke="var(--text-muted)"
              strokeOpacity={0.65}
              strokeWidth={Math.max(1.2, Math.sqrt(flow.weight) * 0.22)}
              strokeDasharray={isModeled ? "4 3" : undefined}
            />
          );
        })}

        {/* Right curves */}
        {rightItems.map((flow, idx) => {
          const y = ((idx + 1) / (rightItems.length + 1)) * svgHeight;
          const isModeled = flow.provenance.confidence === "modeled";
          return (
            <path
              key={`out-${flow.id}`}
              d={`M 228 ${centerY} C 244 ${centerY}, 242 ${y}, 266 ${y}`}
              fill="none"
              stroke="var(--text-muted)"
              strokeOpacity={0.65}
              strokeWidth={Math.max(1.2, Math.sqrt(flow.weight) * 0.22)}
              strokeDasharray={isModeled ? "4 3" : undefined}
            />
          );
        })}

        {/* Left Nodes */}
        {leftItems.map((flow, idx) => {
          const src = nodeById.get(flow.sourceId);
          if (!src) return null;
          const y = ((idx + 1) / (leftItems.length + 1)) * svgHeight;
          return (
            <g
              key={`lnode-${flow.id}`}
              className="cursor-pointer"
              onMouseEnter={() => setSchematicHoveredNodeId(src.id)}
              onMouseLeave={() => setSchematicHoveredNodeId(null)}
              onClick={() => handleJump(src)}
            >
              <rect
                x={2}
                y={y - 12}
                width={112}
                height={24}
                rx={4}
                fill="var(--bg-panel-solid)"
                stroke={colorForPillar(src.pillar)}
                strokeWidth={1}
              />
              <text x={9} y={y + 3.5} fontSize={9.5} fontWeight={500} fill="var(--text-primary)">
                {shortLabel(src.name)}
              </text>
            </g>
          );
        })}

        {/* Center Selected Node */}
        <g>
          <rect
            x={152}
            y={centerY - 16}
            width={76}
            height={32}
            rx={4}
            fill="var(--text-primary)"
            stroke={colorForPillar(centerNode.pillar)}
            strokeWidth={1.5}
          />
          <text
            x={190}
            y={centerY + 3.5}
            textAnchor="middle"
            fontSize={9.5}
            fontWeight={600}
            fill="var(--bg-panel-solid)"
          >
            {centerNode.stateCode} Hub
          </text>
        </g>

        {/* Right Nodes */}
        {rightItems.map((flow, idx) => {
          const tgt = nodeById.get(flow.targetId);
          if (!tgt) return null;
          const y = ((idx + 1) / (rightItems.length + 1)) * svgHeight;
          return (
            <g
              key={`rnode-${flow.id}`}
              className="cursor-pointer"
              onMouseEnter={() => setSchematicHoveredNodeId(tgt.id)}
              onMouseLeave={() => setSchematicHoveredNodeId(null)}
              onClick={() => handleJump(tgt)}
            >
              <rect
                x={266}
                y={y - 12}
                width={112}
                height={24}
                rx={4}
                fill="var(--bg-panel-solid)"
                stroke={colorForPillar(tgt.pillar)}
                strokeWidth={1}
              />
              <text x={273} y={y + 3.5} fontSize={9.5} fontWeight={500} fill="var(--text-primary)">
                {shortLabel(tgt.name)}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mt-1.5 flex items-center justify-between text-[10px] text-[var(--text-muted)]">
        <span>Hover node to highlight on map; click to inspect</span>
        <span className="font-mono-tabular">Solid: sourced · Dashed: modeled</span>
      </div>
    </div>
  );
}
