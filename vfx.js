// ============================================================================
// KRAL KÜP 3D — CINEMATIC 60 FPS ADDITIVE MAGIC VFX OVERLAY ENGINE
// Crackling multi-branch electric lightning bolts, Royal Golden Scepter
// flying comets + celestial sunbeam pillars, rainbow prism ribbons & bomb bloom
// ============================================================================

window.createKralVFX = function createKralVFX(fxCanvas, stageWrap, projectWorldPoint) {
  const ctx = fxCanvas.getContext('2d');
  let bolts = [];     // Crackling forked electric lightning arcs
  let comets = [];    // Flying golden comets / curved energy ribbons
  let pillars = [];   // Descending celestial golden sunbeams
  let rings = [];     // Expanding glowing radial shock-rings & star-flares
  let sparks = [];    // Velocity-streaking incandescent sparks & royal stars
  let floatTexts = []; // 3D-projected comic floating combo callouts
  let lastTs = 0;

  function resize() {
    const cw = stageWrap.clientWidth || 320;
    const ch = stageWrap.clientHeight || 280;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(cw * dpr));
    const h = Math.max(1, Math.round(ch * dpr));
    if (fxCanvas.width !== w || fxCanvas.height !== h) {
      fxCanvas.width = w;
      fxCanvas.height = h;
    }
    return { cw, ch, dpr };
  }

  // Generate jagged polyline with fractal midpoint displacement
  function buildLightningPath(x1, y1, x2, y2, jag, steps = 16) {
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len;
    const pts = [{ x: x1, y: y1 }];
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const env = Math.sin(t * Math.PI); // pin endpoints cleanly
      const offset = (Math.random() - 0.5) * 2 * jag * env;
      pts.push({
        x: x1 + dx * t + nx * offset,
        y: y1 + dy * t + ny * offset
      });
    }
    pts.push({ x: x2, y: y2 });
    return pts;
  }

  function buildForks(mainPts, count, forkLen) {
    const forks = [];
    for (let i = 0; i < count; i++) {
      const idx = 2 + Math.floor(Math.random() * Math.max(1, mainPts.length - 4));
      const p = mainPts[idx];
      const next = mainPts[Math.min(mainPts.length - 1, idx + 1)];
      const baseAng = Math.atan2(next.y - p.y, next.x - p.x);
      const ang = baseAng + (Math.random() > 0.5 ? 1 : -1) * (0.42 + Math.random() * 0.55);
      const fl = forkLen * (0.55 + Math.random() * 0.65);
      forks.push(buildLightningPath(p.x, p.y, p.x + Math.cos(ang) * fl, p.y + Math.sin(ang) * fl, fl * 0.22, 6));
    }
    return forks;
  }

  function drawStar4(x, y, rOuter, rInner, rot, fillStyle, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = fillStyle;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const r = i % 2 === 0 ? rOuter : rInner;
      const a = (i * Math.PI) / 4;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function emitSparks(x, y, count, palette, speedMin = 70, speedMax = 240, shape = 'streak') {
    const now = performance.now();
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = speedMin + Math.random() * (speedMax - speedMin);
      sparks.push({
        x: x + (Math.random() - 0.5) * 8,
        y: y + (Math.random() - 0.5) * 8,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - (shape === 'star' ? 40 : 15),
        size: shape === 'star' ? (4 + Math.random() * 5.5) : (1.8 + Math.random() * 2.4),
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 7,
        color: palette[i % palette.length],
        shape,
        gravity: shape === 'star' ? 160 : 280,
        start: now,
        duration: 280 + Math.random() * 280
      });
    }
  }

  // ---- 1) CRACKLING HIGH-VOLTAGE LIGHTNING BOLT (H or V row/col clear!) ----
  function spawnLightningBolt(worldX, worldZ, axis, boardHalfSpan) {
    const now = performance.now();
    const pStart = axis === 'h'
      ? projectWorldPoint(-boardHalfSpan * 0.96, 0.58, worldZ)
      : projectWorldPoint(worldX, 0.58, -boardHalfSpan * 0.96);
    const pEnd = axis === 'h'
      ? projectWorldPoint(boardHalfSpan * 0.96, 0.58, worldZ)
      : projectWorldPoint(worldX, 0.58, boardHalfSpan * 0.96);
    const pOrigin = projectWorldPoint(worldX, 0.58, worldZ);
    if (!pStart || !pEnd || !pOrigin) return;

    const spanPx = Math.hypot(pEnd.x - pStart.x, pEnd.y - pStart.y);
    const mainJag = Math.max(12, spanPx * 0.068);
    const mainPts = buildLightningPath(pStart.x, pStart.y, pEnd.x, pEnd.y, mainJag, 18);
    const subPts = buildLightningPath(pStart.x, pStart.y, pEnd.x, pEnd.y, mainJag * 1.25, 14);
    const forks = buildForks(mainPts, 5, Math.max(22, spanPx * 0.14));

    bolts.push({
      pStart, pEnd, pOrigin,
      mainJag, spanPx,
      mainPts, subPts, forks,
      lastJitter: now,
      start: now,
      duration: 460,
      outerColor: 'rgba(12, 206, 212, 0.56)',
      midColor: 'rgba(108, 255, 244, 0.96)',
      coreColor: '#FFFFFF'
    });

    // Blazing origin electric nova + sparks along the entire bolt path
    rings.push({
      x: pOrigin.x, y: pOrigin.y,
      r0: 8, r1: 68,
      color: '#2DD4BF', core: '#ECFEFF',
      star: true, start: now, duration: 360
    });

    const elecColors = ['#FFFFFF', '#CCFBF1', '#2DD4BF', '#67E8F9'];
    emitSparks(pOrigin.x, pOrigin.y, 16, elecColors, 90, 270, 'streak');
    for (let k = 0; k < 4; k++) {
      const t = (k + 0.5) / 4;
      const sx = pStart.x + (pEnd.x - pStart.x) * t;
      const sy = pStart.y + (pEnd.y - pStart.y) * t;
      emitSparks(sx, sy, 7, elecColors, 55, 180, 'streak');
      rings.push({
        x: sx, y: sy, r0: 4, r1: 30,
        color: '#38BDF8', core: '#E0F2FE',
        star: false, start: now + k * 22, duration: 240
      });
    }
  }

  // ---- 2) ROYAL GOLDEN SCEPTER: FLYING COMET + CELESTIAL SUNBEAMS ----
  function getKingSourceInStage(kingBtnEl) {
    const stageRect = stageWrap.getBoundingClientRect();
    if (kingBtnEl) {
      const kr = kingBtnEl.getBoundingClientRect();
      if (kr.width > 0 && kr.height > 0) {
        return {
          x: kr.left + kr.width * 0.22 - stageRect.left,
          y: kr.top + kr.height * 0.28 - stageRect.top
        };
      }
    }
    return { x: stageRect.width * 0.85, y: 12 };
  }

  function spawnScepterComet(kingBtnEl, targetWorldX, targetWorldZ, durationMs = 260) {
    const now = performance.now();
    const src = getKingSourceInStage(kingBtnEl);
    const dst = projectWorldPoint(targetWorldX, 0.62, targetWorldZ);
    if (!dst) return;

    // Graceful high royal arc from King to target
    const ctrlX = (src.x + dst.x) * 0.5;
    const ctrlY = Math.min(src.y, dst.y) - 65;

    comets.push({
      x0: src.x, y0: src.y,
      cx: ctrlX, cy: ctrlY,
      x1: dst.x, y1: dst.y,
      colorOuter: 'rgba(245, 158, 11, 0.65)',
      colorCore: '#FFFBEB',
      trail: [],
      start: now,
      duration: durationMs
    });

    // Launch sparkle burst at King's hand
    emitSparks(src.x, src.y, 12, ['#FFF7B2', '#FACC15', '#FB923C'], 40, 140, 'star');
  }

  // Direct high-energy golden magic beam fired from Fox's royal staff crystal down onto a 3D cube!
  function spawnFoxStaffBeam(kingBtnEl, targetWorldX, targetWorldZ, colorOuter = 'rgba(250, 204, 21, 0.70)', colorMid = 'rgba(255, 245, 168, 0.96)') {
    const now = performance.now();
    const src = getKingSourceInStage(kingBtnEl);
    const dst = projectWorldPoint(targetWorldX, 0.56, targetWorldZ);
    if (!dst) return;

    const spanPx = Math.hypot(dst.x - src.x, dst.y - src.y);
    const mainJag = Math.max(9, Math.min(22, spanPx * 0.048));
    const mainPts = buildLightningPath(src.x, src.y, dst.x, dst.y, mainJag, 16);
    const subPts = buildLightningPath(src.x, src.y, dst.x, dst.y, mainJag * 1.25, 12);
    const forks = buildForks(mainPts, 3, Math.max(16, spanPx * 0.10));

    bolts.push({
      pStart: src, pEnd: dst, pOrigin: dst,
      mainJag, spanPx,
      mainPts, subPts, forks,
      lastJitter: now,
      start: now,
      duration: 410,
      outerColor: colorOuter,
      midColor: colorMid,
      coreColor: '#FFFFFF'
    });

    rings.push({
      x: dst.x, y: dst.y,
      r0: 8, r1: 58,
      color: colorMid, core: '#FFFFFF',
      star: true, start: now, duration: 360
    });
    emitSparks(dst.x, dst.y, 14, ['#FFFFFF', '#FEF08A', '#FACC15', '#FB923C'], 65, 220, 'star');
  }

  function spawnScepterStrike(worldX, worldZ, isBombGift = false) {
    const now = performance.now();
    const pFloor = projectWorldPoint(worldX, 0.08, worldZ);
    const pTop = projectWorldPoint(worldX, 0.60, worldZ);
    if (!pFloor || !pTop) return;

    // Descending golden celestial sunbeam column!
    pillars.push({
      x: pFloor.x,
      yBottom: pFloor.y + 4,
      width: isBombGift ? 42 : 34,
      colorOuter: isBombGift ? 'rgba(251, 146, 60, 0.55)' : 'rgba(250, 204, 21, 0.55)',
      colorCore: '#FFFDE7',
      start: now,
      duration: isBombGift ? 520 : 420
    });

    // Radiant golden magic circle + star flare
    rings.push({
      x: pFloor.x, y: pFloor.y,
      r0: 6, r1: isBombGift ? 54 : 44,
      color: '#FACC15', core: '#FFFBEB',
      star: true, start: now, duration: 380
    });

    // Shower of royal 4-point gold stars & golden sparks
    const goldPal = ['#FFFFFF', '#FEF08A', '#FACC15', '#F59E0B'];
    emitSparks(pTop.x, pTop.y, isBombGift ? 16 : 12, goldPal, 65, 210, 'star');
    emitSparks(pTop.x, pTop.y, 10, goldPal, 80, 240, 'streak');
  }

  // ---- 3) SUN BOMB FIERY BLOOM + RAINBOW PRISM ARCS ----
  function spawnBombBlastFX(worldX, worldZ, big = false) {
    const now = performance.now();
    const p = projectWorldPoint(worldX, 0.45, worldZ);
    if (!p) return;

    rings.push({
      x: p.x, y: p.y,
      r0: 10, r1: big ? 135 : 96,
      color: '#F97316', core: '#FEF08A',
      star: true, start: now, duration: big ? 460 : 380
    });
    const firePal = ['#FFFFFF', '#FEF08A', '#FBBF24', '#F97316', '#EF4444'];
    emitSparks(p.x, p.y, big ? 28 : 20, firePal, 110, big ? 360 : 280, 'streak');
    emitSparks(p.x, p.y, big ? 14 : 9, ['#FFFBEB', '#FDE047'], 70, 210, 'star');
  }

  function spawnRainbowRibbon(fromX, fromZ, toX, toZ, hueCss) {
    const now = performance.now();
    const src = projectWorldPoint(fromX, 0.58, fromZ);
    const dst = projectWorldPoint(toX, 0.55, toZ);
    if (!src || !dst) return;
    const midX = (src.x + dst.x) * 0.5 + (Math.random() - 0.5) * 36;
    const midY = Math.min(src.y, dst.y) - 38 - Math.random() * 24;
    comets.push({
      x0: src.x, y0: src.y,
      cx: midX, cy: midY,
      x1: dst.x, y1: dst.y,
      colorOuter: hueCss || 'rgba(168, 85, 247, 0.72)',
      colorCore: '#FFFFFF',
      trail: [],
      start: now,
      duration: 240
    });
    emitSparks(dst.x, dst.y, 10, ['#FFFFFF', '#FDE047', '#67E8F9', '#F472B6'], 60, 190, 'star');
  }

  // ---- 4) FLYING GOAL COLLECT SPARKLE ORB (3D Cube -> Floating Objective Badge) ----
  function spawnCollectOrb(worldX, worldZ, targetEl, colorCss) {
    const now = performance.now();
    const src = projectWorldPoint(worldX, 0.56, worldZ);
    if (!src) return;
    const stageRect = stageWrap.getBoundingClientRect();
    let tx = stageRect.width * 0.45, ty = -10;
    if (targetEl) {
      const tr = targetEl.getBoundingClientRect();
      if (tr.width > 0 && tr.height > 0) {
        tx = tr.left + tr.width * 0.5 - stageRect.left;
        ty = tr.top + tr.height * 0.5 - stageRect.top;
      }
    }
    const ctrlX = (src.x + tx) * 0.5 + (Math.random() - 0.5) * 44;
    const ctrlY = Math.min(src.y, ty) - 24;
    comets.push({
      x0: src.x, y0: src.y,
      cx: ctrlX, cy: ctrlY,
      x1: tx, y1: ty,
      colorOuter: colorCss || 'rgba(250, 204, 21, 0.85)',
      colorCore: '#FFFFFF',
      trail: [],
      start: now,
      duration: 300
    });
  }

  // ---- 5) VICTORY FIREWORK LAUNCH (From Moves Crest / Top to Board Cell) ----
  function spawnFireworkArc(sourceEl, targetWorldX, targetWorldZ, durationMs = 200) {
    const now = performance.now();
    const stageRect = stageWrap.getBoundingClientRect();
    let sx = stageRect.width * 0.82, sy = -12;
    if (sourceEl) {
      const sr = sourceEl.getBoundingClientRect();
      if (sr.width > 0 && sr.height > 0) {
        sx = sr.left + sr.width * 0.5 - stageRect.left;
        sy = sr.top + sr.height * 0.5 - stageRect.top;
      }
    }
    const dst = projectWorldPoint(targetWorldX, 0.58, targetWorldZ);
    if (!dst) return;
    comets.push({
      x0: sx, y0: sy,
      cx: (sx + dst.x) * 0.5 + (Math.random() - 0.5) * 50,
      cy: Math.min(sy, dst.y) - 42,
      x1: dst.x, y1: dst.y,
      colorOuter: 'rgba(251, 146, 60, 0.82)',
      colorCore: '#FFFBEB',
      trail: [],
      start: now,
      duration: durationMs
    });
  }

  // ---- 6) ROYAL GOLDEN HAMMER SMASH ----
  function spawnHammerStrike(worldX, worldZ) {
    const now = performance.now();
    const p = projectWorldPoint(worldX, 0.62, worldZ);
    if (!p) return;
    rings.push({
      x: p.x, y: p.y,
      r0: 8, r1: 72,
      color: 'rgba(250, 204, 21, 0.95)',
      core: '#FFFFFF',
      start: now,
      duration: 340,
      star: true
    });
    rings.push({
      x: p.x, y: p.y,
      r0: 4, r1: 46,
      color: 'rgba(251, 146, 60, 0.90)',
      core: '#FEF08A',
      start: now + 50,
      duration: 280,
      star: false
    });
    emitSparks(p.x, p.y, 20, ['#FFFFFF', '#FEF08A', '#FACC15', '#FB923C'], 95, 310, 'star');
  }

  // ---- 7) ROYAL BOARD SHUFFLE CYCLONE SWIRL ----
  function spawnShuffleSwirl() {
    const now = performance.now();
    const p = projectWorldPoint(0, 0.55, 0);
    if (!p) return;
    rings.push({
      x: p.x, y: p.y,
      r0: 18, r1: 155,
      color: 'rgba(56, 189, 248, 0.88)',
      core: '#E0F2FE',
      start: now,
      duration: 420,
      star: true
    });
    rings.push({
      x: p.x, y: p.y,
      r0: 12, r1: 118,
      color: 'rgba(250, 204, 21, 0.86)',
      core: '#FFFBEB',
      start: now + 70,
      duration: 380,
      star: false
    });
    emitSparks(p.x, p.y, 26, ['#FFFFFF', '#7DD3FC', '#38BDF8', '#FEF08A'], 80, 290, 'star');
  }

  // ---- 8) 500-LEVEL MECHANIC VFX (PORTAL WARP, CHAIN BREAK, VINE BURST, RELIC ESCAPE) ----
  function spawnPortalWarp(x1, z1, x2, z2) {
    const now = performance.now();
    const p1 = projectWorldPoint(x1, 0.25, z1);
    const p2 = projectWorldPoint(x2, 0.25, z2);
    if (p1) {
      rings.push({ x: p1.x, y: p1.y, r0: 8, r1: 56, color: 'rgba(56, 189, 248, 0.95)', core: '#FFFFFF', start: now, duration: 360, star: true });
      emitSparks(p1.x, p1.y, 12, ['#FFFFFF', '#67E8F9', '#38BDF8', '#C084FC'], 60, 210, 'star');
    }
    if (p2) {
      rings.push({ x: p2.x, y: p2.y, r0: 10, r1: 64, color: 'rgba(232, 121, 249, 0.95)', core: '#FFFDF5', start: now + 45, duration: 380, star: true });
      emitSparks(p2.x, p2.y, 14, ['#FFFFFF', '#F0ABFC', '#E879F9', '#67E8F9'], 70, 240, 'star');
    }
    if (p1 && p2) {
      comets.push({
        x0: p1.x, y0: p1.y,
        cx: (p1.x + p2.x) * 0.5, cy: Math.min(p1.y, p2.y) - 48,
        x1: p2.x, y1: p2.y,
        colorOuter: 'rgba(192, 132, 252, 0.88)',
        colorCore: '#E0F2FE',
        trail: [],
        start: now,
        duration: 210
      });
    }
  }

  function spawnChainBreak(worldX, worldZ) {
    const now = performance.now();
    const p = projectWorldPoint(worldX, 0.55, worldZ);
    if (!p) return;
    rings.push({ x: p.x, y: p.y, r0: 6, r1: 50, color: 'rgba(203, 213, 225, 0.92)', core: '#FEF08A', start: now, duration: 290, star: true });
    emitSparks(p.x, p.y, 14, ['#FFFFFF', '#E2E8F0', '#94A3B8', '#FACC15'], 90, 260, 'streak');
  }

  function spawnVineBurst(worldX, worldZ) {
    const now = performance.now();
    const p = projectWorldPoint(worldX, 0.48, worldZ);
    if (!p) return;
    rings.push({ x: p.x, y: p.y, r0: 6, r1: 48, color: 'rgba(74, 222, 128, 0.92)', core: '#FEF08A', start: now, duration: 300, star: false });
    emitSparks(p.x, p.y, 14, ['#BEF264', '#4ADE80', '#22C55E', '#FEF08A'], 70, 220, 'star');
  }

  function spawnRelicEscape(worldX, worldZ) {
    const now = performance.now();
    const p = projectWorldPoint(worldX, 0.45, worldZ);
    if (!p) return;
    rings.push({ x: p.x, y: p.y, r0: 10, r1: 78, color: 'rgba(250, 204, 21, 0.96)', core: '#FFFFFF', start: now, duration: 420, star: true });
    emitSparks(p.x, p.y, 26, ['#FFFFFF', '#FEF08A', '#FACC15', '#FB923C'], 90, 320, 'star');
  }

  // ---- 8b) HOMING GOLDEN SEEKER FLIGHT + BOSS BATTLE PROJECTILES ----
  function spawnSeekerFlight(fromX, fromZ, toX, toZ, durationMs = 340) {
    const now = performance.now();
    const src = projectWorldPoint(fromX, 0.56, fromZ);
    const dst = projectWorldPoint(toX, 0.56, toZ);
    if (!src || !dst) return;
    const ctrlX = (src.x + dst.x) * 0.5 + (src.y > dst.y ? 42 : -42);
    const ctrlY = Math.min(src.y, dst.y) - 64;
    comets.push({
      x0: src.x, y0: src.y,
      cx: ctrlX, cy: ctrlY,
      x1: dst.x, y1: dst.y,
      colorOuter: 'rgba(250, 204, 21, 0.92)',
      colorCore: '#FFFBEB',
      trail: [],
      start: now,
      duration: durationMs
    });
    emitSparks(src.x, src.y, 12, ['#FFFFFF', '#FEF08A', '#F59E0B', '#FB7185'], 60, 180, 'star');
  }

  function spawnBossHitBolt(worldX, worldZ, bossTargetEl, colorCss) {
    const now = performance.now();
    const src = projectWorldPoint(worldX, 0.58, worldZ);
    if (!src) return;
    const stageRect = stageWrap.getBoundingClientRect();
    let tx = stageRect.width * 0.5, ty = -24;
    if (bossTargetEl) {
      const br = bossTargetEl.getBoundingClientRect();
      if (br.width > 0 && br.height > 0) {
        tx = br.left + br.width * 0.5 - stageRect.left;
        ty = br.top + br.height * 0.5 - stageRect.top;
      }
    }
    comets.push({
      x0: src.x, y0: src.y,
      cx: (src.x + tx) * 0.5 + (Math.random() - 0.5) * 65,
      cy: Math.min(src.y, ty) - 36,
      x1: tx, y1: ty,
      colorOuter: colorCss || 'rgba(250, 204, 21, 0.92)',
      colorCore: '#FFFFFF',
      trail: [],
      start: now,
      duration: 280
    });
  }

  function spawnBossCounterBolt(bossSourceEl, targetWorldX, targetWorldZ, colorCss) {
    const now = performance.now();
    const dst = projectWorldPoint(targetWorldX, 0.52, targetWorldZ);
    if (!dst) return;
    const stageRect = stageWrap.getBoundingClientRect();
    let sx = stageRect.width * 0.5, sy = -18;
    if (bossSourceEl) {
      const br = bossSourceEl.getBoundingClientRect();
      if (br.width > 0 && br.height > 0) {
        sx = br.left + br.width * 0.5 - stageRect.left;
        sy = br.top + br.height * 0.5 - stageRect.top;
      }
    }
    comets.push({
      x0: sx, y0: sy,
      cx: (sx + dst.x) * 0.5,
      cy: Math.min(sy, dst.y) - 32,
      x1: dst.x, y1: dst.y,
      colorOuter: colorCss || 'rgba(225, 29, 72, 0.92)',
      colorCore: '#FFE4E6',
      trail: [],
      start: now,
      duration: 260
    });
    rings.push({
      x: dst.x, y: dst.y, r0: 6, r1: 58,
      color: colorCss || 'rgba(225, 29, 72, 0.92)', core: '#FECDD3',
      star: true, start: now + 220, duration: 340
    });
    emitSparks(dst.x, dst.y, 16, ['#FFE4E6', '#FB7185', '#E11D48', '#C084FC'], 75, 230, 'streak');
  }

  function spawnFeverBurst() {
    const now = performance.now();
    const p = projectWorldPoint(0, 0.52, 0);
    if (!p) return;
    rings.push({
      x: p.x, y: p.y, r0: 14, r1: 185,
      color: 'rgba(250, 204, 21, 0.96)', core: '#FFFDF0',
      start: now, duration: 520, star: true
    });
    rings.push({
      x: p.x, y: p.y, r0: 10, r1: 140,
      color: 'rgba(249, 115, 22, 0.92)', core: '#FEF08A',
      start: now + 75, duration: 460, star: false
    });
    emitSparks(p.x, p.y, 32, ['#FFFFFF', '#FEF08A', '#FACC15', '#FB923C', '#EF4444'], 110, 350, 'star');
  }

  // ---- 9) 3D-PROJECTED FLOATING COMBO CALLOUTS ----
  function spawnFloatingText(worldX, worldZ, text, theme = 'gold', scale = 1.0) {
    if (!text) return;
    const now = performance.now();
    const p = projectWorldPoint(worldX, 0.95, worldZ);
    if (!p) return;
    const { cw, ch } = resize();
    const clampedX = Math.max(66, Math.min(cw - 66, p.x));
    const clampedY = Math.max(42, Math.min(ch - 36, p.y - 8));
    // Nudge vertically if another recent callout is very close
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
    bolts = []; comets = []; pillars = []; rings = []; sparks = []; floatTexts = [];
    if (ctx) ctx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
  }

  function hasActive() {
    return bolts.length > 0 || comets.length > 0 || pillars.length > 0 || rings.length > 0 || sparks.length > 0 || floatTexts.length > 0;
  }

  function drawPolyline(pts, stroke, width, alpha) {
    if (pts.length < 2) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.stroke();
    ctx.restore();
  }

  function updateAndRender(now, overlays) {
    const { cw, ch, dpr } = resize();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cw, ch);
    const hasBoardOverlays = overlays && (
      (overlays.portals && overlays.portals.length) ||
      (overlays.relicExits && overlays.relicExits.length) ||
      (overlays.relicBadges && overlays.relicBadges.length) ||
      (overlays.countdowns && overlays.countdowns.length) ||
      (overlays.bombFuses && overlays.bombFuses.length) ||
      (overlays.electricCubes && overlays.electricCubes.length) ||
      (overlays.jokerGems && overlays.jokerGems.length) ||
      (overlays.blastPreview && overlays.blastPreview.cells && overlays.blastPreview.cells.length)
    );
    if (!hasActive() && !hasBoardOverlays) { lastTs = now; return; }

    const dt = Math.min(0.05, Math.max(0.001, (now - (lastTs || now)) / 1000));
    lastTs = now;

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    // 1) Celestial Golden Sunbeam Pillars
    for (let i = pillars.length - 1; i >= 0; i--) {
      const pl = pillars[i];
      const u = (now - pl.start) / pl.duration;
      if (u >= 1) { pillars.splice(i, 1); continue; }
      const fadeIn = Math.min(1, u / 0.16);
      const fadeOut = 1 - Math.max(0, (u - 0.35) / 0.65);
      const alpha = fadeIn * fadeOut;
      const w = pl.width * (0.75 + 0.45 * fadeIn) * (1 - u * 0.35);

      const g = ctx.createLinearGradient(pl.x, 0, pl.x, pl.yBottom);
      g.addColorStop(0, 'rgba(255, 240, 160, 0)');
      g.addColorStop(0.35, pl.colorOuter);
      g.addColorStop(0.88, pl.colorCore);
      g.addColorStop(1, 'rgba(255, 252, 220, 0)');

      ctx.save();
      ctx.globalAlpha = alpha * 0.85;
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(pl.x - w * 0.72, 0);
      ctx.lineTo(pl.x + w * 0.72, 0);
      ctx.lineTo(pl.x + w * 0.44, pl.yBottom);
      ctx.lineTo(pl.x - w * 0.44, pl.yBottom);
      ctx.closePath();
      ctx.fill();

      // Hot inner golden ray core
      ctx.globalAlpha = alpha * 0.92;
      ctx.fillStyle = pl.colorCore;
      ctx.fillRect(pl.x - w * 0.11, 0, w * 0.22, pl.yBottom);
      ctx.restore();
    }

    // 2) Crackling Electric Lightning Bolts
    for (let i = bolts.length - 1; i >= 0; i--) {
      const b = bolts[i];
      const u = (now - b.start) / b.duration;
      if (u >= 1) { bolts.splice(i, 1); continue; }

      // Regenerate electric crackle geometry every ~38ms for authentic live electricity!
      if (now - b.lastJitter > 38) {
        b.lastJitter = now;
        const amp = b.mainJag * (1 - u * 0.35);
        b.mainPts = buildLightningPath(b.pStart.x, b.pStart.y, b.pEnd.x, b.pEnd.y, amp, 18);
        b.subPts = buildLightningPath(b.pStart.x, b.pStart.y, b.pEnd.x, b.pEnd.y, amp * 1.3, 14);
        b.forks = buildForks(b.mainPts, 5, Math.max(20, b.spanPx * 0.13));
      }

      const flicker = u < 0.72 ? (0.78 + 0.22 * Math.sin(u * 48)) : (1 - (u - 0.72) / 0.28);
      const alpha = Math.max(0, Math.min(1, flicker * (1 - u * 0.55)));
      const thick = 1 - u * 0.45;

      // Outer sapphire electric aura
      drawPolyline(b.mainPts, b.outerColor, 18 * thick, alpha * 0.55);
      // Secondary crackling tendril
      drawPolyline(b.subPts, b.midColor, 4.2 * thick, alpha * 0.65);
      // Branching forks
      for (let f = 0; f < b.forks.length; f++) {
        drawPolyline(b.forks[f], b.midColor, 3.0 * thick, alpha * 0.78);
        drawPolyline(b.forks[f], b.coreColor, 1.2 * thick, alpha * 0.85);
      }
      // Bright cyan plasma sheath + blazing white core
      drawPolyline(b.mainPts, b.midColor, 7.5 * thick, alpha * 0.92);
      drawPolyline(b.mainPts, b.coreColor, 2.6 * thick, alpha);
    }

    // 3) Flying Golden Scepter Comets & Rainbow Energy Ribbons
    for (let i = comets.length - 1; i >= 0; i--) {
      const cm = comets[i];
      const u = Math.max(0, (now - cm.start) / cm.duration);
      if (u >= 1.28) { comets.splice(i, 1); continue; }
      const t = Math.min(1, u);
      const inv = 1 - t;
      const px = inv * inv * cm.x0 + 2 * inv * t * cm.cx + t * t * cm.x1;
      const py = inv * inv * cm.y0 + 2 * inv * t * cm.cy + t * t * cm.y1;

      if (u <= 1.0) {
        cm.trail.push({ x: px, y: py });
        if (Math.random() < 0.65) {
          emitSparks(px, py, 1, ['#FFFFFF', '#FEF08A', '#FACC15'], 18, 65, 'star');
        }
      }
      if (cm.trail.length > 14) cm.trail.shift();

      const tailAlpha = u > 1 ? Math.max(0, 1 - (u - 1) / 0.28) : 1;
      for (let k = 1; k < cm.trail.length; k++) {
        const frac = k / cm.trail.length;
        ctx.save();
        ctx.globalAlpha = frac * tailAlpha * 0.85;
        ctx.strokeStyle = cm.colorOuter;
        ctx.lineWidth = 10 * frac;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cm.trail[k - 1].x, cm.trail[k - 1].y);
        ctx.lineTo(cm.trail[k].x, cm.trail[k].y);
        ctx.stroke();

        ctx.strokeStyle = cm.colorCore;
        ctx.lineWidth = 3.5 * frac;
        ctx.stroke();
        ctx.restore();
      }

      if (u <= 1.0) {
        const g = ctx.createRadialGradient(px, py, 1, px, py, 20);
        g.addColorStop(0, '#FFFFFF');
        g.addColorStop(0.42, cm.colorOuter);
        g.addColorStop(1, 'rgba(255, 220, 100, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, 20, 0, Math.PI * 2);
        ctx.fill();
        drawStar4(px, py, 14, 4.2, now * 0.012, '#FFFFFF', 0.95);
      }
    }

    // 4) Expanding Magic Rings & Impact Star-Flares
    for (let i = rings.length - 1; i >= 0; i--) {
      const rg = rings[i];
      if (now < rg.start) continue;
      const u = (now - rg.start) / rg.duration;
      if (u >= 1) { rings.splice(i, 1); continue; }
      const ease = 1 - Math.pow(1 - u, 3);
      const r = rg.r0 + (rg.r1 - rg.r0) * ease;
      const alpha = 1 - u;

      ctx.save();
      ctx.globalAlpha = alpha * 0.85;
      ctx.strokeStyle = rg.color;
      ctx.lineWidth = Math.max(1.5, 6 * (1 - u));
      ctx.beginPath();
      ctx.ellipse(rg.x, rg.y, r, r * 0.72, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = rg.core;
      ctx.lineWidth = Math.max(1, 2.2 * (1 - u));
      ctx.stroke();
      ctx.restore();

      if (rg.star && u < 0.75) {
        const sAlpha = 1 - u / 0.75;
        drawStar4(rg.x, rg.y, r * 0.58, r * 0.14, u * 1.4, rg.core, sAlpha * 0.95);
      }
    }

    // 5) Incandescent Sparks & 4-Point Royal Stars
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
        drawStar4(sp.x, sp.y, sz * 1.5, sz * 0.42, sp.rot, sp.color, alpha);
      } else {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = sp.color;
        ctx.lineWidth = sp.size * (1 - u * 0.5);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(sp.x, sp.y);
        ctx.lineTo(sp.x - sp.vx * 0.036, sp.y - sp.vy * 0.036);
        ctx.stroke();
        ctx.restore();
      }
    }

    ctx.restore();

    // 6) LIVE 3D-PROJECTED BOARD MECHANIC OVERLAYS (BLAST PREVIEW, PORTALS, RELIC EXIT ARROWS, COUNTDOWN CLOCKS!)
    if (overlays) {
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

          // Subtle luminous corner crosshairs on target cells
          if (!cell.isOrigin) {
            const pCen = projectWorldPoint(cell.x, 0.07, cell.z);
            if (pCen) drawStar4(pCen.x, pCen.y, 6.5 * pulse, 1.8, now * 0.004, st.originStroke, 0.65 * pulse);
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
          const innerR = unitPx * 0.132;
          const coreR = unitPx * 0.094;
          const flicker = 0.92 + 0.10 * Math.sin(tSec * 22.0 + bf.seed * 5.0);

          ctx.save();
          ctx.translate(p.x, p.y);

          // 1) Volumetric Pixar Fire Plume & Soft Heat Bloom (zero flat cartoon spiky cutouts!)
          ctx.globalCompositeOperation = 'lighter';
          const halo = ctx.createRadialGradient(0, -coreR * 0.35, coreR * 0.25, 0, -coreR * 0.2, outerR * 1.45 * flicker);
          halo.addColorStop(0, 'rgba(255, 232, 130, 0.78)');
          halo.addColorStop(0.38, 'rgba(255, 138, 22, 0.42)');
          halo.addColorStop(0.75, 'rgba(220, 46, 12, 0.14)');
          halo.addColorStop(1, 'rgba(180, 20, 0, 0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(0, -coreR * 0.2, outerR * 1.45 * flicker, 0, Math.PI * 2);
          ctx.fill();

          // 2) Organic rising volumetric flame tear-drop (amber-orange outer -> luminous gold -> white-hot core)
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

          // 3) Incandescent molten white-gold ember core right at fuse contact point
          const coreGrad = ctx.createRadialGradient(0, 0, 0.5, 0, 0, coreR * 0.95);
          coreGrad.addColorStop(0, 'rgba(255, 255, 245, 0.98)');
          coreGrad.addColorStop(0.55, 'rgba(255, 200, 68, 0.76)');
          coreGrad.addColorStop(1, 'rgba(255, 92, 16, 0)');
          ctx.fillStyle = coreGrad;
          ctx.beginPath();
          ctx.arc(0, 0, coreR * 0.95, 0, Math.PI * 2);
          ctx.fill();

          // 4) Five curving ballistic incandescent sparks with hot trailing streaks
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
          // Anchor cleanly onto the twin crystalline arrow tips emerging from the fractured plasma rift!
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

          // 1) Subtle deep-core turquoise aura (keeps dark charcoal rock faces razor-sharp & high-contrast!)
          const coreR = Math.max(10, unitPx * 0.30) * pulse;
          const cg = ctx.createRadialGradient(pCen.x, pCen.y, 1, pCen.x, pCen.y, coreR);
          cg.addColorStop(0, 'rgba(130, 255, 240, 0.18)');
          cg.addColorStop(0.55, 'rgba(10, 230, 214, 0.08)');
          cg.addColorStop(1, 'rgba(0, 190, 215, 0)');
          ctx.fillStyle = cg;
          ctx.beginPath();
          ctx.arc(pCen.x, pCen.y, coreR, 0, Math.PI * 2);
          ctx.fill();

          // 2) Twin crystal arrowhead plasma glints at firing exits!
          const tipR = Math.max(4.5, unitPx * 0.13) * pulse;
          [pA, pB].forEach((ep, idx) => {
            const g = ctx.createRadialGradient(ep.x, ep.y, 0.5, ep.x, ep.y, tipR * 1.35);
            g.addColorStop(0, 'rgba(245, 255, 255, 0.72)');
            g.addColorStop(0.45, 'rgba(20, 248, 224, 0.30)');
            g.addColorStop(1, 'rgba(0, 195, 220, 0)');
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(ep.x, ep.y, tipR * 1.35, 0, Math.PI * 2);
            ctx.fill();
            const tw = 0.55 + 0.45 * Math.sin(tSec * 8.5 + ec.seed + idx * 1.9);
            drawStar4(ep.x, ep.y, tipR * 0.80 * tw, tipR * 0.18 * tw, tSec * 1.4 + idx, '#E8FFFF', 0.74 * tw);
          });

          // 3) Twin live high-voltage forked cyan plasma arcs dancing across the fractured canyon!
          const dx = pB.x - pA.x, dy = pB.y - pA.y;
          const len = Math.hypot(dx, dy) || 1;
          const nx = -dy / len, ny = dx / len;
          const segs = 8;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';

          for (let strand = 0; strand < 2; strand++) {
            const pts = [];
            const arcKey = snapStep * 13.7 + ec.seed * 7.3 + strand * 31.1;
            const amp = strand === 0 ? 0.115 : 0.085;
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
            ctx.strokeStyle = strand === 0 ? 'rgba(18, 248, 234, 0.58)' : 'rgba(56, 232, 255, 0.34)';
            ctx.lineWidth = Math.max(1.8, unitPx * (strand === 0 ? 0.048 : 0.030));
            ctx.beginPath();
            ctx.moveTo(pts[0].x, pts[0].y);
            for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k].x, pts[k].y);
            ctx.stroke();

            ctx.strokeStyle = strand === 0 ? 'rgba(245, 255, 255, 0.96)' : 'rgba(204, 255, 252, 0.72)';
            ctx.lineWidth = Math.max(0.85, unitPx * (strand === 0 ? 0.018 : 0.011));
            ctx.stroke();

            // Delicate branching micro-spark jumping off the main arc onto a stone fissure edge!
            if (strand === 0 && hash(arcKey + 99.1) > 0.32) {
              const fi = 2 + Math.floor(hash(arcKey + 51.3) * 4);
              const fp = pts[fi];
              const side = hash(arcKey + 17.7) > 0.5 ? 1 : -1;
              const bLen = unitPx * (0.14 + 0.08 * hash(arcKey + 63.2));
              const mx = fp.x + nx * side * bLen * 0.52 + (hash(arcKey + 8.4) - 0.5) * 4;
              const my = fp.y + ny * side * bLen * 0.52 + (hash(arcKey + 12.6) - 0.5) * 4;
              const ex = fp.x + nx * side * bLen;
              const ey = fp.y + ny * side * bLen;
              ctx.strokeStyle = 'rgba(42, 250, 240, 0.65)';
              ctx.lineWidth = Math.max(1.2, unitPx * 0.022);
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
          // Delicate luxury diamond glints twinkling cleanly on the upper crystal crown facets!
          const glints = [
            { ox: -0.18, oy: -0.16, sp: 2.3, ph: 0.0, col: '#FFFFFF' },
            { ox:  0.22, oy: -0.05, sp: 2.9, ph: 2.1, col: '#FFF4B8' }
          ];
          glints.forEach((gl) => {
            const tw = Math.pow(0.5 + 0.5 * Math.sin(tSec * gl.sp + jg.seed + gl.ph), 3.0);
            if (tw < 0.08) return;
            const gx = pCen.x + gl.ox * unitPx;
            const gy = pCen.y + gl.oy * unitPx;
            const gr = unitPx * (0.09 + 0.10 * tw);
            drawStar4(gx, gy, gr, gr * 0.18, tSec * 0.7 + gl.ph, gl.col, tw * 0.92);
          });
          ctx.restore();
        });
      }
    }

    // 7) 3D-PROJECTED COMIC FLOATING COMBO CALLOUTS (Rendered last for razor-sharp readability!)
    if (floatTexts.length) {
      for (let i = floatTexts.length - 1; i >= 0; i--) {
        const ft = floatTexts[i];
        const u = (now - ft.start) / ft.duration;
        if (u >= 1) { floatTexts.splice(i, 1); continue; }

        // Elastic comic pop-in (0..0.18), steady hover, gentle upward float & fade out (0.66..1.0)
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

        // Crisp offset shadow
        ctx.fillStyle = 'rgba(20, 8, 2, 0.55)';
        ctx.fillText(ft.text, 0, 3.5);

        // Thick hand-crafted dark game outline
        ctx.strokeStyle = ft.pal.stroke;
        ctx.lineWidth = 6.2;
        ctx.strokeText(ft.text, 0, 0);

        // Glossy vertical enamel fill gradient
        const tg = ctx.createLinearGradient(0, -fontSize * 0.55, 0, fontSize * 0.55);
        tg.addColorStop(0, ft.pal.top);
        tg.addColorStop(0.48, ft.pal.mid);
        tg.addColorStop(1, ft.pal.bot);
        ctx.fillStyle = tg;
        ctx.fillText(ft.text, 0, 0);

        // Delicate specular highlight along top edge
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
    updateAndRender,
    hasActive,
    clear
  };
};
