// ============================================================================
// BLOCK ROLL — AAA CINEMATIC 60 FPS MAGIC & EXPLOSION VFX ENGINE
// Volumetric Sun-Bomb Fireballs + Smoke Plumes · 3-Layer High-Voltage Tesla
// Plasma Rail Lightning · Spectral Double-Helix Rainbow Prism Beams · Engraved
// Golden Scepter Runes · Faceted Jewel/Stone/Ice/Chain/Leaf Shards · Full-Screen
// Unclipped Flying Objective Comets with Arrival Impact Bursts!
// ============================================================================

window.createKralVFX = function createKralVFX(fxCanvas, stageWrap, projectWorldPoint, globalFxCanvas, worldSceneEl) {
  const ctx = fxCanvas.getContext('2d');
  const gCtx = globalFxCanvas ? globalFxCanvas.getContext('2d') : null;

  let bolts = [];        // Multi-layer high-voltage Tesla lightning arcs + plasma rail beams
  let globalBolts = [];  // Full-viewport unclipped Scepter & Fox Staff forked lightning bolts!
  let comets = [];       // Stage-local curved energy ribbons (rainbow prism, portal, seeker)
  let globalComets = []; // Full-viewport unclipped flying comets (objective orbs, scepter, boss, fireworks!)
  let globalSparks = []; // Full-viewport arrival burst sparks right over top HUD objective slots!
  let globalRings = [];  // Full-viewport arrival burst rings right over top HUD objective slots!
  let pillars = [];      // Descending celestial golden sunbeams
  let runes = [];        // Rotating engraved golden/arcane/prism magic circles
  let smokePuffs = [];   // Stylized Pixar billowing smoke/dust/frost clouds (drawn beneath additive glow)
  let fireballs = [];    // Multi-layer volumetric incandescent blast spheres
  let rings = [];        // Expanding shockwaves & anamorphic lens-flare star bursts
  let flashes = [];      // Crisp localized additive impact blooms
  let shards = [];       // Tumbling faceted polygon debris (crystal, rock, ice, chain-link, leaf, coin)
  let sparks = [];       // Velocity-streaking incandescent sparks & 4-point stars
  let speedLines = [];   // Radial kinetic impact action lines
  let floatTexts = [];   // 3D-projected comic floating combo callouts
  let lastTs = 0;
  let activeFxTheme = 'classic';

  function setFxTheme(themeKey) {
    activeFxTheme = themeKey || 'classic';
  }

  function spawnThemeBurst(worldX, worldZ, big = false) {
    if (activeFxTheme === 'classic') return;
    const now = performance.now();
    const p = projectWorldPoint(worldX, 0.52, worldZ);
    if (!p) return;

    if (activeFxTheme === 'goldrain') {
      rings.push({
        x: p.x, y: p.y, r0: 8, r1: big ? 112 : 66,
        color: 'rgba(250, 204, 21, 0.96)', core: '#FFFBEB',
        star: true, start: now, duration: big ? 430 : 310
      });
      emitShards(p.x, p.y, big ? 13 : 6, 'coin', '#FACC15', '#FFFBEB', '#854D0E', 95, big ? 315 : 225);
      emitSparks(p.x, p.y, big ? 20 : 10, ['#FFFFFF', '#FEF08A', '#FACC15', '#F59E0B'], 85, big ? 300 : 210, 'star', 145);
      if (big) emitSpeedLines(p.x, p.y, 12, 16, 98, 'rgba(254, 240, 138, 0.90)', 250);
    } else if (activeFxTheme === 'aurora') {
      rings.push({
        x: p.x, y: p.y, r0: 8, r1: big ? 118 : 70,
        color: 'rgba(45, 212, 191, 0.95)', core: '#ECFEFF',
        star: true, start: now, duration: big ? 440 : 320
      });
      if (big) {
        rings.push({
          x: p.x, y: p.y, r0: 6, r1: 88,
          color: 'rgba(192, 132, 252, 0.92)', core: '#FFFFFF',
          star: false, start: now + 55, duration: 360
        });
      }
      emitShards(p.x, p.y, big ? 12 : 6, 'ice', '#38BDF8', '#ECFEFF', '#4C1D95', 90, big ? 295 : 215);
      emitSparks(p.x, p.y, big ? 22 : 11, ['#FFFFFF', '#5EEAD4', '#38BDF8', '#C084FC', '#4ADE80'], 85, big ? 310 : 220, 'star', 120);
    } else if (activeFxTheme === 'supernova') {
      runes.push({
        x: p.x, y: p.y, r0: 12, r1: big ? 96 : 56,
        color: '#E879F9', core: '#FEF08A',
        points: big ? 10 : 6, dir: 1, start: now, duration: big ? 500 : 350
      });
      rings.push({
        x: p.x, y: p.y, r0: 10, r1: big ? 126 : 74,
        color: 'rgba(217, 70, 239, 0.96)', core: '#FFFBEB',
        star: true, start: now, duration: big ? 450 : 330
      });
      emitShards(p.x, p.y, big ? 11 : 5, 'crystal', '#E879F9', '#FEF08A', '#4C1D95', 95, big ? 320 : 230);
      emitSparks(p.x, p.y, big ? 24 : 12, ['#FFFFFF', '#FDE047', '#E879F9', '#67E8F9'], 95, big ? 330 : 235, 'star', 135);
      if (big) emitSpeedLines(p.x, p.y, 16, 18, 114, 'rgba(245, 208, 254, 0.92)', 270);
    }
  }

  // Cached layout & offscreen radial stamps — zero per-frame layout reflows & minimal gradient GC!
  let layoutDirty = true;
  let cachedLocal = { cw: 320, ch: 280, dpr: 1 };
  let cachedGlobal = { gw: 390, gh: 844, dpr: 1 };
  let cachedStageOff = { ox: 0, oy: 0 };
  let globalWasDirty = false;
  let localWasDirty = false;

  const orbStampCache = new Map();
  const smokeStampCache = new Map();

  function getOrbStamp(outerCss) {
    const key = outerCss || 'rgba(250, 204, 21, 0.94)';
    let st = orbStampCache.get(key);
    if (st) return st;
    st = document.createElement('canvas');
    st.width = 48;
    st.height = 48;
    const sctx = st.getContext('2d');
    const g = sctx.createRadialGradient(24, 24, 1, 24, 24, 24);
    g.addColorStop(0, '#FFFFFF');
    g.addColorStop(0.42, key);
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    sctx.fillStyle = g;
    sctx.fillRect(0, 0, 48, 48);
    if (orbStampCache.size > 36) orbStampCache.clear();
    orbStampCache.set(key, st);
    return st;
  }

  function getSmokeStamp(colorRgb) {
    const key = colorRgb || '42, 22, 14';
    let st = smokeStampCache.get(key);
    if (st) return st;
    st = document.createElement('canvas');
    st.width = 48;
    st.height = 48;
    const sctx = st.getContext('2d');
    const g = sctx.createRadialGradient(24, 24, 3, 24, 24, 24);
    g.addColorStop(0, `rgba(${key}, 1)`);
    g.addColorStop(0.62, `rgba(${key}, 0.52)`);
    g.addColorStop(1, `rgba(${key}, 0)`);
    sctx.fillStyle = g;
    sctx.fillRect(0, 0, 48, 48);
    if (smokeStampCache.size > 16) smokeStampCache.clear();
    smokeStampCache.set(key, st);
    return st;
  }

  function invalidateLayout() {
    layoutDirty = true;
  }

  function syncLayout() {
    const cw = stageWrap.clientWidth || 320;
    const ch = stageWrap.clientHeight || 280;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.max(1, Math.round(cw * dpr));
    const h = Math.max(1, Math.round(ch * dpr));
    if (fxCanvas.width !== w || fxCanvas.height !== h) {
      fxCanvas.width = w;
      fxCanvas.height = h;
    }
    cachedLocal.cw = cw;
    cachedLocal.ch = ch;
    cachedLocal.dpr = dpr;

    if (globalFxCanvas && worldSceneEl) {
      const gw = worldSceneEl.clientWidth || window.innerWidth || 390;
      const gh = worldSceneEl.clientHeight || window.innerHeight || 844;
      const gwPx = Math.max(1, Math.round(gw * dpr));
      const ghPx = Math.max(1, Math.round(gh * dpr));
      if (globalFxCanvas.width !== gwPx || globalFxCanvas.height !== ghPx) {
        globalFxCanvas.width = gwPx;
        globalFxCanvas.height = ghPx;
      }
      cachedGlobal.gw = gw;
      cachedGlobal.gh = gh;
      cachedGlobal.dpr = dpr;
      const sr = stageWrap.getBoundingClientRect();
      const wr = worldSceneEl.getBoundingClientRect();
      cachedStageOff.ox = sr.left - wr.left;
      cachedStageOff.oy = sr.top - wr.top;
    }
    if (stageWrap.clientWidth > 0 && stageWrap.clientHeight > 0) {
      layoutDirty = false;
    }
  }

  window.addEventListener('resize', invalidateLayout, { passive: true });

  function resize() {
    if (layoutDirty) syncLayout();
    return cachedLocal;
  }

  function resizeGlobal() {
    if (!globalFxCanvas || !worldSceneEl) return null;
    if (layoutDirty) syncLayout();
    return cachedGlobal;
  }

  function stageToGlobal(sx, sy) {
    if (!worldSceneEl) return { x: sx, y: sy };
    if (layoutDirty) syncLayout();
    return { x: sx + cachedStageOff.ox, y: sy + cachedStageOff.oy };
  }

  function elCenterInGlobal(el, fallbackFracX = 0.5, fallbackY = 36) {
    if (!worldSceneEl) return { x: 180, y: fallbackY };
    const wr = worldSceneEl.getBoundingClientRect();
    if (el) {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        return { x: r.left + r.width * 0.5 - wr.left, y: r.top + r.height * 0.5 - wr.top };
      }
    }
    return { x: wr.width * fallbackFracX, y: fallbackY };
  }

  function rgbArrToCss(rgb, a = 1) {
    if (!rgb || rgb.length < 3) return `rgba(250, 204, 21, ${a})`;
    const r = Math.round(Math.min(1, Math.max(0, rgb[0])) * 255);
    const g = Math.round(Math.min(1, Math.max(0, rgb[1])) * 255);
    const b = Math.round(Math.min(1, Math.max(0, rgb[2])) * 255);
    return `rgba(${r}, ${g}, ${b}, ${a})`;
  }

  function rgbArrBrightCss(rgb, boost = 0.55, a = 1) {
    if (!rgb || rgb.length < 3) return `rgba(255, 248, 210, ${a})`;
    const r = Math.round(Math.min(1, rgb[0] + (1 - rgb[0]) * boost) * 255);
    const g = Math.round(Math.min(1, rgb[1] + (1 - rgb[1]) * boost) * 255);
    const b = Math.round(Math.min(1, rgb[2] + (1 - rgb[2]) * boost) * 255);
    return `rgba(${r}, ${g}, ${b}, ${a})`;
  }

  // Fractal midpoint-displaced jagged lightning polyline
  function buildLightningPath(x1, y1, x2, y2, jag, steps = 18) {
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len;
    const pts = [{ x: x1, y: y1 }];
    let prevOff = 0;
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const env = Math.sin(t * Math.PI);
      const raw = (Math.random() - 0.5) * 2 * jag * env;
      const offset = prevOff * 0.28 + raw * 0.72;
      prevOff = offset;
      pts.push({
        x: x1 + dx * t + nx * offset,
        y: y1 + dy * t + ny * offset
      });
    }
    pts.push({ x: x2, y: y2 });
    return pts;
  }

  // Recursive Tesla forks with sub-twigs!
  function buildForks(mainPts, count, forkLen) {
    const forks = [];
    for (let i = 0; i < count; i++) {
      const idx = 2 + Math.floor(Math.random() * Math.max(1, mainPts.length - 4));
      const p = mainPts[idx];
      const next = mainPts[Math.min(mainPts.length - 1, idx + 1)];
      const baseAng = Math.atan2(next.y - p.y, next.x - p.x);
      const side = (i % 2 === 0 ? 1 : -1) * (Math.random() > 0.2 ? 1 : -1);
      const ang = baseAng + side * (0.42 + Math.random() * 0.58);
      const fl = forkLen * (0.55 + Math.random() * 0.72);
      const branch = buildLightningPath(p.x, p.y, p.x + Math.cos(ang) * fl, p.y + Math.sin(ang) * fl, fl * 0.26, 7);
      forks.push({ pts: branch, weight: 1.0 });

      // Sub-branch off midpoint for authentic forked Tesla lightning!
      if (branch.length >= 5 && Math.random() < 0.72) {
        const bp = branch[3];
        const subAng = ang + (Math.random() > 0.5 ? 1 : -1) * (0.45 + Math.random() * 0.45);
        const sLen = fl * 0.52;
        forks.push({
          pts: buildLightningPath(bp.x, bp.y, bp.x + Math.cos(subAng) * sLen, bp.y + Math.sin(subAng) * sLen, sLen * 0.24, 5),
          weight: 0.62
        });
      }
    }
    return forks;
  }

  function drawStar4(targetCtx, x, y, rOuter, rInner, rot, fillStyle, alpha) {
    targetCtx.save();
    targetCtx.translate(x, y);
    targetCtx.rotate(rot);
    targetCtx.globalAlpha = alpha;
    targetCtx.fillStyle = fillStyle;
    targetCtx.beginPath();
    for (let i = 0; i < 8; i++) {
      const r = i % 2 === 0 ? rOuter : rInner;
      const a = (i * Math.PI) / 4;
      if (i === 0) targetCtx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else targetCtx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    targetCtx.closePath();
    targetCtx.fill();
    targetCtx.restore();
  }

  function drawAnamorphicFlare(targetCtx, x, y, rx, ry, rot, colorCore, colorOuter, alpha) {
    targetCtx.save();
    targetCtx.translate(x, y);
    targetCtx.rotate(rot);
    targetCtx.globalAlpha = alpha;
    // Horizontal sharp anamorphic streak
    const gh = targetCtx.createLinearGradient(-rx, 0, rx, 0);
    gh.addColorStop(0, 'rgba(255,255,255,0)');
    gh.addColorStop(0.35, colorOuter);
    gh.addColorStop(0.5, colorCore);
    gh.addColorStop(0.65, colorOuter);
    gh.addColorStop(1, 'rgba(255,255,255,0)');
    targetCtx.fillStyle = gh;
    targetCtx.beginPath();
    targetCtx.ellipse(0, 0, rx, Math.max(2, ry * 0.14), 0, 0, Math.PI * 2);
    targetCtx.fill();

    // Vertical sharp cross streak
    const gv = targetCtx.createLinearGradient(0, -ry, 0, ry);
    gv.addColorStop(0, 'rgba(255,255,255,0)');
    gv.addColorStop(0.38, colorOuter);
    gv.addColorStop(0.5, colorCore);
    gv.addColorStop(0.62, colorOuter);
    gv.addColorStop(1, 'rgba(255,255,255,0)');
    targetCtx.fillStyle = gv;
    targetCtx.beginPath();
    targetCtx.ellipse(0, 0, Math.max(2, rx * 0.12), ry, 0, 0, Math.PI * 2);
    targetCtx.fill();
    targetCtx.restore();
  }

  function emitSparks(x, y, count, palette, speedMin = 70, speedMax = 240, shape = 'streak', gravity = null) {
    const now = performance.now();
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = speedMin + Math.random() * (speedMax - speedMin);
      sparks.push({
        x: x + (Math.random() - 0.5) * 10,
        y: y + (Math.random() - 0.5) * 10,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - (shape === 'star' ? 48 : 22),
        size: shape === 'star' ? (4.2 + Math.random() * 6.0) : (2.0 + Math.random() * 2.8),
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 8.5,
        color: palette[i % palette.length],
        shape,
        gravity: gravity !== null ? gravity : (shape === 'star' ? 145 : 300),
        start: now,
        duration: 280 + Math.random() * 320
      });
    }
    if (sparks.length > 140) sparks.splice(0, sparks.length - 140);
  }

  function emitShards(x, y, count, kind, fillCol, hiCol, strokeCol, speedMin = 85, speedMax = 270) {
    const now = performance.now();
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.55;
      const spd = speedMin + Math.random() * (speedMax - speedMin);
      shards.push({
        x: x + (Math.random() - 0.5) * 12,
        y: y + (Math.random() - 0.5) * 12,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - (65 + Math.random() * 85),
        size: (kind === 'rock' || kind === 'ice') ? (6.5 + Math.random() * 6.5) : (5.0 + Math.random() * 5.2),
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 14,
        flip: Math.random() * Math.PI * 2,
        vflip: 6 + Math.random() * 10,
        kind,
        fillCol,
        hiCol,
        strokeCol,
        gravity: kind === 'leaf' ? 130 : 480,
        drag: kind === 'leaf' ? 0.14 : 0.42,
        start: now,
        duration: (kind === 'leaf' ? 680 : 460) + Math.random() * 240
      });
    }
    if (shards.length > 90) shards.splice(0, shards.length - 90);
  }

  function emitSmoke(x, y, count, colorRgb, rMin = 12, rMax = 30, spread = 42, duration = 560) {
    const now = performance.now();
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.6;
      const spd = spread * (0.45 + Math.random() * 0.95);
      smokePuffs.push({
        x: x + Math.cos(ang) * 8,
        y: y + Math.sin(ang) * 8,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 24,
        r0: rMin + Math.random() * (rMax - rMin) * 0.45,
        r1: rMax * (1.2 + Math.random() * 0.6),
        colorRgb,
        start: now + Math.random() * 40,
        duration: duration + Math.random() * 220
      });
    }
    if (smokePuffs.length > 34) smokePuffs.splice(0, smokePuffs.length - 34);
  }

  function emitSpeedLines(x, y, count, r0, r1, color, duration = 260) {
    const now = performance.now();
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      speedLines.push({
        x, y, ang,
        r0: r0 * (0.8 + Math.random() * 0.4),
        r1: r1 * (0.82 + Math.random() * 0.42),
        width: 1.6 + Math.random() * 2.2,
        color,
        start: now,
        duration: duration + Math.random() * 90
      });
    }
  }

  function emitGlobalArrivalBurst(gx, gy, colorCss) {
    const now = performance.now();
    globalRings.push({
      x: gx, y: gy, r0: 4, r1: 30,
      color: colorCss || 'rgba(255, 224, 102, 0.95)',
      core: '#FFFFFF',
      start: now, duration: 290
    });
    const pal = ['#FFFFFF', '#FFF4B8', colorCss || '#FACC15'];
    for (let i = 0; i < 9; i++) {
      const ang = (Math.PI * 2 * i) / 9 + (Math.random() - 0.5) * 0.4;
      const spd = 45 + Math.random() * 95;
      globalSparks.push({
        x: gx, y: gy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        size: 3.4 + Math.random() * 3.8,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 9,
        color: pal[i % pal.length],
        start: now,
        duration: 260 + Math.random() * 180
      });
    }
  }

  // ---- 1) AAA 3-LAYER HIGH-VOLTAGE TESLA LIGHTNING RAIL BOLT ----
  function spawnLightningBolt(worldX, worldZ, axis, boardHalfSpan) {
    const now = performance.now();
    const pStart = axis === 'h'
      ? projectWorldPoint(-boardHalfSpan * 0.98, 0.56, worldZ)
      : projectWorldPoint(worldX, 0.56, -boardHalfSpan * 0.98);
    const pEnd = axis === 'h'
      ? projectWorldPoint(boardHalfSpan * 0.98, 0.56, worldZ)
      : projectWorldPoint(worldX, 0.56, boardHalfSpan * 0.98);
    const pOrigin = projectWorldPoint(worldX, 0.58, worldZ);
    if (!pStart || !pEnd || !pOrigin) return;

    const spanPx = Math.hypot(pEnd.x - pStart.x, pEnd.y - pStart.y);
    const mainJag = Math.max(14, spanPx * 0.072);
    const mainPts = buildLightningPath(pStart.x, pStart.y, pEnd.x, pEnd.y, mainJag, 20);
    const subPts = buildLightningPath(pStart.x, pStart.y, pEnd.x, pEnd.y, mainJag * 1.35, 16);
    const violetPts = buildLightningPath(pStart.x, pStart.y, pEnd.x, pEnd.y, mainJag * 1.65, 12);
    const forks = buildForks(mainPts, 7, Math.max(26, spanPx * 0.16));

    bolts.push({
      pStart, pEnd, pOrigin,
      mainJag, spanPx,
      mainPts, subPts, violetPts, forks,
      railBeam: true,
      lastJitter: now,
      start: now,
      duration: 520,
      outerColor: 'rgba(14, 165, 233, 0.62)',
      midColor: 'rgba(94, 255, 248, 0.98)',
      violetColor: 'rgba(192, 132, 252, 0.72)',
      coreColor: '#FFFFFF'
    });

    // Blazing electric origin nova + localized cyan flash + anamorphic flare!
    flashes.push({
      x: pOrigin.x, y: pOrigin.y,
      r: Math.max(85, spanPx * 0.42),
      colorInner: 'rgba(240, 255, 255, 0.92)',
      colorMid: 'rgba(45, 212, 191, 0.46)',
      flareAng: Math.atan2(pEnd.y - pStart.y, pEnd.x - pStart.x),
      start: now, duration: 240
    });

    rings.push({
      x: pOrigin.x, y: pOrigin.y,
      r0: 8, r1: 82,
      color: '#22D3EE', core: '#FFFFFF',
      star: true, start: now, duration: 380
    });
    emitSpeedLines(pOrigin.x, pOrigin.y, 12, 14, 72, 'rgba(165, 243, 252, 0.85)', 220);

    const elecColors = ['#FFFFFF', '#ECFEFF', '#5EEAD4', '#38BDF8', '#C084FC'];
    emitSparks(pOrigin.x, pOrigin.y, 22, elecColors, 110, 340, 'streak', 180);
    emitShards(pOrigin.x, pOrigin.y, 6, 'crystal', '#67E8F9', '#FFFFFF', '#0E7490', 95, 260);

    // Per-cell ground-strike electric corona & plasma bursts along entire lane!
    for (let k = 0; k < 4; k++) {
      const t = (k + 0.5) / 4;
      const sx = pStart.x + (pEnd.x - pStart.x) * t;
      const sy = pStart.y + (pEnd.y - pStart.y) * t;
      emitSparks(sx, sy, 9, elecColors, 65, 220, 'streak', 190);
      rings.push({
        x: sx, y: sy, r0: 4, r1: 38,
        color: '#38BDF8', core: '#ECFEFF',
        star: true, start: now + k * 24, duration: 270
      });
    }
  }

  // ---- 2) AAA VOLUMETRIC SUN BOMB & MEGA BLAST ----
  function spawnBombBlastFX(worldX, worldZ, big = false) {
    const now = performance.now();
    const p = projectWorldPoint(worldX, 0.44, worldZ);
    if (!p) return;

    // 1) Billowing stylized Pixar warm-charcoal smoke puffs behind the explosion
    emitSmoke(p.x, p.y, big ? 11 : 7, '42, 22, 14', big ? 20 : 14, big ? 58 : 42, big ? 105 : 74, big ? 680 : 540);

    // 2) Multi-layer volumetric fireball sphere
    fireballs.push({
      x: p.x, y: p.y,
      r0: big ? 18 : 12,
      r1: big ? 124 : 84,
      start: now,
      duration: big ? 440 : 350
    });

    // 3) Blazing solar white-gold flash + anamorphic flare
    flashes.push({
      x: p.x, y: p.y,
      r: big ? 180 : 125,
      colorInner: 'rgba(255, 254, 232, 0.96)',
      colorMid: 'rgba(251, 146, 60, 0.56)',
      flareAng: 0,
      start: now, duration: big ? 260 : 190
    });

    // 4) Dual concentric heat & compression shockwaves
    rings.push({
      x: p.x, y: p.y,
      r0: 12, r1: big ? 156 : 108,
      color: '#F97316', core: '#FEF08A',
      star: true, start: now, duration: big ? 460 : 380
    });
    rings.push({
      x: p.x, y: p.y,
      r0: 8, r1: big ? 118 : 82,
      color: '#EF4444', core: '#FFFFFF',
      star: false, start: now + 65, duration: big ? 400 : 330
    });

    // 5) Kinetic radial blast lines + ember streaks + obsidian/ruby shrapnel shards + stars!
    emitSpeedLines(p.x, p.y, big ? 18 : 12, 18, big ? 132 : 92, 'rgba(254, 240, 138, 0.92)', 250);
    const firePal = ['#FFFFFF', '#FEF08A', '#FBBF24', '#F97316', '#EF4444'];
    emitSparks(p.x, p.y, big ? 36 : 24, firePal, 120, big ? 400 : 310, 'streak', 260);
    emitSparks(p.x, p.y, big ? 16 : 10, ['#FFFFFF', '#FFFBEB', '#FDE047'], 80, 240, 'star', 130);
    emitShards(p.x, p.y, big ? 14 : 9, 'rock', '#3B231E', '#F97316', '#180B08', 110, big ? 340 : 250);
  }

  // ---- 3) AAA FACETED GEM POP + SHELL SHATTER + TREASURE CHEST BURST ----
  function spawnGemPopFX(worldX, worldZ, rgb, powerLevel = 1) {
    const now = performance.now();
    const p = projectWorldPoint(worldX, 0.48, worldZ);
    if (!p) return;

    const mainCss = rgbArrToCss(rgb, 0.95);
    const brightCss = rgbArrBrightCss(rgb, 0.68, 0.98);
    const darkCss = rgbArrToCss([rgb[0] * 0.42, rgb[1] * 0.42, rgb[2] * 0.42], 0.95);

    flashes.push({
      x: p.x, y: p.y,
      r: 42 + powerLevel * 14,
      colorInner: 'rgba(255, 255, 255, 0.86)',
      colorMid: rgbArrToCss(rgb, 0.42),
      flareAng: 0,
      start: now, duration: 150 + powerLevel * 25
    });

    rings.push({
      x: p.x, y: p.y,
      r0: 6, r1: 38 + powerLevel * 10,
      color: mainCss, core: '#FFFFFF',
      star: powerLevel >= 2, start: now, duration: 250 + powerLevel * 30
    });

    emitShards(p.x, p.y, 5 + powerLevel * 2, 'crystal', mainCss, brightCss, darkCss, 85, 225 + powerLevel * 35);
    emitSparks(p.x, p.y, 6 + powerLevel * 3, ['#FFFFFF', brightCss, mainCss], 70, 210, 'star', 160);
  }

  function spawnShellShatterFX(worldX, worldZ, rgb, worldId = 1) {
    const now = performance.now();
    const p = projectWorldPoint(worldX, 0.50, worldZ);
    if (!p) return;
    const isIce = worldId === 2;
    const isVolcano = worldId === 3;
    const fill = isIce ? '#7DD3FC' : isVolcano ? '#362729' : rgbArrToCss(rgb, 0.96);
    const hi   = isIce ? '#F0F9FF' : isVolcano ? '#FB923C' : rgbArrBrightCss(rgb, 0.55, 0.96);
    const strk = isIce ? '#0369A1' : isVolcano ? '#140B0C' : '#3E220B';

    emitSmoke(p.x, p.y, 5, isIce ? '200, 240, 255' : isVolcano ? '55, 32, 26' : '168, 134, 92', 10, 28, 52, 420);
    rings.push({
      x: p.x, y: p.y, r0: 6, r1: 48,
      color: isIce ? '#38BDF8' : isVolcano ? '#F97316' : hi,
      core: '#FFFFFF', star: true, start: now, duration: 270
    });
    emitShards(p.x, p.y, 10, isIce ? 'ice' : 'rock', fill, hi, strk, 95, 265);
    emitSparks(p.x, p.y, 10, isIce ? ['#FFFFFF', '#E0F2FE', '#38BDF8'] : isVolcano ? ['#FFFFFF', '#FDE047', '#F97316'] : ['#FFFFFF', '#FEF08A', fill], 80, 230, 'streak', 260);
  }

  function spawnChestOpenFX(worldX, worldZ, fullyOpened = true) {
    const now = performance.now();
    const p = projectWorldPoint(worldX, 0.52, worldZ);
    if (!p) return;

    if (!fullyOpened) {
      // Cracked to 1 HP: mahogany splinters + teasing golden sparkle!
      emitShards(p.x, p.y, 7, 'rock', '#7C3814', '#FBBF24', '#381504', 80, 210);
      emitSparks(p.x, p.y, 12, ['#FFFFFF', '#FEF08A', '#FACC15'], 70, 220, 'star', 160);
      rings.push({ x: p.x, y: p.y, r0: 8, r1: 52, color: '#FACC15', core: '#FFFFFF', star: true, start: now, duration: 300 });
      return;
    }

    // Fully opened -> Royal Treasure Superburst!
    flashes.push({
      x: p.x, y: p.y, r: 120,
      colorInner: 'rgba(255, 254, 232, 0.96)',
      colorMid: 'rgba(250, 204, 21, 0.58)',
      flareAng: 0, start: now, duration: 260
    });
    runes.push({
      x: p.x, y: p.y, r0: 14, r1: 72,
      color: '#FDE047', core: '#FFFFFF',
      points: 8, dir: 1, start: now, duration: 520
    });
    rings.push({ x: p.x, y: p.y, r0: 10, r1: 96, color: '#FACC15', core: '#FFFFFF', star: true, start: now, duration: 420 });
    emitSpeedLines(p.x, p.y, 14, 14, 86, 'rgba(254, 240, 138, 0.92)', 260);
    emitShards(p.x, p.y, 14, 'coin', '#FACC15', '#FFFBEB', '#92400E', 100, 290);
    emitSparks(p.x, p.y, 24, ['#FFFFFF', '#FEF08A', '#FACC15', '#F472B6', '#67E8F9'], 90, 310, 'star', 150);
  }

  // ---- 3b) SUBTLE MICRO LANDING DUST PUFFS ON CUBE IMPACT (ZERO GRADIENT ALLOC!) ----
  const WORLD_DUST_RGB = {
    1: '238, 206, 148', // Desert golden sand dust
    2: '205, 242, 255', // Glacier frosty ice mist
    3: '115, 76, 66',   // Volcano warm volcanic ash
    4: '165, 243, 238', // Atlantis sea-foam mist
    5: '252, 242, 224', // Sky Citadel sunlit cloud puff
    6: '234, 198, 252', // Moonlight pastel mist
    7: '198, 226, 166', // Forest sunlit pollen mist
    8: '226, 204, 168', // Clockwork brass steam puff
    9: '216, 186, 255', // Crystal amethyst dust
    10: '196, 224, 255' // Cosmos stardust haze
  };

  function spawnLandingDust(worldX, worldZ, worldId = 1, steps = 1) {
    if (smokePuffs.length > 26) return;
    const p = projectWorldPoint(worldX, 0.08, worldZ);
    if (!p) return;
    const rgb = WORLD_DUST_RGB[worldId] || WORLD_DUST_RGB[1];
    const cnt = steps >= 2 ? 3 : 2;
    const spread = steps >= 2 ? 38 : 26;
    emitSmoke(p.x, p.y + 4, cnt, rgb, 5, steps >= 2 ? 15 : 11, spread, 270);
  }

  // ---- 4) ROYAL GOLDEN SCEPTER: FULL-VIEWPORT LIGHTNING BOLTS + COMET + CELESTIAL RUNE PILLARS ----
  function getKingSourceInGlobal(kingBtnEl, fallbackEl = null) {
    if (!worldSceneEl) return { x: 200, y: 120 };
    const wr = worldSceneEl.getBoundingClientRect();
    if (kingBtnEl && !kingBtnEl.classList.contains('fox-away')) {
      const kr = kingBtnEl.getBoundingClientRect();
      const inViewX = kr.right > wr.left + 12 && kr.left < wr.right - 12;
      const inViewY = kr.bottom > wr.top + 8 && kr.top < wr.bottom - 8;
      if (kr.width > 12 && kr.height > 12 && inViewX && inViewY) {
        return {
          x: kr.left + kr.width * 0.25 - wr.left,
          y: kr.top + kr.height * 0.26 - wr.top
        };
      }
    }
    if (fallbackEl) {
      const fr = fallbackEl.getBoundingClientRect();
      if (fr.width > 8 && fr.height > 8) {
        return {
          x: fr.left + fr.width * 0.5 - wr.left,
          y: fr.top + fr.height * 0.45 - wr.top
        };
      }
    }
    return { x: wr.width * 0.5, y: 74 };
  }

  function spawnScepterComet(kingBtnEl, targetWorldX, targetWorldZ, durationMs = 260, fallbackEl = null) {
    const now = performance.now();
    const dstLocal = projectWorldPoint(targetWorldX, 0.62, targetWorldZ);
    if (!dstLocal) return;
    const dst = stageToGlobal(dstLocal.x, dstLocal.y);
    const src = getKingSourceInGlobal(kingBtnEl, fallbackEl);

    const ctrlX = (src.x + dst.x) * 0.5 + (src.x > dst.x ? -46 : 46);
    const ctrlY = Math.min(src.y, dst.y) - 72;

    if (gCtx) {
      globalComets.push({
        x0: src.x, y0: src.y,
        cx: ctrlX, cy: ctrlY,
        x1: dst.x, y1: dst.y,
        colorOuter: 'rgba(245, 158, 11, 0.82)',
        colorCore: '#FFFBEB',
        radius: 18,
        trail: [],
        start: now,
        duration: durationMs,
        onArrive: null,
        arrived: false
      });
      emitGlobalArrivalBurst(src.x, src.y, 'rgba(250, 204, 21, 0.90)');
    } else {
      comets.push({
        x0: dstLocal.x, y0: 10, cx: dstLocal.x, cy: 0, x1: dstLocal.x, y1: dstLocal.y,
        colorOuter: 'rgba(245, 158, 11, 0.72)', colorCore: '#FFFBEB',
        trail: [], start: now, duration: durationMs
      });
    }
  }

  function spawnFoxStaffBeam(kingBtnEl, targetWorldX, targetWorldZ, colorOuter = 'rgba(250, 204, 21, 0.86)', colorMid = 'rgba(255, 248, 178, 0.99)', fallbackEl = null) {
    const now = performance.now();
    const dstLocal = projectWorldPoint(targetWorldX, 0.56, targetWorldZ);
    if (!dstLocal) return;

    if (gCtx) {
      // Unclipped full-viewport high-voltage forked golden lightning bolt straight from Scepter to cube!
      const srcG = getKingSourceInGlobal(kingBtnEl, fallbackEl);
      const dstG = stageToGlobal(dstLocal.x, dstLocal.y);
      const spanPx = Math.hypot(dstG.x - srcG.x, dstG.y - srcG.y);
      const mainJag = Math.max(16, Math.min(34, spanPx * 0.085));
      const mainPts = buildLightningPath(srcG.x, srcG.y, dstG.x, dstG.y, mainJag, 18);
      const subPts = buildLightningPath(srcG.x, srcG.y, dstG.x, dstG.y, mainJag * 1.35, 14);
      const violetPts = buildLightningPath(srcG.x, srcG.y, dstG.x, dstG.y, mainJag * 1.6, 12);
      const forks = buildForks(mainPts, 6, Math.max(24, spanPx * 0.16));

      globalBolts.push({
        pStart: srcG, pEnd: dstG,
        mainJag, spanPx,
        mainPts, subPts, violetPts, forks,
        railBeam: true,
        lastJitter: now,
        start: now,
        duration: 460,
        outerColor: colorOuter,
        midColor: colorMid,
        violetColor: 'rgba(251, 146, 60, 0.78)',
        coreColor: '#FFFFFF'
      });
      emitGlobalArrivalBurst(srcG.x, srcG.y, colorMid);
      emitGlobalArrivalBurst(dstG.x, dstG.y, colorMid);
    } else {
      const stageRect = stageWrap.getBoundingClientRect();
      const src = { x: stageRect.width * 0.5, y: 8 };
      const spanPx = Math.hypot(dstLocal.x - src.x, dstLocal.y - src.y);
      const mainJag = Math.max(14, Math.min(28, spanPx * 0.08));
      const mainPts = buildLightningPath(src.x, src.y, dstLocal.x, dstLocal.y, mainJag, 16);
      const subPts = buildLightningPath(src.x, src.y, dstLocal.x, dstLocal.y, mainJag * 1.3, 12);
      const forks = buildForks(mainPts, 5, Math.max(20, spanPx * 0.14));
      bolts.push({
        pStart: src, pEnd: dstLocal, pOrigin: dstLocal,
        mainJag, spanPx,
        mainPts, subPts, violetPts: null, forks,
        railBeam: true,
        lastJitter: now,
        start: now,
        duration: 450,
        outerColor: colorOuter,
        midColor: colorMid,
        violetColor: 'rgba(251, 146, 60, 0.72)',
        coreColor: '#FFFFFF'
      });
    }

    flashes.push({
      x: dstLocal.x, y: dstLocal.y, r: 86,
      colorInner: 'rgba(255, 254, 236, 0.96)',
      colorMid: colorOuter,
      flareAng: 0, start: now, duration: 240
    });
    rings.push({ x: dstLocal.x, y: dstLocal.y, r0: 8, r1: 68, color: colorMid, core: '#FFFFFF', star: true, start: now, duration: 380 });
    emitSparks(dstLocal.x, dstLocal.y, 18, ['#FFFFFF', '#FEF08A', '#FACC15', '#FB923C'], 80, 260, 'star', 140);
  }

  function spawnScepterStrike(worldX, worldZ, isBombGift = false) {
    const now = performance.now();
    const pFloor = projectWorldPoint(worldX, 0.08, worldZ);
    const pTop = projectWorldPoint(worldX, 0.60, worldZ);
    if (!pFloor || !pTop) return;

    // Sky-to-tile crackling golden-white forked lightning strike right into the targeted cell!
    const skyStart = { x: pTop.x + (Math.random() - 0.5) * 34, y: 0 };
    const skySpan = Math.hypot(pTop.x - skyStart.x, pTop.y - skyStart.y);
    const skyJag = Math.max(14, skySpan * 0.09);
    const mainPts = buildLightningPath(skyStart.x, skyStart.y, pTop.x, pTop.y, skyJag, 16);
    const subPts = buildLightningPath(skyStart.x, skyStart.y, pTop.x, pTop.y, skyJag * 1.32, 12);
    const forks = buildForks(mainPts, 5, Math.max(22, skySpan * 0.16));
    bolts.push({
      pStart: skyStart, pEnd: pTop, pOrigin: pTop,
      mainJag: skyJag, spanPx: skySpan,
      mainPts, subPts, violetPts: null, forks,
      railBeam: true,
      lastJitter: now,
      start: now,
      duration: isBombGift ? 480 : 390,
      outerColor: isBombGift ? 'rgba(249, 115, 22, 0.80)' : 'rgba(250, 204, 21, 0.82)',
      midColor: '#FEF08A',
      violetColor: 'rgba(251, 146, 60, 0.72)',
      coreColor: '#FFFFFF'
    });

    pillars.push({
      x: pFloor.x,
      yBottom: pFloor.y + 5,
      width: isBombGift ? 48 : 38,
      colorOuter: isBombGift ? 'rgba(251, 146, 60, 0.62)' : 'rgba(250, 204, 21, 0.62)',
      colorCore: '#FFFDE7',
      start: now,
      duration: isBombGift ? 560 : 450
    });

    // Dual counter-rotating engraved golden royal rune rings!
    runes.push({
      x: pFloor.x, y: pFloor.y, r0: 10, r1: isBombGift ? 64 : 50,
      color: '#FACC15', core: '#FFFBEB',
      points: 8, dir: 1, start: now, duration: 480
    });
    runes.push({
      x: pFloor.x, y: pFloor.y, r0: 6, r1: isBombGift ? 44 : 34,
      color: '#FB923C', core: '#FFFFFF',
      points: 6, dir: -1, start: now + 40, duration: 420
    });

    flashes.push({
      x: pTop.x, y: pTop.y, r: isBombGift ? 95 : 74,
      colorInner: 'rgba(255, 254, 232, 0.94)',
      colorMid: 'rgba(250, 204, 21, 0.52)',
      flareAng: 0, start: now, duration: 220
    });

    rings.push({
      x: pFloor.x, y: pFloor.y,
      r0: 6, r1: isBombGift ? 60 : 48,
      color: '#FACC15', core: '#FFFBEB',
      star: true, start: now, duration: 390
    });

    const goldPal = ['#FFFFFF', '#FEF08A', '#FACC15', '#F59E0B'];
    emitSparks(pTop.x, pTop.y, isBombGift ? 20 : 14, goldPal, 70, 240, 'star', 120);
    emitSparks(pTop.x, pTop.y, 12, goldPal, 90, 270, 'streak', 220);
  }

  // ---- 5) SPECTRAL DOUBLE-HELIX RAINBOW JOKER PRISM BEAMS ----
  function spawnRainbowRibbon(fromX, fromZ, toX, toZ, hueCss) {
    const now = performance.now();
    const src = projectWorldPoint(fromX, 0.58, fromZ);
    const dst = projectWorldPoint(toX, 0.55, toZ);
    if (!src || !dst) return;

    // Origin prismatic starburst & rotating spectral mandala
    flashes.push({
      x: src.x, y: src.y, r: 86,
      colorInner: 'rgba(255, 255, 255, 0.92)',
      colorMid: hueCss || 'rgba(192, 132, 252, 0.54)',
      flareAng: Math.atan2(dst.y - src.y, dst.x - src.x),
      start: now, duration: 200
    });
    runes.push({
      x: src.x, y: src.y, r0: 10, r1: 58,
      color: hueCss || '#E879F9', core: '#FFFFFF',
      points: 6, dir: 1, start: now, duration: 360
    });

    // Twin twisting spectral ribbons for ultra-vivid prism magic!
    const spread = 28 + Math.random() * 26;
    const midX = (src.x + dst.x) * 0.5;
    const midY = Math.min(src.y, dst.y) - 36 - Math.random() * 24;
    const prismPalette = [
      hueCss || 'rgba(217, 70, 239, 0.88)',
      'rgba(56, 189, 248, 0.88)',
      'rgba(250, 204, 21, 0.88)',
      'rgba(74, 222, 128, 0.86)'
    ];
    for (let s = 0; s < 2; s++) {
      comets.push({
        x0: src.x, y0: src.y,
        cx: midX + (s === 0 ? -spread : spread),
        cy: midY + (s === 0 ? -12 : 12),
        x1: dst.x, y1: dst.y,
        colorOuter: prismPalette[s === 0 ? 0 : (1 + Math.floor(Math.random() * 3))],
        colorCore: '#FFFFFF',
        rainbow: true,
        trail: [],
        start: now + s * 22,
        duration: 245
      });
    }

    rings.push({
      x: dst.x, y: dst.y, r0: 5, r1: 42,
      color: hueCss || '#E879F9', core: '#FFFFFF',
      star: true, start: now + 180, duration: 280
    });
    emitShards(dst.x, dst.y, 6, 'crystal', hueCss || '#C084FC', '#FFFFFF', '#581C87', 75, 210);
    emitSparks(dst.x, dst.y, 12, ['#FFFFFF', '#FDE047', '#67E8F9', '#F472B6', '#4ADE80'], 65, 220, 'star', 140);
  }

  // ---- 6) FULL-VIEWPORT UNCLIPPED FLYING OBJECTIVE COMETS + TARGET POP ----
  function spawnCollectOrb(worldX, worldZ, targetEl, colorCss, onArrive) {
    const now = performance.now();
    const srcLocal = projectWorldPoint(worldX, 0.56, worldZ);
    if (!srcLocal) {
      if (typeof onArrive === 'function') onArrive();
      return;
    }
    const src = stageToGlobal(srcLocal.x, srcLocal.y);
    const dst = elCenterInGlobal(targetEl, 0.5, 36);
    const arcSide = (src.x < dst.x ? -1 : 1) * (28 + Math.random() * 38);
    const ctrlX = (src.x + dst.x) * 0.5 + arcSide;
    const ctrlY = Math.min(src.y, dst.y) + Math.abs(src.y - dst.y) * 0.12 - 22;

    if (gCtx) {
      globalComets.push({
        x0: src.x, y0: src.y,
        cx: ctrlX, cy: ctrlY,
        x1: dst.x, y1: dst.y,
        colorOuter: colorCss || 'rgba(250, 204, 21, 0.94)',
        colorCore: '#FFFFFF',
        radius: 15,
        trail: [],
        start: now,
        duration: 360 + Math.random() * 55,
        onArrive: () => {
          emitGlobalArrivalBurst(dst.x, dst.y, colorCss);
          if (typeof onArrive === 'function') onArrive();
        },
        arrived: false
      });
    } else {
      comets.push({
        x0: srcLocal.x, y0: srcLocal.y, cx: srcLocal.x, cy: srcLocal.y - 40, x1: srcLocal.x, y1: -12,
        colorOuter: colorCss || 'rgba(250, 204, 21, 0.88)', colorCore: '#FFFFFF',
        trail: [], start: now, duration: 300
      });
      if (typeof onArrive === 'function') setTimeout(onArrive, 280);
    }
  }

  // ---- 7) VICTORY FIREWORK ARC (Unclipped Moves Crest -> Board!) ----
  function spawnFireworkArc(sourceEl, targetWorldX, targetWorldZ, durationMs = 210) {
    const now = performance.now();
    const dstLocal = projectWorldPoint(targetWorldX, 0.58, targetWorldZ);
    if (!dstLocal) return;
    const dst = stageToGlobal(dstLocal.x, dstLocal.y);
    const src = elCenterInGlobal(sourceEl, 0.84, 34);
    if (gCtx) {
      const fwCol = activeFxTheme === 'goldrain'
        ? 'rgba(250, 204, 21, 0.96)'
        : activeFxTheme === 'aurora'
          ? 'rgba(45, 212, 191, 0.96)'
          : activeFxTheme === 'supernova'
            ? 'rgba(217, 70, 239, 0.96)'
            : 'rgba(251, 146, 60, 0.92)';
      globalComets.push({
        x0: src.x, y0: src.y,
        cx: (src.x + dst.x) * 0.5 + (Math.random() - 0.5) * 64,
        cy: Math.min(src.y, dst.y) - 36,
        x1: dst.x, y1: dst.y,
        colorOuter: fwCol,
        colorCore: '#FFFBEB',
        radius: 16,
        trail: [],
        start: now,
        duration: durationMs,
        onArrive: null,
        arrived: false
      });
    }
  }

  // ---- 8) ROYAL GOLDEN HAMMER SMASH ----
  function spawnHammerStrike(worldX, worldZ) {
    const now = performance.now();
    const p = projectWorldPoint(worldX, 0.58, worldZ);
    if (!p) return;
    emitSmoke(p.x, p.y, 6, '190, 152, 94', 10, 30, 62, 420);
    flashes.push({
      x: p.x, y: p.y, r: 96,
      colorInner: 'rgba(255, 255, 240, 0.96)',
      colorMid: 'rgba(250, 204, 21, 0.56)',
      flareAng: 0, start: now, duration: 200
    });
    rings.push({ x: p.x, y: p.y, r0: 8, r1: 82, color: 'rgba(250, 204, 21, 0.96)', core: '#FFFFFF', start: now, duration: 350, star: true });
    rings.push({ x: p.x, y: p.y, r0: 4, r1: 54, color: 'rgba(251, 146, 60, 0.92)', core: '#FEF08A', start: now + 55, duration: 290, star: false });
    emitSpeedLines(p.x, p.y, 14, 14, 84, 'rgba(255, 244, 180, 0.94)', 230);
    emitShards(p.x, p.y, 8, 'coin', '#FACC15', '#FFFFFF', '#92400E', 90, 270);
    emitSparks(p.x, p.y, 24, ['#FFFFFF', '#FEF08A', '#FACC15', '#FB923C'], 100, 330, 'star', 160);
  }

  // ---- 9) ROYAL BOARD SHUFFLE CYCLONE SWIRL ----
  function spawnShuffleSwirl() {
    const now = performance.now();
    const p = projectWorldPoint(0, 0.55, 0);
    if (!p) return;
    runes.push({ x: p.x, y: p.y, r0: 24, r1: 165, color: '#38BDF8', core: '#E0F2FE', points: 10, dir: 1, start: now, duration: 520 });
    runes.push({ x: p.x, y: p.y, r0: 18, r1: 126, color: '#FACC15', core: '#FFFBEB', points: 8, dir: -1, start: now + 60, duration: 480 });
    rings.push({ x: p.x, y: p.y, r0: 18, r1: 162, color: 'rgba(56, 189, 248, 0.90)', core: '#E0F2FE', start: now, duration: 430, star: true });
    rings.push({ x: p.x, y: p.y, r0: 12, r1: 122, color: 'rgba(250, 204, 21, 0.88)', core: '#FFFBEB', start: now + 70, duration: 390, star: false });
    emitSparks(p.x, p.y, 32, ['#FFFFFF', '#7DD3FC', '#38BDF8', '#FEF08A'], 90, 310, 'star', 120);
  }

  // ---- 10) MECHANIC VFX: PORTAL WARP, CHAIN BREAK, VINE BURST, RELIC ESCAPE ----
  function spawnPortalWarp(x1, z1, x2, z2) {
    const now = performance.now();
    const p1 = projectWorldPoint(x1, 0.25, z1);
    const p2 = projectWorldPoint(x2, 0.25, z2);
    if (p1) {
      runes.push({ x: p1.x, y: p1.y, r0: 10, r1: 58, color: '#38BDF8', core: '#FFFFFF', points: 6, dir: 1, start: now, duration: 400 });
      rings.push({ x: p1.x, y: p1.y, r0: 8, r1: 60, color: 'rgba(56, 189, 248, 0.95)', core: '#FFFFFF', start: now, duration: 360, star: true });
      emitSparks(p1.x, p1.y, 16, ['#FFFFFF', '#67E8F9', '#38BDF8', '#C084FC'], 65, 225, 'star', 110);
    }
    if (p2) {
      runes.push({ x: p2.x, y: p2.y, r0: 12, r1: 66, color: '#E879F9', core: '#FFFDF5', points: 6, dir: -1, start: now + 45, duration: 420 });
      rings.push({ x: p2.x, y: p2.y, r0: 10, r1: 68, color: 'rgba(232, 121, 249, 0.95)', core: '#FFFDF5', start: now + 45, duration: 380, star: true });
      emitSparks(p2.x, p2.y, 18, ['#FFFFFF', '#F0ABFC', '#E879F9', '#67E8F9'], 75, 250, 'star', 110);
    }
    if (p1 && p2) {
      comets.push({
        x0: p1.x, y0: p1.y,
        cx: (p1.x + p2.x) * 0.5, cy: Math.min(p1.y, p2.y) - 52,
        x1: p2.x, y1: p2.y,
        colorOuter: 'rgba(192, 132, 252, 0.92)',
        colorCore: '#E0F2FE',
        rainbow: true,
        trail: [],
        start: now,
        duration: 220
      });
    }
  }

  function spawnChainBreak(worldX, worldZ) {
    const now = performance.now();
    const p = projectWorldPoint(worldX, 0.55, worldZ);
    if (!p) return;
    flashes.push({ x: p.x, y: p.y, r: 68, colorInner: 'rgba(255, 252, 232, 0.92)', colorMid: 'rgba(250, 204, 21, 0.44)', flareAng: 0, start: now, duration: 170 });
    rings.push({ x: p.x, y: p.y, r0: 6, r1: 56, color: 'rgba(226, 232, 240, 0.95)', core: '#FEF08A', start: now, duration: 300, star: true });
    // Flying forged-iron chain links + golden padlock shard + hot metal welding sparks!
    emitShards(p.x, p.y, 8, 'link', '#94A3B8', '#F8FAFC', '#1E293B', 110, 290);
    emitShards(p.x, p.y, 3, 'coin', '#FACC15', '#FFFBEB', '#78350F', 90, 230);
    emitSparks(p.x, p.y, 18, ['#FFFFFF', '#FEF08A', '#FB923C', '#E2E8F0'], 100, 300, 'streak', 300);
  }

  function spawnVineBurst(worldX, worldZ) {
    const now = performance.now();
    const p = projectWorldPoint(worldX, 0.48, worldZ);
    if (!p) return;
    emitSmoke(p.x, p.y, 5, '74, 222, 128', 10, 28, 48, 440);
    rings.push({ x: p.x, y: p.y, r0: 6, r1: 54, color: 'rgba(74, 222, 128, 0.94)', core: '#FEF08A', start: now, duration: 310, star: true });
    emitShards(p.x, p.y, 10, 'leaf', '#22C55E', '#BEF264', '#14532D', 80, 230);
    emitSparks(p.x, p.y, 14, ['#FEF08A', '#BEF264', '#4ADE80', '#FFFFFF'], 70, 220, 'star', 110);
  }

  function spawnRelicEscape(worldX, worldZ) {
    const now = performance.now();
    const p = projectWorldPoint(worldX, 0.45, worldZ);
    if (!p) return;
    flashes.push({ x: p.x, y: p.y, r: 120, colorInner: 'rgba(255, 255, 240, 0.96)', colorMid: 'rgba(250, 204, 21, 0.56)', flareAng: 0, start: now, duration: 260 });
    runes.push({ x: p.x, y: p.y, r0: 14, r1: 82, color: '#FACC15', core: '#FFFFFF', points: 8, dir: 1, start: now, duration: 500 });
    rings.push({ x: p.x, y: p.y, r0: 10, r1: 86, color: 'rgba(250, 204, 21, 0.96)', core: '#FFFFFF', start: now, duration: 430, star: true });
    emitShards(p.x, p.y, 12, 'coin', '#FACC15', '#FFFBEB', '#92400E', 100, 300);
    emitSparks(p.x, p.y, 28, ['#FFFFFF', '#FEF08A', '#FACC15', '#FB923C'], 95, 340, 'star', 140);
  }

  // ---- 11) HOMING GOLDEN SEEKER FLIGHT + UNCLIPPED BOSS BOLTS + FEVER BURST ----
  function spawnSeekerFlight(fromX, fromZ, toX, toZ, durationMs = 340) {
    const now = performance.now();
    const src = projectWorldPoint(fromX, 0.56, fromZ);
    const dst = projectWorldPoint(toX, 0.56, toZ);
    if (!src || !dst) return;
    const ctrlX = (src.x + dst.x) * 0.5 + (src.y > dst.y ? 48 : -48);
    const ctrlY = Math.min(src.y, dst.y) - 68;
    // Twin spiraling seeker trails (Gold + Ruby)
    comets.push({
      x0: src.x, y0: src.y, cx: ctrlX, cy: ctrlY, x1: dst.x, y1: dst.y,
      colorOuter: 'rgba(250, 204, 21, 0.95)', colorCore: '#FFFBEB',
      trail: [], start: now, duration: durationMs
    });
    comets.push({
      x0: src.x, y0: src.y, cx: (src.x + dst.x) * 0.5 - (src.y > dst.y ? 26 : -26), cy: ctrlY + 18, x1: dst.x, y1: dst.y,
      colorOuter: 'rgba(251, 113, 133, 0.80)', colorCore: '#FFF1F2',
      trail: [], start: now + 18, duration: durationMs
    });
    // Target-lock golden reticle ring right before arrival!
    runes.push({
      x: dst.x, y: dst.y, r0: 36, r1: 14,
      color: '#FACC15', core: '#FFFFFF',
      points: 4, dir: 1, start: now + Math.max(0, durationMs - 140), duration: 220
    });
    emitSparks(src.x, src.y, 14, ['#FFFFFF', '#FEF08A', '#F59E0B', '#FB7185'], 65, 200, 'star', 140);
  }

  function spawnBossHitBolt(worldX, worldZ, bossTargetEl, colorCss) {
    const now = performance.now();
    const srcLocal = projectWorldPoint(worldX, 0.58, worldZ);
    if (!srcLocal) return;
    const src = stageToGlobal(srcLocal.x, srcLocal.y);
    const dst = elCenterInGlobal(bossTargetEl, 0.5, 84);
    if (gCtx) {
      globalComets.push({
        x0: src.x, y0: src.y,
        cx: (src.x + dst.x) * 0.5 + (Math.random() - 0.5) * 70,
        cy: Math.min(src.y, dst.y) - 30,
        x1: dst.x, y1: dst.y,
        colorOuter: colorCss || 'rgba(250, 204, 21, 0.94)',
        colorCore: '#FFFFFF',
        radius: 17,
        trail: [],
        start: now,
        duration: 280,
        onArrive: () => emitGlobalArrivalBurst(dst.x, dst.y, colorCss || 'rgba(250, 204, 21, 0.95)'),
        arrived: false
      });
    }
  }

  function spawnBossCounterBolt(bossSourceEl, targetWorldX, targetWorldZ, colorCss) {
    const now = performance.now();
    const dstLocal = projectWorldPoint(targetWorldX, 0.52, targetWorldZ);
    if (!dstLocal) return;
    const dst = stageToGlobal(dstLocal.x, dstLocal.y);
    const src = elCenterInGlobal(bossSourceEl, 0.5, 84);
    if (gCtx) {
      globalComets.push({
        x0: src.x, y0: src.y,
        cx: (src.x + dst.x) * 0.5,
        cy: Math.min(src.y, dst.y) - 24,
        x1: dst.x, y1: dst.y,
        colorOuter: colorCss || 'rgba(225, 29, 72, 0.94)',
        colorCore: '#FFE4E6',
        radius: 18,
        trail: [],
        start: now,
        duration: 260,
        onArrive: null,
        arrived: false
      });
    }
    rings.push({
      x: dstLocal.x, y: dstLocal.y, r0: 6, r1: 64,
      color: colorCss || 'rgba(225, 29, 72, 0.94)', core: '#FECDD3',
      star: true, start: now + 220, duration: 350
    });
    emitSparks(dstLocal.x, dstLocal.y, 18, ['#FFE4E6', '#FB7185', '#E11D48', '#C084FC'], 80, 250, 'streak', 240);
  }

  function spawnFeverBurst() {
    const now = performance.now();
    const p = projectWorldPoint(0, 0.52, 0);
    if (!p) return;
    flashes.push({ x: p.x, y: p.y, r: 195, colorInner: 'rgba(255, 254, 232, 0.94)', colorMid: 'rgba(249, 115, 22, 0.52)', flareAng: 0, start: now, duration: 300 });
    runes.push({ x: p.x, y: p.y, r0: 18, r1: 185, color: '#FACC15', core: '#FFFFFF', points: 12, dir: 1, start: now, duration: 580 });
    rings.push({ x: p.x, y: p.y, r0: 14, r1: 192, color: 'rgba(250, 204, 21, 0.96)', core: '#FFFDF0', start: now, duration: 530, star: true });
    rings.push({ x: p.x, y: p.y, r0: 10, r1: 148, color: 'rgba(249, 115, 22, 0.94)', core: '#FEF08A', start: now + 75, duration: 470, star: false });
    emitSpeedLines(p.x, p.y, 20, 22, 165, 'rgba(254, 240, 138, 0.92)', 300);
    emitSparks(p.x, p.y, 38, ['#FFFFFF', '#FEF08A', '#FACC15', '#FB923C', '#EF4444'], 120, 380, 'star', 140);
  }

  // ---- 12) 3D-PROJECTED FLOATING COMBO CALLOUTS ----
  function spawnFloatingText(worldX, worldZ, text, theme = 'gold', scale = 1.0) {
    if (!text) return;
    const now = performance.now();
    const p = projectWorldPoint(worldX, 0.95, worldZ);
    if (!p) return;
    const { cw, ch } = resize();
    const estHalfW = Math.min(cw * 0.45, Math.max(70, text.length * 7.6 * scale));
    const clampedX = Math.max(estHalfW, Math.min(cw - estHalfW, p.x));
    const clampedY = Math.max(42, Math.min(ch - 36, p.y - 8));
    let yOff = 0;
    for (let i = 0; i < floatTexts.length; i++) {
      const ft = floatTexts[i];
      if (Math.abs(ft.x - clampedX) < 76 && Math.abs((ft.y + yOff) - clampedY) < 26) {
        yOff -= 24;
      }
    }
    const themes = {
      gold:     { top: '#FFFDF0', mid: '#FFE266', bot: '#F59E0B', stroke: '#4A1F04', glow: 'rgba(250, 204, 21, 0.55)' },
      fire:     { top: '#FFFBEB', mid: '#FDBA74', bot: '#EF4444', stroke: '#4A0D08', glow: 'rgba(249, 115, 22, 0.62)' },
      electric: { top: '#FFFFFF', mid: '#99F6E4', bot: '#06B6D4', stroke: '#083344', glow: 'rgba(45, 212, 191, 0.62)' },
      prism:    { top: '#FFFFFF', mid: '#F5D0FE', bot: '#A855F7', stroke: '#3B0764', glow: 'rgba(217, 70, 239, 0.58)' },
      emerald:  { top: '#FFFFFF', mid: '#BBF7D0', bot: '#22C55E', stroke: '#064E3B', glow: 'rgba(74, 222, 128, 0.55)' }
    };
    const pal = themes[theme] || themes.gold;
    floatTexts.push({
      x: clampedX,
      y: Math.max(30, clampedY + yOff),
      text,
      pal,
      scale,
      start: now,
      duration: 880
    });
    if (floatTexts.length > 6) floatTexts.shift();
  }

  function clear() {
    bolts = []; globalBolts = []; comets = []; globalComets = []; globalSparks = []; globalRings = [];
    pillars = []; runes = []; smokePuffs = []; fireballs = [];
    rings = []; flashes = []; shards = []; sparks = []; speedLines = []; floatTexts = [];
    localWasDirty = false;
    globalWasDirty = false;
    if (ctx) ctx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    if (gCtx && globalFxCanvas) gCtx.clearRect(0, 0, globalFxCanvas.width, globalFxCanvas.height);
  }

  function hasActive() {
    return bolts.length > 0 || globalBolts.length > 0 || comets.length > 0 || globalComets.length > 0 || globalSparks.length > 0 || globalRings.length > 0
      || pillars.length > 0 || runes.length > 0 || smokePuffs.length > 0 || fireballs.length > 0
      || rings.length > 0 || flashes.length > 0 || shards.length > 0 || sparks.length > 0 || speedLines.length > 0 || floatTexts.length > 0;
  }

  function drawPolyline(targetCtx, pts, stroke, width, alpha) {
    if (pts.length < 2) return;
    targetCtx.save();
    targetCtx.globalAlpha = alpha;
    targetCtx.strokeStyle = stroke;
    targetCtx.lineWidth = width;
    targetCtx.lineCap = 'round';
    targetCtx.lineJoin = 'round';
    targetCtx.beginPath();
    targetCtx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) targetCtx.lineTo(pts[i].x, pts[i].y);
    targetCtx.stroke();
    targetCtx.restore();
  }

  function drawPolygonShard(sh, alpha) {
    const scX = Math.cos(sh.flip);
    ctx.save();
    ctx.translate(sh.x, sh.y);
    ctx.rotate(sh.rot);
    ctx.scale(Math.max(0.24, Math.abs(scX)) * (scX < 0 ? -1 : 1), 1);
    ctx.globalAlpha = alpha;
    const s = sh.size;

    if (sh.kind === 'crystal' || sh.kind === 'ice') {
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.lineTo(s * 0.72, -s * 0.15);
      ctx.lineTo(0, s);
      ctx.lineTo(-s * 0.72, s * 0.15);
      ctx.closePath();
      ctx.fillStyle = sh.fillCol;
      ctx.fill();
      ctx.strokeStyle = sh.strokeCol;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      // Facet highlight half
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.lineTo(s * 0.72, -s * 0.15);
      ctx.lineTo(0, 0);
      ctx.closePath();
      ctx.fillStyle = sh.hiCol;
      ctx.globalAlpha = alpha * 0.75;
      ctx.fill();
    } else if (sh.kind === 'leaf') {
      ctx.beginPath();
      ctx.moveTo(0, -s * 1.15);
      ctx.quadraticCurveTo(s * 0.95, 0, 0, s * 1.05);
      ctx.quadraticCurveTo(-s * 0.95, 0, 0, -s * 1.15);
      ctx.closePath();
      ctx.fillStyle = sh.fillCol;
      ctx.fill();
      ctx.strokeStyle = sh.strokeCol;
      ctx.lineWidth = 1.3;
      ctx.stroke();
      ctx.strokeStyle = sh.hiCol;
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.85);
      ctx.lineTo(0, s * 0.75);
      ctx.stroke();
    } else if (sh.kind === 'link') {
      ctx.strokeStyle = sh.strokeCol;
      ctx.lineWidth = 4.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, s * 0.85, s * 0.48, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = sh.hiCol;
      ctx.lineWidth = 2.0;
      ctx.stroke();
    } else if (sh.kind === 'coin') {
      ctx.fillStyle = sh.fillCol;
      ctx.strokeStyle = sh.strokeCol;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.78, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = sh.hiCol;
      ctx.beginPath();
      ctx.arc(-s * 0.22, -s * 0.22, s * 0.26, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Jagged stone / magma rock chunk
      ctx.beginPath();
      ctx.moveTo(-s * 0.82, -s * 0.35);
      ctx.lineTo(s * 0.25, -s * 0.88);
      ctx.lineTo(s * 0.86, -s * 0.12);
      ctx.lineTo(s * 0.45, s * 0.78);
      ctx.lineTo(-s * 0.65, s * 0.56);
      ctx.closePath();
      ctx.fillStyle = sh.fillCol;
      ctx.fill();
      ctx.strokeStyle = sh.strokeCol;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.strokeStyle = sh.hiCol;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-s * 0.55, -s * 0.25);
      ctx.lineTo(s * 0.20, -s * 0.62);
      ctx.stroke();
    }
    ctx.restore();
  }

  function renderGlobalLayer(now, dt) {
    if (!gCtx) return;
    const hasGlobal = globalBolts.length > 0 || globalComets.length > 0 || globalSparks.length > 0 || globalRings.length > 0;
    if (!hasGlobal) {
      if (globalWasDirty) {
        const dims = resizeGlobal();
        if (dims) {
          gCtx.setTransform(dims.dpr, 0, 0, dims.dpr, 0, 0);
          gCtx.clearRect(0, 0, dims.gw, dims.gh);
        }
        globalWasDirty = false;
      }
      return;
    }
    globalWasDirty = true;
    const dims = resizeGlobal();
    if (!dims) return;
    const { gw, gh, dpr } = dims;
    gCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    gCtx.clearRect(0, 0, gw, gh);

    gCtx.save();
    gCtx.globalCompositeOperation = 'lighter';

    // Full-Viewport Unclipped Golden Scepter Forked Lightning Bolts!
    for (let i = globalBolts.length - 1; i >= 0; i--) {
      const b = globalBolts[i];
      const u = (now - b.start) / b.duration;
      if (u >= 1) { globalBolts.splice(i, 1); continue; }

      if (now - b.lastJitter > 28) {
        b.lastJitter = now;
        const amp = b.mainJag * (1 - u * 0.28);
        b.mainPts = buildLightningPath(b.pStart.x, b.pStart.y, b.pEnd.x, b.pEnd.y, amp, 18);
        b.subPts = buildLightningPath(b.pStart.x, b.pStart.y, b.pEnd.x, b.pEnd.y, amp * 1.35, 14);
        b.violetPts = buildLightningPath(b.pStart.x, b.pStart.y, b.pEnd.x, b.pEnd.y, amp * 1.6, 12);
        b.forks = buildForks(b.mainPts, 6, Math.max(24, b.spanPx * 0.16));
      }

      const flicker = u < 0.78 ? (0.84 + 0.16 * Math.sin(u * 60)) : (1 - (u - 0.78) / 0.22);
      const alpha = Math.max(0, Math.min(1, flicker * (1 - u * 0.40)));
      const thick = 1 - u * 0.36;

      if (b.railBeam && u < 0.42) {
        const railA = (1 - u / 0.42) * 0.78;
        gCtx.save();
        gCtx.globalAlpha = railA;
        gCtx.strokeStyle = b.outerColor;
        gCtx.lineWidth = 28 * (1 - u);
        gCtx.lineCap = 'round';
        gCtx.beginPath();
        gCtx.moveTo(b.pStart.x, b.pStart.y);
        gCtx.lineTo(b.pEnd.x, b.pEnd.y);
        gCtx.stroke();
        gCtx.strokeStyle = b.coreColor;
        gCtx.lineWidth = 7 * (1 - u);
        gCtx.stroke();
        gCtx.restore();
      }

      drawPolyline(gCtx, b.mainPts, b.outerColor, 20 * thick, alpha * 0.62);
      if (b.violetPts) drawPolyline(gCtx, b.violetPts, b.violetColor || 'rgba(251,146,60,0.72)', 3.6 * thick, alpha * 0.78);
      drawPolyline(gCtx, b.subPts, b.midColor, 4.8 * thick, alpha * 0.84);
      for (let f = 0; f < b.forks.length; f++) {
        const fk = b.forks[f];
        const w = fk.weight || 1.0;
        drawPolyline(gCtx, fk.pts, b.midColor, 3.6 * w * thick, alpha * 0.88);
        drawPolyline(gCtx, fk.pts, b.coreColor, 1.5 * w * thick, alpha * 0.94);
      }
      drawPolyline(gCtx, b.mainPts, b.midColor, 8.6 * thick, alpha * 0.98);
      drawPolyline(gCtx, b.mainPts, b.coreColor, 3.4 * thick, alpha);
    }

    for (let i = globalComets.length - 1; i >= 0; i--) {
      const cm = globalComets[i];
      const u = Math.max(0, (now - cm.start) / cm.duration);
      if (u >= 1 && !cm.arrived) {
        cm.arrived = true;
        if (cm.onArrive) cm.onArrive();
      }
      if (u >= 1.26) { globalComets.splice(i, 1); continue; }
      // Smooth ease-in-out acceleration into objective target!
      const t = Math.min(1, u);
      const et = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const inv = 1 - et;
      const px = inv * inv * cm.x0 + 2 * inv * et * cm.cx + et * et * cm.x1;
      const py = inv * inv * cm.y0 + 2 * inv * et * cm.cy + et * et * cm.y1;

      if (u <= 1.0) {
        cm.trail.push({ x: px, y: py });
        if (Math.random() < 0.55) {
          globalSparks.push({
            x: px + (Math.random() - 0.5) * 6,
            y: py + (Math.random() - 0.5) * 6,
            vx: (Math.random() - 0.5) * 32,
            vy: (Math.random() - 0.5) * 32,
            size: 2.2 + Math.random() * 2.8,
            rot: Math.random() * Math.PI,
            vrot: (Math.random() - 0.5) * 8,
            color: Math.random() < 0.5 ? '#FFFFFF' : cm.colorOuter,
            start: now,
            duration: 210
          });
        }
      }
      if (cm.trail.length > 16) cm.trail.shift();

      const tailAlpha = u > 1 ? Math.max(0, 1 - (u - 1) / 0.26) : 1;
      for (let k = 1; k < cm.trail.length; k++) {
        const frac = k / cm.trail.length;
        gCtx.save();
        gCtx.globalAlpha = frac * tailAlpha * 0.88;
        gCtx.strokeStyle = cm.colorOuter;
        gCtx.lineWidth = 11 * frac;
        gCtx.lineCap = 'round';
        gCtx.beginPath();
        gCtx.moveTo(cm.trail[k - 1].x, cm.trail[k - 1].y);
        gCtx.lineTo(cm.trail[k].x, cm.trail[k].y);
        gCtx.stroke();

        gCtx.strokeStyle = cm.colorCore;
        gCtx.lineWidth = 3.8 * frac;
        gCtx.stroke();
        gCtx.restore();
      }

      if (u <= 1.0) {
        const rad = cm.radius || 16;
        const stamp = getOrbStamp(cm.colorOuter);
        gCtx.drawImage(stamp, px - rad, py - rad, rad * 2, rad * 2);
        drawStar4(gCtx, px, py, rad * 0.82, rad * 0.24, now * 0.014, '#FFFFFF', 0.96);
      }
    }
    if (globalSparks.length > 80) globalSparks.splice(0, globalSparks.length - 80);

    for (let i = globalRings.length - 1; i >= 0; i--) {
      const rg = globalRings[i];
      const u = (now - rg.start) / rg.duration;
      if (u >= 1) { globalRings.splice(i, 1); continue; }
      const ease = 1 - Math.pow(1 - u, 3);
      const r = rg.r0 + (rg.r1 - rg.r0) * ease;
      const alpha = 1 - u;
      gCtx.save();
      gCtx.globalAlpha = alpha * 0.92;
      gCtx.strokeStyle = rg.color;
      gCtx.lineWidth = Math.max(1.5, 4.5 * (1 - u));
      gCtx.beginPath();
      gCtx.arc(rg.x, rg.y, r, 0, Math.PI * 2);
      gCtx.stroke();
      gCtx.restore();
      if (u < 0.7) {
        drawStar4(gCtx, rg.x, rg.y, r * 0.88, r * 0.22, u * 1.8, '#FFFFFF', (1 - u / 0.7) * 0.95);
      }
    }

    for (let i = globalSparks.length - 1; i >= 0; i--) {
      const sp = globalSparks[i];
      const u = (now - sp.start) / sp.duration;
      if (u >= 1) { globalSparks.splice(i, 1); continue; }
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.rot += sp.vrot * dt;
      const sz = sp.size * (1 - u * 0.65);
      drawStar4(gCtx, sp.x, sp.y, sz * 1.4, sz * 0.38, sp.rot, sp.color, 1 - u * u);
    }

    gCtx.restore();
  }

  function updateAndRender(now, overlays) {
    const dt = Math.min(0.05, Math.max(0.001, (now - (lastTs || now)) / 1000));
    lastTs = now;

    // Always update full-viewport global flying objective comets (early-outs in 0.001ms when idle)!
    renderGlobalLayer(now, dt);

    const hasBoardOverlays = overlays && (
      (overlays.portals && overlays.portals.length) ||
      (overlays.goldTiles && overlays.goldTiles.length) ||
      (overlays.relicExits && overlays.relicExits.length) ||
      (overlays.relicBadges && overlays.relicBadges.length) ||
      (overlays.countdowns && overlays.countdowns.length) ||
      (overlays.bombFuses && overlays.bombFuses.length) ||
      (overlays.electricCubes && overlays.electricCubes.length) ||
      (overlays.jokerGems && overlays.jokerGems.length) ||
      (overlays.blastPreview && overlays.blastPreview.cells && overlays.blastPreview.cells.length)
    );
    if (!hasActive() && !hasBoardOverlays) {
      if (localWasDirty) {
        const { cw, ch, dpr } = resize();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, cw, ch);
        localWasDirty = false;
      }
      return;
    }
    localWasDirty = true;
    const { cw, ch, dpr } = resize();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cw, ch);

    // 0a) Stylized Pixar Volumetric Smoke / Dust Puffs (normal alpha beneath flames!)
    if (smokePuffs.length) {
      ctx.save();
      for (let i = smokePuffs.length - 1; i >= 0; i--) {
        const sm = smokePuffs[i];
        if (now < sm.start) continue;
        const u = (now - sm.start) / sm.duration;
        if (u >= 1) { smokePuffs.splice(i, 1); continue; }
        sm.x += sm.vx * dt;
        sm.y += sm.vy * dt;
        sm.vx *= Math.pow(0.18, dt);
        sm.vy *= Math.pow(0.22, dt);
        const ease = 1 - Math.pow(1 - u, 2.4);
        const r = sm.r0 + (sm.r1 - sm.r0) * ease;
        const a = Math.sin(Math.min(1, u * 1.15) * Math.PI) * 0.46;
        const st = getSmokeStamp(sm.colorRgb);
        ctx.globalAlpha = a;
        ctx.drawImage(st, sm.x - r, sm.y - r, r * 2, r * 2);
      }
      ctx.restore();
    }

    // 0b) Tumbling Faceted Polygon Shards (crystal, rock, ice, chain-link, leaf, gold coin)
    for (let i = shards.length - 1; i >= 0; i--) {
      const sh = shards[i];
      const u = (now - sh.start) / sh.duration;
      if (u >= 1) { shards.splice(i, 1); continue; }
      sh.vy += sh.gravity * dt;
      sh.x += sh.vx * dt;
      sh.y += sh.vy * dt;
      sh.vx *= Math.pow(sh.drag, dt);
      sh.rot += sh.vrot * dt;
      sh.flip += sh.vflip * dt;
      const alpha = u < 0.65 ? 1 : Math.max(0, 1 - (u - 0.65) / 0.35);
      drawPolygonShard(sh, alpha);
    }

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    // 1) Localized Cinematic Additive Impact Flashes & Anamorphic Flares
    for (let i = flashes.length - 1; i >= 0; i--) {
      const fl = flashes[i];
      const u = (now - fl.start) / fl.duration;
      if (u >= 1) { flashes.splice(i, 1); continue; }
      const pop = u < 0.18 ? (u / 0.18) : (1 - (u - 0.18) / 0.82);
      const r = fl.r * (0.65 + 0.55 * (1 - Math.pow(1 - u, 2.5)));
      const fg = ctx.createRadialGradient(fl.x, fl.y, 1, fl.x, fl.y, r);
      fg.addColorStop(0, fl.colorInner);
      fg.addColorStop(0.36, fl.colorMid);
      fg.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, pop));
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.arc(fl.x, fl.y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      if (u < 0.72) {
        drawAnamorphicFlare(ctx, fl.x, fl.y, r * 1.18, r * 0.56, fl.flareAng, '#FFFFFF', fl.colorMid, (1 - u / 0.72) * 0.88);
      }
    }

    // 2) Multi-Layer Volumetric Fireball Spheres
    for (let i = fireballs.length - 1; i >= 0; i--) {
      const fb = fireballs[i];
      const u = (now - fb.start) / fb.duration;
      if (u >= 1) { fireballs.splice(i, 1); continue; }
      const ease = 1 - Math.pow(1 - u, 3.2);
      const r = fb.r0 + (fb.r1 - fb.r0) * ease;
      const alpha = u < 0.25 ? 1 : Math.max(0, 1 - (u - 0.25) / 0.75);
      const g = ctx.createRadialGradient(fb.x, fb.y - r * 0.08, r * 0.08, fb.x, fb.y, r);
      g.addColorStop(0, 'rgba(255, 255, 245, 0.98)');
      g.addColorStop(0.28, 'rgba(255, 224, 92, 0.90)');
      g.addColorStop(0.58, 'rgba(249, 115, 22, 0.68)');
      g.addColorStop(0.84, 'rgba(220, 38, 38, 0.30)');
      g.addColorStop(1, 'rgba(153, 27, 27, 0)');
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(fb.x, fb.y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 3) Celestial Golden Sunbeam Pillars
    for (let i = pillars.length - 1; i >= 0; i--) {
      const pl = pillars[i];
      const u = (now - pl.start) / pl.duration;
      if (u >= 1) { pillars.splice(i, 1); continue; }
      const fadeIn = Math.min(1, u / 0.14);
      const fadeOut = 1 - Math.max(0, (u - 0.36) / 0.64);
      const alpha = fadeIn * fadeOut;
      const w = pl.width * (0.78 + 0.44 * fadeIn) * (1 - u * 0.32);

      const g = ctx.createLinearGradient(pl.x, 0, pl.x, pl.yBottom);
      g.addColorStop(0, 'rgba(255, 240, 160, 0)');
      g.addColorStop(0.32, pl.colorOuter);
      g.addColorStop(0.88, pl.colorCore);
      g.addColorStop(1, 'rgba(255, 252, 220, 0)');

      ctx.save();
      ctx.globalAlpha = alpha * 0.88;
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(pl.x - w * 0.78, 0);
      ctx.lineTo(pl.x + w * 0.78, 0);
      ctx.lineTo(pl.x + w * 0.46, pl.yBottom);
      ctx.lineTo(pl.x - w * 0.46, pl.yBottom);
      ctx.closePath();
      ctx.fill();

      ctx.globalAlpha = alpha * 0.96;
      ctx.fillStyle = pl.colorCore;
      ctx.fillRect(pl.x - w * 0.13, 0, w * 0.26, pl.yBottom);
      ctx.restore();
    }

    // 4) Rotating Engraved Golden / Arcane / Prism Magic Rune Circles
    for (let i = runes.length - 1; i >= 0; i--) {
      const rn = runes[i];
      if (now < rn.start) continue;
      const u = (now - rn.start) / rn.duration;
      if (u >= 1) { runes.splice(i, 1); continue; }
      const ease = 1 - Math.pow(1 - u, 2.8);
      const r = rn.r0 + (rn.r1 - rn.r0) * ease;
      const alpha = Math.sin(Math.min(1, u * 1.1) * Math.PI) * 0.92;
      const rot = u * 2.4 * rn.dir;

      ctx.save();
      ctx.translate(rn.x, rn.y);
      ctx.scale(1, 0.72);
      ctx.rotate(rot);
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = rn.color;
      ctx.lineWidth = Math.max(1.4, 3.0 * (1 - u * 0.5));
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.76, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Inscribed geometric star polygon
      ctx.strokeStyle = rn.core;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      const pts = rn.points || 8;
      for (let k = 0; k <= pts; k++) {
        const a = (k * Math.PI * 2) / pts;
        const rad = k % 2 === 0 ? r * 0.96 : r * 0.62;
        if (k === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.stroke();
      ctx.restore();
    }

    // 5) 3-Layer High-Voltage Tesla Lightning Bolts + Plasma Rail Corridor
    for (let i = bolts.length - 1; i >= 0; i--) {
      const b = bolts[i];
      const u = (now - b.start) / b.duration;
      if (u >= 1) { bolts.splice(i, 1); continue; }

      if (now - b.lastJitter > 28) {
        b.lastJitter = now;
        const amp = b.mainJag * (1 - u * 0.30);
        b.mainPts = buildLightningPath(b.pStart.x, b.pStart.y, b.pEnd.x, b.pEnd.y, amp, 20);
        b.subPts = buildLightningPath(b.pStart.x, b.pStart.y, b.pEnd.x, b.pEnd.y, amp * 1.35, 16);
        b.violetPts = buildLightningPath(b.pStart.x, b.pStart.y, b.pEnd.x, b.pEnd.y, amp * 1.65, 12);
        b.forks = buildForks(b.mainPts, 7, Math.max(24, b.spanPx * 0.15));
      }

      const flicker = u < 0.76 ? (0.82 + 0.18 * Math.sin(u * 58)) : (1 - (u - 0.76) / 0.24);
      const alpha = Math.max(0, Math.min(1, flicker * (1 - u * 0.45)));
      const thick = 1 - u * 0.40;

      // Kinetic straight plasma rail flash core during initial strike (0..0.42)!
      if (b.railBeam && u < 0.45) {
        const railA = (1 - u / 0.45) * 0.82;
        ctx.save();
        ctx.globalAlpha = railA;
        ctx.strokeStyle = b.outerColor;
        ctx.lineWidth = 32 * (1 - u);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(b.pStart.x, b.pStart.y);
        ctx.lineTo(b.pEnd.x, b.pEnd.y);
        ctx.stroke();

        ctx.strokeStyle = b.coreColor;
        ctx.lineWidth = 8 * (1 - u);
        ctx.stroke();
        ctx.restore();
      }

      // Layer 1: Wide electric plasma sheath + violet ionization filament
      drawPolyline(ctx, b.mainPts, b.outerColor, 22 * thick, alpha * 0.58);
      if (b.violetPts) drawPolyline(ctx, b.violetPts, b.violetColor || 'rgba(192,132,252,0.68)', 3.6 * thick, alpha * 0.72);
      // Layer 2: Secondary crackling turquoise arc
      drawPolyline(ctx, b.subPts, b.midColor, 4.8 * thick, alpha * 0.78);
      // Recursive Tesla branches + sub-twigs
      for (let f = 0; f < b.forks.length; f++) {
        const fk = b.forks[f];
        const w = fk.weight || 1.0;
        drawPolyline(ctx, fk.pts, b.midColor, 3.6 * w * thick, alpha * 0.84);
        drawPolyline(ctx, fk.pts, b.coreColor, 1.4 * w * thick, alpha * 0.92);
      }
      // Layer 3: High-contrast blazing cyan-white main core
      drawPolyline(ctx, b.mainPts, b.midColor, 8.8 * thick, alpha * 0.96);
      drawPolyline(ctx, b.mainPts, b.coreColor, 3.2 * thick, alpha);
    }

    // 6) Stage-Local Curved Energy Ribbons (Rainbow Prism, Portal, Seeker)
    for (let i = comets.length - 1; i >= 0; i--) {
      const cm = comets[i];
      if (now < cm.start) continue;
      const u = Math.max(0, (now - cm.start) / cm.duration);
      if (u >= 1.28) { comets.splice(i, 1); continue; }
      const t = Math.min(1, u);
      const inv = 1 - t;
      const px = inv * inv * cm.x0 + 2 * inv * t * cm.cx + t * t * cm.x1;
      const py = inv * inv * cm.y0 + 2 * inv * t * cm.cy + t * t * cm.y1;

      if (u <= 1.0) {
        cm.trail.push({ x: px, y: py });
        if (Math.random() < 0.72) {
          emitSparks(px, py, 1, cm.rainbow ? ['#FFFFFF', '#FDE047', '#67E8F9', '#F472B6'] : ['#FFFFFF', '#FEF08A', '#FACC15'], 18, 72, 'star', 80);
        }
      }
      if (cm.trail.length > 16) cm.trail.shift();

      const tailAlpha = u > 1 ? Math.max(0, 1 - (u - 1) / 0.28) : 1;
      for (let k = 1; k < cm.trail.length; k++) {
        const frac = k / cm.trail.length;
        ctx.save();
        ctx.globalAlpha = frac * tailAlpha * 0.90;
        ctx.strokeStyle = cm.rainbow ? `hsl(${Math.round((now * 0.6 + k * 28) % 360)}, 95%, 64%)` : cm.colorOuter;
        ctx.lineWidth = 11 * frac;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cm.trail[k - 1].x, cm.trail[k - 1].y);
        ctx.lineTo(cm.trail[k].x, cm.trail[k].y);
        ctx.stroke();

        ctx.strokeStyle = cm.colorCore;
        ctx.lineWidth = 3.8 * frac;
        ctx.stroke();
        ctx.restore();
      }

      if (u <= 1.0) {
        const stamp = getOrbStamp(cm.colorOuter);
        ctx.drawImage(stamp, px - 22, py - 22, 44, 44);
        drawStar4(ctx, px, py, 15, 4.4, now * 0.014, '#FFFFFF', 0.98);
      }
    }

    // 7) Kinetic Radial Impact Speed-Lines
    for (let i = speedLines.length - 1; i >= 0; i--) {
      const sl = speedLines[i];
      const u = (now - sl.start) / sl.duration;
      if (u >= 1) { speedLines.splice(i, 1); continue; }
      const ease = 1 - Math.pow(1 - u, 2.5);
      const rA = sl.r0 + (sl.r1 - sl.r0) * ease * 0.55;
      const rB = sl.r0 + (sl.r1 - sl.r0) * ease;
      ctx.save();
      ctx.globalAlpha = (1 - u) * 0.92;
      ctx.strokeStyle = sl.color;
      ctx.lineWidth = sl.width * (1 - u * 0.5);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sl.x + Math.cos(sl.ang) * rA, sl.y + Math.sin(sl.ang) * rA);
      ctx.lineTo(sl.x + Math.cos(sl.ang) * rB, sl.y + Math.sin(sl.ang) * rB);
      ctx.stroke();
      ctx.restore();
    }

    // 8) Expanding Magic Shock-Rings & Impact Star-Flares
    for (let i = rings.length - 1; i >= 0; i--) {
      const rg = rings[i];
      if (now < rg.start) continue;
      const u = (now - rg.start) / rg.duration;
      if (u >= 1) { rings.splice(i, 1); continue; }
      const ease = 1 - Math.pow(1 - u, 3);
      const r = rg.r0 + (rg.r1 - rg.r0) * ease;
      const alpha = 1 - u;

      ctx.save();
      ctx.globalAlpha = alpha * 0.88;
      ctx.strokeStyle = rg.color;
      ctx.lineWidth = Math.max(1.5, 6.8 * (1 - u));
      ctx.beginPath();
      ctx.ellipse(rg.x, rg.y, r, r * 0.72, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = rg.core;
      ctx.lineWidth = Math.max(1, 2.4 * (1 - u));
      ctx.stroke();
      ctx.restore();

      if (rg.star && u < 0.76) {
        const sAlpha = 1 - u / 0.76;
        drawStar4(ctx, rg.x, rg.y, r * 0.62, r * 0.14, u * 1.6, rg.core, sAlpha * 0.96);
      }
    }

    // 9) Incandescent Sparks & 4-Point Royal Stars
    for (let i = sparks.length - 1; i >= 0; i--) {
      const sp = sparks[i];
      const u = (now - sp.start) / sp.duration;
      if (u >= 1) { sparks.splice(i, 1); continue; }
      sp.vy += sp.gravity * dt;
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.vx *= Math.pow(0.28, dt);
      sp.rot += sp.vrot * dt;
      const alpha = 1 - u * u;

      if (sp.shape === 'star') {
        const sz = sp.size * (1 - u * 0.55);
        drawStar4(ctx, sp.x, sp.y, sz * 1.5, sz * 0.40, sp.rot, sp.color, alpha);
      } else {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = sp.color;
        ctx.lineWidth = sp.size * (1 - u * 0.45);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(sp.x, sp.y);
        ctx.lineTo(sp.x - sp.vx * 0.042, sp.y - sp.vy * 0.042);
        ctx.stroke();
        ctx.restore();
      }
    }

    ctx.restore();

    // 10) LIVE 3D-PROJECTED BOARD MECHANIC OVERLAYS (BLAST PREVIEW, PORTALS, RELICS, BOMB FUSES, ELECTRIC ARCS, JOKER GLINTS!)
    if (overlays) {
      if (overlays.goldTiles && overlays.goldTiles.length) {
        const pulse = 0.82 + 0.18 * Math.sin(now * 0.0055);
        overlays.goldTiles.forEach((gt) => {
          if (gt.occupied) return;
          const p = projectWorldPoint(gt.x, 0.03, gt.z);
          if (!p) return;
          const sz = Math.max(11, Math.min(17, cw * 0.042));
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.globalAlpha = 0.94 * pulse;
          ctx.font = `700 ${Math.round(sz)}px Fredoka, Nunito, sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.lineJoin = 'round';
          ctx.strokeStyle = '#3B1B04';
          ctx.lineWidth = 3.6;
          ctx.strokeText('x2', 0, 0);
          ctx.fillStyle = '#FFF5B8';
          ctx.fillText('x2', 0, 0);
          drawStar4(ctx, sz * 0.95, -sz * 0.65, 4.8 * pulse, 1.3, now * 0.004, '#FFF8D0', 0.85 * pulse);
          ctx.restore();
        });
      }

      if (overlays.blastPreview && overlays.blastPreview.cells && overlays.blastPreview.cells.length) {
        const bp = overlays.blastPreview;
        const pulse = 0.72 + 0.28 * Math.sin(now * 0.011);
        const styles = {
          bomb:     { fill: `rgba(249, 115, 22, ${(0.24 * pulse).toFixed(3)})`, stroke: `rgba(254, 215, 102, ${(0.92 * pulse).toFixed(3)})`, originStroke: '#FFFBEB' },
          electric: { fill: `rgba(20, 212, 206, ${(0.23 * pulse).toFixed(3)})`, stroke: `rgba(103, 255, 245, ${(0.94 * pulse).toFixed(3)})`, originStroke: '#FFFFFF' },
          prism:    { fill: `rgba(192, 132, 252, ${(0.25 * pulse).toFixed(3)})`, stroke: `rgba(253, 224, 71, ${(0.94 * pulse).toFixed(3)})`, originStroke: '#FFFFFF' },
          seeker:   { fill: `rgba(250, 204, 21, ${(0.26 * pulse).toFixed(3)})`, stroke: `rgba(255, 245, 179, ${(0.96 * pulse).toFixed(3)})`, originStroke: '#FF5A70' }
        };
        const st = styles[bp.theme] || styles.bomb;
        const pad = 0.48;
        ctx.save();
        bp.cells.forEach((cell) => {
          const c0 = projectWorldPoint(cell.x - pad, 0.05, cell.z - pad);
          const c1 = projectWorldPoint(cell.x + pad, 0.05, cell.z - pad);
          const c2 = projectWorldPoint(cell.x + pad, 0.05, cell.z + pad);
          const c3 = projectWorldPoint(cell.x - pad, 0.05, cell.z + pad);
          if (!c0 || !c1 || !c2 || !c3) return;
          ctx.beginPath();
          ctx.moveTo(c0.x, c0.y);
          ctx.lineTo(c1.x, c1.y);
          ctx.lineTo(c2.x, c2.y);
          ctx.lineTo(c3.x, c3.y);
          ctx.closePath();
          ctx.fillStyle = st.fill;
          ctx.fill();
          ctx.strokeStyle = cell.isOrigin ? st.originStroke : st.stroke;
          ctx.lineWidth = cell.isOrigin ? 3.0 : 2.1;
          ctx.lineJoin = 'round';
          ctx.stroke();

          if (!cell.isOrigin) {
            const pCen = projectWorldPoint(cell.x, 0.07, cell.z);
            if (pCen) drawStar4(ctx, pCen.x, pCen.y, 6.5 * pulse, 1.8, now * 0.004, st.originStroke, 0.65 * pulse);
          }
        });
        ctx.restore();
      }

      if (overlays.portals && overlays.portals.length) {
        overlays.portals.forEach((pt, idx) => {
          const p = projectWorldPoint(pt.x, 0.04, pt.z);
          if (!p) return;
          const isA = idx === 0;
          const colOuter = isA ? '#38BDF8' : '#E879F9';
          const colInner = isA ? '#BAE6FD' : '#F5D0FE';
          const rx = Math.max(15, cw * 0.078) * (pt.occupied ? 1.12 : 1.0);
          const ry = rx * 0.72;
          const pulse = 0.88 + 0.12 * Math.sin(now * 0.005 + idx * 1.8);

          ctx.save();
          ctx.globalAlpha = pt.occupied ? 0.34 : 0.96;
          const grad = ctx.createRadialGradient(p.x, p.y, 2, p.x, p.y, rx * 1.2);
          grad.addColorStop(0, isA ? 'rgba(186,230,253,0.72)' : 'rgba(245,208,254,0.72)');
          grad.addColorStop(0.55, isA ? 'rgba(14,165,233,0.44)' : 'rgba(192,38,211,0.44)');
          grad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.ellipse(p.x, p.y, rx * 1.2 * pulse, ry * 1.2 * pulse, 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = colOuter;
          ctx.lineWidth = pt.occupied ? 2.4 : 3;
          ctx.beginPath();
          ctx.ellipse(p.x, p.y, rx * pulse, ry * pulse, 0, 0, Math.PI * 2);
          ctx.stroke();

          if (!pt.occupied) {
            ctx.strokeStyle = colInner;
            ctx.lineWidth = 2;
            ctx.setLineDash([7, 6]);
            ctx.lineDashOffset = -(now * 0.032) * (isA ? 1 : -1);
            ctx.beginPath();
            ctx.ellipse(p.x, p.y, rx * 0.66, ry * 0.66, 0, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.restore();
        });
      }

      if (overlays.relicBadges && overlays.relicBadges.length) {
        overlays.relicBadges.forEach((rb) => {
          const p = projectWorldPoint(rb.x, rb.y + 0.50, rb.z);
          if (!p) return;
          const sc = Math.max(0.75, cw / 420);
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.scale(sc, sc);
          ctx.fillStyle = '#FFF5B3';
          ctx.strokeStyle = '#5C2404';
          ctx.lineWidth = 2.4;
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(-11, 7);
          ctx.lineTo(-13, -6);
          ctx.lineTo(-5, 0);
          ctx.lineTo(0, -10);
          ctx.lineTo(5, 0);
          ctx.lineTo(13, -6);
          ctx.lineTo(11, 7);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#E11D38';
          ctx.beginPath();
          ctx.moveTo(0, -3); ctx.lineTo(3.4, 1.5); ctx.lineTo(0, 5.2); ctx.lineTo(-3.4, 1.5);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        });
      }

      if (overlays.relicExits && overlays.relicExits.length) {
        const bob = Math.sin(now * 0.0065) * 4;
        overlays.relicExits.forEach((ex) => {
          const p = projectWorldPoint(ex.x, 0.04, ex.z + 0.56);
          if (!p) return;
          ctx.save();
          ctx.translate(p.x, p.y + bob);
          ctx.strokeStyle = '#542105';
          ctx.lineWidth = 5.5;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath(); ctx.moveTo(-9, -4); ctx.lineTo(0, 5); ctx.lineTo(9, -4); ctx.stroke();
          ctx.strokeStyle = '#FFE45E';
          ctx.lineWidth = 2.8;
          ctx.beginPath(); ctx.moveTo(-9, -4); ctx.lineTo(0, 5); ctx.lineTo(9, -4); ctx.stroke();
          ctx.restore();
        });
      }

      if (overlays.countdowns && overlays.countdowns.length) {
        overlays.countdowns.forEach((cd) => {
          const p = projectWorldPoint(cd.x, cd.y + 0.52, cd.z);
          if (!p) return;
          const urgent = cd.num <= 2;
          const sc = urgent ? (1.0 + 0.12 * Math.sin(now * 0.014)) : 1.0;
          const r = Math.max(12, cw * 0.038) * sc;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.fillStyle = urgent ? '#DC2626' : '#26120A';
          ctx.strokeStyle = urgent ? '#FEF08A' : '#F5B82E';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#FFFFFF';
          ctx.font = `700 ${Math.round(r * 1.25)}px Fredoka, Nunito, sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(String(cd.num), 0, 1);
          ctx.restore();
        });
      }

      if (overlays.bombFuses && overlays.bombFuses.length) {
        const tSec = now * 0.001;
        overlays.bombFuses.forEach((bf) => {
          const p = projectWorldPoint(bf.x, bf.y, bf.z);
          if (!p) return;
          const unitPx = Math.max(28, (p.scale || 34) * 1.62) * (bf.sc || 1);
          const outerR = unitPx * 0.285;
          const coreR = unitPx * 0.094;
          const flicker = 0.92 + 0.10 * Math.sin(tSec * 22.0 + bf.seed * 5.0);

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.globalCompositeOperation = 'lighter';
          const haloR = outerR * 1.45 * flicker;
          const haloStamp = getOrbStamp('rgba(255, 138, 22, 0.56)');
          ctx.globalAlpha = 0.78;
          ctx.drawImage(haloStamp, -haloR, -coreR * 0.2 - haloR, haloR * 2, haloR * 2);
          ctx.globalAlpha = 1;

          const sway = Math.sin(tSec * 15.0 + bf.seed * 4.0) * coreR * 0.32;
          const fH = outerR * (0.98 + 0.16 * Math.sin(tSec * 19.0 + bf.seed));
          const fW = coreR * (1.28 + 0.12 * flicker);
          const flGrad = ctx.createRadialGradient(sway * 0.25, -coreR * 0.35, coreR * 0.15, sway * 0.4, -fH * 0.38, fH * 1.05);
          flGrad.addColorStop(0, 'rgba(255, 254, 232, 0.98)');
          flGrad.addColorStop(0.32, 'rgba(255, 214, 72, 0.92)');
          flGrad.addColorStop(0.68, 'rgba(255, 108, 16, 0.64)');
          flGrad.addColorStop(1, 'rgba(220, 32, 8, 0)');
          ctx.fillStyle = flGrad;
          ctx.beginPath();
          ctx.moveTo(0, coreR * 0.85);
          ctx.bezierCurveTo(-fW * 1.25, coreR * 0.2, -fW * 0.95, -fH * 0.55, sway, -fH * 1.05);
          ctx.bezierCurveTo(fW * 0.95, -fH * 0.55, fW * 1.25, coreR * 0.2, 0, coreR * 0.85);
          ctx.closePath();
          ctx.fill();

          const coreDrawR = coreR * 0.95;
          const coreStamp = getOrbStamp('rgba(255, 200, 68, 0.82)');
          ctx.drawImage(coreStamp, -coreDrawR, -coreDrawR, coreDrawR * 2, coreDrawR * 2);

          ctx.lineCap = 'round';
          for (let s = 0; s < 5; s++) {
            const ph = (tSec * 2.25 + s * 0.20 + bf.seed * 0.41) % 1;
            const ang = -2.35 + s * 0.48 + Math.sin(bf.seed + s * 3.1) * 0.28;
            const vx = Math.cos(ang) * outerR * 1.65;
            const vy = Math.sin(ang) * outerR * 1.55;
            const grav = outerR * 1.35;
            const x1 = vx * ph;
            const y1 = vy * ph + grav * ph * ph;
            const ph0 = Math.max(0, ph - 0.14);
            const x0 = vx * ph0;
            const y0 = vy * ph0 + grav * ph0 * ph0;
            ctx.globalAlpha = Math.max(0, (1 - ph) * 0.92);
            ctx.strokeStyle = ph < 0.35 ? '#FFFBEB' : (ph < 0.70 ? '#FCD34D' : '#FB923C');
            ctx.lineWidth = Math.max(1.0, coreR * 0.24 * (1 - ph * 0.55));
            ctx.beginPath();
            ctx.moveTo(x0, y0);
            ctx.lineTo(x1, y1);
            ctx.stroke();
          }
          ctx.restore();
        });
      }

      if (overlays.electricCubes && overlays.electricCubes.length) {
        const tSec = now * 0.001;
        const snapStep = Math.floor(now / 52);
        const hash = (n) => {
          const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
          return s - Math.floor(s);
        };

        overlays.electricCubes.forEach((ec) => {
          const pCen = projectWorldPoint(ec.x, ec.y + 0.26 * ec.sc, ec.z);
          if (!pCen) return;
          const isH = ec.axis === 'h';
          const pA = isH
            ? projectWorldPoint(ec.x - 0.53 * ec.sc, ec.y + 0.16 * ec.sc, ec.z)
            : projectWorldPoint(ec.x, ec.y + 0.16 * ec.sc, ec.z - 0.53 * ec.sc);
          const pB = isH
            ? projectWorldPoint(ec.x + 0.53 * ec.sc, ec.y + 0.16 * ec.sc, ec.z)
            : projectWorldPoint(ec.x, ec.y + 0.16 * ec.sc, ec.z + 0.53 * ec.sc);
          if (!pA || !pB) return;

          const unitPx = Math.max(30, (pCen.scale || 34) * 1.62) * (ec.sc || 1);
          const pulse = 0.86 + 0.16 * Math.sin(tSec * 7.6 + ec.seed);

          ctx.save();
          ctx.globalCompositeOperation = 'lighter';

          const coreR = Math.max(10, unitPx * 0.30) * pulse;
          const elecStamp = getOrbStamp('rgba(20, 248, 224, 0.48)');
          ctx.globalAlpha = 0.28;
          ctx.drawImage(elecStamp, pCen.x - coreR, pCen.y - coreR, coreR * 2, coreR * 2);

          const tipR = Math.max(4.5, unitPx * 0.13) * pulse;
          const tipDrawR = tipR * 1.4;
          [pA, pB].forEach((ep, idx) => {
            ctx.globalAlpha = 0.76;
            ctx.drawImage(elecStamp, ep.x - tipDrawR, ep.y - tipDrawR, tipDrawR * 2, tipDrawR * 2);
            const tw = 0.55 + 0.45 * Math.sin(tSec * 8.5 + ec.seed + idx * 1.9);
            drawStar4(ctx, ep.x, ep.y, tipR * 0.85 * tw, tipR * 0.18 * tw, tSec * 1.4 + idx, '#E8FFFF', 0.78 * tw);
          });
          ctx.globalAlpha = 1;

          const dx = pB.x - pA.x, dy = pB.y - pA.y;
          const len = Math.hypot(dx, dy) || 1;
          const nx = -dy / len, ny = dx / len;
          const segs = 8;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';

          for (let strand = 0; strand < 2; strand++) {
            const pts = [];
            const arcKey = snapStep * 13.7 + ec.seed * 7.3 + strand * 31.1;
            const amp = strand === 0 ? 0.12 : 0.088;
            const lift = strand === 0 ? -0.065 : 0.025;
            for (let k = 0; k <= segs; k++) {
              const u = k / segs;
              const env = Math.sin(u * Math.PI);
              const jag = (hash(arcKey + k * 4.19) - 0.5) * unitPx * amp * env;
              pts.push({
                x: pA.x + dx * u + nx * jag,
                y: pA.y + dy * u + ny * jag + unitPx * lift * env
              });
            }
            ctx.strokeStyle = strand === 0 ? 'rgba(18, 248, 234, 0.62)' : 'rgba(56, 232, 255, 0.36)';
            ctx.lineWidth = Math.max(1.8, unitPx * (strand === 0 ? 0.050 : 0.030));
            ctx.beginPath();
            ctx.moveTo(pts[0].x, pts[0].y);
            for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k].x, pts[k].y);
            ctx.stroke();

            ctx.strokeStyle = strand === 0 ? 'rgba(245, 255, 255, 0.96)' : 'rgba(204, 255, 252, 0.76)';
            ctx.lineWidth = Math.max(0.9, unitPx * (strand === 0 ? 0.019 : 0.012));
            ctx.stroke();

            if (strand === 0 && hash(arcKey + 99.1) > 0.30) {
              const fi = 2 + Math.floor(hash(arcKey + 51.3) * 4);
              const fp = pts[fi];
              const side = hash(arcKey + 17.7) > 0.5 ? 1 : -1;
              const bLen = unitPx * (0.14 + 0.09 * hash(arcKey + 63.2));
              const mx = fp.x + nx * side * bLen * 0.52 + (hash(arcKey + 8.4) - 0.5) * 4;
              const my = fp.y + ny * side * bLen * 0.52 + (hash(arcKey + 12.6) - 0.5) * 4;
              const ex = fp.x + nx * side * bLen;
              const ey = fp.y + ny * side * bLen;
              ctx.strokeStyle = 'rgba(42, 250, 240, 0.70)';
              ctx.lineWidth = Math.max(1.2, unitPx * 0.024);
              ctx.beginPath();
              ctx.moveTo(fp.x, fp.y); ctx.lineTo(mx, my); ctx.lineTo(ex, ey);
              ctx.stroke();
            }
          }
          ctx.restore();
        });
      }

      if (overlays.jokerGems && overlays.jokerGems.length) {
        const tSec = now * 0.001;
        overlays.jokerGems.forEach((jg) => {
          const pCen = projectWorldPoint(jg.x, jg.y + 0.24, jg.z);
          if (!pCen) return;
          const unitPx = Math.max(28, (pCen.scale || 34) * 1.62) * (jg.sc || 1);
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          const glints = [
            { ox: -0.18, oy: -0.16, sp: 2.3, ph: 0.0, col: '#FFFFFF' },
            { ox:  0.22, oy: -0.05, sp: 2.9, ph: 2.1, col: '#FFF4B8' }
          ];
          glints.forEach((gl) => {
            const tw = Math.pow(0.5 + 0.5 * Math.sin(tSec * gl.sp + jg.seed + gl.ph), 3.0);
            if (tw < 0.08) return;
            const gx = pCen.x + gl.ox * unitPx;
            const gy = pCen.y + gl.oy * unitPx;
            const gr = unitPx * (0.09 + 0.11 * tw);
            drawStar4(ctx, gx, gy, gr, gr * 0.18, tSec * 0.7 + gl.ph, gl.col, tw * 0.94);
          });
          ctx.restore();
        });
      }
    }

    // 11) 3D-PROJECTED COMIC FLOATING COMBO CALLOUTS
    if (floatTexts.length) {
      for (let i = floatTexts.length - 1; i >= 0; i--) {
        const ft = floatTexts[i];
        const u = (now - ft.start) / ft.duration;
        if (u >= 1) { floatTexts.splice(i, 1); continue; }

        let sc = ft.scale;
        if (u < 0.14) {
          const k = u / 0.14;
          sc *= 0.35 + k * 0.90;
        } else if (u < 0.28) {
          const k = (u - 0.14) / 0.14;
          sc *= 1.25 - k * 0.25;
        } else {
          sc *= 1.0 + Math.sin((u - 0.28) * Math.PI) * 0.04;
        }
        const alpha = u < 0.68 ? 1 : Math.max(0, 1 - (u - 0.68) / 0.32);
        const riseY = -44 * (1 - Math.pow(1 - u, 2.2));
        const fontSize = Math.round(Math.max(17, Math.min(25, cw * 0.062)));

        ctx.save();
        ctx.translate(ft.x, ft.y + riseY);
        ctx.scale(sc, sc);
        ctx.globalAlpha = alpha;
        ctx.font = `700 ${fontSize}px Fredoka, Nunito, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.lineJoin = 'round';

        ctx.fillStyle = 'rgba(20, 8, 2, 0.55)';
        ctx.fillText(ft.text, 0, 3.5);

        ctx.strokeStyle = ft.pal.stroke;
        ctx.lineWidth = 6.2;
        ctx.strokeText(ft.text, 0, 0);

        const tg = ctx.createLinearGradient(0, -fontSize * 0.55, 0, fontSize * 0.55);
        tg.addColorStop(0, ft.pal.top);
        tg.addColorStop(0.48, ft.pal.mid);
        tg.addColorStop(1, ft.pal.bot);
        ctx.fillStyle = tg;
        ctx.fillText(ft.text, 0, 0);

        ctx.fillStyle = 'rgba(255, 255, 255, 0.34)';
        ctx.fillText(ft.text, 0, -1.2);
        ctx.restore();
      }
    }
  }

  return {
    spawnLightningBolt,
    spawnScepterComet,
    spawnFoxStaffBeam,
    spawnScepterStrike,
    spawnBombBlastFX,
    spawnGemPopFX,
    spawnShellShatterFX,
    spawnChestOpenFX,
    spawnLandingDust,
    spawnRainbowRibbon,
    spawnCollectOrb,
    spawnFireworkArc,
    spawnHammerStrike,
    spawnShuffleSwirl,
    spawnPortalWarp,
    spawnChainBreak,
    spawnVineBurst,
    spawnRelicEscape,
    spawnSeekerFlight,
    spawnBossHitBolt,
    spawnBossCounterBolt,
    spawnFeverBurst,
    spawnFloatingText,
    setFxTheme,
    spawnThemeBurst,
    updateAndRender,
    invalidateLayout,
    hasActive,
    clear
  };
};
