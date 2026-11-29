import { Box, RotateCcw, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { matchesEduSubFilter, matchesTourismFilters } from "@/components/map/layerBuilders";
import { INFRA_CORRIDORS } from "@/data/corridors";
import { ECONOMIC_FLOWS } from "@/data/flows";
import { ECONOMIC_NODES } from "@/data/nodes";
import { TOURISM_SITES } from "@/data/tourism";
import { nodeById } from "@/lib/graphIndex";
import type { EconomicNode, TourismSite } from "@/lib/schemas";
import { useAtlasStore } from "@/lib/store";

type Spatial3DPreset = "national" | "wdfc" | "south" | "east";

const INDIA_OUTLINE: Array<[number, number]> = [
  [84.77, 19.08],
  [82.31, 17.03],
  [80.13, 15.56],
  [80.35, 13.29],
  [79.77, 11.74],
  [79.88, 10.29],
  [78.89, 9.48],
  [78.07, 8.37],
  [77.31, 8.13],
  [76.55, 8.9],
  [74.43, 14.62],
  [73.46, 16.06],
  [72.64, 19.85],
  [72.84, 21.67],
  [72.11, 21.2],
  [70.82, 20.69],
  [68.94, 22.31],
  [70.49, 23.08],
  [68.48, 23.55],
  [68.81, 24.31],
  [71.12, 24.4],
  [70.66, 25.71],
  [69.51, 26.75],
  [70.37, 28.01],
  [71.9, 27.96],
  [74.7, 31.07],
  [75.38, 32.24],
  [73.63, 33.09],
  [74.13, 35.11],
  [72.53, 35.92],
  [75.33, 37.06],
  [77.38, 35.48],
  [80.29, 35.61],
  [78.91, 33.98],
  [79.63, 32.74],
  [78.89, 31.27],
  [81.03, 30.25],
  [80.07, 28.83],
  [82.74, 27.5],
  [85.21, 26.76],
  [88.02, 26.35],
  [88.14, 27.96],
  [88.84, 28.01],
  [89.14, 26.81],
  [92.06, 26.85],
  [91.55, 27.86],
  [94.63, 29.35],
  [96.09, 29.46],
  [97.4, 28.19],
  [97.14, 27.09],
  [95.15, 26.61],
  [94.16, 23.85],
  [92.91, 21.94],
  [92.28, 23.72],
  [91.4, 24.1],
  [89.8, 25.2],
  [88.8, 24.5],
  [88.2, 21.7],
  [86.9, 21.3],
  [85.8, 19.8],
];

const CENTER_LNG = 79.4;
const CENTER_LAT = 21.8;
const SCALE_XZ = 1.65;

function toScenePos(lng: number, lat: number, y = 0): THREE.Vector3 {
  const x = (lng - CENTER_LNG) * SCALE_XZ * Math.cos((CENTER_LAT * Math.PI) / 180);
  const z = -(lat - CENTER_LAT) * SCALE_XZ;
  return new THREE.Vector3(x, y, z);
}

const PILLAR_COLORS: Record<EconomicNode["pillar"], number> = {
  resources: 0x2e7d5b,
  industry: 0xb85d2b,
  education: 0x6d3b8e,
  city_gateway: 0x24468e,
};

const PRESET_CAMERAS: Record<
  Spatial3DPreset,
  { pos: [number, number, number]; target: [number, number, number]; label: string }
> = {
  national: { pos: [0, 34, 34], target: [0, 0, 0], label: "National" },
  wdfc: { pos: [-14, 16, 14], target: [-9, 0, -3], label: "Western DFC" },
  south: { pos: [0, 14, 22], target: [-2, 0, 14], label: "South Tech/Auto" },
  east: { pos: [16, 16, 12], target: [8, 0, -2], label: "Eastern Minerals" },
};

export function IndiaSpatial3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);

  const theme = useAtlasStore((s) => s.theme);
  const lens = useAtlasStore((s) => s.lens);
  const layers = useAtlasStore((s) => s.layers);
  const sectorFilter = useAtlasStore((s) => s.sectorFilter);
  const eduSubFilter = useAtlasStore((s) => s.eduSubFilter);
  const tourismSubFilter = useAtlasStore((s) => s.tourismSubFilter);
  const flowMode = useAtlasStore((s) => s.flowMode);
  const showModeledFlows = useAtlasStore((s) => s.showModeledFlows);
  const selected = useAtlasStore((s) => s.selected);
  const timelineEnabled = useAtlasStore((s) => s.timelineEnabled);
  const timelineYear = useAtlasStore((s) => s.timelineYear);
  const setSelected = useAtlasStore((s) => s.setSelected);
  const setSpatial3DOpen = useAtlasStore((s) => s.setSpatial3DOpen);

  const [preset, setPreset] = useState<Spatial3DPreset>("national");
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);

  const applyPreset = (p: Spatial3DPreset) => {
    setPreset(p);
    const cfg = PRESET_CAMERAS[p];
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(...cfg.pos);
      controlsRef.current.target.set(...cfg.target);
      controlsRef.current.update();
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isDark = theme === "dark";
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(isDark ? 0x0a0f14 : 0xf4eee6);
    scene.fog = new THREE.FogExp2(isDark ? 0x0a0f14 : 0xf4eee6, 0.0085);

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      250,
    );
    camera.position.set(...PRESET_CAMERAS.national.pos);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.maxPolarAngle = Math.PI / 2.15;
    controls.minDistance = 8;
    controls.maxDistance = 85;
    controlsRef.current = controls;

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, isDark ? 0.65 : 0.85));
    const dirLight = new THREE.DirectionalLight(0xfff8ee, isDark ? 1.1 : 1.35);
    dirLight.position.set(18, 38, 22);
    scene.add(dirLight);

    // Subtle grid
    const grid = new THREE.GridHelper(
      90,
      30,
      isDark ? 0x263241 : 0xd8cbbd,
      isDark ? 0x182029 : 0xe9dfd3,
    );
    grid.position.y = -0.35;
    scene.add(grid);

    // Extruded India landmass
    const shape = new THREE.Shape();
    INDIA_OUTLINE.forEach(([lng, lat], idx) => {
      const v = toScenePos(lng, lat, 0);
      if (idx === 0) shape.moveTo(v.x, -v.z);
      else shape.lineTo(v.x, -v.z);
    });
    shape.closePath();

    const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.32,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 2,
    });
    extrudeGeo.rotateX(-Math.PI / 2);
    const landMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0x1a222b : 0xede2d3,
      roughness: 0.85,
      metalness: 0.05,
    });
    const landMesh = new THREE.Mesh(extrudeGeo, landMat);
    landMesh.position.y = -0.32;
    scene.add(landMesh);

    // Outline border
    const borderPts = INDIA_OUTLINE.map(([lng, lat]) => toScenePos(lng, lat, 0.05));
    borderPts.push(borderPts[0].clone());
    const borderGeo = new THREE.BufferGeometry().setFromPoints(borderPts);
    scene.add(
      new THREE.Line(
        borderGeo,
        new THREE.LineBasicMaterial({ color: isDark ? 0x4b5c6b : 0x9b8a79 }),
      ),
    );

    // Infrastructure Corridors
    for (const corr of INFRA_CORRIDORS) {
      if (timelineEnabled && corr.commissionedYear && corr.commissionedYear > timelineYear)
        continue;
      const pts = corr.coordinates.map(([lng, lat]) => toScenePos(lng, lat, 0.09));
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const color =
        corr.era === "pipeline_2030" ? 0xd97706 : corr.era === "expansion" ? 0x0f766e : 0x64748b;
      scene.add(
        new THREE.Line(
          geo,
          new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.65 }),
        ),
      );
    }

    // Economic Flow Arcs + Animated Pulses
    const visibleNodeIds = new Set<string>();
    const visibleNodesList = ECONOMIC_NODES.filter((node) => {
      if (
        node.status !== "operational" &&
        timelineEnabled &&
        node.commissionedYear &&
        node.commissionedYear > timelineYear
      ) {
        return false;
      }
      if (
        node.pillar === "education" &&
        eduSubFilter !== "all" &&
        !matchesEduSubFilter(node, eduSubFilter)
      ) {
        return false;
      }
      if (sectorFilter !== "all" && node.sectorGroup !== sectorFilter) {
        return false;
      }
      if (node.pillar === "resources" && !layers.resourceHubs) return false;
      if (node.category === "it_gcc_hub" && !layers.itGccHubs) return false;
      if (
        node.pillar === "industry" &&
        node.category !== "it_gcc_hub" &&
        !layers.industryClusters
      ) {
        return false;
      }
      if (node.pillar === "education" && !layers.educationInstitutes) return false;
      if (node.pillar === "city_gateway" && !layers.cityGateways) return false;
      visibleNodeIds.add(node.id);
      return true;
    });

    const pulseCurves: Array<{
      curve: THREE.QuadraticBezierCurve3;
      mesh: THREE.Mesh;
      offset: number;
    }> = [];
    const pulseGeo = new THREE.SphereGeometry(0.14, 8, 8);
    const pulseMat = new THREE.MeshBasicMaterial({ color: isDark ? 0xfbbf24 : 0x1c1917 });

    if (flowMode !== "off") {
      for (let i = 0; i < ECONOMIC_FLOWS.length; i++) {
        const flow = ECONOMIC_FLOWS[i];
        if (!showModeledFlows && flow.provenance.confidence === "modeled") continue;
        if (!visibleNodeIds.has(flow.sourceId) && !visibleNodeIds.has(flow.targetId)) continue;
        if (flow.weight < 55 && sectorFilter === "all" && eduSubFilter === "all") continue;
        const src = nodeById.get(flow.sourceId);
        const tgt = nodeById.get(flow.targetId);
        if (!src || !tgt) continue;

        const p0 = toScenePos(src.lng, src.lat, 0.15);
        const p2 = toScenePos(tgt.lng, tgt.lat, 0.15);
        const dist = p0.distanceTo(p2);
        const mid = p0.clone().add(p2).multiplyScalar(0.5);
        mid.y = Math.min(7.5, Math.max(1.2, dist * 0.24));

        const curve = new THREE.QuadraticBezierCurve3(p0, mid, p2);
        const arcGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(20));
        const arcColor =
          flow.flowType === "resource_to_industry"
            ? 0x2e7d5b
            : flow.flowType === "talent_to_cluster"
              ? 0x6d3b8e
              : flow.flowType === "capital_hq_link"
                ? 0x24468e
                : 0xb85d2b;

        scene.add(
          new THREE.Line(
            arcGeo,
            new THREE.LineBasicMaterial({ color: arcColor, transparent: true, opacity: 0.48 }),
          ),
        );

        if (i % 2 === 0) {
          const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat);
          scene.add(pulseMesh);
          pulseCurves.push({ curve, mesh: pulseMesh, offset: (i * 0.13) % 1 });
        }
      }
    }

    // Economic Node Pillars
    const pickableTargets: THREE.Mesh[] = [];
    const pillarGeo = new THREE.CylinderGeometry(0.16, 0.22, 1, 10);
    for (const node of visibleNodesList) {
      const height = 0.35 + (node.metrics.rankWeight / 100) * 2.2;
      const isSelected = selected?.kind === "node" && selected.id === node.id;
      const mat = new THREE.MeshStandardMaterial({
        color: isSelected ? 0xf59e0b : PILLAR_COLORS[node.pillar],
        roughness: 0.4,
        metalness: 0.2,
        emissive: isSelected ? 0x92400e : 0x000000,
      });
      const mesh = new THREE.Mesh(pillarGeo, mat);
      const pos = toScenePos(node.lng, node.lat, height / 2);
      mesh.position.copy(pos);
      mesh.scale.set(isSelected ? 1.4 : 1, height, isSelected ? 1.4 : 1);
      mesh.userData = { entityKind: "node", node };
      scene.add(mesh);
      pickableTargets.push(mesh);
    }

    // Optional Tourism Sites in 3D when Tourism lens or subfilter is active
    if (layers.tourismCircuits && (lens === "tourism" || tourismSubFilter !== "all")) {
      const tourGeo = new THREE.ConeGeometry(0.18, 0.75, 6);
      for (const site of TOURISM_SITES) {
        if (!matchesTourismFilters(site, layers, tourismSubFilter)) continue;
        const isSelected = selected?.kind === "tourism" && selected.id === site.id;
        const mat = new THREE.MeshStandardMaterial({
          color: isSelected ? 0xfbbf24 : 0xd97706,
          roughness: 0.35,
          metalness: 0.25,
          emissive: isSelected ? 0x92400e : 0x000000,
        });
        const mesh = new THREE.Mesh(tourGeo, mat);
        mesh.position.copy(toScenePos(site.lng, site.lat, 0.45));
        if (isSelected) mesh.scale.set(1.4, 1.4, 1.4);
        mesh.userData = { entityKind: "tourism", site };
        scene.add(mesh);
        pickableTargets.push(mesh);
      }
    }

    // Raycasting for hover & click
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(pickableTargets, false);
      if (hits.length > 0) {
        const ud = hits[0].object.userData as
          | { entityKind: "node"; node: EconomicNode }
          | { entityKind: "tourism"; site: TourismSite };
        setHoveredLabel(
          ud.entityKind === "node"
            ? `${ud.node.name} (${ud.node.stateCode})`
            : `${ud.site.name} · ${ud.site.circuitTag}`,
        );
        renderer.domElement.style.cursor = "pointer";
      } else {
        setHoveredLabel(null);
        renderer.domElement.style.cursor = "grab";
      }
    };

    const onClick = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(pickableTargets, false);
      if (hits.length > 0) {
        const ud = hits[0].object.userData as
          | { entityKind: "node"; node: EconomicNode }
          | { entityKind: "tourism"; site: TourismSite };
        if (ud.entityKind === "node") {
          setSelected({ kind: "node", id: ud.node.id });
        } else {
          setSelected({ kind: "tourism", id: ud.site.id });
        }
      }
    };

    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("click", onClick);

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / Math.max(1, container.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const start = performance.now();
    const animate = (now: number) => {
      const t = ((now - start) / 4500) % 1;
      for (const p of pulseCurves) {
        const pt = p.curve.getPoint((t + p.offset) % 1);
        p.mesh.position.copy(pt);
      }
      controls.update();
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("click", onClick);
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [
    theme,
    lens,
    layers,
    sectorFilter,
    eduSubFilter,
    tourismSubFilter,
    flowMode,
    showModeledFlows,
    selected,
    timelineEnabled,
    timelineYear,
    setSelected,
  ]);

  return (
    <div className="fixed inset-0 z-20 bg-[var(--bg-canvas)]">
      <div ref={containerRef} className="h-full w-full" />

      {/* 3D Controls Overlay */}
      <div className="editorial-panel fixed top-16 left-4 z-30 flex flex-wrap items-center gap-1.5 rounded-full px-3 py-1.5">
        <span className="inline-flex items-center gap-1 px-1 text-[11px] font-semibold text-[var(--text-primary)]">
          <Box className="h-3.5 w-3.5" />
          3D Spatial View
        </span>
        <span className="h-3.5 w-px bg-[var(--border-hairline)]" />
        {(Object.keys(PRESET_CAMERAS) as Spatial3DPreset[]).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => applyPreset(p)}
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium transition-colors ${
              preset === p
                ? "bg-[var(--text-primary)] text-[var(--bg-panel-solid)]"
                : "text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
            }`}
          >
            {PRESET_CAMERAS[p].label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => applyPreset("national")}
          className="rounded-full p-1 text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
          title="Reset 3D camera"
          aria-label="Reset 3D camera"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => setSpatial3DOpen(false)}
          className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[10px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
        >
          <X className="h-3 w-3" />
          <span>Exit 3D</span>
        </button>
      </div>

      {hoveredLabel && (
        <div className="editorial-panel pointer-events-none fixed top-28 left-4 z-30 rounded-lg px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)]">
          {hoveredLabel}
        </div>
      )}
    </div>
  );
}

export default IndiaSpatial3D;
