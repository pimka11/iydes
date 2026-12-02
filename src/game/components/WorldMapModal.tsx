import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Compass,
  LocateFixed,
  Maximize2,
  Minimize2,
  ScrollText,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  biomeAt,
  BRIDGE_Z,
  CABIN_SITES,
  CAVE_SITES,
  DUNGEON_SITES,
  FINAL_ARENA_X,
  FINAL_ARENA_Z,
  isTwoStoryCabin,
  mountainRockFactorAt,
  riverCenterX,
  riverHalfWidthAt,
  VILLAGE_SITES,
  WORLD_HALF_X,
  WORLD_HALF_Z,
} from '../terrain';
import { LanguageCode, MinimapEntity, SeasonId, TrailCellPoint } from '../types';
import { getUiStrings } from '../i18n';

interface WorldMapModalProps {
  open: boolean;
  onClose: () => void;
  onOpenQuests: () => void;
  playerX: number;
  playerZ: number;
  playerYaw: number;
  season: SeasonId;
  zoneName: string;
  entities: MinimapEntity[];
  trailCells?: TrailCellPoint[];
  language?: LanguageCode;
}

interface HoverTarget {
  label: string;
  sublabel: string;
  wx: number;
  wz: number;
  sx: number;
  sy: number;
}

const BIOME_MAP_COLORS: Record<string, [number, number, number]> = {
  meadow: [58, 122, 62],
  oak_forest: [42, 98, 52],
  pine_forest: [32, 76, 56],
  blossom_grove: [134, 88, 122],
  snow_peaks: [188, 210, 228],
  golden_steppe: [158, 134, 64],
  desert: [194, 158, 86],
  ashlands: [56, 48, 66],
  mountain: [110, 116, 126],
  mystic_swamp: [40, 88, 76],
  autumn_woods: [152, 90, 44],
  bamboo_grove: [72, 138, 70],
  crystal_canyon: [66, 94, 148],
  ancient_highlands: [94, 88, 114],
};

