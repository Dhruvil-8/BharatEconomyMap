import type { EconomicNode } from "@/lib/schemas";
import type { ThemeMode } from "@/lib/store";

export type SymbolKey =
  | "resource"
  | "industry_mfg"
  | "industry_it"
  | "education"
  | "city"
  | "gateway"
  | "pipeline_node";

export interface SymbolAtlasResult {
  imageUrl: string;
  mapping: Record<
    SymbolKey,
    { x: number; y: number; width: number; height: number; mask: boolean; anchorY: number }
  >;
}

const CELL = 128;
const KEYS: SymbolKey[] = [
  "resource",
  "industry_mfg",
  "industry_it",
  "education",
  "city",
  "gateway",
  "pipeline_node",
];

export function getSymbolKeyForNode(node: EconomicNode): SymbolKey {
  if (node.status !== "operational") return "pipeline_node";
  switch (node.pillar) {
    case "resources":
      return "resource";
    case "industry":
      return node.category === "it_gcc_hub" ? "industry_it" : "industry_mfg";
    case "education":
      return "education";
    case "city_gateway":
      return node.category === "city_cluster" ? "city" : "gateway";
  }
}

export function buildSymbolAtlas(theme: ThemeMode): SymbolAtlasResult {
  const isDark = theme === "dark";
  const halo = isDark ? "#1B2026" : "#FFF3E8";

  const colors = {
    resource: isDark ? "#6FA37A" : "#2E6F40",
    industry: isDark ? "#E46C8A" : "#990F3D",
    industryIt: isDark ? "#ED8EA6" : "#7D1538",
    education: isDark ? "#3CA89E" : "#0D7680",
    city: isDark ? "#628BE0" : "#0F5499",
    gateway: isDark ? "#85A8EE" : "#0B3E73",
    pipeline: isDark ? "#EAB308" : "#B5620A",
  };

  const canvas = document.createElement("canvas");
  canvas.width = CELL * KEYS.length;
  canvas.height = CELL;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Unable to initialize 2D canvas for map symbol atlas.");
  }

  const mapping = {} as SymbolAtlasResult["mapping"];

  KEYS.forEach((key, index) => {
    const ox = index * CELL;
    const cx = ox + CELL / 2;
    const cy = CELL / 2;

    ctx.save();
    ctx.lineJoin = "round";
    ctx.lineCap = "round";

    if (key === "resource") {
      ctx.beginPath();
      ctx.arc(cx, cy, 24, 0, Math.PI * 2);
      ctx.fillStyle = colors.resource;
      ctx.fill();
      ctx.lineWidth = 6;
      ctx.strokeStyle = halo;
      ctx.stroke();
    } else if (key === "industry_mfg") {
      const half = 22;
      ctx.fillStyle = colors.industry;
      ctx.strokeStyle = halo;
      ctx.lineWidth = 6;
      ctx.fillRect(cx - half, cy - half, half * 2, half * 2);
      ctx.strokeRect(cx - half, cy - half, half * 2, half * 2);
    } else if (key === "industry_it") {
      ctx.translate(cx, cy);
      ctx.rotate(Math.PI / 4);
      const half = 20;
      ctx.fillStyle = colors.industryIt;
      ctx.strokeStyle = halo;
      ctx.lineWidth = 6;
      ctx.fillRect(-half, -half, half * 2, half * 2);
      ctx.strokeRect(-half, -half, half * 2, half * 2);
    } else if (key === "education") {
      ctx.beginPath();
      ctx.moveTo(cx, cy - 26);
      ctx.lineTo(cx + 25, cy + 20);
      ctx.lineTo(cx - 25, cy + 20);
      ctx.closePath();
      ctx.fillStyle = colors.education;
      ctx.fill();
      ctx.lineWidth = 6;
      ctx.strokeStyle = halo;
      ctx.stroke();
    } else if (key === "city") {
      ctx.beginPath();
      ctx.arc(cx, cy, 28, 0, Math.PI * 2);
      ctx.fillStyle = halo;
      ctx.fill();
      ctx.lineWidth = 8;
      ctx.strokeStyle = colors.city;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx.fillStyle = colors.city;
      ctx.fill();
    } else if (key === "gateway") {
      ctx.beginPath();
      ctx.arc(cx, cy, 27, 0, Math.PI * 2);
      ctx.fillStyle = halo;
      ctx.fill();
      ctx.lineWidth = 6;
      ctx.strokeStyle = colors.gateway;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, 14, 0, Math.PI * 2);
      ctx.lineWidth = 4;
      ctx.strokeStyle = colors.gateway;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx.fillStyle = colors.gateway;
      ctx.fill();
    } else if (key === "pipeline_node") {
      ctx.translate(cx, cy);
      ctx.rotate(Math.PI / 4);
      const half = 21;
      ctx.fillStyle = halo;
      ctx.fillRect(-half, -half, half * 2, half * 2);
      ctx.lineWidth = 7;
      ctx.strokeStyle = colors.pipeline;
      ctx.strokeRect(-half, -half, half * 2, half * 2);
      ctx.fillStyle = colors.pipeline;
      ctx.fillRect(-6, -6, 12, 12);
    }

    ctx.restore();

    mapping[key] = {
      x: ox,
      y: 0,
      width: CELL,
      height: CELL,
      mask: false,
      anchorY: CELL / 2,
    };
  });

  return { imageUrl: canvas.toDataURL("image/png"), mapping };
}
