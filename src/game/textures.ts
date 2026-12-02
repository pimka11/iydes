import * as THREE from 'three';

function makeCanvas(width: number, height: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function finalizeColorTexture(
  canvas: HTMLCanvasElement,
  anisotropy: number,
  repeatX = 1,
  repeatY = 1,
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

export interface ProceduralTextures {
  grassTile: THREE.CanvasTexture;
  grassNormal: THREE.DataTexture;
  grassRoughness: THREE.DataTexture;
  mossFloorTile: THREE.CanvasTexture;
  mossNormal: THREE.DataTexture;
  sandBankTile: THREE.CanvasTexture;
  sandNormal: THREE.DataTexture;
  cliffRockTile: THREE.CanvasTexture;
  stoneNormal: THREE.DataTexture;
  woodPlank: THREE.CanvasTexture;
  woodNormal: THREE.DataTexture;
  woodRoughness: THREE.DataTexture;
  cabinLog: THREE.CanvasTexture;
  logNormal: THREE.DataTexture;
  logRoughness: THREE.DataTexture;
  treeBark: THREE.CanvasTexture;
  barkNormal: THREE.DataTexture;
  leafCluster: THREE.CanvasTexture;
  blossomLeafCluster: THREE.CanvasTexture;
  autumnLeafCluster: THREE.CanvasTexture;
  pineNeedle: THREE.CanvasTexture;
  fernCluster: THREE.CanvasTexture;
  flowerCluster: THREE.CanvasTexture;
  flowerTextures: THREE.CanvasTexture[];
  reedCluster: THREE.CanvasTexture;
  roofShingle: THREE.CanvasTexture;
  roofNormal: THREE.DataTexture;
  roofRoughness: THREE.DataTexture;
  terracottaRoof: THREE.CanvasTexture;
  terracottaNormal: THREE.DataTexture;
  nordicSlate: THREE.CanvasTexture;
  slateNormal: THREE.DataTexture;
  plasterTimber: THREE.CanvasTexture;
  plasterNormal: THREE.DataTexture;
  plasterRoughness: THREE.DataTexture;
  shopSign: THREE.CanvasTexture;
  caveRock: THREE.CanvasTexture;
  caveNormal: THREE.DataTexture;
  caveRoughness: THREE.DataTexture;
  stoneBlock: THREE.CanvasTexture;
  stoneBlockNormal: THREE.DataTexture;
  stoneBlockRoughness: THREE.DataTexture;
  hoodieFabric: THREE.CanvasTexture;
  denimFabric: THREE.CanvasTexture;
  fabricNormal: THREE.DataTexture;
  robloxFace: THREE.CanvasTexture;
  slimeGel: THREE.CanvasTexture;
  goblinSkin: THREE.CanvasTexture;
  goblinFace: THREE.CanvasTexture;
  golemStone: THREE.CanvasTexture;
  golemNormal: THREE.DataTexture;
  bossArmor: THREE.CanvasTexture;
  armorNormal: THREE.DataTexture;
  metalRoughness: THREE.DataTexture;
  wolfFur: THREE.CanvasTexture;
  furNormal: THREE.DataTexture;
  skeletonBone: THREE.CanvasTexture;
  sheepWool: THREE.CanvasTexture;
  villagerFace: THREE.CanvasTexture;
  merchantFace: THREE.CanvasTexture;
  blacksmithFace: THREE.CanvasTexture;
  herbalistFace: THREE.CanvasTexture;
  explorerFace: THREE.CanvasTexture;
  deerCoat: THREE.CanvasTexture;
  horseCoat: THREE.CanvasTexture;
  contactShadow: THREE.CanvasTexture;
  waterRippleNormal: THREE.DataTexture;
  waterFoam: THREE.CanvasTexture;
  waterCaustics: THREE.CanvasTexture;
  moonAlbedo: THREE.CanvasTexture;
  moonNormal: THREE.DataTexture;
  shieldEmblem: THREE.CanvasTexture;
  doorWood: THREE.CanvasTexture;
  doorNormal: THREE.DataTexture;
  doorRoughness: THREE.DataTexture;
  forgeSign: THREE.CanvasTexture;
  herbalSign: THREE.CanvasTexture;
  bakerySign: THREE.CanvasTexture;
  alchemySign: THREE.CanvasTexture;
  tavernSign: THREE.CanvasTexture;
  townhallSign: THREE.CanvasTexture;
  minecraftCobble: THREE.CanvasTexture;
  cobbleNormal: THREE.DataTexture;
  minecraftDeepslate: THREE.CanvasTexture;
  deepslateNormal: THREE.DataTexture;
  minecraftOre: THREE.CanvasTexture;
  oreNormal: THREE.DataTexture;
  plazaCobble: THREE.CanvasTexture;
  plazaNormal: THREE.DataTexture;
  plazaRoughness: THREE.DataTexture;
  wornTrailDirt: THREE.CanvasTexture;
  trailNormal: THREE.DataTexture;
  mayorFace: THREE.CanvasTexture;
  bakerFace: THREE.CanvasTexture;
  alchemistFace: THREE.CanvasTexture;
  guardFace: THREE.CanvasTexture;
  mushroomCap: THREE.CanvasTexture;
  boarHide: THREE.CanvasTexture;
  spiderChitin: THREE.CanvasTexture;
  chitinNormal: THREE.DataTexture;
  entBark: THREE.CanvasTexture;
  banditCloth: THREE.CanvasTexture;
  scorpionCarapace: THREE.CanvasTexture;
  mummyWrap: THREE.CanvasTexture;
  yetiFur: THREE.CanvasTexture;
  crystalSurface: THREE.CanvasTexture;
  crystalNormal: THREE.DataTexture;
  iceSpirit: THREE.CanvasTexture;
  magmaCrust: THREE.CanvasTexture;
  magmaNormal: THREE.DataTexture;
  cursedArmor: THREE.CanvasTexture;
  dispose: () => void;
}

export function createProceduralTextures(maxAnisotropy: number): ProceduralTextures {
  // Helper to stamp seamless wrapped shapes across 512x512 / 256x256 tile borders
  const wrapDraw = (ctx: CanvasRenderingContext2D, size: number, x: number, y: number, r: number, drawAt: (ox: number, oy: number) => void) => {
    for (let dx = -size; dx <= size; dx += size) {
      if (x + dx < -r || x + dx > size + r) continue;
      for (let dy = -size; dy <= size; dy += size) {
        if (y + dy < -r || y + dy > size + r) continue;
        drawAt(x + dx, y + dy);
      }
    }
  };

  // 1. Seamless Rich Forest Soil, Humus, Loam, Twigs & Pebbles Ground Beneath Grass (512x512)
  const [gCan, gCtx] = makeCanvas(512, 512);
  const [ghCan, ghCtx] = makeCanvas(512, 512);
  gCtx.fillStyle = '#4c3725';
  gCtx.fillRect(0, 0, 512, 512);
  ghCtx.fillStyle = '#707070';
  ghCtx.fillRect(0, 0, 512, 512);

  // Soft undulating damp humus, dry loam & leaf-mold basins
  for (let i = 0; i < 220; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const rad = 16 + Math.random() * 40;
    const mode = i % 4;
    const col =
      mode === 0
        ? 'rgba(34, 22, 14, 0.34)' // damp dark loam
        : mode === 1
          ? 'rgba(92, 68, 46, 0.24)' // raised dry earth clod
          : mode === 2
            ? 'rgba(58, 42, 26, 0.28)' // peat humus
            : 'rgba(42, 52, 28, 0.14)'; // faint decaying moss
    gCtx.fillStyle = col;
    wrapDraw(gCtx, 512, x, y, rad, (ox, oy) => {
      gCtx.beginPath();
      gCtx.arc(ox, oy, rad, 0, Math.PI * 2);
      gCtx.fill();
    });

    ghCtx.fillStyle = mode === 1 ? 'rgba(182,182,182,0.22)' : 'rgba(56,56,56,0.24)';
    wrapDraw(ghCtx, 512, x, y, rad, (ox, oy) => {
      ghCtx.beginPath();
      ghCtx.arc(ox, oy, rad, 0, Math.PI * 2);
      ghCtx.fill();
    });
  }

  // Organic soil crumbs, clay lumps & micro-grit across entire tile
  for (let i = 0; i < 6500; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const sz = 1.1 + Math.random() * 3.1;
    const r = Math.random();
    gCtx.fillStyle =
      r < 0.32
        ? 'rgba(26, 17, 10, 0.56)'
        : r < 0.68
          ? 'rgba(84, 61, 41, 0.44)'
          : r < 0.88
            ? 'rgba(108, 82, 54, 0.34)'
            : 'rgba(48, 56, 30, 0.30)';
    wrapDraw(gCtx, 512, x, y, sz + 1, (ox, oy) => {
      gCtx.fillRect(ox, oy, sz, sz);
    });

    ghCtx.fillStyle = r < 0.36 ? 'rgba(38,38,38,0.42)' : 'rgba(195,195,195,0.34)';
    wrapDraw(ghCtx, 512, x, y, sz + 1, (ox, oy) => {
      ghCtx.fillRect(ox, oy, sz, sz);
    });
  }

  // Embedded small field stones & slate pebbles
  for (let i = 0; i < 190; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const rx = 2.0 + Math.random() * 4.8;
    const ry = 1.6 + Math.random() * 3.6;
    const rot = Math.random() * Math.PI;
    const tone = 68 + Math.floor(Math.random() * 46);
    wrapDraw(gCtx, 512, x, y, rx + 3, (ox, oy) => {
      gCtx.fillStyle = 'rgba(16, 11, 7, 0.45)';
      gCtx.beginPath();
      gCtx.ellipse(ox + 1.2, oy + 1.4, rx + 0.8, ry + 0.7, rot, 0, Math.PI * 2);
      gCtx.fill();

      gCtx.fillStyle = `rgb(${tone}, ${tone - 3}, ${tone - 8})`;
      gCtx.beginPath();
      gCtx.ellipse(ox, oy, rx, ry, rot, 0, Math.PI * 2);
      gCtx.fill();

      gCtx.fillStyle = 'rgba(210, 200, 185, 0.16)';
      gCtx.beginPath();
      gCtx.ellipse(ox - rx * 0.25, oy - ry * 0.25, rx * 0.48, ry * 0.4, rot, 0, Math.PI * 2);
      gCtx.fill();
    });
    wrapDraw(ghCtx, 512, x, y, rx + 2, (ox, oy) => {
      ghCtx.fillStyle = 'rgba(235,235,235,0.7)';
      ghCtx.beginPath();
      ghCtx.ellipse(ox, oy, rx, ry, rot, 0, Math.PI * 2);
      ghCtx.fill();
    });
  }

  // Fallen twigs, surface rootlets & dried pine/leaf litter
  for (let i = 0; i < 620; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const isRoot = i % 9 === 0;
    const len = isRoot ? 14 + Math.random() * 26 : 5 + Math.random() * 10;
    const ang = Math.random() * Math.PI * 2;
    const ex = Math.cos(ang) * len;
    const ey = Math.sin(ang) * len;
    gCtx.strokeStyle = isRoot
      ? 'rgba(46, 30, 18, 0.68)'
      : i % 3 === 0
        ? 'rgba(104, 72, 36, 0.52)'
        : 'rgba(72, 48, 26, 0.55)';
    gCtx.lineWidth = isRoot ? 1.8 + Math.random() * 1.6 : 1.0 + Math.random() * 0.9;
    wrapDraw(gCtx, 512, x, y, len + 2, (ox, oy) => {
      gCtx.beginPath();
      gCtx.moveTo(ox, oy);
      gCtx.quadraticCurveTo(ox + ex * 0.5 + 2, oy + ey * 0.5 - 2, ox + ex, oy + ey);
      gCtx.stroke();
    });
    ghCtx.strokeStyle = isRoot ? 'rgba(218,218,218,0.62)' : 'rgba(176,176,176,0.45)';
    ghCtx.lineWidth = isRoot ? 2.2 : 1.2;
    wrapDraw(ghCtx, 512, x, y, len + 2, (ox, oy) => {
      ghCtx.beginPath();
      ghCtx.moveTo(ox, oy);
      ghCtx.lineTo(ox + ex, oy + ey);
      ghCtx.stroke();
    });
  }
  const grassTile = finalizeColorTexture(gCan, maxAnisotropy, 1, 1);

  // 1a. Patchy Dark-Fantasy Forest Moss & Undergrowth Carpet Tile (512x512, blended over soil)
  const [mfTileCan, mfTileCtx] = makeCanvas(512, 512);
  mfTileCtx.fillStyle = '#384626';
  mfTileCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 190; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const rad = 14 + Math.random() * 34;
    mfTileCtx.fillStyle =
      i % 3 === 0
        ? 'rgba(42, 56, 26, 0.34)'
        : i % 2 === 0
          ? 'rgba(74, 88, 42, 0.24)'
          : 'rgba(54, 40, 26, 0.26)';
    wrapDraw(mfTileCtx, 512, x, y, rad, (ox, oy) => {
      mfTileCtx.beginPath();
      mfTileCtx.arc(ox, oy, rad, 0, Math.PI * 2);
      mfTileCtx.fill();
    });
  }
  for (let i = 0; i < 3600; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const shade = Math.random();
    mfTileCtx.strokeStyle =
      shade < 0.32
        ? 'rgba(26, 36, 16, 0.56)'
        : shade < 0.72
          ? 'rgba(68, 84, 38, 0.44)'
          : shade < 0.9
            ? 'rgba(90, 102, 48, 0.32)'
            : 'rgba(66, 48, 30, 0.38)';
    mfTileCtx.lineWidth = 1.1 + Math.random() * 1.3;
    const len = 3 + Math.random() * 5.5;
    const tilt = (Math.random() - 0.5) * 4.2;
    wrapDraw(mfTileCtx, 512, x, y, 8, (ox, oy) => {
      mfTileCtx.beginPath();
      mfTileCtx.moveTo(ox, oy);
      mfTileCtx.lineTo(ox + tilt, oy - len);
      mfTileCtx.stroke();
    });
  }
  const mossFloorTile = finalizeColorTexture(mfTileCan, maxAnisotropy, 1, 1);

  const makeNormalFromCanvas = (
    canvas: HTMLCanvasElement,
    strength: number,
    repeatX = 1,
    repeatY = 1,
    wrap = true,
  ): THREE.DataTexture => {
    const w = canvas.width;
    const h = canvas.height;
    const ctx = canvas.getContext('2d')!;
    const src = ctx.getImageData(0, 0, w, h).data;
    const lum = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) {
      const idx = i * 4;
      lum[i] = (src[idx] * 0.299 + src[idx + 1] * 0.587 + src[idx + 2] * 0.114) / 255;
    }
    const out = new Uint8Array(w * h * 4);
    const lumAt = (x: number, y: number) => {
      const wx = wrap ? ((x % w) + w) % w : Math.max(0, Math.min(w - 1, x));
      const wy = wrap ? ((y % h) + h) % h : Math.max(0, Math.min(h - 1, y));
      return lum[wy * w + wx];
    };
    const s = strength * 0.36;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        // 3x3 Sobel filter for crisp, artifact-free chiseled bevel relief
        const tl = lumAt(x - 1, y - 1);
        const t = lumAt(x, y - 1);
        const tr = lumAt(x + 1, y - 1);
        const l = lumAt(x - 1, y);
        const r = lumAt(x + 1, y);
        const bl = lumAt(x - 1, y + 1);
        const b = lumAt(x, y + 1);
        const br = lumAt(x + 1, y + 1);
        const dx = ((tl + 2 * l + bl) - (tr + 2 * r + br)) * s;
        const dy = ((tl + 2 * t + tr) - (bl + 2 * b + br)) * s;
        const len = Math.hypot(dx, dy, 1.0) || 1.0;
        const idx = (y * w + x) * 4;
        out[idx] = Math.max(0, Math.min(255, Math.round(((dx / len) * 0.5 + 0.5) * 255)));
        out[idx + 1] = Math.max(0, Math.min(255, Math.round(((dy / len) * 0.5 + 0.5) * 255)));
        out[idx + 2] = Math.max(0, Math.min(255, Math.round(((1.0 / len) * 0.5 + 0.5) * 255)));
        out[idx + 3] = 255;
      }
    }
    const tex = new THREE.DataTexture(out, w, h, THREE.RGBAFormat);
    tex.colorSpace = THREE.NoColorSpace;
    tex.wrapS = wrap ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
    tex.wrapT = wrap ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.anisotropy = maxAnisotropy;
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.needsUpdate = true;
    return tex;
  };

  const makeRoughnessFromCanvas = (
    canvas: HTMLCanvasElement,
    minRough: number,
    maxRough: number,
    invert = true,
    repeatX = 1,
    repeatY = 1,
    wrap = true,
  ): THREE.DataTexture => {
    const w = canvas.width;
    const h = canvas.height;
    const ctx = canvas.getContext('2d')!;
    const src = ctx.getImageData(0, 0, w, h).data;
    const out = new Uint8Array(w * h * 4);
    for (let i = 0; i < w * h; i++) {
      const idx = i * 4;
      const l = (src[idx] * 0.299 + src[idx + 1] * 0.587 + src[idx + 2] * 0.114) / 255;
      const t = invert ? 1 - l : l;
      const rVal = Math.max(0, Math.min(255, Math.round((minRough + t * (maxRough - minRough)) * 255)));
      out[idx] = rVal;
      out[idx + 1] = rVal;
      out[idx + 2] = rVal;
      out[idx + 3] = 255;
    }
    const tex = new THREE.DataTexture(out, w, h, THREE.RGBAFormat);
    tex.colorSpace = THREE.NoColorSpace;
    tex.wrapS = wrap ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
    tex.wrapT = wrap ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.anisotropy = maxAnisotropy;
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.needsUpdate = true;
    return tex;
  };

  // True heightfield-derived soil clod, pebble & rootlet PBR normal & roughness maps (512x512, linear)
  const grassNormal = makeNormalFromCanvas(ghCan, 5.4, 1, 1);
  const grassRoughness = makeRoughnessFromCanvas(ghCan, 0.54, 0.96, true, 1, 1);
  const mossNormal = makeNormalFromCanvas(mfTileCan, 4.2, 1, 1);

  // 1b. Seamless Riverbank Sand & Smooth Pebbles Tile (256x256)
  const [bankCan, bankCtx] = makeCanvas(256, 256);
  bankCtx.fillStyle = '#b8a98a';
  bankCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1200; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const r = 1 + Math.random() * 2.5;
    bankCtx.fillStyle =
      i % 3 === 0
        ? 'rgba(154, 138, 108, 0.45)'
        : i % 2 === 0
          ? 'rgba(218, 206, 180, 0.35)'
          : 'rgba(120, 106, 82, 0.3)';
    wrapDraw(bankCtx, 256, x, y, r, (ox, oy) => {
      bankCtx.fillRect(ox, oy, r, r);
    });
  }
  for (let i = 0; i < 110; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const rx = 2.5 + Math.random() * 5.5;
    const ry = 2 + Math.random() * 4.2;
    const rot = Math.random() * Math.PI;
    const tone = 115 + Math.floor(Math.random() * 58);
    bankCtx.fillStyle = `rgb(${tone}, ${tone - 5}, ${tone - 14})`;
    wrapDraw(bankCtx, 256, x, y, rx + 2, (ox, oy) => {
      bankCtx.beginPath();
      bankCtx.ellipse(ox, oy, rx, ry, rot, 0, Math.PI * 2);
      bankCtx.fill();
    });
  }
  const sandBankTile = finalizeColorTexture(bankCan, maxAnisotropy, 1, 1);
  const sandNormal = makeNormalFromCanvas(bankCan, 4.4, 1, 1);

  // 1c. Seamless Dark-Fantasy Stratified Cliff Rock, Lichen & Cracks Tile (512x512)
  const [rkCan, rkCtx] = makeCanvas(512, 512);
  rkCtx.fillStyle = '#4a4e54';
  rkCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 260; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const w = 18 + Math.random() * 68;
    const h = 8 + Math.random() * 24;
    const shade = 48 + Math.floor(Math.random() * 54);
    rkCtx.fillStyle = `rgba(${shade}, ${shade + 2}, ${shade + 6}, 0.52)`;
    wrapDraw(rkCtx, 512, x, y, Math.max(w, h), (ox, oy) => {
      rkCtx.fillRect(ox, oy, w, h);
    });
  }
  for (let i = 0; i < 1600; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = 1 + Math.random() * 2.5;
    rkCtx.fillStyle = i % 3 === 0 ? 'rgba(18, 20, 24, 0.42)' : 'rgba(130, 136, 144, 0.18)';
    wrapDraw(rkCtx, 512, x, y, r, (ox, oy) => {
      rkCtx.fillRect(ox, oy, r, r);
    });
  }
  for (let i = 0; i < 95; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const len = 26 + Math.random() * 96;
    rkCtx.strokeStyle = i % 6 === 0 ? 'rgba(54, 74, 34, 0.48)' : 'rgba(14, 16, 20, 0.68)';
    rkCtx.lineWidth = 1.6 + Math.random() * 2.4;
    wrapDraw(rkCtx, 512, x, y, len, (ox, oy) => {
      rkCtx.beginPath();
      rkCtx.moveTo(ox, oy);
      rkCtx.lineTo(ox + len, oy + (Math.random() - 0.5) * 20);
      rkCtx.stroke();
    });
  }
  const cliffRockTile = finalizeColorTexture(rkCan, maxAnisotropy, 1, 1);
  const stoneNormal = makeNormalFromCanvas(rkCan, 4.6, 4, 2);

  // 2. Dark-Fantasy Weathered Oak Planks with knots, deep cracks & iron studs (512x512)
  const [wCan, wCtx] = makeCanvas(512, 512);
  wCtx.fillStyle = '#312013';
  wCtx.fillRect(0, 0, 512, 512);
  const plankCount = 8;
  const plankH = 512 / plankCount;
  for (let p = 0; p < plankCount; p++) {
    const y0 = p * plankH;
    const shift = ((p % 3) - 1) * 9;
    const grad = wCtx.createLinearGradient(0, y0, 0, y0 + plankH);
    grad.addColorStop(0, `rgb(${78 + shift}, ${52 + shift / 2}, ${33 + shift / 3})`);
    grad.addColorStop(0.5, `rgb(${64 + shift}, ${42 + shift / 2}, ${26 + shift / 3})`);
    grad.addColorStop(1, `rgb(${48 + shift}, ${30 + shift / 2}, ${18 + shift / 3})`);
    wCtx.fillStyle = grad;
    wCtx.fillRect(0, y0 + 2, 512, plankH - 4);
    for (let g = 0; g < 68; g++) {
      wCtx.strokeStyle = g % 3 === 0 ? 'rgba(18, 10, 5, 0.42)' : 'rgba(128, 92, 58, 0.16)';
      wCtx.lineWidth = 1.4;
      wCtx.beginPath();
      const gy = y0 + 5 + Math.random() * (plankH - 10);
      wCtx.moveTo(0, gy);
      wCtx.bezierCurveTo(
        170,
        gy + (Math.random() - 0.5) * 8,
        340,
        gy + (Math.random() - 0.5) * 8,
        512,
        gy,
      );
      wCtx.stroke();
    }
    const kx = 84 + ((p * 173) % 360);
    wCtx.fillStyle = 'rgba(22, 12, 6, 0.55)';
    wCtx.beginPath();
    wCtx.ellipse(kx, y0 + plankH * 0.5, 13, 6, 0.1, 0, Math.PI * 2);
    wCtx.fill();
    for (const nx of [22, 256, 488]) {
      wCtx.fillStyle = '#181a1f';
      wCtx.beginPath();
      wCtx.arc(nx + (p % 2) * 18, y0 + 14, 3.4, 0, Math.PI * 2);
      wCtx.arc(nx + (p % 2) * 18, y0 + plankH - 14, 3.4, 0, Math.PI * 2);
      wCtx.fill();
    }
    wCtx.fillStyle = '#140c06';
    wCtx.fillRect(0, y0, 512, 4);
  }
  const woodPlank = finalizeColorTexture(wCan, maxAnisotropy, 3, 3);
  const woodNormal = makeNormalFromCanvas(wCan, 4.6, 3, 3);
  const woodRoughness = makeRoughnessFromCanvas(wCan, 0.52, 0.94, true, 3, 3);

  // 3. Dark-Fantasy Charred & Moss-Creased Cabin Timber Logs with chinking mortar + Normal (512x512)
  const [lCan, lCtx] = makeCanvas(512, 512);
  lCtx.fillStyle = '#241811';
  lCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 9; i++) {
    const y = i * (512 / 9);
    const h = 512 / 9;
    const grad = lCtx.createLinearGradient(0, y, 0, y + h);
    grad.addColorStop(0, '#120b07');
    grad.addColorStop(0.24, '#38261a');
    grad.addColorStop(0.54, '#473122');
    grad.addColorStop(0.84, '#1d120c');
    grad.addColorStop(0.95, '#594e3f');
    grad.addColorStop(1, '#120b07');
    lCtx.fillStyle = grad;
    lCtx.fillRect(0, y, 512, h);
    for (let k = 0; k < 42; k++) {
      lCtx.strokeStyle = k % 4 === 0 ? 'rgba(92, 68, 46, 0.22)' : 'rgba(10, 6, 3, 0.45)';
      lCtx.lineWidth = 1.4;
      lCtx.beginPath();
      const ly = y + 5 + Math.random() * (h - 14);
      lCtx.moveTo(0, ly);
      lCtx.lineTo(512, ly + (Math.random() - 0.5) * 5);
      lCtx.stroke();
    }
    // Subtle dark moss/weathering stains tucked into lower log joints
    for (let m = 0; m < 10; m++) {
      lCtx.fillStyle = 'rgba(42, 62, 26, 0.28)';
      lCtx.beginPath();
      lCtx.ellipse(Math.random() * 512, y + h - 5, 10 + Math.random() * 18, 3.5, 0, 0, Math.PI * 2);
      lCtx.fill();
    }
  }
  const cabinLog = finalizeColorTexture(lCan, maxAnisotropy, 2, 2);
  const logNormal = makeNormalFromCanvas(lCan, 5.2, 2, 2);
  const logRoughness = makeRoughnessFromCanvas(lCan, 0.58, 0.95, true, 2, 2);

  // 4. Realistic furrowed tree bark texture (512x512)
  const [bCan, bCtx] = makeCanvas(512, 512);
  bCtx.fillStyle = '#38281c';
  bCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 460; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const w = 3 + Math.random() * 8;
    const h = 34 + Math.random() * 90;
    const r = Math.random();
    bCtx.fillStyle =
      r < 0.42
        ? 'rgba(24, 16, 10, 0.74)'
        : r < 0.8
          ? 'rgba(78, 57, 42, 0.62)'
          : 'rgba(108, 86, 66, 0.38)';
    bCtx.fillRect(x, y, w, h);
  }
  for (let i = 0; i < 70; i++) {
    bCtx.fillStyle = 'rgba(74, 102, 42, 0.28)';
    bCtx.beginPath();
    bCtx.ellipse(Math.random() * 512, Math.random() * 512, 12 + Math.random() * 20, 6 + Math.random() * 12, 0, 0, Math.PI * 2);
    bCtx.fill();
  }
  const treeBark = finalizeColorTexture(bCan, maxAnisotropy, 2, 3);
  const barkNormal = makeNormalFromCanvas(bCan, 4.8, 2, 3);

  const makeFoliageTexture = (pal: [string, string, string, string, string, string, string]) => {
    const [lfCan, lfCtx] = makeCanvas(512, 512);
    lfCtx.clearRect(0, 0, 512, 512);
    lfCtx.strokeStyle = '#3f2e1e';
    lfCtx.lineCap = 'round';
    const drawTwig = (x1: number, y1: number, x2: number, y2: number, lw: number) => {
      lfCtx.lineWidth = lw;
      lfCtx.beginPath();
      lfCtx.moveTo(x1, y1);
      lfCtx.quadraticCurveTo((x1 + x2) * 0.5 + 14, (y1 + y2) * 0.5 - 10, x2, y2);
      lfCtx.stroke();
    };
    drawTwig(256, 460, 256, 110, 7);
    drawTwig(256, 360, 125, 195, 5);
    drawTwig(256, 340, 388, 185, 5);
    drawTwig(256, 240, 155, 115, 4);
    drawTwig(256, 230, 355, 105, 4);

    const drawLeaf = (cx: number, cy: number, ang: number, len: number, wid: number, tone: number) => {
      lfCtx.save();
      lfCtx.translate(cx, cy);
      lfCtx.rotate(ang);
      const grad = lfCtx.createLinearGradient(0, 0, 0, -len);
      if (tone < 0.34) {
        grad.addColorStop(0, pal[0]);
        grad.addColorStop(1, pal[1]);
      } else if (tone < 0.72) {
        grad.addColorStop(0, pal[2]);
        grad.addColorStop(1, pal[3]);
      } else {
        grad.addColorStop(0, pal[4]);
        grad.addColorStop(1, pal[5]);
      }
      lfCtx.fillStyle = grad;
      lfCtx.beginPath();
      lfCtx.moveTo(0, 4);
      lfCtx.bezierCurveTo(-wid, -len * 0.28, -wid * 0.88, -len * 0.78, 0, -len);
      lfCtx.bezierCurveTo(wid * 0.88, -len * 0.78, wid, -len * 0.28, 0, 4);
      lfCtx.closePath();
      lfCtx.fill();

      lfCtx.strokeStyle = pal[6];
      lfCtx.lineWidth = 1.6;
      lfCtx.beginPath();
      lfCtx.moveTo(0, 0);
      lfCtx.lineTo(0, -len * 0.86);
      lfCtx.stroke();
      lfCtx.restore();
    };

    for (let i = 0; i < 54; i++) {
      const t = i / 54;
      const radius = 36 + Math.pow((i * 0.6180339) % 1, 0.7) * 168;
      const theta = i * 2.39996;
      const lx = 256 + Math.cos(theta) * radius;
      const ly = 260 + Math.sin(theta) * radius * 0.92;
      const ang = theta + Math.PI * 0.5 + Math.sin(i * 3.1) * 0.45;
      const len = 46 + (i % 5) * 9;
      const wid = 17 + (i % 4) * 3.5;
      drawLeaf(lx, ly, ang, len, wid, (t + (i % 3) * 0.25) % 1);
    }
    const tex = new THREE.CanvasTexture(lfCan);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAnisotropy;
    tex.needsUpdate = true;
    return tex;
  };

  const leafCluster = makeFoliageTexture([
    '#2a4f1b', '#4b7d28', '#3a6621', '#70a533', '#508229', '#98c744', 'rgba(176, 214, 92, 0.42)',
  ]);
  const blossomLeafCluster = makeFoliageTexture([
    '#be185d', '#f472b6', '#db2777', '#fbcfe8', '#e11d48', '#fff1f2', 'rgba(255, 240, 245, 0.55)',
  ]);
  const autumnLeafCluster = makeFoliageTexture([
    '#b45309', '#f59e0b', '#c2410c', '#fb923c', '#dc2626', '#fde047', 'rgba(254, 240, 138, 0.48)',
  ]);

  // 4c. Hyper-Realistic Fluffy & Bristling Black-Forest Norway Spruce Bough Texture (512x512 RGBA)
  const [pnCan, pnCtx] = makeCanvas(512, 512);
  pnCtx.clearRect(0, 0, 512, 512);

  // Helper to paint a dense feathery conifer shoot bristling with sharp overlapping needles
  const drawSpruceShoot = (
    sx: number,
    sy: number,
    ex: number,
    ey: number,
    widthScale: number,
    needleDensity: number,
  ) => {
    const dx = ex - sx;
    const dy = ey - sy;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const px = -uy;
    const py = ux;

    // Shaded woody twig + bark highlight
    pnCtx.strokeStyle = '#331e11';
    pnCtx.lineWidth = 6.2 * widthScale;
    pnCtx.lineCap = 'round';
    pnCtx.beginPath();
    pnCtx.moveTo(sx, sy);
    pnCtx.lineTo(ex, ey);
    pnCtx.stroke();

    const colorsDark = ['#0b1e10', '#102b15', '#15381c'];
    const colorsMid = ['#1d4b24', '#255d2c', '#2e6f35'];
    const colorsTip = ['#3b853f', '#4b9b49', '#5fb059'];

    for (let i = 0; i < needleDensity; i++) {
      const t = i / needleDensity;
      const bx = sx + dx * t;
      const by = sy + dy * t;
      const taper = Math.sin(Math.min(1, t * 0.9 + 0.1) * Math.PI) * 0.92 + (1 - t) * 0.42;
      const nLen = (30 + ((i * 19) % 16)) * widthScale * taper;
      for (const side of [-1, 1]) {
        const jitter = ((i * 11) % 9) * 0.05;
        const fanAngle = Math.atan2(uy, ux) + side * (0.44 + jitter);
        const nx = bx + Math.cos(fanAngle) * nLen;
        const ny = by + Math.sin(fanAngle) * nLen;
        // Dark deep under-needle for volumetric depth
        pnCtx.strokeStyle = colorsDark[i % colorsDark.length];
        pnCtx.lineWidth = (3.4 + (i % 2) * 0.8) * Math.max(0.6, widthScale * 0.78);
        pnCtx.beginPath();
        pnCtx.moveTo(bx + px * side * 1.4, by + py * side * 1.4);
        pnCtx.lineTo(nx, ny);
        pnCtx.stroke();
        // Crisp pointed conifer needle + highlighted tip
        pnCtx.strokeStyle = i % 3 === 0 ? colorsTip[i % colorsTip.length] : colorsMid[i % colorsMid.length];
        pnCtx.lineWidth = 2.0 * Math.max(0.6, widthScale * 0.74);
        pnCtx.beginPath();
        pnCtx.moveTo(bx, by);
        pnCtx.lineTo(nx * 1.04 - bx * 0.04, ny * 1.04 - by * 0.04 - 1.0);
        pnCtx.stroke();
      }
    }
    // Terminal spiky needle burst right at twig tip
    const baseAng = Math.atan2(uy, ux);
    for (let sp = -3; sp <= 3; sp++) {
      const sa = baseAng + sp * 0.24;
      const sl = (22 + Math.abs(sp) * -2) * widthScale;
      pnCtx.strokeStyle = sp === 0 ? '#5fb059' : '#2e6f35';
      pnCtx.lineWidth = 2.1 * Math.max(0.6, widthScale * 0.75);
      pnCtx.beginPath();
      pnCtx.moveTo(ex, ey);
      pnCtx.lineTo(ex + Math.cos(sa) * sl, ey + Math.sin(sa) * sl);
      pnCtx.stroke();
    }
  };

  // Main central spine (from bottom-center base upward so boughs anchor naturally at trunk/limb)
  drawSpruceShoot(256, 496, 256, 36, 1.42, 138);

  // Dense multi-tiered lateral spruce branchlets + secondary feathery twigs
  const sideShoots: [number, number, number, number, number, number][] = [
    [256, 452, 74, 344, 1.12, 82],
    [256, 452, 438, 344, 1.12, 82],
    [256, 396, 58, 272, 1.06, 78],
    [256, 396, 454, 272, 1.06, 78],
    [256, 336, 74, 212, 1.0, 72],
    [256, 336, 438, 212, 1.0, 72],
    [256, 278, 96, 158, 0.92, 62],
    [256, 278, 416, 158, 0.92, 62],
    [256, 222, 122, 114, 0.84, 52],
    [256, 222, 390, 114, 0.84, 52],
    [256, 168, 154, 78, 0.76, 44],
    [256, 168, 358, 78, 0.76, 44],
    [256, 116, 188, 48, 0.68, 34],
    [256, 116, 324, 48, 0.68, 34],
    // Sub-twigs adding dense drooping fluffy volume
    [160, 398, 98, 442, 0.76, 36],
    [352, 398, 414, 442, 0.76, 36],
    [146, 332, 80, 364, 0.74, 34],
    [366, 332, 432, 364, 0.74, 34],
    [154, 268, 92, 274, 0.7, 30],
    [358, 268, 420, 274, 0.7, 30],
    [172, 206, 118, 202, 0.66, 26],
    [340, 206, 394, 202, 0.66, 26],
  ];
  for (const [sx, sy, ex, ey, ws, dens] of sideShoots) {
    drawSpruceShoot(sx, sy, ex, ey, ws, dens);
  }
  // Dense sunlit crown tufts & outward spikes near center spine
  for (let i = 0; i < 240; i++) {
    const t = i / 240;
    const cx = 256 + Math.sin(i * 4.7) * (135 * (1 - t * 0.62));
    const cy = 462 - t * 406 + Math.cos(i * 3.1) * 14;
    const ang = -Math.PI * 0.5 + Math.sin(i * 2.3) * 1.15;
    const nLen = 15 + (i % 6) * 3.2;
    pnCtx.strokeStyle = i % 3 === 0 ? '#4d9c4b' : i % 2 === 0 ? '#23592a' : '#113017';
    pnCtx.lineWidth = 2.3;
    pnCtx.beginPath();
    pnCtx.moveTo(cx, cy);
    pnCtx.lineTo(cx + Math.cos(ang) * nLen, cy + Math.sin(ang) * nLen);
    pnCtx.stroke();
  }

  const pineNeedle = new THREE.CanvasTexture(pnCan);
  pineNeedle.colorSpace = THREE.SRGBColorSpace;
  pineNeedle.anisotropy = maxAnisotropy;
  pineNeedle.needsUpdate = true;

  // 4d. Forest Fern & Undergrowth Frond Texture (256x256 RGBA)
  const [fnCan, fnCtx] = makeCanvas(256, 256);
  fnCtx.clearRect(0, 0, 256, 256);
  fnCtx.strokeStyle = '#33591b';
  fnCtx.lineWidth = 4;
  fnCtx.lineCap = 'round';
  fnCtx.beginPath();
  fnCtx.moveTo(128, 248);
  fnCtx.quadraticCurveTo(124, 130, 128, 16);
  fnCtx.stroke();
  for (let row = 0; row < 13; row++) {
    const y = 228 - row * 16;
    const span = (1 - row / 14) * 76 + 10;
    const tone = row / 13;
    fnCtx.fillStyle = tone < 0.45 ? '#355f1e' : tone < 0.8 ? '#4f8527' : '#73a935';
    for (const dir of [-1, 1]) {
      fnCtx.save();
      fnCtx.translate(128, y);
      fnCtx.rotate(dir * (0.95 + row * 0.02));
      fnCtx.beginPath();
      fnCtx.ellipse(0, -span * 0.5, 7.5 - row * 0.25, span * 0.52, 0, 0, Math.PI * 2);
      fnCtx.fill();
      fnCtx.restore();
    }
  }
  const fernCluster = new THREE.CanvasTexture(fnCan);
  fernCluster.colorSpace = THREE.SRGBColorSpace;
  fernCluster.anisotropy = maxAnisotropy;
  fernCluster.needsUpdate = true;

  // 4e. Wildflower Clumps in 4 Vivid Color Palettes
  const makeFlowerTexture = (petalColors: string[], centerColor: string) => {
    const [flCan, flCtx] = makeCanvas(256, 256);
    flCtx.clearRect(0, 0, 256, 256);
    for (let s = 0; s < 12; s++) {
      const bx = 36 + s * 17;
      const topX = bx + Math.sin(s * 1.9) * 18;
      const topY = 34 + (s % 4) * 26;
      flCtx.strokeStyle = s % 2 === 0 ? '#3f6e24' : '#4f852a';
      flCtx.lineWidth = 3.2;
      flCtx.beginPath();
      flCtx.moveTo(bx, 252);
      flCtx.quadraticCurveTo((bx + topX) * 0.5, 160, topX, topY);
      flCtx.stroke();

      flCtx.fillStyle = '#4e832c';
      flCtx.beginPath();
      flCtx.ellipse(bx - 7, 210 - (s % 3) * 14, 5.5, 17, -0.45, 0, Math.PI * 2);
      flCtx.fill();

      flCtx.fillStyle = petalColors[s % petalColors.length];
      for (let p = 0; p < 5; p++) {
        const pa = (p / 5) * Math.PI * 2;
        flCtx.beginPath();
        flCtx.arc(topX + Math.cos(pa) * 10, topY + Math.sin(pa) * 10, 6.8, 0, Math.PI * 2);
        flCtx.fill();
      }
      flCtx.fillStyle = centerColor;
      flCtx.beginPath();
      flCtx.arc(topX, topY, 5.2, 0, Math.PI * 2);
      flCtx.fill();
    }
    const tex = new THREE.CanvasTexture(flCan);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAnisotropy;
    tex.needsUpdate = true;
    return tex;
  };

  const flowerTextures = [
    makeFlowerTexture(['#fef08a', '#facc15', '#fb923c', '#ffffff'], '#b45309'), // Sun gold & daisy
    makeFlowerTexture(['#f472b6', '#fb7185', '#f43f5e', '#fecdd3'], '#fde047'), // Wild rose & crimson
    makeFlowerTexture(['#60a5fa', '#38bdf8', '#93c5fd', '#e0f2fe'], '#facc15'), // Cornflower & sky blue
    makeFlowerTexture(['#c084fc', '#a855f7', '#e9d5ff', '#f8fafc'], '#f59e0b'), // Lavender & violet
  ];
  const flowerCluster = flowerTextures[0];

  // 4f. Riverbank Reeds & Cattails Texture (256x256 RGBA)
  const [rdCan, rdCtx] = makeCanvas(256, 256);
  rdCtx.clearRect(0, 0, 256, 256);
  for (let r = 0; r < 9; r++) {
    const rx = 38 + r * 22;
    const tipX = rx + (r - 4) * 6;
    const tipY = 20 + (r % 3) * 24;
    rdCtx.strokeStyle = r % 2 === 0 ? '#3f6a25' : '#58882f';
    rdCtx.lineWidth = 4.5;
    rdCtx.beginPath();
    rdCtx.moveTo(rx, 254);
    rdCtx.quadraticCurveTo(rx, 130, tipX, tipY);
    rdCtx.stroke();
    if (r % 2 === 1) {
      rdCtx.fillStyle = '#5c3317';
      rdCtx.beginPath();
      rdCtx.roundRect(tipX - 5, tipY + 14, 10, 38, 4);
      rdCtx.fill();
    }
  }
  const reedCluster = new THREE.CanvasTexture(rdCan);
  reedCluster.colorSpace = THREE.SRGBColorSpace;
  reedCluster.anisotropy = maxAnisotropy;
  reedCluster.needsUpdate = true;

  // 5. Dark-Fantasy Beveled Slate & Ironwood Roof Shingles + Normal Map (512x512)
  const [rCan, rCtx] = makeCanvas(512, 512);
  rCtx.fillStyle = '#12151b';
  rCtx.fillRect(0, 0, 512, 512);
  for (let row = 0; row < 12; row++) {
    const y = row * (512 / 12);
    const h = 512 / 12;
    const offset = (row % 2) * 24;
    for (let col = -1; col < 12; col++) {
      const x = col * 48 + offset;
      const v = 24 + Math.floor(Math.random() * 22);
      const grad = rCtx.createLinearGradient(0, y, 0, y + h);
      grad.addColorStop(0, `rgb(${v + 12}, ${v + 16}, ${v + 24})`);
      grad.addColorStop(0.75, `rgb(${v}, ${v + 4}, ${v + 10})`);
      grad.addColorStop(1, '#090b0f');
      rCtx.fillStyle = grad;
      rCtx.beginPath();
      rCtx.roundRect(x + 2, y + 2, 44, h - 4, 4);
      rCtx.fill();
      // Beveled edge highlight & occasional crack
      rCtx.fillStyle = 'rgba(180, 195, 220, 0.08)';
      rCtx.fillRect(x + 4, y + 3, 40, 3);
      if ((row * 7 + col * 11) % 5 === 0) {
        rCtx.fillStyle = 'rgba(54, 78, 32, 0.35)';
        rCtx.beginPath();
        rCtx.arc(x + 16, y + h - 8, 7, 0, Math.PI * 2);
        rCtx.fill();
      }
    }
  }
  const roofShingle = finalizeColorTexture(rCan, maxAnisotropy, 4, 4);
  const roofNormal = makeNormalFromCanvas(rCan, 5.2, 4, 4);
  const roofRoughness = makeRoughnessFromCanvas(rCan, 0.42, 0.90, true, 4, 4);

  // 6. Gothic Dark-Fantasy Chiseled Ashlar Masonry & Mossy Dungeon Stone (512x512)
  const [sCan, sCtx] = makeCanvas(512, 512);
  const [shbCan, shbCtx] = makeCanvas(512, 512);
  sCtx.fillStyle = '#1e201f';
  sCtx.fillRect(0, 0, 512, 512);
  shbCtx.fillStyle = '#1a1a1a';
  shbCtx.fillRect(0, 0, 512, 512);
  for (let row = 0; row < 8; row++) {
    const y = row * 64;
    const off = (row % 2) * 48;
    for (let col = -1; col < 7; col++) {
      const x = col * 96 + off;
      const tone = 64 + Math.floor(Math.random() * 34);
      const bGrad = sCtx.createLinearGradient(x, y, x, y + 60);
      bGrad.addColorStop(0, `rgb(${tone + 14}, ${tone + 12}, ${tone + 8})`);
      bGrad.addColorStop(0.55, `rgb(${tone}, ${tone - 2}, ${tone - 6})`);
      bGrad.addColorStop(1, `rgb(${tone - 18}, ${tone - 19}, ${tone - 20})`);
      sCtx.fillStyle = bGrad;
      sCtx.beginPath();
      sCtx.roundRect(x + 4, y + 4, 88, 56, 3);
      sCtx.fill();
      sCtx.fillStyle = 'rgba(210, 215, 220, 0.12)';
      sCtx.fillRect(x + 6, y + 5, 84, 4);
      sCtx.fillStyle = 'rgba(0, 0, 0, 0.38)';
      sCtx.fillRect(x + 4, y + 55, 88, 5);

      // Heightfield bevel + chipped grain for 3D mortar depth
      const hTone = 178 + Math.floor(Math.random() * 44);
      shbCtx.fillStyle = `rgb(${hTone}, ${hTone}, ${hTone})`;
      shbCtx.beginPath();
      shbCtx.roundRect(x + 5, y + 5, 86, 54, 4);
      shbCtx.fill();
      shbCtx.strokeStyle = '#929292';
      shbCtx.lineWidth = 3;
      shbCtx.strokeRect(x + 6, y + 6, 84, 52);

      // Chisel cracks across heavy blocks
      if ((row + col * 3) % 3 === 0) {
        sCtx.strokeStyle = 'rgba(12, 13, 15, 0.55)';
        sCtx.lineWidth = 1.6;
        sCtx.beginPath();
        sCtx.moveTo(x + 28, y + 12);
        sCtx.lineTo(x + 42, y + 32);
        sCtx.lineTo(x + 35, y + 48);
        sCtx.stroke();

        shbCtx.strokeStyle = '#202020';
        shbCtx.lineWidth = 2.2;
        shbCtx.beginPath();
        shbCtx.moveTo(x + 28, y + 12);
        shbCtx.lineTo(x + 42, y + 32);
        shbCtx.lineTo(x + 35, y + 48);
        shbCtx.stroke();
      }
    }
  }
  for (let i = 0; i < 3000; i++) {
    const px = Math.random() * 512;
    const py = Math.random() * 512;
    const mossy = Math.random() < 0.22;
    sCtx.fillStyle = mossy
      ? 'rgba(54, 86, 30, 0.44)'
      : Math.random() > 0.5
        ? 'rgba(180, 185, 190, 0.06)'
        : 'rgba(8, 10, 12, 0.22)';
    sCtx.fillRect(px, py, 4, 4);
    shbCtx.fillStyle = mossy ? 'rgba(65, 65, 65, 0.28)' : 'rgba(235, 235, 235, 0.14)';
    shbCtx.fillRect(px, py, 3, 3);
  }
  const stoneBlock = finalizeColorTexture(sCan, maxAnisotropy, 4, 2);
  const stoneBlockNormal = makeNormalFromCanvas(shbCan, 5.4, 4, 2);
  const stoneBlockRoughness = makeRoughnessFromCanvas(shbCan, 0.52, 0.96, true, 4, 2);

  // 5b. Aged Soot-Darkened Gothic Crimson Clay Roof Tiles (512x512)
  const [tcCan, tcCtx] = makeCanvas(512, 512);
  tcCtx.fillStyle = '#331209';
  tcCtx.fillRect(0, 0, 512, 512);
  for (let row = 0; row < 10; row++) {
    const y = row * (512 / 10);
    const h = 512 / 10;
    const off = (row % 2) * 24;
    for (let col = -1; col < 12; col++) {
      const x = col * 48 + off;
      const r = 104 + Math.floor(Math.random() * 28);
      const g = 36 + Math.floor(Math.random() * 14);
      const b = 22 + Math.floor(Math.random() * 10);
      const grad = tcCtx.createLinearGradient(0, y, 0, y + h);
      grad.addColorStop(0, `rgb(${r + 16}, ${g + 8}, ${b + 4})`);
      grad.addColorStop(0.75, `rgb(${r}, ${g}, ${b})`);
      grad.addColorStop(1, '#1a0905');
      tcCtx.fillStyle = grad;
      tcCtx.beginPath();
      tcCtx.roundRect(x + 2, y + 2, 44, h - 4, 5);
      tcCtx.fill();
      if ((row + col) % 6 === 0) {
        tcCtx.fillStyle = 'rgba(52, 74, 26, 0.34)';
        tcCtx.beginPath();
        tcCtx.arc(x + 24, y + h - 9, 6, 0, Math.PI * 2);
        tcCtx.fill();
      }
    }
  }
  const terracottaRoof = finalizeColorTexture(tcCan, maxAnisotropy, 4, 4);
  const terracottaNormal = makeNormalFromCanvas(tcCan, 5.0, 4, 4);

  // 5c. Weathered Obsidian-Blue Fortress Slate Roof Tiles (512x512)
  const [nsCan, nsCtx] = makeCanvas(512, 512);
  nsCtx.fillStyle = '#0f1622';
  nsCtx.fillRect(0, 0, 512, 512);
  for (let row = 0; row < 12; row++) {
    const y = row * (512 / 12);
    const h = 512 / 12;
    const off = (row % 2) * 22;
    for (let col = -1; col < 12; col++) {
      const x = col * 44 + off;
      const tone = 30 + Math.floor(Math.random() * 20);
      nsCtx.fillStyle = `rgb(${tone}, ${tone + 10}, ${tone + 26})`;
      nsCtx.beginPath();
      nsCtx.roundRect(x + 2, y + 2, 40, h - 4, 3);
      nsCtx.fill();
      nsCtx.fillStyle = 'rgba(148, 197, 255, 0.1)';
      nsCtx.fillRect(x + 3, y + 3, 38, 3);
    }
  }
  const nordicSlate = finalizeColorTexture(nsCan, maxAnisotropy, 4, 4);
  const slateNormal = makeNormalFromCanvas(nsCan, 4.9, 4, 4);

  // 5d. Grimdark Tudor Wattle-and-Daub Plaster, Cracks & Iron-Riveted Dark Oak Beams (512x512)
  const [ptCan, ptCtx] = makeCanvas(512, 512);
  const [pthCan, pthCtx] = makeCanvas(512, 512);
  const plGrad = ptCtx.createLinearGradient(0, 0, 0, 512);
  plGrad.addColorStop(0, '#afa28a');
  plGrad.addColorStop(0.65, '#9d8f76');
  plGrad.addColorStop(1, '#6f6450');
  ptCtx.fillStyle = plGrad;
  ptCtx.fillRect(0, 0, 512, 512);
  pthCtx.fillStyle = '#909090';
  pthCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 3600; i++) {
    const px = Math.random() * 512;
    const py = Math.random() * 512;
    ptCtx.fillStyle = Math.random() > 0.5 ? 'rgba(225, 212, 188, 0.18)' : 'rgba(65, 52, 36, 0.22)';
    ptCtx.fillRect(px, py, 4, 4);
    pthCtx.fillStyle = Math.random() > 0.5 ? 'rgba(170,170,170,0.22)' : 'rgba(105,105,105,0.22)';
    pthCtx.fillRect(px, py, 4, 4);
  }
  // Hairline plaster cracks
  for (let c = 0; c < 14; c++) {
    ptCtx.strokeStyle = 'rgba(42, 34, 24, 0.42)';
    ptCtx.lineWidth = 1.4;
    const cx = Math.random() * 512;
    const cy = Math.random() * 512;
    const ex = cx + (Math.random() - 0.5) * 70;
    const ey = cy + (Math.random() - 0.5) * 70;
    ptCtx.beginPath();
    ptCtx.moveTo(cx, cy);
    ptCtx.lineTo(ex, ey);
    ptCtx.stroke();
    pthCtx.strokeStyle = '#303030';
    pthCtx.lineWidth = 2;
    pthCtx.beginPath();
    pthCtx.moveTo(cx, cy);
    pthCtx.lineTo(ex, ey);
    pthCtx.stroke();
  }
  // Heavy charred oak structural beams + wrought iron corner bolts (protruding in heightfield!)
  ptCtx.fillStyle = '#2b1b10';
  ptCtx.fillRect(0, 0, 512, 30);
  ptCtx.fillRect(0, 238, 512, 30);
  ptCtx.fillRect(0, 482, 512, 30);
  ptCtx.fillRect(0, 0, 30, 512);
  ptCtx.fillRect(241, 0, 30, 512);
  ptCtx.fillRect(482, 0, 30, 512);
  ptCtx.strokeStyle = '#24160c';
  ptCtx.lineWidth = 24;
  ptCtx.beginPath();
  ptCtx.moveTo(16, 252);
  ptCtx.lineTo(256, 16);
  ptCtx.lineTo(496, 252);
  ptCtx.stroke();

  pthCtx.fillStyle = '#d6d6d6';
  pthCtx.fillRect(0, 0, 512, 30);
  pthCtx.fillRect(0, 238, 512, 30);
  pthCtx.fillRect(0, 482, 512, 30);
  pthCtx.fillRect(0, 0, 30, 512);
  pthCtx.fillRect(241, 0, 30, 512);
  pthCtx.fillRect(482, 0, 30, 512);
  pthCtx.strokeStyle = '#d2d2d2';
  pthCtx.lineWidth = 24;
  pthCtx.beginPath();
  pthCtx.moveTo(16, 252);
  pthCtx.lineTo(256, 16);
  pthCtx.lineTo(496, 252);
  pthCtx.stroke();

  ptCtx.fillStyle = '#181b20';
  pthCtx.fillStyle = '#ffffff';
  for (const bx of [15, 256, 497]) {
    for (const by of [15, 253, 497]) {
      ptCtx.beginPath();
      ptCtx.arc(bx, by, 5.5, 0, Math.PI * 2);
      ptCtx.fill();
      pthCtx.beginPath();
      pthCtx.arc(bx, by, 6, 0, Math.PI * 2);
      pthCtx.fill();
    }
  }
  const plasterTimber = finalizeColorTexture(ptCan, maxAnisotropy, 2, 1);
  const plasterNormal = makeNormalFromCanvas(pthCan, 5.2, 2, 1);
  const plasterRoughness = makeRoughnessFromCanvas(pthCan, 0.56, 0.94, false, 2, 1);

  // 5e. Hand-painted Wooden Shop Signboard ("МАГАЗИН" + Gold Coin)
  const [ssCan, ssCtx] = makeCanvas(512, 192);
  ssCtx.fillStyle = '#2e1a0d';
  ssCtx.fillRect(0, 0, 512, 192);
  ssCtx.strokeStyle = '#d97706';
  ssCtx.lineWidth = 8;
  ssCtx.strokeRect(10, 10, 492, 172);
  ssCtx.fillStyle = '#fbbf24';
  ssCtx.beginPath();
  ssCtx.arc(76, 96, 36, 0, Math.PI * 2);
  ssCtx.fill();
  ssCtx.strokeStyle = '#78350f';
  ssCtx.lineWidth = 5;
  ssCtx.stroke();
  ssCtx.fillStyle = '#fef3c7';
  ssCtx.font = 'bold 64px sans-serif';
  ssCtx.textAlign = 'center';
  ssCtx.textBaseline = 'middle';
  ssCtx.fillText('МАГАЗИН', 298, 98);
  const shopSign = finalizeColorTexture(ssCan, maxAnisotropy, 1, 1);

  // 5f. Deep Abyssal Cavern Obsidian Granite, Veins & Cave Normal Map (512x512)
  const [crCan, crCtx] = makeCanvas(512, 512);
  crCtx.fillStyle = '#1e2229';
  crCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2800; i++) {
    const shade = Math.random();
    crCtx.fillStyle =
      shade < 0.42
        ? 'rgba(10, 12, 16, 0.65)'
        : shade < 0.78
          ? 'rgba(54, 61, 72, 0.48)'
          : shade < 0.94
            ? 'rgba(92, 102, 114, 0.30)'
            : 'rgba(84, 152, 232, 0.24)';
    crCtx.fillRect(Math.random() * 512, Math.random() * 512, 5 + Math.random() * 14, 4 + Math.random() * 10);
  }
  for (let k = 0; k < 64; k++) {
    crCtx.strokeStyle = k % 5 === 0 ? 'rgba(96, 165, 250, 0.22)' : 'rgba(8, 10, 14, 0.78)';
    crCtx.lineWidth = 2.4;
    crCtx.beginPath();
    const cx = Math.random() * 512;
    const cy = Math.random() * 512;
    crCtx.moveTo(cx, cy);
    crCtx.lineTo(cx + (Math.random() - 0.5) * 84, cy + (Math.random() - 0.5) * 84);
    crCtx.stroke();
  }
  const caveRock = finalizeColorTexture(crCan, maxAnisotropy, 3, 2);
  const caveNormal = makeNormalFromCanvas(crCan, 5.2, 3, 2);
  const caveRoughness = makeRoughnessFromCanvas(crCan, 0.46, 0.95, true, 3, 2);

  // 7. Blocky Charcoal Hoodie fabric texture (256x256)
  const [hCan, hCtx] = makeCanvas(256, 256);
  hCtx.fillStyle = '#2b313d';
  hCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 8) {
    hCtx.fillStyle = y % 16 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.06)';
    hCtx.fillRect(0, y, 256, 4);
  }
  hCtx.fillStyle = '#181c24';
  hCtx.fillRect(122, 0, 12, 256);
  hCtx.fillStyle = '#cbd5e1';
  for (let y = 8; y < 248; y += 12) {
    hCtx.fillRect(126, y, 4, 6);
  }
  hCtx.fillStyle = '#0ea5e9';
  hCtx.fillRect(58, 60, 32, 32);
  hCtx.strokeStyle = '#fbbf24';
  hCtx.lineWidth = 4;
  hCtx.strokeRect(58, 60, 32, 32);
  const hoodieFabric = finalizeColorTexture(hCan, maxAnisotropy, 1, 1);

  // 8. Classic blocky blue denim jeans texture (256x256)
  const [dCan, dCtx] = makeCanvas(256, 256);
  dCtx.fillStyle = '#3f6285';
  dCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 4) {
    for (let x = 0; x < 256; x += 4) {
      if ((x + y) % 8 === 0) {
        dCtx.fillStyle = 'rgba(255,255,255,0.06)';
        dCtx.fillRect(x, y, 4, 4);
      }
    }
  }
  dCtx.strokeStyle = 'rgba(245, 158, 11, 0.72)';
  dCtx.lineWidth = 4;
  dCtx.strokeRect(8, 8, 240, 240);
  const denimFabric = finalizeColorTexture(dCan, maxAnisotropy, 1, 1);
  const fabricNormal = makeNormalFromCanvas(dCan, 3.2, 1, 1);

  // 9. Serious Battle-Hardened Adventurer Face (256x256)
  const [fCan, fCtx] = makeCanvas(256, 256);
  const faceGrad = fCtx.createLinearGradient(0, 0, 0, 256);
  faceGrad.addColorStop(0, '#e2ad80');
  faceGrad.addColorStop(0.28, '#f0be93');
  faceGrad.addColorStop(0.82, '#e6b184');
  faceGrad.addColorStop(1, '#c98e62');
  fCtx.fillStyle = faceGrad;
  fCtx.fillRect(0, 0, 256, 256);

  // Brow & under-headband shadow + subtle cheekbone/jaw contour
  const browShadow = fCtx.createLinearGradient(0, 44, 0, 112);
  browShadow.addColorStop(0, 'rgba(66, 32, 16, 0.34)');
  browShadow.addColorStop(1, 'rgba(66, 32, 16, 0)');
  fCtx.fillStyle = browShadow;
  fCtx.fillRect(0, 44, 256, 68);

  fCtx.fillStyle = 'rgba(130, 74, 42, 0.2)';
  fCtx.beginPath();
  fCtx.ellipse(54, 152, 24, 14, 0.32, 0, Math.PI * 2);
  fCtx.ellipse(202, 152, 24, 14, -0.32, 0, Math.PI * 2);
  fCtx.fill();

  // Subtle nose bridge & nostril shadow
  fCtx.fillStyle = 'rgba(255, 228, 200, 0.28)';
  fCtx.fillRect(122, 96, 12, 42);
  fCtx.fillStyle = 'rgba(92, 48, 24, 0.36)';
  fCtx.beginPath();
  fCtx.ellipse(128, 141, 13, 5, 0, 0, Math.PI * 2);
  fCtx.fill();

  // Intense narrowed eyes with steel-emerald irises & stern upper lids
  for (const [ex, dir] of [[84, -1], [172, 1]] as const) {
    // Eye socket shadow
    fCtx.fillStyle = 'rgba(72, 34, 16, 0.35)';
    fCtx.beginPath();
    fCtx.ellipse(ex, 108, 24, 14, dir * -0.08, 0, Math.PI * 2);
    fCtx.fill();

    // Sclera (narrowed serious shape)
    fCtx.fillStyle = '#f8fafc';
    fCtx.beginPath();
    fCtx.moveTo(ex - 20, 105);
    fCtx.quadraticCurveTo(ex, 97, ex + 20, 107);
    fCtx.quadraticCurveTo(ex, 117, ex - 20, 105);
    fCtx.closePath();
    fCtx.fill();

    // Deep slate-emerald iris & dark pupil
    fCtx.fillStyle = '#134e4a';
    fCtx.beginPath();
    fCtx.arc(ex, 107, 8.5, 0, Math.PI * 2);
    fCtx.fill();
    fCtx.fillStyle = '#090d16';
    fCtx.beginPath();
    fCtx.arc(ex, 107, 4.4, 0, Math.PI * 2);
    fCtx.fill();

    // Crisp tiny glint
    fCtx.fillStyle = '#ffffff';
    fCtx.beginPath();
    fCtx.arc(ex - 3, 104, 2.2, 0, Math.PI * 2);
    fCtx.fill();

    // Sharp upper eyelid line angled fiercely inward
    fCtx.strokeStyle = '#1f1209';
    fCtx.lineWidth = 4.5;
    fCtx.lineCap = 'round';
    fCtx.beginPath();
    if (dir < 0) {
      fCtx.moveTo(ex - 22, 100);
      fCtx.lineTo(ex + 20, 106);
    } else {
      fCtx.moveTo(ex - 20, 106);
      fCtx.lineTo(ex + 22, 100);
    }
    fCtx.stroke();
  }

  // Furrowed determined eyebrows (\ /)
  fCtx.strokeStyle = '#4a1f0d';
  fCtx.lineWidth = 9.5;
  fCtx.lineCap = 'round';
  fCtx.beginPath();
  fCtx.moveTo(54, 78);
  fCtx.lineTo(108, 92);
  fCtx.moveTo(202, 78);
  fCtx.lineTo(148, 92);
  fCtx.stroke();
  // Vertical frown crease between brows
  fCtx.strokeStyle = 'rgba(84, 38, 18, 0.65)';
  fCtx.lineWidth = 3.5;
  fCtx.beginPath();
  fCtx.moveTo(123, 82);
  fCtx.lineTo(124, 96);
  fCtx.moveTo(133, 82);
  fCtx.lineTo(132, 96);
  fCtx.stroke();

  // Veteran diagonal scar over right eye / cheek
  fCtx.strokeStyle = 'rgba(146, 64, 24, 0.55)';
  fCtx.lineWidth = 3.5;
  fCtx.beginPath();
  fCtx.moveTo(178, 72);
  fCtx.lineTo(164, 134);
  fCtx.stroke();

  // Serious, firm mouth & subtle chin shadow
  fCtx.strokeStyle = '#3b1d0e';
  fCtx.lineWidth = 6;
  fCtx.lineCap = 'round';
  fCtx.beginPath();
  fCtx.moveTo(100, 174);
  fCtx.quadraticCurveTo(128, 169, 156, 175);
  fCtx.stroke();
  fCtx.strokeStyle = 'rgba(92, 48, 24, 0.35)';
  fCtx.lineWidth = 4;
  fCtx.beginPath();
  fCtx.moveTo(116, 190);
  fCtx.lineTo(140, 190);
  fCtx.stroke();
  const robloxFace = finalizeColorTexture(fCan, maxAnisotropy, 1, 1);

  // 9b. Slime iridescent gel bubbles texture (256x256)
  const [slCan, slCtx] = makeCanvas(256, 256);
  const slGrad = slCtx.createLinearGradient(0, 0, 256, 256);
  slGrad.addColorStop(0, '#34d399');
  slGrad.addColorStop(0.5, '#10b981');
  slGrad.addColorStop(1, '#059669');
  slCtx.fillStyle = slGrad;
  slCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 48; i++) {
    slCtx.fillStyle = i % 2 === 0 ? 'rgba(209, 250, 229, 0.42)' : 'rgba(6, 78, 59, 0.25)';
    slCtx.beginPath();
    slCtx.arc(Math.random() * 256, Math.random() * 256, 4 + Math.random() * 14, 0, Math.PI * 2);
    slCtx.fill();
  }
  const slimeGel = finalizeColorTexture(slCan, maxAnisotropy, 1, 1);

  // 9c. Goblin mottled forest skin texture (256x256)
  const [gsCan, gsCtx] = makeCanvas(256, 256);
  gsCtx.fillStyle = '#5c8f3d';
  gsCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 260; i++) {
    gsCtx.fillStyle = i % 3 === 0 ? 'rgba(34, 60, 18, 0.35)' : i % 3 === 1 ? 'rgba(134, 182, 82, 0.28)' : 'rgba(71, 85, 42, 0.25)';
    gsCtx.beginPath();
    gsCtx.arc(Math.random() * 256, Math.random() * 256, 3 + Math.random() * 10, 0, Math.PI * 2);
    gsCtx.fill();
  }
  const goblinSkin = finalizeColorTexture(gsCan, maxAnisotropy, 1, 1);

  // 9d. Golem blocky granite + glowing orange rune seams (256x256)
  const [goCan, goCtx] = makeCanvas(256, 256);
  goCtx.fillStyle = '#5c6674';
  goCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) {
    for (let x = 0; x < 256; x += 32) {
      goCtx.fillStyle = (x + y) % 64 === 0 ? '#697485' : '#4e5866';
      goCtx.fillRect(x, y, 30, 30);
    }
  }
  goCtx.strokeStyle = '#f59e0b';
  goCtx.lineWidth = 5;
  goCtx.beginPath();
  goCtx.moveTo(28, 36);
  goCtx.lineTo(128, 88);
  goCtx.lineTo(222, 46);
  goCtx.moveTo(128, 88);
  goCtx.lineTo(128, 224);
  goCtx.moveTo(52, 168);
  goCtx.lineTo(204, 168);
  goCtx.stroke();
  const golemStone = finalizeColorTexture(goCan, maxAnisotropy, 1, 1);
  const golemNormal = makeNormalFromCanvas(goCan, 4.6, 1, 1);

  // 9e. Boss Shadow Knight Damascus dark armor + crimson trim (256x256)
  const [baCan, baCtx] = makeCanvas(256, 256);
  baCtx.fillStyle = '#181524';
  baCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 16) {
    baCtx.strokeStyle = y % 32 === 0 ? 'rgba(244, 63, 94, 0.35)' : 'rgba(148, 163, 184, 0.14)';
    baCtx.lineWidth = 3;
    baCtx.beginPath();
    baCtx.moveTo(0, y);
    baCtx.bezierCurveTo(85, y + 10, 170, y - 10, 256, y);
    baCtx.stroke();
  }
  const bossArmor = finalizeColorTexture(baCan, maxAnisotropy, 1, 1);
  const armorNormal = makeNormalFromCanvas(baCan, 4.8, 1, 1);
  const metalRoughness = makeRoughnessFromCanvas(baCan, 0.18, 0.48, true, 1, 1);

  // 9f. Shadow Wolf layered charcoal & silver fur texture (256x256)
  const [wfCan, wfCtx] = makeCanvas(256, 256);
  wfCtx.fillStyle = '#334155';
  wfCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1400; i++) {
    const shade = Math.random();
    wfCtx.fillStyle =
      shade < 0.45
        ? 'rgba(15, 23, 42, 0.48)'
        : shade < 0.85
          ? 'rgba(100, 116, 139, 0.35)'
          : 'rgba(203, 213, 225, 0.25)';
    wfCtx.fillRect(Math.random() * 256, Math.random() * 256, 12, 3);
  }
  const wolfFur = finalizeColorTexture(wfCan, maxAnisotropy, 1, 1);
  const furNormal = makeNormalFromCanvas(wfCan, 3.8, 1, 1);

  // 9g. Cave Skeleton weathered bone texture (256x256)
  const [sbCan, sbCtx] = makeCanvas(256, 256);
  sbCtx.fillStyle = '#e5e0d0';
  sbCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 400; i++) {
    sbCtx.fillStyle = Math.random() > 0.4 ? 'rgba(120, 113, 108, 0.24)' : 'rgba(255, 255, 255, 0.32)';
    sbCtx.fillRect(Math.random() * 256, Math.random() * 256, 5 + Math.random() * 14, 3);
  }
  const skeletonBone = finalizeColorTexture(sbCan, maxAnisotropy, 1, 1);

  // 9h. Fluffy curls Sheep Wool texture (256x256)
  const [swCan, swCtx] = makeCanvas(256, 256);
  swCtx.fillStyle = '#f5f5f4';
  swCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 120; i++) {
    swCtx.strokeStyle = 'rgba(214, 211, 209, 0.72)';
    swCtx.lineWidth = 3;
    swCtx.beginPath();
    swCtx.arc(Math.random() * 256, Math.random() * 256, 8 + Math.random() * 10, 0, Math.PI * 1.6);
    swCtx.stroke();
  }
  const sheepWool = finalizeColorTexture(swCan, maxAnisotropy, 1, 1);

  // 10. Goblin blocky scarred fierce face
  const [gfCan, gfCtx] = makeCanvas(256, 256);
  gfCtx.fillStyle = '#5c8f3d';
  gfCtx.fillRect(0, 0, 256, 256);
  for (const ex of [78, 178]) {
    gfCtx.fillStyle = '#fde047';
    gfCtx.fillRect(ex - 20, 90, 40, 24);
    gfCtx.fillStyle = '#991b1b';
    gfCtx.fillRect(ex - 6, 92, 12, 20);
  }
  gfCtx.strokeStyle = '#254218';
  gfCtx.lineWidth = 9;
  gfCtx.beginPath();
  gfCtx.moveTo(46, 72);
  gfCtx.lineTo(108, 92);
  gfCtx.moveTo(210, 72);
  gfCtx.lineTo(148, 92);
  gfCtx.stroke();
  gfCtx.fillStyle = '#1e293b';
  gfCtx.fillRect(74, 164, 108, 28);
  gfCtx.fillStyle = '#f8fafc';
  gfCtx.fillRect(86, 166, 16, 22);
  gfCtx.fillRect(154, 166, 16, 22);
  const goblinFace = finalizeColorTexture(gfCan, maxAnisotropy, 1, 1);

  // 10b. Friendly Villager Ranger face with warm beard
  const [vfCan, vfCtx] = makeCanvas(256, 256);
  vfCtx.fillStyle = '#efc098';
  vfCtx.fillRect(0, 0, 256, 256);
  vfCtx.fillStyle = '#5a3a22';
  vfCtx.fillRect(18, 168, 220, 88);
  vfCtx.fillStyle = '#1f2937';
  vfCtx.beginPath();
  vfCtx.arc(88, 104, 12, 0, Math.PI * 2);
  vfCtx.arc(168, 104, 12, 0, Math.PI * 2);
  vfCtx.fill();
  vfCtx.fillStyle = '#ffffff';
  vfCtx.beginPath();
  vfCtx.arc(84, 100, 4, 0, Math.PI * 2);
  vfCtx.arc(164, 100, 4, 0, Math.PI * 2);
  vfCtx.fill();
  vfCtx.strokeStyle = '#3f2818';
  vfCtx.lineWidth = 8;
  vfCtx.beginPath();
  vfCtx.moveTo(64, 80);
  vfCtx.lineTo(108, 82);
  vfCtx.moveTo(148, 82);
  vfCtx.lineTo(192, 80);
  vfCtx.stroke();
  vfCtx.strokeStyle = '#f8fafc';
  vfCtx.lineWidth = 6;
  vfCtx.beginPath();
  vfCtx.arc(128, 154, 24, 0.15 * Math.PI, 0.85 * Math.PI);
  vfCtx.stroke();
  const villagerFace = finalizeColorTexture(vfCan, maxAnisotropy, 1, 1);

  // 10b2. Friendly Shopkeeper Марко face with mustache & monocle
  const [mfCan, mfCtx] = makeCanvas(256, 256);
  mfCtx.fillStyle = '#f2c69e';
  mfCtx.fillRect(0, 0, 256, 256);
  mfCtx.fillStyle = '#1f2937';
  mfCtx.beginPath();
  mfCtx.arc(88, 104, 11, 0, Math.PI * 2);
  mfCtx.arc(168, 104, 11, 0, Math.PI * 2);
  mfCtx.fill();
  mfCtx.fillStyle = '#ffffff';
  mfCtx.beginPath();
  mfCtx.arc(84, 100, 4, 0, Math.PI * 2);
  mfCtx.arc(164, 100, 4, 0, Math.PI * 2);
  mfCtx.fill();
  mfCtx.strokeStyle = '#f59e0b';
  mfCtx.lineWidth = 5;
  mfCtx.beginPath();
  mfCtx.arc(168, 104, 24, 0, Math.PI * 2);
  mfCtx.stroke();
  mfCtx.fillStyle = '#78350f';
  mfCtx.beginPath();
  mfCtx.ellipse(106, 152, 26, 10, -0.15, 0, Math.PI * 2);
  mfCtx.ellipse(150, 152, 26, 10, 0.15, 0, Math.PI * 2);
  mfCtx.fill();
  mfCtx.strokeStyle = '#7c2d12';
  mfCtx.lineWidth = 5;
  mfCtx.beginPath();
  mfCtx.arc(128, 162, 24, 0.15 * Math.PI, 0.85 * Math.PI);
  mfCtx.stroke();
  const merchantFace = finalizeColorTexture(mfCan, maxAnisotropy, 1, 1);

  // 10b3. Blacksmith Богдан face (soot cheek smudge + thick beard)
  const [bfCan, bfCtx] = makeCanvas(256, 256);
  bfCtx.fillStyle = '#e7b58b';
  bfCtx.fillRect(0, 0, 256, 256);
  bfCtx.fillStyle = 'rgba(40, 32, 28, 0.28)';
  bfCtx.beginPath();
  bfCtx.ellipse(62, 136, 20, 12, -0.3, 0, Math.PI * 2);
  bfCtx.fill();
  bfCtx.fillStyle = '#292524';
  bfCtx.fillRect(14, 160, 228, 96);
  for (const ex of [88, 168]) {
    bfCtx.fillStyle = '#1f2937';
    bfCtx.beginPath();
    bfCtx.arc(ex, 102, 12, 0, Math.PI * 2);
    bfCtx.fill();
    bfCtx.fillStyle = '#ffffff';
    bfCtx.beginPath();
    bfCtx.arc(ex - 4, 98, 4, 0, Math.PI * 2);
    bfCtx.fill();
  }
  bfCtx.strokeStyle = '#1c1917';
  bfCtx.lineWidth = 10;
  bfCtx.beginPath();
  bfCtx.moveTo(60, 74);
  bfCtx.lineTo(112, 86);
  bfCtx.moveTo(196, 74);
  bfCtx.lineTo(144, 86);
  bfCtx.stroke();
  const blacksmithFace = finalizeColorTexture(bfCan, maxAnisotropy, 1, 1);

  // 10b4. Herbalist Соломія warm smiling face
  const [hfCan, hfCtx] = makeCanvas(256, 256);
  hfCtx.fillStyle = '#f6cfa9';
  hfCtx.fillRect(0, 0, 256, 256);
  hfCtx.fillStyle = 'rgba(244, 114, 182, 0.25)';
  hfCtx.beginPath();
  hfCtx.ellipse(60, 138, 18, 10, 0, 0, Math.PI * 2);
  hfCtx.ellipse(196, 138, 18, 10, 0, 0, Math.PI * 2);
  hfCtx.fill();
  for (const ex of [88, 168]) {
    hfCtx.fillStyle = '#14532d';
    hfCtx.beginPath();
    hfCtx.arc(ex, 104, 12, 0, Math.PI * 2);
    hfCtx.fill();
    hfCtx.fillStyle = '#ffffff';
    hfCtx.beginPath();
    hfCtx.arc(ex - 4, 100, 4.5, 0, Math.PI * 2);
    hfCtx.fill();
  }
  hfCtx.strokeStyle = '#78350f';
  hfCtx.lineWidth = 5;
  hfCtx.beginPath();
  hfCtx.arc(128, 148, 28, 0.2 * Math.PI, 0.8 * Math.PI);
  hfCtx.stroke();
  const herbalistFace = finalizeColorTexture(hfCan, maxAnisotropy, 1, 1);

  // 10b5. Explorer Тарас face (trail scar + compass-keen eyes)
  const [efCan, efCtx] = makeCanvas(256, 256);
  efCtx.fillStyle = '#ecc094';
  efCtx.fillRect(0, 0, 256, 256);
  efCtx.strokeStyle = 'rgba(180, 83, 9, 0.45)';
  efCtx.lineWidth = 5;
  efCtx.beginPath();
  efCtx.moveTo(154, 72);
  efCtx.lineTo(188, 136);
  efCtx.stroke();
  for (const ex of [88, 168]) {
    efCtx.fillStyle = '#0f172a';
    efCtx.beginPath();
    efCtx.arc(ex, 104, 11, 0, Math.PI * 2);
    efCtx.fill();
    efCtx.fillStyle = '#38bdf8';
    efCtx.beginPath();
    efCtx.arc(ex, 105, 6, 0, Math.PI * 2);
    efCtx.fill();
    efCtx.fillStyle = '#ffffff';
    efCtx.beginPath();
    efCtx.arc(ex - 3, 100, 3.5, 0, Math.PI * 2);
    efCtx.fill();
  }
  efCtx.fillStyle = '#78350f';
  efCtx.fillRect(88, 152, 80, 11);
  const explorerFace = finalizeColorTexture(efCan, maxAnisotropy, 1, 1);

  // 10c. Spotted woodland deer fur coat
  const [dcCan, dcCtx] = makeCanvas(256, 256);
  dcCtx.fillStyle = '#9b643b';
  dcCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 40; i++) {
    dcCtx.fillStyle = 'rgba(248, 232, 206, 0.65)';
    dcCtx.beginPath();
    dcCtx.arc(Math.random() * 256, Math.random() * 256, 4 + Math.random() * 6, 0, Math.PI * 2);
    dcCtx.fill();
  }
  const deerCoat = finalizeColorTexture(dcCan, maxAnisotropy, 1, 1);

  // 11. Soft radial contact shadow
  const [csCan, csCtx] = makeCanvas(128, 128);
  const rad = csCtx.createRadialGradient(64, 64, 4, 64, 64, 62);
  rad.addColorStop(0, 'rgba(0, 0, 0, 0.74)');
  rad.addColorStop(0.55, 'rgba(0, 0, 0, 0.36)');
  rad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  csCtx.fillStyle = rad;
  csCtx.fillRect(0, 0, 128, 128);
  const contactShadow = new THREE.CanvasTexture(csCan);
  contactShadow.colorSpace = THREE.SRGBColorSpace;
  contactShadow.needsUpdate = true;

  // 12. High-res Multi-octave random wavelet water normal map (512x512, linear space, seamless periodic)
  const size = 512;
  const data = new Uint8Array(size * size * 4);
  const waveSpecs: [number, number, number, number][] = [
    [3, 2, 0.4, 0.25],
    [-5, 4, 1.7, 0.21],
    [2, -7, 2.9, 0.18],
    [9, 5, 4.1, 0.14],
    [-8, -11, 0.9, 0.11],
    [13, -6, 3.6, 0.09],
    [19, 14, 1.2, 0.06],
    [-23, 17, 2.4, 0.045],
  ];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * Math.PI * 2;
      const v = (y / size) * Math.PI * 2;
      let dx = 0;
      let dy = 0;
      for (let w = 0; w < waveSpecs.length; w++) {
        const [kx, ky, phase, amp] = waveSpecs[w];
        const warp = Math.sin(u * 2 - v * 3 + phase) * 0.48;
        const angle = u * kx + v * ky + phase + warp;
        const c = Math.cos(angle);
        dx += c * kx * amp * 0.12;
        dy += c * ky * amp * 0.12;
      }
      const nx = Math.max(0, Math.min(255, Math.floor((dx * 0.56 + 0.5) * 255)));
      const ny = Math.max(0, Math.min(255, Math.floor((dy * 0.56 + 0.5) * 255)));
      const idx = (y * size + x) * 4;
      data[idx] = nx;
      data[idx + 1] = ny;
      data[idx + 2] = 236;
      data[idx + 3] = 255;
    }
  }
  const waterRippleNormal = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  waterRippleNormal.wrapS = THREE.RepeatWrapping;
  waterRippleNormal.wrapT = THREE.RepeatWrapping;
  waterRippleNormal.repeat.set(9, 130);
  waterRippleNormal.anisotropy = maxAnisotropy;
  waterRippleNormal.generateMipmaps = true;
  waterRippleNormal.minFilter = THREE.LinearMipmapLinearFilter;
  waterRippleNormal.needsUpdate = true;

  // 12b. Seamless Organic Water Foam & River Streaking Texture (256x256)
  const [fmCan, fmCtx] = makeCanvas(256, 256);
  fmCtx.fillStyle = '#000000';
  fmCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 240; i++) {
    const fx = Math.random() * 256;
    const fy = Math.random() * 256;
    const rx = 3 + Math.random() * 11;
    const ry = 6 + Math.random() * 18;
    const alpha = 0.09 + Math.random() * 0.26;
    const rot = (Math.random() - 0.5) * 0.45;
    fmCtx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
    fmCtx.lineWidth = 1.2 + Math.random() * 2.0;
    wrapDraw(fmCtx, 256, fx, fy, 24, (ox, oy) => {
      fmCtx.beginPath();
      fmCtx.ellipse(ox, oy, rx, ry, rot, 0, Math.PI * 2);
      fmCtx.stroke();
    });
  }
  const waterFoam = finalizeColorTexture(fmCan, maxAnisotropy, 1, 1);

  // 12c. Fast Seamless Analytical Underwater Caustics Web Texture (256x256, <4ms)
  const [caCan, caCtx] = makeCanvas(256, 256);
  const cImg = caCtx.createImageData(256, 256);
  for (let y = 0; y < 256; y++) {
    const v = (y / 256) * Math.PI * 2;
    for (let x = 0; x < 256; x++) {
      const u = (x / 256) * Math.PI * 2;
      const wA = Math.sin(u * 3 + Math.sin(v * 2) * 1.15);
      const wB = Math.sin(v * 3 + Math.cos(u * 2) * 1.15);
      const wC = Math.sin((u + v) * 2 + Math.cos((u - v) * 2) * 0.95);
      const web = Math.abs(wA + wB) * 0.5 + Math.abs(wC) * 0.35;
      const ridge = Math.max(0, 1 - web * 1.35);
      const val = Math.min(255, Math.floor(Math.pow(ridge, 1.7) * 255));
      const idx = (y * 256 + x) * 4;
      cImg.data[idx] = val;
      cImg.data[idx + 1] = val;
      cImg.data[idx + 2] = val;
      cImg.data[idx + 3] = 255;
    }
  }
  caCtx.putImageData(cImg, 0, 0);
  const waterCaustics = finalizeColorTexture(caCan, maxAnisotropy, 1, 1);

  // 12d. High-Detail Procedural Lunar Surface (512x512 Maria + Impact Craters + Ejecta Rays + Height Normal)
  const [mnCan, mnCtx] = makeCanvas(512, 512);
  const [mhCan, mhCtx] = makeCanvas(512, 512);
  mnCtx.fillStyle = '#c8ced8';
  mnCtx.fillRect(0, 0, 512, 512);
  mhCtx.fillStyle = '#909090';
  mhCtx.fillRect(0, 0, 512, 512);

  // Dark basaltic lunar maria basins
  const mariaPatches: [number, number, number, number, number][] = [
    [155, 165, 92, 68, 0.35],
    [248, 128, 76, 54, -0.2],
    [315, 205, 84, 62, 0.45],
    [188, 285, 70, 48, -0.35],
    [355, 290, 62, 50, 0.25],
    [102, 235, 58, 42, 0.15],
  ];
  for (const [mx, my, rx, ry, rot] of mariaPatches) {
    const mg = mnCtx.createRadialGradient(mx, my, 6, mx, my, Math.max(rx, ry));
    mg.addColorStop(0, 'rgba(92, 98, 112, 0.68)');
    mg.addColorStop(0.65, 'rgba(118, 124, 138, 0.42)');
    mg.addColorStop(1, 'rgba(180, 186, 196, 0)');
    mnCtx.save();
    mnCtx.translate(mx, my);
    mnCtx.rotate(rot);
    mnCtx.scale(1, ry / rx);
    mnCtx.fillStyle = mg;
    mnCtx.beginPath();
    mnCtx.arc(0, 0, rx, 0, Math.PI * 2);
    mnCtx.fill();
    mnCtx.restore();

    mhCtx.save();
    mhCtx.translate(mx, my);
    mhCtx.rotate(rot);
    mhCtx.scale(1, ry / rx);
    mhCtx.fillStyle = 'rgba(72, 72, 72, 0.42)';
    mhCtx.beginPath();
    mhCtx.arc(0, 0, rx * 0.85, 0, Math.PI * 2);
    mhCtx.fill();
    mhCtx.restore();
  }

  // Regolith tonal speckling
  for (let i = 0; i < 3200; i++) {
    const x = (Math.sin(i * 12.9898) * 43758.5453 % 1 + 1) % 1 * 512;
    const y = (Math.sin(i * 78.233) * 43758.5453 % 1 + 1) % 1 * 512;
    const sz = 1.5 + (i % 5);
    mnCtx.fillStyle = i % 2 === 0 ? 'rgba(248, 250, 255, 0.18)' : 'rgba(64, 70, 82, 0.16)';
    mnCtx.fillRect(x, y, sz, sz);
    mhCtx.fillStyle = i % 2 === 0 ? 'rgba(210, 210, 210, 0.16)' : 'rgba(60, 60, 60, 0.16)';
    mhCtx.fillRect(x, y, sz, sz);
  }

  // Multi-scale lunar craters with raised rims, bowls, & bright ejecta rays
  for (let i = 0; i < 78; i++) {
    const s1 = (Math.sin(i * 91.7 + 1.3) * 43758.5453 % 1 + 1) % 1;
    const s2 = (Math.sin(i * 47.3 + 2.9) * 43758.5453 % 1 + 1) % 1;
    const s3 = (Math.sin(i * 151.1 + 4.1) * 43758.5453 % 1 + 1) % 1;
    const cx = 36 + s1 * 440;
    const cy = 36 + s2 * 440;
    const rad = i < 6 ? 22 + s3 * 18 : i < 24 ? 10 + s3 * 12 : 3.5 + s3 * 6.5;

    if (i < 5) {
      for (let r = 0; r < 9; r++) {
        const ang = (r / 9) * Math.PI * 2 + s3 * 2.1;
        const rLen = rad * (2.6 + (r % 3) * 1.1);
        const rayG = mnCtx.createLinearGradient(cx, cy, cx + Math.cos(ang) * rLen, cy + Math.sin(ang) * rLen);
        rayG.addColorStop(0, 'rgba(246, 248, 255, 0.36)');
        rayG.addColorStop(1, 'rgba(246, 248, 255, 0)');
        mnCtx.strokeStyle = rayG;
        mnCtx.lineWidth = 2.5 + (r % 2) * 1.5;
        mnCtx.beginPath();
        mnCtx.moveTo(cx + Math.cos(ang) * rad * 0.9, cy + Math.sin(ang) * rad * 0.9);
        mnCtx.lineTo(cx + Math.cos(ang) * rLen, cy + Math.sin(ang) * rLen);
        mnCtx.stroke();
      }
    }

    const bowl = mnCtx.createRadialGradient(cx, cy, rad * 0.15, cx, cy, rad);
    bowl.addColorStop(0, 'rgba(98, 104, 118, 0.56)');
    bowl.addColorStop(0.76, 'rgba(138, 144, 158, 0.38)');
    bowl.addColorStop(0.92, 'rgba(242, 246, 255, 0.62)');
    bowl.addColorStop(1, 'rgba(200, 206, 218, 0)');
    mnCtx.fillStyle = bowl;
    mnCtx.beginPath();
    mnCtx.arc(cx, cy, rad, 0, Math.PI * 2);
    mnCtx.fill();

    const hBowl = mhCtx.createRadialGradient(cx, cy, rad * 0.1, cx, cy, rad);
    hBowl.addColorStop(0, 'rgba(24, 24, 24, 0.82)');
    hBowl.addColorStop(0.72, 'rgba(62, 62, 62, 0.6)');
    hBowl.addColorStop(0.9, 'rgba(242, 242, 242, 0.85)');
    hBowl.addColorStop(1, 'rgba(144, 144, 144, 0)');
    mhCtx.fillStyle = hBowl;
    mhCtx.beginPath();
    mhCtx.arc(cx, cy, rad, 0, Math.PI * 2);
    mhCtx.fill();
  }
  const moonAlbedo = finalizeColorTexture(mnCan, maxAnisotropy, 1, 1);
  moonAlbedo.wrapS = THREE.ClampToEdgeWrapping;
  moonAlbedo.wrapT = THREE.ClampToEdgeWrapping;
  const moonNormal = makeNormalFromCanvas(mhCan, 3.6, 1, 1, false);

  // 13. Heraldic Shield Crest Texture (256x256)
  const [shCan, shCtx] = makeCanvas(256, 256);
  const shGrad = shCtx.createLinearGradient(0, 0, 256, 256);
  shGrad.addColorStop(0, '#1e3a8a');
  shGrad.addColorStop(1, '#0f172a');
  shCtx.fillStyle = shGrad;
  shCtx.fillRect(0, 0, 256, 256);
  shCtx.strokeStyle = '#f59e0b';
  shCtx.lineWidth = 14;
  shCtx.strokeRect(10, 10, 236, 236);
  shCtx.fillStyle = '#38bdf8';
  shCtx.beginPath();
  shCtx.moveTo(128, 42);
  shCtx.lineTo(186, 128);
  shCtx.lineTo(128, 214);
  shCtx.lineTo(70, 128);
  shCtx.closePath();
  shCtx.fill();
  shCtx.strokeStyle = '#fde047';
  shCtx.lineWidth = 6;
  shCtx.stroke();
  const shieldEmblem = finalizeColorTexture(shCan, maxAnisotropy, 1, 1);

  // 14. Gothic Heavy Iron-Strapped Fortress Oak Door + Heightfield Normal & Roughness (256x512)
  const [drCan, drCtx] = makeCanvas(256, 512);
  const [drhCan, drhCtx] = makeCanvas(256, 512);
  drCtx.fillStyle = '#2e1b0f';
  drCtx.fillRect(0, 0, 256, 512);
  drhCtx.fillStyle = '#323232';
  drhCtx.fillRect(0, 0, 256, 512);
  for (let p = 0; p < 4; p++) {
    const px0 = p * 64;
    drCtx.fillStyle = p % 2 === 0 ? '#3d2414' : '#321d10';
    drCtx.fillRect(px0 + 3, 4, 58, 504);
    drhCtx.fillStyle = '#8e8e8e';
    drhCtx.fillRect(px0 + 3, 4, 58, 504);
    for (let g = 0; g < 18; g++) {
      drCtx.strokeStyle = 'rgba(16, 8, 3, 0.35)';
      drCtx.beginPath();
      const gx = px0 + 10 + Math.random() * 44;
      const gx2 = gx + (Math.random() - 0.5) * 8;
      drCtx.moveTo(gx, 0);
      drCtx.lineTo(gx2, 512);
      drCtx.stroke();
      drhCtx.strokeStyle = '#606060';
      drhCtx.beginPath();
      drhCtx.moveTo(gx, 0);
      drhCtx.lineTo(gx2, 512);
      drhCtx.stroke();
    }
  }
  // Forged iron strap hinges + pointed studs (raised high in heightfield & glossy!)
  drCtx.fillStyle = '#181c22';
  drCtx.fillRect(0, 88, 256, 30);
  drCtx.fillRect(0, 384, 256, 30);
  drhCtx.fillStyle = '#dcdcdc';
  drhCtx.fillRect(0, 88, 256, 30);
  drhCtx.fillRect(0, 384, 256, 30);
  drCtx.fillStyle = '#475569';
  drhCtx.fillStyle = '#ffffff';
  for (const ry of [103, 399]) {
    for (const rx of [28, 92, 164, 224]) {
      drCtx.beginPath();
      drCtx.arc(rx, ry, 5, 0, Math.PI * 2);
      drCtx.fill();
      drhCtx.beginPath();
      drhCtx.arc(rx, ry, 5.5, 0, Math.PI * 2);
      drhCtx.fill();
    }
  }
  // Gothic iron ring handle & escutcheon plate
  drCtx.fillStyle = '#1f242c';
  drCtx.fillRect(190, 232, 42, 68);
  drhCtx.fillStyle = '#e5e5e5';
  drhCtx.fillRect(190, 232, 42, 68);
  drCtx.strokeStyle = '#d97706';
  drCtx.lineWidth = 5;
  drCtx.beginPath();
  drCtx.arc(211, 272, 14, 0, Math.PI * 2);
  drCtx.stroke();
  drhCtx.strokeStyle = '#ffffff';
  drhCtx.lineWidth = 5;
  drhCtx.beginPath();
  drhCtx.arc(211, 272, 14, 0, Math.PI * 2);
  drhCtx.stroke();
  const doorWood = finalizeColorTexture(drCan, maxAnisotropy, 1, 1);
  const doorNormal = makeNormalFromCanvas(drhCan, 5.4, 1, 1);
  const doorRoughness = makeRoughnessFromCanvas(drhCan, 0.24, 0.88, true, 1, 1);

  // 15. Forge & Herbalist Wooden Signboards
  const makeBannerSign = (text: string, bg: string, border: string, textCol: string) => {
    const [c, cx] = makeCanvas(512, 192);
    cx.fillStyle = bg;
    cx.fillRect(0, 0, 512, 192);
    cx.strokeStyle = border;
    cx.lineWidth = 10;
    cx.strokeRect(10, 10, 492, 172);
    cx.fillStyle = textCol;
    cx.font = 'bold 74px sans-serif';
    cx.textAlign = 'center';
    cx.textBaseline = 'middle';
    cx.fillText(text, 256, 98);
    return finalizeColorTexture(c, maxAnisotropy, 1, 1);
  };
  const forgeSign = makeBannerSign('КУЗНЯ', '#1e293b', '#f97316', '#fed7aa');
  const herbalSign = makeBannerSign('ТРАВИ', '#14331d', '#4ade80', '#dcfce7');
  const bakerySign = makeBannerSign('ПЕКАРНЯ', '#451a03', '#fbbf24', '#fef3c7');
  const alchemySign = makeBannerSign('АЛХІМІЯ', '#2e1065', '#c084fc', '#f3e8ff');
  const tavernSign = makeBannerSign('КОРЧМА', '#3f1d0b', '#f59e0b', '#fde68a');
  const townhallSign = makeBannerSign('РАТУША', '#172554', '#facc15', '#fef9c3');

  // 16. Dark-Fantasy Dungeon Cobblestone, Runic Obsidian Deepslate & Crystal Ore (512x512 crisp detail)
  const [dfCobCan, dfCobCtx] = makeCanvas(512, 512);
  dfCobCtx.fillStyle = '#1b1d1c';
  dfCobCtx.fillRect(0, 0, 512, 512);
  for (let row = 0; row < 8; row++) {
    const y = row * 64;
    const shift = (row % 2) * 32;
    for (let col = -1; col < 8; col++) {
      const x = col * 72 + shift;
      const v = 58 + ((row * 17 + col * 31) % 28);
      dfCobCtx.fillStyle = `rgb(${v}, ${v - 2}, ${v - 5})`;
      dfCobCtx.beginPath();
      dfCobCtx.roundRect(x + 3, y + 3, 66, 58, 6);
      dfCobCtx.fill();
      dfCobCtx.fillStyle = 'rgba(200, 206, 212, 0.1)';
      dfCobCtx.fillRect(x + 6, y + 5, 60, 4);
      if ((row + col) % 3 === 0) {
        dfCobCtx.fillStyle = 'rgba(54, 86, 28, 0.42)';
        dfCobCtx.beginPath();
        dfCobCtx.arc(x + 16, y + 54, 9, 0, Math.PI * 2);
        dfCobCtx.fill();
      }
    }
  }
  const minecraftCobble = finalizeColorTexture(dfCobCan, maxAnisotropy, 1, 1);
  const cobbleNormal = makeNormalFromCanvas(dfCobCan, 5.0, 1, 1);

  const [mdCan, mdCtx] = makeCanvas(512, 512);
  mdCtx.fillStyle = '#0c0d12';
  mdCtx.fillRect(0, 0, 512, 512);
  for (let row = 0; row < 8; row++) {
    const y = row * 64;
    const shift = (row % 2) * 44;
    for (let col = -1; col < 6; col++) {
      const x = col * 96 + shift;
      const v = 26 + ((row * 13 + col * 23) % 16);
      mdCtx.fillStyle = `rgb(${v}, ${v + 4}, ${v + 12})`;
      mdCtx.beginPath();
      mdCtx.roundRect(x + 3, y + 3, 90, 58, 4);
      mdCtx.fill();
      mdCtx.strokeStyle = 'rgba(130, 150, 195, 0.14)';
      mdCtx.lineWidth = 2;
      mdCtx.strokeRect(x + 6, y + 6, 84, 52);
    }
  }
  const minecraftDeepslate = finalizeColorTexture(mdCan, maxAnisotropy, 1, 1);
  const deepslateNormal = makeNormalFromCanvas(mdCan, 5.2, 1, 1);

  const [oreCan, oreCtx] = makeCanvas(256, 256);
  {
    const cell = 16;
    const px = (gx: number, gy: number, col: string) => {
      oreCtx.fillStyle = col;
      oreCtx.fillRect(gx * cell, gy * cell, cell, cell);
    };
    const stoneTones = ['#2c313b', '#363c48', '#22262e', '#323742'];
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        const seam = y % 5 === 0 || (x + y) % 9 === 0;
        px(x, y, seam ? '#151820' : stoneTones[(x * 3 + y * 7) % stoneTones.length]);
      }
    }
    const orePixels: [number, number, string][] = [
      [2, 3, '#0284c7'], [3, 3, '#38bdf8'], [4, 3, '#bae6fd'], [3, 4, '#0369a1'],
      [10, 4, '#d97706'], [11, 4, '#facc15'], [11, 3, '#fef08a'], [12, 5, '#b45309'],
      [5, 10, '#059669'], [6, 10, '#34d399'], [6, 11, '#a7f3d0'], [5, 11, '#047857'],
      [11, 11, '#9333ea'], [12, 11, '#c084fc'], [13, 11, '#f3e8ff'], [12, 12, '#7e22ce'],
    ];
    for (const [ox, oy, col] of orePixels) px(ox, oy, col);
  }
  const minecraftOre = finalizeColorTexture(oreCan, maxAnisotropy, 1, 1);
  minecraftOre.magFilter = THREE.NearestFilter;
  minecraftOre.needsUpdate = true;
  const oreNormal = makeNormalFromCanvas(oreCan, 4.8, 1, 1);

  // 17. Dark-Fantasy Weathered Medieval Plaza & Courtyard Flagstones (512x512)
  const [pzCan, pzCtx] = makeCanvas(512, 512);
  pzCtx.fillStyle = '#24211c';
  pzCtx.fillRect(0, 0, 512, 512);
  for (let row = 0; row < 10; row++) {
    const y = row * 51.2;
    const off = (row % 2) * 26;
    for (let col = -1; col < 10; col++) {
      const x = col * 58 + off;
      const base = 78 + Math.floor(Math.random() * 28);
      pzCtx.fillStyle = `rgb(${base + 4}, ${base}, ${base - 8})`;
      pzCtx.beginPath();
      pzCtx.roundRect(x + 3, y + 3, 52, 45, 7);
      pzCtx.fill();
      pzCtx.fillStyle = 'rgba(210, 200, 185, 0.1)';
      pzCtx.fillRect(x + 6, y + 5, 44, 4);
      if ((row * 3 + col * 5) % 7 === 0) {
        pzCtx.fillStyle = 'rgba(48, 74, 28, 0.34)';
        pzCtx.beginPath();
        pzCtx.arc(x + 12, y + 40, 6, 0, Math.PI * 2);
        pzCtx.fill();
      }
    }
  }
  const plazaCobble = finalizeColorTexture(pzCan, maxAnisotropy, 3, 3);
  const plazaNormal = makeNormalFromCanvas(pzCan, 4.8, 3, 3);
  const plazaRoughness = makeRoughnessFromCanvas(pzCan, 0.44, 0.94, true, 3, 3);

  // 18. Packed Trampled Mud & Gravel Dirt Trail Surface (256x256)
  const [trCan, trCtx] = makeCanvas(256, 256);
  trCtx.fillStyle = '#4d3724';
  trCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2400; i++) {
    const shade = Math.random();
    trCtx.fillStyle =
      shade < 0.4
        ? 'rgba(38, 25, 15, 0.52)'
        : shade < 0.78
          ? 'rgba(98, 72, 48, 0.40)'
          : 'rgba(118, 108, 96, 0.32)';
    trCtx.beginPath();
    trCtx.arc(Math.random() * 256, Math.random() * 256, 1.2 + Math.random() * 4.2, 0, Math.PI * 2);
    trCtx.fill();
  }
  const wornTrailDirt = finalizeColorTexture(trCan, maxAnisotropy, 1, 1);
  const trailNormal = makeNormalFromCanvas(trCan, 4.6, 1, 1);

  // 19. Four New Village NPC Faces
  // Mayor Староста Мирослав (wise gray beard, warm eyes, gold brow)
  const [myCan, myCtx] = makeCanvas(256, 256);
  myCtx.fillStyle = '#f0c095';
  myCtx.fillRect(0, 0, 256, 256);
  myCtx.fillStyle = '#cbd5e1';
  myCtx.fillRect(20, 166, 216, 90);
  myCtx.fillStyle = '#94a3b8';
  myCtx.fillRect(72, 146, 112, 24);
  for (const ex of [88, 168]) {
    myCtx.fillStyle = '#1e293b';
    myCtx.beginPath();
    myCtx.arc(ex, 104, 11, 0, Math.PI * 2);
    myCtx.fill();
    myCtx.fillStyle = '#ffffff';
    myCtx.beginPath();
    myCtx.arc(ex - 3, 100, 4, 0, Math.PI * 2);
    myCtx.fill();
  }
  myCtx.strokeStyle = '#94a3b8';
  myCtx.lineWidth = 8;
  myCtx.beginPath();
  myCtx.moveTo(64, 78);
  myCtx.lineTo(108, 84);
  myCtx.moveTo(192, 78);
  myCtx.lineTo(148, 84);
  myCtx.stroke();
  const mayorFace = finalizeColorTexture(myCan, maxAnisotropy, 1, 1);

  // Baker Пекарка Галина (rosy cheeks, cheerful smile)
  const [bkCan, bkCtx] = makeCanvas(256, 256);
  bkCtx.fillStyle = '#f8d2ae';
  bkCtx.fillRect(0, 0, 256, 256);
  bkCtx.fillStyle = 'rgba(244, 63, 94, 0.28)';
  bkCtx.beginPath();
  bkCtx.ellipse(60, 136, 20, 12, 0, 0, Math.PI * 2);
  bkCtx.ellipse(196, 136, 20, 12, 0, 0, Math.PI * 2);
  bkCtx.fill();
  for (const ex of [88, 168]) {
    bkCtx.fillStyle = '#451a03';
    bkCtx.beginPath();
    bkCtx.arc(ex, 104, 12, 0, Math.PI * 2);
    bkCtx.fill();
    bkCtx.fillStyle = '#ffffff';
    bkCtx.beginPath();
    bkCtx.arc(ex - 4, 100, 4.5, 0, Math.PI * 2);
    bkCtx.fill();
  }
  bkCtx.strokeStyle = '#9a3412';
  bkCtx.lineWidth = 6;
  bkCtx.beginPath();
  bkCtx.arc(128, 146, 30, 0.16 * Math.PI, 0.84 * Math.PI);
  bkCtx.stroke();
  const bakerFace = finalizeColorTexture(bkCan, maxAnisotropy, 1, 1);

  // Alchemist Алхімік Лев (glowing cyan-violet goggles + arcane grin)
  const [alCan, alCtx] = makeCanvas(256, 256);
  alCtx.fillStyle = '#e7bd94';
  alCtx.fillRect(0, 0, 256, 256);
  alCtx.fillStyle = '#334155';
  alCtx.fillRect(0, 82, 256, 48);
  for (const ex of [84, 172]) {
    alCtx.fillStyle = '#a855f7';
    alCtx.beginPath();
    alCtx.arc(ex, 106, 26, 0, Math.PI * 2);
    alCtx.fill();
    alCtx.strokeStyle = '#fbbf24';
    alCtx.lineWidth = 6;
    alCtx.stroke();
    alCtx.fillStyle = '#f3e8ff';
    alCtx.beginPath();
    alCtx.arc(ex - 8, 98, 7, 0, Math.PI * 2);
    alCtx.fill();
  }
  alCtx.fillStyle = '#581c87';
  alCtx.fillRect(102, 174, 52, 62);
  alCtx.strokeStyle = '#1e1b4b';
  alCtx.lineWidth = 5;
  alCtx.beginPath();
  alCtx.arc(128, 152, 24, 0.15 * Math.PI, 0.85 * Math.PI);
  alCtx.stroke();
  const alchemistFace = finalizeColorTexture(alCan, maxAnisotropy, 1, 1);

  // Guard Вартовий Северин (blocky eyes + cheek scar)
  const [gdCan, gdCtx] = makeCanvas(256, 256);
  gdCtx.fillStyle = '#ecc094';
  gdCtx.fillRect(0, 0, 256, 256);
  gdCtx.strokeStyle = '#991b1b';
  gdCtx.lineWidth = 6;
  gdCtx.beginPath();
  gdCtx.moveTo(56, 118);
  gdCtx.lineTo(86, 154);
  gdCtx.stroke();
  for (const ex of [88, 168]) {
    gdCtx.fillStyle = '#ffffff';
    gdCtx.fillRect(ex - 14, 94, 28, 20);
    gdCtx.fillStyle = '#0f172a';
    gdCtx.fillRect(ex - 7, 96, 14, 16);
  }
  gdCtx.strokeStyle = '#1c1917';
  gdCtx.lineWidth = 8;
  gdCtx.beginPath();
  gdCtx.moveTo(58, 76);
  gdCtx.lineTo(112, 89);
  gdCtx.moveTo(198, 76);
  gdCtx.lineTo(144, 89);
  gdCtx.stroke();
  gdCtx.strokeStyle = '#334155';
  gdCtx.lineWidth = 6;
  gdCtx.beginPath();
  gdCtx.moveTo(96, 164);
  gdCtx.lineTo(160, 162);
  gdCtx.stroke();
  const guardFace = finalizeColorTexture(gdCan, maxAnisotropy, 1, 1);

  // 18. Detailed Procedural Textures for All 25 Mobs (v11)
  // 18a. Mushroom Imp Cap (crimson velvet with ivory warts & radial gradients)
  const [mcCan, mcCtx] = makeCanvas(256, 256);
  const mcGrad = mcCtx.createRadialGradient(128, 128, 12, 128, 128, 150);
  mcGrad.addColorStop(0, '#ef4444');
  mcGrad.addColorStop(0.6, '#b91c1c');
  mcGrad.addColorStop(1, '#7f1d1d');
  mcCtx.fillStyle = mcGrad;
  mcCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 24; i++) {
    const x = ((i * 73) % 220) + 18;
    const y = ((i * 109) % 220) + 18;
    const r = 8 + (i % 5) * 3.5;
    mcCtx.fillStyle = 'rgba(254, 249, 195, 0.9)';
    mcCtx.beginPath();
    mcCtx.arc(x, y, r, 0, Math.PI * 2);
    mcCtx.fill();
    mcCtx.strokeStyle = 'rgba(180, 83, 9, 0.35)';
    mcCtx.lineWidth = 2;
    mcCtx.stroke();
  }
  const mushroomCap = finalizeColorTexture(mcCan, maxAnisotropy, 1, 1);

  // 18b. Dire Boar Coarse Fur Hide
  const [bhCan, bhCtx] = makeCanvas(256, 256);
  bhCtx.fillStyle = '#3f2314';
  bhCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1600; i++) {
    const x = (i * 53) % 256;
    const y = (i * 97) % 256;
    bhCtx.strokeStyle = i % 3 === 0 ? '#6b3e26' : i % 2 === 0 ? '#2b160b' : '#854d27';
    bhCtx.lineWidth = 2.2;
    bhCtx.beginPath();
    bhCtx.moveTo(x, y);
    bhCtx.lineTo(x + 4, y + 11);
    bhCtx.stroke();
  }
  const boarHide = finalizeColorTexture(bhCan, maxAnisotropy, 1, 1);

  // 18c. Giant Spider Glossy Chitin
  const [spCan, spCtx] = makeCanvas(256, 256);
  spCtx.fillStyle = '#181024';
  spCtx.fillRect(0, 0, 256, 256);
  for (let row = 0; row < 12; row++) {
    spCtx.strokeStyle = row % 2 === 0 ? '#4c1d95' : '#2e1065';
    spCtx.lineWidth = 5;
    spCtx.beginPath();
    spCtx.arc(128, row * 24, 110, 0.15, Math.PI - 0.15);
    spCtx.stroke();
  }
  for (let i = 0; i < 200; i++) {
    spCtx.fillStyle = i % 5 === 0 ? 'rgba(192, 132, 252, 0.35)' : 'rgba(255, 255, 255, 0.08)';
    spCtx.fillRect((i * 41) % 256, (i * 67) % 256, 3, 5);
  }
  const spiderChitin = finalizeColorTexture(spCan, maxAnisotropy, 1, 1);
  const chitinNormal = makeNormalFromCanvas(spCan, 4.4, 1, 1);

  // 18d. Ancient Forest Ent Bark with Moss Veins
  const [ebCan, ebCtx] = makeCanvas(256, 256);
  ebCtx.fillStyle = '#3b2513';
  ebCtx.fillRect(0, 0, 256, 256);
  for (let x = 0; x < 256; x += 12) {
    ebCtx.fillStyle = (x / 12) % 2 === 0 ? '#29180c' : '#52341c';
    ebCtx.fillRect(x, 0, 7, 256);
  }
  for (let i = 0; i < 40; i++) {
    ebCtx.strokeStyle = i % 4 === 0 ? 'rgba(74, 222, 128, 0.65)' : 'rgba(34, 197, 94, 0.45)';
    ebCtx.lineWidth = 3;
    const gx = (i * 37) % 256;
    ebCtx.beginPath();
    ebCtx.moveTo(gx, 0);
    ebCtx.bezierCurveTo(gx + 14, 80, gx - 14, 170, gx + 4, 256);
    ebCtx.stroke();
  }
  const entBark = finalizeColorTexture(ebCan, maxAnisotropy, 1, 2);

  // 18e. Bandit Raider Stitched Leather & Crimson Cloth
  const [bcCan, bcCtx] = makeCanvas(256, 256);
  bcCtx.fillStyle = '#451a1a';
  bcCtx.fillRect(0, 0, 256, 256);
  bcCtx.strokeStyle = '#78350f';
  bcCtx.lineWidth = 6;
  for (let y = 16; y < 256; y += 32) {
    bcCtx.beginPath();
    bcCtx.moveTo(0, y);
    bcCtx.lineTo(256, y);
    bcCtx.stroke();
  }
  bcCtx.strokeStyle = '#fbbf24';
  bcCtx.setLineDash([6, 6]);
  bcCtx.lineWidth = 2;
  for (let x = 32; x < 256; x += 64) {
    bcCtx.beginPath();
    bcCtx.moveTo(x, 0);
    bcCtx.lineTo(x, 256);
    bcCtx.stroke();
  }
  bcCtx.setLineDash([]);
  const banditCloth = finalizeColorTexture(bcCan, maxAnisotropy, 1, 1);

  // 18f. Desert Scorpion Segmented Amber Carapace
  const [scCan, scCtx] = makeCanvas(256, 256);
  scCtx.fillStyle = '#78350f';
  scCtx.fillRect(0, 0, 256, 256);
  for (let row = 0; row < 8; row++) {
    const y = row * 32;
    const gr = scCtx.createLinearGradient(0, y, 0, y + 32);
    gr.addColorStop(0, '#d97706');
    gr.addColorStop(0.7, '#b45309');
    gr.addColorStop(1, '#451a03');
    scCtx.fillStyle = gr;
    scCtx.fillRect(0, y + 2, 256, 28);
  }
  const scorpionCarapace = finalizeColorTexture(scCan, maxAnisotropy, 1, 1);

  // 18g. Sand Mummy Weathered Linen Wraps
  const [mwCan, mwCtx] = makeCanvas(256, 256);
  mwCtx.fillStyle = '#a89060';
  mwCtx.fillRect(0, 0, 256, 256);
  for (let y = -16; y < 280; y += 22) {
    mwCtx.save();
    mwCtx.translate(128, y);
    mwCtx.rotate(((y * 7) % 9 - 4) * 0.03);
    mwCtx.fillStyle = (y / 22) % 2 === 0 ? '#e7d8b1' : '#d4be8d';
    mwCtx.fillRect(-150, -9, 300, 17);
    mwCtx.fillStyle = 'rgba(87, 65, 36, 0.35)';
    mwCtx.fillRect(-150, 7, 300, 3);
    mwCtx.restore();
  }
  const mummyWrap = finalizeColorTexture(mwCan, maxAnisotropy, 1, 2);

  // 18h. Frost Yeti Thick Shaggy Fur
  const [yfCan, yfCtx] = makeCanvas(256, 256);
  yfCtx.fillStyle = '#cbd5e1';
  yfCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1600; i++) {
    const x = (i * 47) % 256;
    const y = (i * 89) % 256;
    yfCtx.strokeStyle = i % 3 === 0 ? '#ffffff' : i % 2 === 0 ? '#e0f2fe' : '#93c5fd';
    yfCtx.lineWidth = 2.6;
    yfCtx.beginPath();
    yfCtx.moveTo(x, y);
    yfCtx.lineTo(x + (i % 5) - 2, y + 12);
    yfCtx.stroke();
  }
  const yetiFur = finalizeColorTexture(yfCan, maxAnisotropy, 1, 1);

  // 18i. Crystal Golem Faceted Mineral Surface
  const [cgCan, cgCtx] = makeCanvas(256, 256);
  cgCtx.fillStyle = '#0e7490';
  cgCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 36; i++) {
    const x = (i * 59) % 256;
    const y = (i * 83) % 256;
    cgCtx.fillStyle = i % 3 === 0 ? '#67e8f9' : i % 2 === 0 ? '#22d3ee' : '#a855f7';
    cgCtx.beginPath();
    cgCtx.moveTo(x, y - 26);
    cgCtx.lineTo(x + 22, y + 10);
    cgCtx.lineTo(x - 18, y + 20);
    cgCtx.closePath();
    cgCtx.fill();
    cgCtx.strokeStyle = 'rgba(255,255,255,0.45)';
    cgCtx.lineWidth = 1.5;
    cgCtx.stroke();
  }
  const crystalSurface = finalizeColorTexture(cgCan, maxAnisotropy, 1, 1);
  const crystalNormal = makeNormalFromCanvas(cgCan, 4.6, 1, 1);

  // 18j. Ice Wraith Swirling Frost Runes
  const [isCan, isCtx] = makeCanvas(256, 256);
  const isGrad = isCtx.createLinearGradient(0, 0, 0, 256);
  isGrad.addColorStop(0, '#e0f2fe');
  isGrad.addColorStop(0.5, '#38bdf8');
  isGrad.addColorStop(1, '#1d4ed8');
  isCtx.fillStyle = isGrad;
  isCtx.fillRect(0, 0, 256, 256);
  isCtx.strokeStyle = 'rgba(255,255,255,0.5)';
  isCtx.lineWidth = 3;
  for (let i = 0; i < 14; i++) {
    isCtx.beginPath();
    isCtx.arc(128, 30 + i * 16, 40 + (i % 4) * 20, 0, Math.PI * 1.4);
    isCtx.stroke();
  }
  const iceSpirit = finalizeColorTexture(isCan, maxAnisotropy, 1, 1);

  // 18k. Magma Crust Cracked Volcanic Basalt + Molten Glow
  const [mgCan, mgCtx] = makeCanvas(256, 256);
  mgCtx.fillStyle = '#1c100d';
  mgCtx.fillRect(0, 0, 256, 256);
  mgCtx.strokeStyle = '#f97316';
  mgCtx.lineWidth = 5;
  for (let i = 0; i < 16; i++) {
    const sx = (i * 43) % 256;
    const sy = (i * 71) % 256;
    mgCtx.beginPath();
    mgCtx.moveTo(sx, sy);
    mgCtx.lineTo(sx + 48, sy + 26);
    mgCtx.lineTo(sx + 18, sy + 72);
    mgCtx.stroke();
  }
  mgCtx.strokeStyle = '#fde047';
  mgCtx.lineWidth = 2;
  for (let i = 0; i < 16; i++) {
    const sx = (i * 43) % 256;
    const sy = (i * 71) % 256;
    mgCtx.beginPath();
    mgCtx.moveTo(sx, sy);
    mgCtx.lineTo(sx + 48, sy + 26);
    mgCtx.stroke();
  }
  const magmaCrust = finalizeColorTexture(mgCan, maxAnisotropy, 1, 1);
  const magmaNormal = makeNormalFromCanvas(mgCan, 4.8, 1, 1);

  // 18l. Cursed Knight Obsidian Runic Plate
  const [ckCan, ckCtx] = makeCanvas(256, 256);
  ckCtx.fillStyle = '#181826';
  ckCtx.fillRect(0, 0, 256, 256);
  ckCtx.strokeStyle = '#475569';
  ckCtx.lineWidth = 4;
  for (let y = 32; y < 256; y += 64) {
    ckCtx.strokeRect(8, y - 24, 240, 48);
  }
  ckCtx.strokeStyle = '#c084fc';
  ckCtx.lineWidth = 2.5;
  for (let i = 0; i < 8; i++) {
    const cx = 32 + (i % 4) * 64;
    const cy = 64 + Math.floor(i / 4) * 128;
    ckCtx.beginPath();
    ckCtx.moveTo(cx, cy - 16);
    ckCtx.lineTo(cx + 12, cy);
    ckCtx.lineTo(cx, cy + 16);
    ckCtx.lineTo(cx - 12, cy);
    ckCtx.closePath();
    ckCtx.stroke();
  }
  const cursedArmor = finalizeColorTexture(ckCan, maxAnisotropy, 1, 1);

  // 21. Dark-Fantasy Dappled Warhorse Coat Texture (256x256)
  const [hcCan, hcCtx] = makeCanvas(256, 256);
  const hGrad = hcCtx.createLinearGradient(0, 0, 0, 256);
  hGrad.addColorStop(0, '#362116');
  hGrad.addColorStop(0.55, '#27170f');
  hGrad.addColorStop(1, '#190e09');
  hcCtx.fillStyle = hGrad;
  hcCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 650; i++) {
    hcCtx.fillStyle = i % 3 === 0 ? 'rgba(92, 56, 36, 0.24)' : 'rgba(18, 10, 6, 0.28)';
    hcCtx.beginPath();
    hcCtx.ellipse(Math.random() * 256, Math.random() * 256, 4 + Math.random() * 8, 2 + Math.random() * 5, 0.3, 0, Math.PI * 2);
    hcCtx.fill();
  }
  const horseCoat = finalizeColorTexture(hcCan, maxAnisotropy, 1, 1);

  return {
    grassTile,
    grassNormal,
    grassRoughness,
    mossFloorTile,
    mossNormal,
    sandBankTile,
    sandNormal,
    cliffRockTile,
    stoneNormal,
    woodPlank,
    woodNormal,
    woodRoughness,
    cabinLog,
    logNormal,
    logRoughness,
    treeBark,
    barkNormal,
    leafCluster,
    blossomLeafCluster,
    autumnLeafCluster,
    pineNeedle,
    fernCluster,
    flowerCluster,
    flowerTextures,
    reedCluster,
    roofShingle,
    roofNormal,
    roofRoughness,
    terracottaRoof,
    terracottaNormal,
    nordicSlate,
    slateNormal,
    plasterTimber,
    plasterNormal,
    plasterRoughness,
    shopSign,
    caveRock,
    caveNormal,
    caveRoughness,
    stoneBlock,
    stoneBlockNormal,
    stoneBlockRoughness,
    hoodieFabric,
    denimFabric,
    fabricNormal,
    robloxFace,
    slimeGel,
    goblinSkin,
    goblinFace,
    golemStone,
    golemNormal,
    bossArmor,
    armorNormal,
    metalRoughness,
    wolfFur,
    furNormal,
    skeletonBone,
    sheepWool,
    villagerFace,
    merchantFace,
    blacksmithFace,
    herbalistFace,
    explorerFace,
    deerCoat,
    horseCoat,
    contactShadow,
    waterRippleNormal,
    waterFoam,
    waterCaustics,
    moonAlbedo,
    moonNormal,
    shieldEmblem,
    doorWood,
    doorNormal,
    doorRoughness,
    forgeSign,
    herbalSign,
    bakerySign,
    alchemySign,
    tavernSign,
    townhallSign,
    minecraftCobble,
    cobbleNormal,
    minecraftDeepslate,
    deepslateNormal,
    minecraftOre,
    oreNormal,
    plazaCobble,
    plazaNormal,
    plazaRoughness,
    wornTrailDirt,
    trailNormal,
    mayorFace,
    bakerFace,
    alchemistFace,
    guardFace,
    mushroomCap,
    boarHide,
    spiderChitin,
    chitinNormal,
    entBark,
    banditCloth,
    scorpionCarapace,
    mummyWrap,
    yetiFur,
    crystalSurface,
    crystalNormal,
    iceSpirit,
    magmaCrust,
    magmaNormal,
    cursedArmor,
    dispose: () => {
      grassTile.dispose();
      grassNormal.dispose();
      grassRoughness.dispose();
      mossFloorTile.dispose();
      mossNormal.dispose();
      sandBankTile.dispose();
      sandNormal.dispose();
      cliffRockTile.dispose();
      stoneNormal.dispose();
      woodPlank.dispose();
      woodNormal.dispose();
      woodRoughness.dispose();
      cabinLog.dispose();
      logNormal.dispose();
      logRoughness.dispose();
      treeBark.dispose();
      barkNormal.dispose();
      leafCluster.dispose();
      blossomLeafCluster.dispose();
      autumnLeafCluster.dispose();
      pineNeedle.dispose();
      fernCluster.dispose();
      flowerTextures.forEach((t) => t.dispose());
      reedCluster.dispose();
      roofShingle.dispose();
      roofNormal.dispose();
      roofRoughness.dispose();
      terracottaRoof.dispose();
      terracottaNormal.dispose();
      nordicSlate.dispose();
      slateNormal.dispose();
      plasterTimber.dispose();
      plasterNormal.dispose();
      plasterRoughness.dispose();
      shopSign.dispose();
      caveRock.dispose();
      caveNormal.dispose();
      caveRoughness.dispose();
      stoneBlock.dispose();
      stoneBlockNormal.dispose();
      stoneBlockRoughness.dispose();
      hoodieFabric.dispose();
      denimFabric.dispose();
      fabricNormal.dispose();
      robloxFace.dispose();
      slimeGel.dispose();
      goblinSkin.dispose();
      goblinFace.dispose();
      golemStone.dispose();
      golemNormal.dispose();
      bossArmor.dispose();
      armorNormal.dispose();
      metalRoughness.dispose();
      wolfFur.dispose();
      furNormal.dispose();
      skeletonBone.dispose();
      sheepWool.dispose();
      villagerFace.dispose();
      merchantFace.dispose();
      blacksmithFace.dispose();
      herbalistFace.dispose();
      explorerFace.dispose();
      deerCoat.dispose();
      horseCoat.dispose();
      contactShadow.dispose();
      waterRippleNormal.dispose();
      waterFoam.dispose();
      waterCaustics.dispose();
      moonAlbedo.dispose();
      moonNormal.dispose();
      shieldEmblem.dispose();
      doorWood.dispose();
      doorNormal.dispose();
      doorRoughness.dispose();
      forgeSign.dispose();
      herbalSign.dispose();
      bakerySign.dispose();
      alchemySign.dispose();
      tavernSign.dispose();
      townhallSign.dispose();
      minecraftCobble.dispose();
      cobbleNormal.dispose();
      minecraftDeepslate.dispose();
      deepslateNormal.dispose();
      minecraftOre.dispose();
      oreNormal.dispose();
      plazaCobble.dispose();
      plazaNormal.dispose();
      plazaRoughness.dispose();
      wornTrailDirt.dispose();
      trailNormal.dispose();
      mayorFace.dispose();
      bakerFace.dispose();
      alchemistFace.dispose();
      guardFace.dispose();
      mushroomCap.dispose();
      boarHide.dispose();
      spiderChitin.dispose();
      chitinNormal.dispose();
      entBark.dispose();
      banditCloth.dispose();
      scorpionCarapace.dispose();
      mummyWrap.dispose();
      yetiFur.dispose();
      crystalSurface.dispose();
      crystalNormal.dispose();
      iceSpirit.dispose();
      magmaCrust.dispose();
      magmaNormal.dispose();
      cursedArmor.dispose();
    },
  };
}
