// ============================================================================
// KRAL KÜP 3D — 10-WORLD LIVE 60FPS ATMOSPHERIC PARTICLE ENGINE
// Lightweight procedural Canvas2D weather & ambient magic customized for all
// 10 vertical 9:16 worlds (sand motes, crystalline snow, volcanic embers,
// iridescent bubbles, sky stardust, nebula fireflies, forest petals, steam &
// brass sparks, amethyst crystal dust, twinkling cosmos + shooting stars!)
// ============================================================================

window.createKralAmbient = function createKralAmbient(canvas) {
  if (!canvas) {
    return { setWorld() {}, resize() {}, setPaused() {} };
  }
  const ctx = canvas.getContext('2d');
  let worldId = 1;
  let width = 390;
  let height = 844;
  let dpr = 1;
  let particles = [];
  let shootingStar = null;
  let nextMeteorAt = 0;
  let rafId = null;
  let lastTs = 0;
  let lastDraw = 0;
  let paused = false;

  // Offscreen radial sprite stamps — eliminates ~1,900 createRadialGradient()/sec!
  const glowStampCache = new Map();
  const beamStampCache = new Map();
  let steamStamp = null;

  const WORLD_BEAM_THEMES = {
    1:  { rgb: '255, 224, 146', alpha: 0.13, angle: 0.24, fromBottom: false },
    2:  { rgb: '148, 236, 255', alpha: 0.14, angle: -0.18, fromBottom: false },
    3:  { rgb: '255, 134, 62',  alpha: 0.13, angle: 0.14, fromBottom: true },
    4:  { rgb: '128, 248, 232', alpha: 0.15, angle: 0.22, fromBottom: false },
    5:  { rgb: '255, 240, 188', alpha: 0.14, angle: 0.26, fromBottom: false },
    6:  { rgb: '214, 178, 255', alpha: 0.13, angle: -0.20, fromBottom: false },
    7:  { rgb: '248, 234, 148', alpha: 0.15, angle: 0.28, fromBottom: false },
    8:  { rgb: '255, 210, 132', alpha: 0.12, angle: 0.20, fromBottom: false },
    9:  { rgb: '196, 152, 255', alpha: 0.14, angle: -0.22, fromBottom: false },
    10: { rgb: '176, 220, 255', alpha: 0.12, angle: 0.18, fromBottom: false }
  };

  function getBeamStamp(rgb) {
    let stamp = beamStampCache.get(rgb);
    if (stamp) return stamp;
    stamp = document.createElement('canvas');
    stamp.width = 64;
    stamp.height = 256;
    const sctx = stamp.getContext('2d');
    const gh = sctx.createLinearGradient(0, 0, 64, 0);
    gh.addColorStop(0, `rgba(${rgb}, 0)`);
    gh.addColorStop(0.26, `rgba(${rgb}, 0.42)`);
    gh.addColorStop(0.5, `rgba(${rgb}, 1)`);
    gh.addColorStop(0.74, `rgba(${rgb}, 0.42)`);
    gh.addColorStop(1, `rgba(${rgb}, 0)`);
    sctx.fillStyle = gh;
    sctx.fillRect(0, 0, 64, 256);
    // Multiply by soft vertical fade so top/bottom edges dissolve seamlessly
    sctx.globalCompositeOperation = 'destination-in';
    const gv = sctx.createLinearGradient(0, 0, 0, 256);
    gv.addColorStop(0, 'rgba(255,255,255,0)');
    gv.addColorStop(0.14, 'rgba(255,255,255,0.92)');
    gv.addColorStop(0.56, 'rgba(255,255,255,0.44)');
    gv.addColorStop(1, 'rgba(255,255,255,0)');
    sctx.fillStyle = gv;
    sctx.fillRect(0, 0, 64, 256);
    if (beamStampCache.size > 12) beamStampCache.clear();
    beamStampCache.set(rgb, stamp);
    return stamp;
  }

  function drawGodRays(tSec) {
    const theme = WORLD_BEAM_THEMES[worldId] || WORLD_BEAM_THEMES[1];
    const stamp = getBeamStamp(theme.rgb);
    const beamH = height * 0.78;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 3; i++) {
      const sway = Math.sin(tSec * (0.28 + i * 0.09) + i * 2.1);
      const pulse = 0.72 + 0.28 * Math.sin(tSec * (0.45 + i * 0.14) + i * 1.7);
      const bx = width * (0.18 + i * 0.31) + sway * (width * 0.045);
      const bw = width * (0.18 + (i % 2) * 0.07);
      const ang = theme.angle + sway * 0.035;
      ctx.save();
      ctx.globalAlpha = theme.alpha * pulse;
      if (theme.fromBottom) {
        ctx.translate(bx, height + 24);
        ctx.rotate(ang);
        ctx.scale(1, -1);
        ctx.drawImage(stamp, -bw * 0.5, 0, bw, beamH);
      } else {
        ctx.translate(bx, -24);
        ctx.rotate(ang);
        ctx.drawImage(stamp, -bw * 0.5, 0, bw, beamH);
      }
      ctx.restore();
    }
    ctx.restore();
  }

  function getGlowStamp(col) {
    let stamp = glowStampCache.get(col);
    if (stamp) return stamp;
    stamp = document.createElement('canvas');
    stamp.width = 32;
    stamp.height = 32;
    const sctx = stamp.getContext('2d');
    const g = sctx.createRadialGradient(16, 16, 0.5, 16, 16, 16);
    g.addColorStop(0, '#FFFFFF');
    g.addColorStop(0.35, col);
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    sctx.fillStyle = g;
    sctx.fillRect(0, 0, 32, 32);
    if (glowStampCache.size > 32) glowStampCache.clear();
    glowStampCache.set(col, stamp);
    return stamp;
  }

  function getSteamStamp() {
    if (steamStamp) return steamStamp;
    steamStamp = document.createElement('canvas');
    steamStamp.width = 48;
    steamStamp.height = 48;
    const sctx = steamStamp.getContext('2d');
    const g = sctx.createRadialGradient(24, 24, 1, 24, 24, 24);
    g.addColorStop(0, 'rgba(255, 250, 238, 0.9)');
    g.addColorStop(1, 'rgba(255, 250, 238, 0)');
    sctx.fillStyle = g;
    sctx.fillRect(0, 0, 48, 48);
    return steamStamp;
  }

  const WORLD_COUNTS = {
    1: 28, // Desert golden sand motes & sun glints
    2: 34, // Glacier faceted tumbling snowflakes
    3: 32, // Volcano rising incandescent magma embers
    4: 26, // Atlantis iridescent rising bubbles + sea bioluminescence
    5: 30, // Sky Citadel sunlit golden stardust & floating sky petals
    6: 30, // Moonlight fairy nebula fireflies & moon sparkles
    7: 32, // Emerald Forest golden fireflies + drifting crimson petals
    8: 26, // Clockwork soft rising steam puffs + forged brass sparks
    9: 30, // Crystal Cavern luminous amethyst & turquoise crystal dust
    10: 36 // Eternal Cosmos twinkling starfield + periodic shooting stars
  };

  function resize() {
    const parent = canvas.parentElement || document.body;
    const cw = parent.clientWidth || window.innerWidth || 390;
    const ch = parent.clientHeight || window.innerHeight || 844;
    const nextDpr = Math.min(window.devicePixelRatio || 1, 1.25);
    const w = Math.max(1, Math.round(cw * nextDpr));
    const h = Math.max(1, Math.round(ch * nextDpr));
    width = cw;
    height = ch;
    dpr = nextDpr;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  }

  function makeParticle(wId, randomY = true) {
    const x = Math.random() * width;
    const y = randomY ? Math.random() * height : (
      wId === 2 || wId === 7 ? -16 :
      wId === 3 || wId === 4 || wId === 8 ? height + 18 :
      Math.random() * height
    );
    const ph = Math.random() * Math.PI * 2;

    if (wId === 1) {
      // W1 Desert: sunlit golden sand motes & warm diamond glints
      return {
        x, y,
        vx: 14 + Math.random() * 22,
        vy: -5 + Math.random() * 11,
        r: 1.6 + Math.random() * 2.8,
        alpha: 0.28 + Math.random() * 0.50,
        phase: ph,
        freq: 1.3 + Math.random() * 1.4,
        kind: Math.random() < 0.26 ? 'glint' : 'mote',
        col: Math.random() < 0.55 ? '#FFE79A' : '#FBBF24'
      };
    }
    if (wId === 2) {
      // W2 Glacier: crystalline snow & frosty sparkles
      return {
        x, y,
        vx: -10 + Math.random() * 24,
        vy: 24 + Math.random() * 34,
        r: 1.8 + Math.random() * 3.4,
        alpha: 0.42 + Math.random() * 0.48,
        phase: ph,
        freq: 1.2 + Math.random() * 1.5,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 1.8,
        kind: Math.random() < 0.35 ? 'flake' : 'snowdot',
        col: Math.random() < 0.72 ? '#FFFFFF' : '#BAE6FD'
      };
    }
    if (wId === 3) {
      // W3 Volcano: rising glowing magma embers
      return {
        x, y,
        vx: -12 + Math.random() * 24,
        vy: -(28 + Math.random() * 48),
        r: 1.6 + Math.random() * 3.0,
        alpha: 0.55 + Math.random() * 0.42,
        phase: ph,
        freq: 2.2 + Math.random() * 2.6,
        kind: 'ember',
        col: Math.random() < 0.4 ? '#FEF08A' : (Math.random() < 0.7 ? '#FB923C' : '#F97316')
      };
    }
    if (wId === 4) {
      // W4 Atlantis: iridescent bubbles + aqua bioluminescence
      const isBubble = Math.random() < 0.62;
      return {
        x, y,
        vx: -7 + Math.random() * 14,
        vy: -(18 + Math.random() * 28),
        r: isBubble ? (2.8 + Math.random() * 5.2) : (1.5 + Math.random() * 2.0),
        alpha: isBubble ? (0.34 + Math.random() * 0.36) : (0.45 + Math.random() * 0.45),
        phase: ph,
        freq: 1.4 + Math.random() * 1.4,
        kind: isBubble ? 'bubble' : 'glow',
        col: Math.random() < 0.5 ? '#5EEAD4' : '#BAE6FD'
      };
    }
    if (wId === 5) {
      // W5 Sky Citadel: golden sunlit stardust & drifting radiant feathers/petals
      const isGlint = Math.random() < 0.42;
      return {
        x, y,
        vx: 8 + Math.random() * 16,
        vy: -(8 + Math.random() * 15),
        r: isGlint ? (2.4 + Math.random() * 3.2) : (1.8 + Math.random() * 2.6),
        alpha: 0.35 + Math.random() * 0.52,
        phase: ph,
        freq: 1.5 + Math.random() * 1.6,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 1.4,
        kind: isGlint ? 'glint' : 'mote',
        col: Math.random() < 0.55 ? '#FEF08A' : (Math.random() < 0.75 ? '#FDE68A' : '#FED7AA')
      };
    }
    if (wId === 6) {
      // W6 Moonlight: pink-cyan-lavender fairy fireflies & star glints
      const cols = ['#F472B6', '#67E8F9', '#E879F9', '#FEF08A'];
      return {
        x, y,
        vx: -10 + Math.random() * 20,
        vy: -12 + Math.random() * 20,
        r: 2.0 + Math.random() * 3.2,
        alpha: 0.40 + Math.random() * 0.52,
        phase: ph,
        freq: 1.8 + Math.random() * 2.0,
        kind: Math.random() < 0.35 ? 'glint' : 'glow',
        col: cols[Math.floor(Math.random() * cols.length)]
      };
    }
    if (wId === 7) {
      // W7 Emerald Forest: golden temple fireflies + drifting crimson blossom petals
      const isPetal = Math.random() < 0.38;
      return {
        x, y,
        vx: isPetal ? (10 + Math.random() * 18) : (-10 + Math.random() * 20),
        vy: isPetal ? (18 + Math.random() * 22) : (-10 + Math.random() * 16),
        r: isPetal ? (3.2 + Math.random() * 3.0) : (2.0 + Math.random() * 2.6),
        alpha: isPetal ? (0.55 + Math.random() * 0.32) : (0.42 + Math.random() * 0.50),
        phase: ph,
        freq: 1.5 + Math.random() * 1.8,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 2.6,
        kind: isPetal ? 'petal' : 'glow',
        col: isPetal ? (Math.random() < 0.65 ? '#F43F5E' : '#FB7185') : (Math.random() < 0.7 ? '#FDE047' : '#86EFAC')
      };
    }
    if (wId === 8) {
      // W8 Clockwork: gentle rising white steam puffs + warm brass sparks
      const isSteam = Math.random() < 0.38;
      return {
        x, y,
        vx: 6 + Math.random() * 14,
        vy: isSteam ? -(14 + Math.random() * 18) : -(20 + Math.random() * 30),
        r: isSteam ? (9 + Math.random() * 14) : (1.5 + Math.random() * 2.4),
        alpha: isSteam ? (0.06 + Math.random() * 0.08) : (0.48 + Math.random() * 0.44),
        phase: ph,
        freq: 1.2 + Math.random() * 1.8,
        kind: isSteam ? 'steam' : 'ember',
        col: isSteam ? '#FFFBEB' : (Math.random() < 0.6 ? '#FCD34D' : '#F59E0B')
      };
    }
    if (wId === 9) {
      // W9 Crystal Cavern: luminous amethyst & turquoise crystal dust
      const cols = ['#E879F9', '#2DD4BF', '#C084FC', '#67E8F9'];
      return {
        x, y,
        vx: -8 + Math.random() * 16,
        vy: -(8 + Math.random() * 16),
        r: 1.8 + Math.random() * 3.0,
        alpha: 0.40 + Math.random() * 0.50,
        phase: ph,
        freq: 1.6 + Math.random() * 2.0,
        kind: Math.random() < 0.42 ? 'glint' : 'glow',
        col: cols[Math.floor(Math.random() * cols.length)]
      };
    }
    // W10 Eternal Cosmos: twinkling starlight + astral gold specks
    const cols = ['#FFFFFF', '#FEF08A', '#67E8F9', '#E0E7FF'];
    return {
      x, y,
      vx: -3 + Math.random() * 6,
      vy: -4 + Math.random() * 8,
      r: 1.3 + Math.random() * 2.6,
      alpha: 0.35 + Math.random() * 0.60,
      phase: ph,
      freq: 1.6 + Math.random() * 2.4,
      kind: Math.random() < 0.52 ? 'glint' : 'mote',
      col: cols[Math.floor(Math.random() * cols.length)]
    };
  }

  function rebuildParticles() {
    const count = WORLD_COUNTS[worldId] || 28;
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push(makeParticle(worldId, true));
    }
    shootingStar = null;
    nextMeteorAt = performance.now() + 1800 + Math.random() * 1800;
  }

  function drawStar4(x, y, r, rot, col, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = col;
    ctx.beginPath();
    const ri = r * 0.24;
    for (let i = 0; i < 8; i++) {
      const rad = i % 2 === 0 ? r : ri;
      const a = (i * Math.PI) / 4;
      if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
      else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawSnowflake(x, y, r, rot, col, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = col;
    ctx.lineWidth = Math.max(0.9, r * 0.26);
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI) / 3;
      ctx.moveTo(Math.cos(a) * -r, Math.sin(a) * -r);
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.stroke();
    ctx.restore();
  }

  function tick(now) {
    if (document.hidden || paused) {
      rafId = null;
      return;
    }
    // Smooth ~30fps cadence for background ambient dust/snow/embers saves 50% 2D canvas bandwidth
    if (lastDraw && (now - lastDraw) < 30) {
      rafId = requestAnimationFrame(tick);
      return;
    }
    lastDraw = now;
    const dt = Math.min(0.06, Math.max(0.001, (now - (lastTs || now)) / 1000));
    lastTs = now;
    const tSec = now * 0.001;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    drawGodRays(tSec);
    ctx.globalCompositeOperation = 'source-over';

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const sway = Math.sin(tSec * p.freq + p.phase);
      p.x += (p.vx + sway * 12) * dt;
      p.y += p.vy * dt;
      if (p.vrot) p.rot = (p.rot || 0) + p.vrot * dt;

      // Wrap seamlessly across viewport edges
      if (p.x > width + 24) p.x = -20;
      else if (p.x < -24) p.x = width + 20;
      if (p.y > height + 26) {
        p.y = -18;
        p.x = Math.random() * width;
      } else if (p.y < -26) {
        p.y = height + 18;
        p.x = Math.random() * width;
      }

      const pulse = 0.55 + 0.45 * Math.sin(tSec * p.freq * 1.4 + p.phase);
      const a = Math.max(0, Math.min(1, p.alpha * pulse));

      if (p.kind === 'glint') {
        drawStar4(p.x, p.y, p.r * (1.25 + 0.45 * pulse), p.rot || (tSec * 0.4 + p.phase), p.col, a);
      } else if (p.kind === 'flake') {
        drawSnowflake(p.x, p.y, p.r * 1.25, p.rot || 0, p.col, a);
      } else if (p.kind === 'bubble') {
        ctx.globalAlpha = a;
        ctx.strokeStyle = 'rgba(204, 251, 241, 0.85)';
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = 'rgba(186, 230, 253, 0.14)';
        ctx.fill();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.beginPath();
        ctx.arc(p.x - p.r * 0.32, p.y - p.r * 0.32, Math.max(0.8, p.r * 0.24), 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'petal') {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot || 0);
        ctx.globalAlpha = a;
        ctx.fillStyle = p.col;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r * 1.25, p.r * 0.62, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (p.kind === 'steam') {
        const st = getSteamStamp();
        ctx.globalAlpha = a;
        ctx.drawImage(st, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
      } else if (p.kind === 'ember' || p.kind === 'glow') {
        const st = getGlowStamp(p.col);
        const gr = p.r * 2.4;
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = a;
        ctx.drawImage(st, p.x - gr, p.y - gr, gr * 2, gr * 2);
        ctx.globalCompositeOperation = 'source-over';
      } else {
        // mote / snowdot
        ctx.globalAlpha = a;
        ctx.fillStyle = p.col;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;

    // W10 Eternal Cosmos: periodic diagonal shooting star!
    if (worldId === 10) {
      if (!shootingStar && now >= nextMeteorAt) {
        const fromLeft = Math.random() < 0.65;
        shootingStar = {
          x0: fromLeft ? width * (0.05 + Math.random() * 0.45) : width * (0.55 + Math.random() * 0.4),
          y0: height * (0.04 + Math.random() * 0.26),
          dx: (fromLeft ? 1 : -1) * (150 + Math.random() * 130),
          dy: 95 + Math.random() * 90,
          start: now,
          duration: 620
        };
        nextMeteorAt = now + 2600 + Math.random() * 2200;
      }
      if (shootingStar) {
        const u = (now - shootingStar.start) / shootingStar.duration;
        if (u >= 1) {
          shootingStar = null;
        } else {
          const hx = shootingStar.x0 + shootingStar.dx * u;
          const hy = shootingStar.y0 + shootingStar.dy * u;
          const tailU = Math.max(0, u - 0.24);
          const tx = shootingStar.x0 + shootingStar.dx * tailU;
          const ty = shootingStar.y0 + shootingStar.dy * tailU;
          const alpha = Math.sin(u * Math.PI);
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = alpha * 0.92;
          const g = ctx.createLinearGradient(tx, ty, hx, hy);
          g.addColorStop(0, 'rgba(103, 232, 249, 0)');
          g.addColorStop(0.65, 'rgba(186, 230, 253, 0.72)');
          g.addColorStop(1, '#FFFFFF');
          ctx.strokeStyle = g;
          ctx.lineWidth = 2.6;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(hx, hy);
          ctx.stroke();
          drawStar4(hx, hy, 7.5, tSec * 3.0, '#FFFDF0', alpha);
          ctx.restore();
        }
      }
    }

    rafId = requestAnimationFrame(tick);
  }

  function start() {
    if (rafId !== null || paused || document.hidden) return;
    lastTs = performance.now();
    lastDraw = 0;
    rafId = requestAnimationFrame(tick);
  }

  function setPaused(nextPaused) {
    const p = !!nextPaused;
    if (p === paused) return;
    paused = p;
    if (paused) {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    } else {
      start();
    }
  }

  function setWorld(nextWorldId) {
    const id = Math.max(1, Math.min(10, Number(nextWorldId) || 1));
    if (id !== worldId || !particles.length) {
      worldId = id;
      resize();
      rebuildParticles();
    }
    if (!paused) start();
  }

  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !paused) start();
  });

  resize();
  rebuildParticles();
  start();

  return { setWorld, resize, setPaused };
};