function buildWorldTerrainLayer(season: SeasonId): HTMLCanvasElement {
  const w = 320;
  const h = 640;
  const off = document.createElement('canvas');
  off.width = w;
  off.height = h;
  const ctx = off.getContext('2d');
  if (!ctx) return off;

  const img = ctx.createImageData(w, h);
  const data = img.data;

  for (let py = 0; py < h; py++) {
    const wz = ((py + 0.5) / h) * (WORLD_HALF_Z * 2) - WORLD_HALF_Z;
    const rc = riverCenterX(wz);
    const rw = riverHalfWidthAt(wz) + 28; // slightly wider on macro map so river stays legible
    for (let px = 0; px < w; px++) {
      const wx = ((px + 0.5) / w) * (WORLD_HALF_X * 2) - WORLD_HALF_X;
      const idx = (py * w + px) * 4;
      if (Math.abs(wx - rc) < rw) {
        if (season === 'winter') {
          data[idx] = 110;
          data[idx + 1] = 185;
          data[idx + 2] = 232;
        } else {
          data[idx] = 32;
          data[idx + 1] = 112;
          data[idx + 2] = 204;
        }
        data[idx + 3] = 255;
        continue;
      }

      const b = biomeAt(wx, wz);
      const rgb = BIOME_MAP_COLORS[b] ?? BIOME_MAP_COLORS.meadow;
      let r = rgb[0];
      let g = rgb[1];
      let bl = rgb[2];

      const mtn = mountainRockFactorAt(wx, wz);
      if (mtn > 0.25) {
        const k = Math.min(1, (mtn - 0.25) * 1.15);
        r = Math.round(r * (1 - k * 0.4) + 150 * k * 0.4);
        g = Math.round(g * (1 - k * 0.4) + 158 * k * 0.4);
        bl = Math.round(bl * (1 - k * 0.4) + 168 * k * 0.4);
      }

      if (season === 'winter') {
        r = Math.round(r * 0.68 + 205 * 0.32);
        g = Math.round(g * 0.68 + 220 * 0.32);
        bl = Math.round(bl * 0.68 + 235 * 0.32);
      } else if (season === 'autumn') {
        r = Math.min(255, Math.round(r * 1.08 + 14));
        g = Math.round(g * 0.94);
        bl = Math.round(bl * 0.85);
      }

      data[idx] = r;
      data[idx + 1] = g;
      data[idx + 2] = bl;
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return off;
}

export const WorldMapModal: React.FC<WorldMapModalProps> = ({
  open,
  onClose,
  onOpenQuests,
  playerX,
  playerZ,
  playerYaw,
  season,
  zoneName,
  entities,
  trailCells,
  language,
}) => {
  const s = getUiStrings(language);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [centerWorld, setCenterWorld] = useState<{ x: number; z: number }>({ x: playerX, z: playerZ });
  const [pxPerMeter, setPxPerMeter] = useState<number>(0.42);
  const [hoverInfo, setHoverInfo] = useState<HoverTarget | null>(null);
  const [filters, setFilters] = useState({
    villages: true,
    cabins: true,
    dungeons: true,
    caves: true,
    mobs: true,
    trails: true,
  });

  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    origCenterX: number;
    origCenterZ: number;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    origCenterX: 0,
    origCenterZ: 0,
  });

  const terrainCanvas = useMemo(() => {
    if (!open) return null;
    return buildWorldTerrainLayer(season);
  }, [open, season]);

  useEffect(() => {
    if (open) {
      setCenterWorld({ x: playerX, z: playerZ });
      setPxPerMeter(0.45);
      setHoverInfo(null);
    }
    // Only re-center automatically when modal transitions to open
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const markerList = useMemo(() => {
    const out: {
      x: number;
      z: number;
      kind: string;
      label: string;
      sublabel: string;
      is2F?: boolean;
    }[] = [];

    if (filters.villages) {
      for (const v of VILLAGE_SITES) {
        out.push({ x: v.x, z: v.z, kind: 'village', label: v.name, sublabel: 'Поселення' });
      }
    }
    if (filters.cabins) {
      for (const c of CABIN_SITES) {
        const twoF = isTwoStoryCabin(c.style);
        out.push({
          x: c.x,
          z: c.z,
          kind: 'cabin',
          label: c.name,
          sublabel: twoF ? s.story2FBadge : 'Будинок',
          is2F: twoF,
        });
      }
    }
    if (filters.dungeons) {
      for (const d of DUNGEON_SITES) {
        out.push({
          x: d.x,
          z: d.z,
          kind: 'dungeon',
          label: d.name,
          sublabel: `Данж · T${d.tier}`,
        });
      }
    }
    if (filters.caves) {
      for (const cv of CAVE_SITES) {
        out.push({
          x: cv.x,
          z: cv.z,
          kind: 'cave',
          label: cv.name,
          sublabel: s.cavePrefix,
        });
      }
    }
    out.push({
      x: FINAL_ARENA_X,
      z: FINAL_ARENA_Z,
      kind: 'arena',
      label: 'Цитадель Повелителя Тіні',
      sublabel: 'Фінальна Арена',
    });
    return out;
  }, [filters.cabins, filters.caves, filters.dungeons, filters.villages, s.cavePrefix, s.story2FBadge]);

  useEffect(() => {
    if (!open) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth || 720;
    const h = canvas.clientHeight || 480;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    ctx.fillStyle = '#09111a';
    ctx.fillRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2;
    const toSx = (wx: number) => cx + (wx - centerWorld.x) * pxPerMeter;
    const toSy = (wz: number) => cy + (wz - centerWorld.z) * pxPerMeter;

    // 1. Draw cached continent terrain layer
    if (terrainCanvas) {
      const worldLeft = toSx(-WORLD_HALF_X);
      const worldTop = toSy(-WORLD_HALF_Z);
      const worldW = WORLD_HALF_X * 2 * pxPerMeter;
      const worldH = WORLD_HALF_Z * 2 * pxPerMeter;
      ctx.imageSmoothingEnabled = pxPerMeter < 0.35;
      ctx.drawImage(terrainCanvas, worldLeft, worldTop, worldW, worldH);
    }

    // 2. Coordinate grid every 500m (or 100m when zoomed in)
    const gridStep = pxPerMeter > 0.35 ? 100 : 500;
    ctx.strokeStyle = 'rgba(255,255,255,0.09)';
    ctx.lineWidth = 1;
    const wxMin = Math.max(-WORLD_HALF_X, centerWorld.x - cx / pxPerMeter);
    const wxMax = Math.min(WORLD_HALF_X, centerWorld.x + cx / pxPerMeter);
    const wzMin = Math.max(-WORLD_HALF_Z, centerWorld.z - cy / pxPerMeter);
    const wzMax = Math.min(WORLD_HALF_Z, centerWorld.z + cy / pxPerMeter);
    const startGx = Math.floor(wxMin / gridStep) * gridStep;
    const startGz = Math.floor(wzMin / gridStep) * gridStep;

    ctx.beginPath();
    for (let gx = startGx; gx <= wxMax; gx += gridStep) {
      const sx = toSx(gx);
      ctx.moveTo(sx, Math.max(0, toSy(-WORLD_HALF_Z)));
      ctx.lineTo(sx, Math.min(h, toSy(WORLD_HALF_Z)));
    }
    for (let gz = startGz; gz <= wzMax; gz += gridStep) {
      const sy = toSy(gz);
      ctx.moveTo(Math.max(0, toSx(-WORLD_HALF_X)), sy);
      ctx.lineTo(Math.min(w, toSx(WORLD_HALF_X)), sy);
    }
    ctx.stroke();

    // 3. Detailed vector river overlay when zoomed in
    if (pxPerMeter >= 0.08) {
      ctx.strokeStyle = season === 'winter' ? '#60a5fa' : '#2563eb';
      ctx.lineWidth = Math.max(3, 11 * pxPerMeter);
      ctx.lineCap = 'round';
      ctx.beginPath();
      const stepZ = Math.max(8, Math.round(16 / pxPerMeter));
      const rStart = Math.max(-WORLD_HALF_Z, Math.floor(wzMin / stepZ) * stepZ - stepZ);
      const rEnd = Math.min(WORLD_HALF_Z, Math.ceil(wzMax / stepZ) * stepZ + stepZ);
      for (let z = rStart; z <= rEnd; z += stepZ) {
        const rx = toSx(riverCenterX(z));
        const ry = toSy(z);
        if (z === rStart) ctx.moveTo(rx, ry);
        else ctx.lineTo(rx, ry);
      }
      ctx.stroke();

      // Main bridge
      const bx = toSx(riverCenterX(BRIDGE_Z));
      const by = toSy(BRIDGE_Z);
      if (bx > -20 && bx < w + 20 && by > -20 && by < h + 20) {
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(bx - Math.max(5, 8 * pxPerMeter), by - 3, Math.max(10, 16 * pxPerMeter), 6);
      }
    }

    // 4. Trampled trails
    if (filters.trails && trailCells && trailCells.length > 0 && pxPerMeter >= 0.12) {
      ctx.fillStyle = season === 'winter' ? 'rgba(226, 232, 240, 0.72)' : 'rgba(202, 164, 114, 0.85)';
      const dotSz = Math.max(2, 2.2 * pxPerMeter);
      for (let i = 0; i < trailCells.length; i++) {
        const c = trailCells[i];
        const sx = toSx(c.x);
        const sy = toSy(c.z);
        if (sx >= -4 && sx <= w + 4 && sy >= -4 && sy <= h + 4) {
          ctx.fillRect(sx - dotSz * 0.5, sy - dotSz * 0.5, dotSz, dotSz);
        }
      }
    }

    // 5. Landmarks (Villages, Cabins, Dungeons, Caves, Final Arena)
    for (let i = 0; i < markerList.length; i++) {
      const m = markerList[i];
      const sx = toSx(m.x);
      const sy = toSy(m.z);
      if (sx < -24 || sx > w + 24 || sy < -24 || sy > h + 24) continue;

      if (m.kind === 'village') {
        ctx.fillStyle = '#10b981';
        ctx.fillRect(sx - 6, sy - 6, 12, 12);
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(sx - 6, sy - 6, 12, 12);
      } else if (m.kind === 'cabin') {
        ctx.fillStyle = m.is2F ? '#fbbf24' : '#f59e0b';
        const sz = m.is2F ? 4.5 : 3.5;
        ctx.fillRect(sx - sz, sy - sz, sz * 2, sz * 2);
        ctx.strokeStyle = m.is2F ? '#ffffff' : '#0f172a';
        ctx.lineWidth = 1;
        ctx.strokeRect(sx - sz, sy - sz, sz * 2, sz * 2);
      } else if (m.kind === 'cave') {
        ctx.fillStyle = '#22d3ee';
        ctx.beginPath();
        ctx.moveTo(sx, sy - 5.5);
        ctx.lineTo(sx + 5.5, sy);
        ctx.lineTo(sx, sy + 5.5);
        ctx.lineTo(sx - 5.5, sy);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#083344';
        ctx.lineWidth = 1;
        ctx.stroke();
      } else if (m.kind === 'dungeon') {
        ctx.fillStyle = '#c084fc';
        ctx.beginPath();
        ctx.moveTo(sx, sy - 5.5);
        ctx.lineTo(sx + 5.5, sy);
        ctx.lineTo(sx, sy + 5.5);
        ctx.lineTo(sx - 5.5, sy);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#1e1b4b';
        ctx.lineWidth = 1.1;
        ctx.stroke();
      } else if (m.kind === 'arena') {
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(sx, sy, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fef2f2';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      if (pxPerMeter >= 0.42 && (m.kind === 'village' || m.kind === 'arena' || m.is2F || m.kind === 'dungeon' || m.kind === 'cave')) {
        ctx.font = '600 10px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.fillText(m.label, sx + 1, sy - 9);
        ctx.fillStyle = '#f8fafc';
        ctx.fillText(m.label, sx, sy - 10);
      }
    }

    // 6. Live Entities (mobs, bosses, merchants, NPCs, quests, remote players)
    for (let i = 0; i < entities.length; i++) {
      const e = entities[i];
      if (e.kind === 'cabin' || e.kind === 'cave' || e.kind === 'dungeon' || e.kind === 'village') continue;
      if (!filters.mobs && (e.kind === 'mob' || e.kind === 'boss')) continue;
      const sx = toSx(e.x);
      const sy = toSy(e.z);
      if (sx < -16 || sx > w + 16 || sy < -16 || sy > h + 16) continue;

      if (e.kind === 'player_remote') {
        ctx.fillStyle = '#06b6d4';
        ctx.beginPath();
        ctx.arc(sx, sy, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.6;
        ctx.stroke();
        if (e.label) {
          ctx.font = 'bold 10px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillStyle = '#cffafe';
          ctx.fillText(e.label, sx, sy - 8);
        }
      } else if (e.kind === 'boss') {
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(sx, sy, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.3;
        ctx.stroke();
      } else if (e.kind === 'mob') {
        ctx.fillStyle = '#fb7185';
        ctx.beginPath();
        ctx.arc(sx, sy, 2.8, 0, Math.PI * 2);
        ctx.fill();
      } else if (e.kind === 'merchant') {
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(sx, sy, 3.6, 0, Math.PI * 2);
        ctx.fill();
      } else if (e.kind === 'npc') {
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
        ctx.fill();
      } else if (e.kind === 'quest') {
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(sx, sy, 7, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // 7. Player directional arrow
    const px = toSx(playerX);
    const py = toSy(playerZ);
    const dirX = Math.sin(playerYaw);
    const dirY = Math.cos(playerYaw);
    const perpX = -dirY;
    const perpY = dirX;

    // Subtle radar view ring
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(px, py, Math.max(12, 115 * pxPerMeter), 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(px + dirX * 9, py + dirY * 9);
    ctx.lineTo(px - dirX * 5.5 + perpX * 5.8, py - dirY * 5.5 + perpY * 5.8);
    ctx.lineTo(px - dirX * 2.8, py - dirY * 2.8);
    ctx.lineTo(px - dirX * 5.5 - perpX * 5.8, py - dirY * 5.5 - perpY * 5.8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }, [
    centerWorld,
    entities,
    filters.mobs,
    filters.trails,
    markerList,
    open,
    playerX,
    playerYaw,
    playerZ,
    pxPerMeter,
    season,
    terrainCanvas,
    trailCells,
  ]);

  if (!open) return null;

  const updateHover = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const lx = clientX - rect.left;
    const ly = clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const wx = centerWorld.x + (lx - cx) / pxPerMeter;
    const wz = centerWorld.z + (ly - cy) / pxPerMeter;

    let best: HoverTarget | null = null;
    let bestDistPx = 18;
    for (let i = 0; i < markerList.length; i++) {
      const m = markerList[i];
      const sx = cx + (m.x - centerWorld.x) * pxPerMeter;
      const sy = cy + (m.z - centerWorld.z) * pxPerMeter;
      const d = Math.hypot(sx - lx, sy - ly);
      if (d < bestDistPx) {
        bestDistPx = d;
        best = { label: m.label, sublabel: m.sublabel, wx: m.x, wz: m.z, sx, sy };
      }
    }
    if (!best) {
      for (let i = 0; i < entities.length; i++) {
        const e = entities[i];
        if (!e.label) continue;
        const sx = cx + (e.x - centerWorld.x) * pxPerMeter;
        const sy = cy + (e.z - centerWorld.z) * pxPerMeter;
        const d = Math.hypot(sx - lx, sy - ly);
        if (d < bestDistPx) {
          bestDistPx = d;
          best = {
            label: e.label,
            sublabel: e.kind === 'player_remote' ? s.onlineBtn : e.kind.toUpperCase(),
            wx: e.x,
            wz: e.z,
            sx,
            sy,
          };
        }
      }
    }
    if (!best) {
      const pDist = Math.hypot(wx - playerX, wz - playerZ);
      if (pDist * pxPerMeter < 18) {
        best = {
          label: zoneName,
          sublabel: 'Ваша позиція',
          wx: playerX,
          wz: playerZ,
          sx: lx,
          sy: ly,
        };
      }
    }
    setHoverInfo(best);
  };

  const clampCenter = (x: number, z: number) => ({
    x: Math.max(-WORLD_HALF_X, Math.min(WORLD_HALF_X, x)),
    z: Math.max(-WORLD_HALF_Z, Math.min(WORLD_HALF_Z, z)),
  });

  const zoomBy = (factor: number) => {
    setPxPerMeter((prev) => Math.max(0.032, Math.min(2.6, prev * factor)));
  };

  return (
    <div
      className="pointer-events-auto fixed inset-0 z-40 flex items-center justify-center bg-slate-950/70 p-2 sm:p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-[90dvh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-slate-300/80 bg-white/96 text-slate-900 shadow-2xl dark:border-white/15 dark:bg-slate-950/96 dark:text-slate-100">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-3 py-2.5 sm:px-4 dark:border-white/10">
          <div className="flex items-center gap-2">
            <Compass className="h-5 w-5 text-emerald-500" />
            <div>
              <h2 className="font-display text-sm sm:text-base font-bold leading-tight">
                {s.worldMapTitle} · {zoneName}
              </h2>
              <p className="font-mono-nums text-[10px] sm:text-xs text-slate-500 dark:text-slate-400">
                X: {Math.round(playerX)} · Z: {Math.round(playerZ)} · 8096×16192 м
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setCenterWorld({ x: playerX, z: playerZ });
                setPxPerMeter(0.55);
              }}
              className="flex items-center gap-1 rounded-lg border border-emerald-500/45 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-500/25 dark:text-emerald-200"
            >
              <LocateFixed className="h-3.5 w-3.5" />
              <span>{s.mapCenterPlayer}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setCenterWorld({ x: 20, z: -40 });
                setPxPerMeter(0.32);
              }}
              className="flex items-center gap-1 rounded-lg border border-slate-300 bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-200 dark:border-white/15 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>{s.mapValleyView}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setCenterWorld({ x: 0, z: 0 });
                setPxPerMeter(0.036);
              }}
              className="flex items-center gap-1 rounded-lg border border-slate-300 bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-200 dark:border-white/15 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Minimize2 className="h-3.5 w-3.5" />
              <span>{s.mapFullWorld}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenQuests();
              }}
              className="flex items-center gap-1 rounded-lg border border-amber-500/45 bg-amber-500/15 px-2.5 py-1 text-[11px] font-semibold text-amber-800 hover:bg-amber-500/25 dark:text-amber-200"
            >
              <ScrollText className="h-3.5 w-3.5" />
              <span>{s.questsBtn} (J)</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={s.closeLabel}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-200 text-slate-700 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/75 px-3 py-1.5 text-[11px] dark:border-white/10 dark:bg-slate-900/60">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                ['villages', 'Села', '#10b981'],
                ['cabins', 'Будинки / 2F', '#f59e0b'],
                ['dungeons', 'Данжі', '#c084fc'],
                ['caves', 'Печери', '#22d3ee'],
                ['mobs', 'Моби', '#fb7185'],
                ['trails', 'Стежки', '#caa472'],
              ] as const
            ).map(([key, label, dot]) => {
              const active = filters[key];
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilters((prev) => ({ ...prev, [key]: !prev[key] }))}
                  className={`flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-semibold transition-colors ${
                    active
                      ? 'border-slate-400/70 bg-white text-slate-900 shadow-xs dark:border-white/25 dark:bg-slate-800 dark:text-white'
                      : 'border-slate-200 bg-transparent text-slate-400 dark:border-white/10 dark:text-slate-500'
                  }`}
                >
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: dot, opacity: active ? 1 : 0.35 }} />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => zoomBy(0.72)}
              className="rounded-md border border-slate-300 bg-white p-1 text-slate-700 hover:bg-slate-100 dark:border-white/15 dark:bg-slate-800 dark:text-slate-200"
              title="Зменшити"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-12 text-center font-mono-nums text-[10px] font-bold text-slate-600 dark:text-slate-300">
              {Math.round(pxPerMeter * 100)}%
            </span>
            <button
              type="button"
              onClick={() => zoomBy(1.38)}
              className="rounded-md border border-slate-300 bg-white p-1 text-slate-700 hover:bg-slate-100 dark:border-white/15 dark:bg-slate-800 dark:text-slate-200"
              title="Наблизити"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Interactive Map Canvas */}
        <div className="relative flex-1 overflow-hidden bg-slate-950 select-none">
          <canvas
            ref={canvasRef}
            className="h-full w-full cursor-grab active:cursor-grabbing touch-none"
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              dragRef.current = {
                active: true,
                startX: e.clientX,
                startY: e.clientY,
                origCenterX: centerWorld.x,
                origCenterZ: centerWorld.z,
              };
            }}
            onPointerMove={(e) => {
              if (dragRef.current.active) {
                const dx = (e.clientX - dragRef.current.startX) / pxPerMeter;
                const dz = (e.clientY - dragRef.current.startY) / pxPerMeter;
                setCenterWorld(clampCenter(dragRef.current.origCenterX - dx, dragRef.current.origCenterZ - dz));
              }
              updateHover(e.clientX, e.clientY);
            }}
            onPointerUp={(e) => {
              dragRef.current.active = false;
              if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                e.currentTarget.releasePointerCapture(e.pointerId);
              }
            }}
            onPointerCancel={() => {
              dragRef.current.active = false;
            }}
            onWheel={(e) => {
              e.preventDefault();
              zoomBy(e.deltaY < 0 ? 1.18 : 0.85);
            }}
          />

          {/* Compass Rose Badge */}
          <div className="pointer-events-none absolute top-3 left-3 flex flex-col items-center rounded-xl border border-white/15 bg-slate-950/75 px-2.5 py-1.5 text-[10px] font-bold text-slate-200 shadow-lg">
            <span className="text-rose-400">N / Пн</span>
            <span className="text-[9px] font-normal text-slate-400">Перетягуй · Колесо: зум</span>
          </div>

          {/* Hover / Tap Tooltip */}
          {hoverInfo && (
            <div
              className="pointer-events-none absolute z-10 max-w-60 rounded-xl border border-white/20 bg-slate-950/92 px-3 py-2 text-xs text-slate-100 shadow-xl"
              style={{
                left: Math.min(Math.max(12, hoverInfo.sx + 14), 680),
                top: Math.max(12, hoverInfo.sy - 16),
              }}
            >
              <div className="font-bold text-white">{hoverInfo.label}</div>
              <div className="text-[10px] text-amber-300">{hoverInfo.sublabel}</div>
              <div className="mt-0.5 font-mono-nums text-[10px] text-slate-400">
                X: {Math.round(hoverInfo.wx)} · Z: {Math.round(hoverInfo.wz)} ·{' '}
                {Math.round(Math.hypot(hoverInfo.wx - playerX, hoverInfo.wz - playerZ))} {s.metersShort}
              </div>
            </div>
          )}
        </div>

        {/* Legend Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 px-3 py-2 text-[10px] sm:text-xs text-slate-600 dark:border-white/10 dark:text-slate-300">
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-1"><span className="inline-block h-2.5 w-2.5 rounded-full bg-white ring-1 ring-slate-900" /> Гравець</span>
            <span className="flex items-center gap-1"><span className="inline-block h-2.5 w-2.5 bg-emerald-500 ring-1 ring-amber-200" /> Село</span>
            <span className="flex items-center gap-1"><span className="inline-block h-2.5 w-2.5 bg-amber-400" /> Дім / 2F</span>
            <span className="flex items-center gap-1"><span className="inline-block h-2.5 w-2.5 rotate-45 bg-purple-400" /> Данж</span>
            <span className="flex items-center gap-1"><span className="inline-block h-2.5 w-2.5 rotate-45 bg-cyan-400" /> Печера</span>
            <span className="flex items-center gap-1"><span className="inline-block h-2.5 w-2.5 rounded-full bg-red-500" /> Бос / Цитадель</span>
          </div>
          <span className="text-[10px] text-slate-400">Клавіша ` / ~ або клік по мінікарті</span>
        </div>
      </div>
    </div>
  );
};
