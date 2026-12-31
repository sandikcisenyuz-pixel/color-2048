// ============================================================================
// KRAL KÜP 3D — 10-WORLD 4K PBR MATERIAL & HEIGHTMAP ENGINE
// Supports drop-in 4K AI textures per world (WORLD_4K_TEXTURE_PATHS, e.g. World 2
// Glacier ice_cube_4k_a/b.jpg) with instant high-resolution 512x512 procedural
// PBR relief baking for all remaining worlds (fed directly into renderer.js's
// multi-scale Scharr Tangent-Space Normal Map & optical parallax shader!).
// ============================================================================

window.KRAL_MATERIALS = (() => {
  // All 10 Worlds 1024x1024 PBR Material Textures (W1, W2, W3, W4, W5, W7, W9 real AI 4K PBR; W6, W8, W10 high-res studio 1024 PBR!)
  const WORLD_4K_TEXTURE_PATHS = {
    1:  ['assets/cube_w1_desert.jpg',    'assets/cube_w1_desert.jpg'],
    2:  ['assets/ice_cube_4k_a.jpg',     'assets/ice_cube_4k_b.jpg'],
    3:  ['assets/cube_w3_volcano.jpg',   'assets/cube_w3_volcano.jpg'],
    4:  ['assets/cube_w4_atlantis.jpg',  'assets/cube_w4_atlantis.jpg'],
    5:  ['assets/cube_w5_sky.jpg',       'assets/cube_w5_sky.jpg'],
    6:  ['assets/cube_w6_moonlight.jpg', 'assets/cube_w6_moonlight.jpg'],
    7:  ['assets/cube_w7_forest.jpg',    'assets/cube_w7_forest.jpg'],
    8:  ['assets/cube_w8_clockwork.jpg', 'assets/cube_w8_clockwork.jpg'],
    9:  ['assets/cube_w9_crystal.jpg',   'assets/cube_w9_crystal.jpg'],
    10: ['assets/cube_w10_cosmos.jpg',   'assets/cube_w10_cosmos.jpg']
  };

  function hash2(ix, iy, seed) {
    let n = (ix * 374761393 + iy * 668265263 + seed * 1442695041) | 0;
    n = (n ^ (n >>> 13)) * 1274126177;
    return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
  }

  function tileNoise(u, v, period, seed) {
    const x = u * period;
    const y = v * period;
    const x0 = Math.floor(x);
    const y0 = Math.floor(y);
    const fx = x - x0;
    const fy = y - y0;
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);
    const ix0 = ((x0 % period) + period) % period;
    const iy0 = ((y0 % period) + period) % period;
    const ix1 = (ix0 + 1) % period;
    const iy1 = (iy0 + 1) % period;
    const a = hash2(ix0, iy0, seed);
    const b = hash2(ix1, iy0, seed);
    const c = hash2(ix0, iy1, seed);
    const d = hash2(ix1, iy1, seed);
    return (a + (b - a) * ux) + ((c + (d - c) * ux) - (a + (b - a) * ux)) * uy;
  }

  function fbm(u, v, basePeriod, octaves, seed) {
    let sum = 0, amp = 0.52, norm = 0, p = basePeriod;
    for (let o = 0; o < octaves; o++) {
      sum += tileNoise(u, v, p, seed + o * 31) * amp;
      norm += amp;
      amp *= 0.5;
      p *= 2;
    }
    return sum / norm;
  }

  function voronoiEdge(u, v, cells, seed) {
    const gx = u * cells;
    const gy = v * cells;
    const cx = Math.floor(gx);
    const cy = Math.floor(gy);
    let d1 = 99, d2 = 99, bestId = 0;
    for (let oy = -1; oy <= 1; oy++) {
      for (let ox = -1; ox <= 1; ox++) {
        const nx = cx + ox;
        const ny = cy + oy;
        const wx = ((nx % cells) + cells) % cells;
        const wy = ((ny % cells) + cells) % cells;
        const px = nx + 0.14 + 0.72 * hash2(wx, wy, seed);
        const py = ny + 0.14 + 0.72 * hash2(wx, wy, seed + 17);
        const dx = gx - px;
        const dy = gy - py;
        const d = Math.hypot(dx, dy);
        if (d < d1) {
          d2 = d1;
          d1 = d;
          bestId = hash2(wx, wy, seed + 53);
        } else if (d < d2) {
          d2 = d;
        }
      }
    }
    return { edge: d2 - d1, d1, id: bestId };
  }

  function smoothstep(e0, e1, x) {
    const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  }

  // Channel packing for our PBR baker:
  //   R = Primary surface albedo/height luminance (drives Scharr Normal Map & surface shading!)
  //   G = Secondary accent / cavity / vein / moss / caustic / glow mask
  //   B = Micro-sparkle / metallic / specular roughness modulation
  function bakeWorldMaterialCanvas(worldId, variant = 0) {
    const N = 512;
    const canvas = document.createElement('canvas');
    canvas.width = N;
    canvas.height = N;
    const ctx = canvas.getContext('2d');
    const img = ctx.createImageData(N, N);
    const data = img.data;
    const seed = worldId * 137 + variant * 59;

    for (let y = 0; y < N; y++) {
      const v = y / N;
      const dv = Math.abs(v - 0.5) * 2; // 0 center -> 1 edge
      for (let x = 0; x < N; x++) {
        const u = x / N;
        const du = Math.abs(u - 0.5) * 2;
        const edgeDist = Math.max(du, dv);
        const rad = Math.hypot(u - 0.5, v - 0.5) * 2;
        let h = 0.55, gMask = 0.0, bSpec = 0.5;

        if (worldId === 1) {
          // WORLD 1 DESERT: Carved Sunlit Egyptian Pyramid Sandstone + Fine Sedimentary Grain!
          const strata = Math.sin((v * 9.0 + fbm(u, v, 5, 3, seed) * 1.4) * Math.PI * 2) * 0.5 + 0.5;
          const sandGrain = fbm(u, v, 16, 3, seed + 11);
          const chiselPits = smoothstep(0.68, 0.90, fbm(u, v, 10, 2, seed + 29));
          // Stepped temple relief border & carved diamond recess
          const dFrame = Math.abs(edgeDist - 0.66);
          const borderGroove = 1.0 - smoothstep(0.018, 0.055, dFrame);
          const borderBead = 1.0 - smoothstep(0.015, 0.042, Math.abs(edgeDist - 0.72));
          const diaDist = Math.abs((du + dv) - 0.58);
          const diaCarve = 1.0 - smoothstep(0.015, 0.045, diaDist);
          h = 0.52 + strata * 0.14 + sandGrain * 0.22 - chiselPits * 0.24 - borderGroove * 0.30 + borderBead * 0.18 - diaCarve * 0.18;
          gMask = Math.max(borderBead, smoothstep(0.58, 0.78, edgeDist) * 0.75);
          bSpec = 0.32 + (1.0 - smoothstep(0.32, 0.64, edgeDist)) * 0.58;

        } else if (worldId === 3) {
          // WORLD 3 VOLCANO: Cracked Obsidian Basalt Slabs + Glowing Molten Vein Network!
          const warp = (fbm(u, v, 5, 2, seed + 5) - 0.5) * 0.12;
          const vor = voronoiEdge(u + warp, v - warp * 0.8, 5, seed);
          const rockGrain = fbm(u, v, 14, 3, seed + 21);
          const crack = 1.0 - smoothstep(0.035, 0.145, vor.edge);
          const slabRelief = 0.56 + (vor.id - 0.5) * 0.18 + (rockGrain - 0.5) * 0.28;
          // Recessed glowing magma veins (low height in crack, bright G-channel glow!)
          h = slabRelief * (1.0 - crack * 0.78) + crack * 0.12;
          gMask = Math.min(1.0, crack * 1.15 + (1.0 - smoothstep(0.0, 0.34, rad)) * 0.42);
          bSpec = (1.0 - crack) * (0.45 + rockGrain * 0.45);

        } else if (worldId === 4) {
          // WORLD 4 ATLANTIS: Iridescent Scalloped Sea-Shell Fluting + Underwater Caustic Ripples!
          const vorC = voronoiEdge(u, v, 6, seed + 3);
          const caustic = 1.0 - smoothstep(0.02, 0.18, vorC.edge);
          const ang = Math.atan2(v - 0.5, u - 0.5);
          const flutes = Math.sin(ang * 12.0 + rad * 4.5) * 0.5 + 0.5;
          const fluteBand = smoothstep(0.32, 0.62, rad) * (1.0 - smoothstep(0.84, 1.02, rad));
          const wave = fbm(u, v, 8, 3, seed + 17);
          const bubbles = smoothstep(0.82, 0.94, fbm(u, v, 18, 2, seed + 41));
          h = 0.50 + flutes * fluteBand * 0.22 + caustic * 0.24 + (wave - 0.5) * 0.16 + bubbles * 0.18;
          gMask = Math.min(1.0, caustic * 0.78 + bubbles * 0.85);
          bSpec = 0.68 + fluteBand * 0.24 + bubbles * 0.12;

        } else if (worldId === 5) {
          // WORLD 5 SKY CITADEL: Veined Sunlit Royal Cathedral Marble + Stained-Glass Rosette!
          const turb = fbm(u, v, 4, 4, seed + 7);
          const veinWave = Math.abs(Math.sin((u * 3.5 + v * 2.5 + turb * 2.6) * Math.PI));
          const marbleVein = Math.pow(1.0 - veinWave, 4.0);
          const microStone = fbm(u, v, 14, 2, seed + 19);
          const dFrame = Math.abs(edgeDist - 0.68);
          const archRim = 1.0 - smoothstep(0.015, 0.045, dFrame);
          const stainedWindow = 1.0 - smoothstep(0.46, 0.62, rad);
          h = 0.66 - marbleVein * 0.22 + (microStone - 0.5) * 0.08 + archRim * 0.22 - stainedWindow * 0.10;
          gMask = Math.min(1.0, marbleVein * 0.85 + archRim * 0.90);
          bSpec = 0.58 + stainedWindow * 0.36;

        } else if (worldId === 6) {
          // WORLD 6 MOONLIGHT CANDY-BRICK: Glossy Sugar-Enamel Glaze + Micro-Sparkle Facets!
          const glaze = fbm(u, v, 10, 3, seed + 9);
          const sparkle = smoothstep(0.76, 0.93, fbm(u, v, 24, 2, seed + 33));
          h = 0.62 + (glaze - 0.5) * 0.12 + sparkle * 0.22;
          gMask = sparkle;
          bSpec = 0.84 + sparkle * 0.16;

        } else if (worldId === 7) {
          // WORLD 7 EMERALD FOREST: Weathered Ancient Jungle Temple Stone + Velvet Edge Moss!
          const stone = fbm(u, v, 10, 4, seed + 13);
          const vor = voronoiEdge(u, v, 7, seed + 23);
          const fineCrack = 1.0 - smoothstep(0.015, 0.065, vor.edge);
          const mossNoise = fbm(u, v, 12, 3, seed + 47);
          const mossMask = smoothstep(0.46, 0.78, edgeDist + (mossNoise - 0.5) * 0.38);
          const templeCarve = 1.0 - smoothstep(0.015, 0.045, Math.abs(edgeDist - 0.62));
          h = 0.54 + (stone - 0.5) * 0.28 - fineCrack * 0.22 + mossMask * 0.18 - templeCarve * 0.24;
          gMask = mossMask;
          bSpec = (1.0 - mossMask) * (0.48 + (1.0 - smoothstep(0.32, 0.60, edgeDist)) * 0.45);

        } else if (worldId === 8) {
          // WORLD 8 CLOCKWORK CITADEL: Brushed Anisotropic Brass + Corner Rivets + Gear Gauge!
          const brush = fbm(u * 0.35, v * 3.2, 16, 2, seed + 5);
          const ang = Math.atan2(v - 0.5, u - 0.5);
          const gearTeeth = 0.58 + 0.055 * Math.cos(ang * 12.0);
          const gearRing = 1.0 - smoothstep(0.015, 0.045, Math.abs(rad - gearTeeth));
          const lensWell = 1.0 - smoothstep(0.44, 0.52, rad);
          // 4 corner brass rivets
          const rv = Math.hypot(du - 0.76, dv - 0.76);
          const rivet = 1.0 - smoothstep(0.045, 0.088, rv);
          const panelSeam = 1.0 - smoothstep(0.012, 0.032, Math.abs(edgeDist - 0.86));
          h = 0.56 + (brush - 0.5) * 0.16 + gearRing * 0.22 + rivet * 0.30 - panelSeam * 0.26 - lensWell * 0.14;
          gMask = Math.min(1.0, (1.0 - lensWell) * (0.55 + rivet * 0.45 + gearRing * 0.35));
          bSpec = 0.72 + lensWell * 0.26;

        } else if (worldId === 9) {
          // WORLD 9 CRYSTAL CAVERN: Razor-Sharp Natural Geode Crystal Cleavage & Internal Facets!
          const vor1 = voronoiEdge(u, v, 5, seed + 3);
          const vor2 = voronoiEdge(u + 0.17, v - 0.13, 9, seed + 37);
          const ridge1 = 1.0 - smoothstep(0.015, 0.13, vor1.edge);
          const ridge2 = 1.0 - smoothstep(0.01, 0.09, vor2.edge);
          const facetSlope = 0.38 + vor1.id * 0.46 + (vor2.id - 0.5) * 0.18;
          h = Math.min(1.0, facetSlope + ridge1 * 0.32 + ridge2 * 0.16);
          gMask = Math.min(1.0, ridge1 * 0.90 + ridge2 * 0.55);
          bSpec = 0.75 + ridge1 * 0.25;

        } else {
          // WORLD 10 ETERNAL COSMOS: Swirling Nebula Stardust + Twinkling Star Clusters + Astrolabe!
          const neb = fbm(u + Math.sin(v * 6.28) * 0.08, v + Math.cos(u * 6.28) * 0.08, 4, 4, seed + 11);
          const starHash = hash2((x >> 1), (y >> 1), seed + 71);
          const star = starHash > 0.992 ? Math.pow((starHash - 0.992) / 0.008, 0.6) : 0.0;
          const ringA = 1.0 - smoothstep(0.012, 0.036, Math.abs(rad - 0.72));
          const ringB = 1.0 - smoothstep(0.009, 0.026, Math.abs(rad - 0.54));
          h = 0.42 + neb * 0.34 + ringA * 0.26 + ringB * 0.18 + star * 0.30;
          gMask = Math.min(1.0, ringA * 0.95 + ringB * 0.70);
          bSpec = Math.min(1.0, 0.35 + neb * 0.30 + star * 0.95);
        }

        const idx = (y * N + x) * 4;
        data[idx]     = Math.max(0, Math.min(255, Math.round(h * 255)));
        data[idx + 1] = Math.max(0, Math.min(255, Math.round(gMask * 255)));
        data[idx + 2] = Math.max(0, Math.min(255, Math.round(bSpec * 255)));
        data[idx + 3] = 255;
      }
    }

    ctx.putImageData(img, 0, 0);
    return canvas;
  }

  // Hybrid 4K PBR Merger: injects real 1024x1024 photoreal AI surface relief (luminance &
  // organic veins/cracks/caustics/facets) straight into our packed R/G/B PBR channels
  // while preserving structural world accents (moss, clockwork rivets, astrolabe rings)!
  function merge4KPhotoIntoPBR(worldId, img, variant = 0) {
    const N = 512;
    const photoCanvas = document.createElement('canvas');
    photoCanvas.width = N;
    photoCanvas.height = N;
    const pCtx = photoCanvas.getContext('2d');
    if (variant === 1) {
      pCtx.translate(N / 2, N / 2);
      pCtx.rotate(Math.PI / 2);
      pCtx.drawImage(img, -N / 2, -N / 2, N, N);
    } else {
      pCtx.drawImage(img, 0, 0, N, N);
    }
    const pData = pCtx.getImageData(0, 0, N, N).data;
    const procCanvas = bakeWorldMaterialCanvas(worldId, variant);
    const ctx = procCanvas.getContext('2d');
    const dst = ctx.getImageData(0, 0, N, N);
    const d = dst.data;

    for (let i = 0; i < d.length; i += 4) {
      const pr = pData[i] / 255;
      const pg = pData[i + 1] / 255;
      const pb = pData[i + 2] / 255;
      const lum = 0.299 * pr + 0.587 * pg + 0.114 * pb;

      const procH = d[i] / 255;
      const procG = d[i + 1] / 255;
      const procB = d[i + 2] / 255;

      let outH = lum;
      let outG = procG;
      let outB = procB;

      if (worldId === 1) {
        // W1 Desert: real chiseled Egyptian limestone luminance + subtle structural border
        outH = Math.min(1, lum * 0.84 + procH * 0.18);
        outB = Math.min(1, 0.28 + lum * 0.45 + procB * 0.25);
      } else if (worldId === 3) {
        // W3 Volcano: real fractured obsidian plates + blazing cracks straight from the AI fissure map!
        const fissure = smoothstep(0.36, 0.82, lum);
        outH = Math.min(1, lum * 0.88 + procH * 0.12);
        outG = Math.min(1, fissure * 1.18 + procG * 0.15);
        outB = (1.0 - fissure) * (0.35 + lum * 0.65);
      } else if (worldId === 4) {
        // W4 Atlantis: shimmering underwater caustics straight from the AI sea-glass photo!
        const caustic = smoothstep(0.68, 0.94, lum);
        outH = lum;
        outG = Math.min(1, caustic * 0.92 + procG * 0.22);
        outB = Math.min(1, 0.60 + caustic * 0.40);
      } else if (worldId === 5) {
        // W5 Sky Citadel: genuine Calacatta marble veins extracted from dark vein contrast!
        const vein = 1.0 - smoothstep(0.58, 0.86, lum);
        outH = lum;
        outG = Math.min(1, vein * 0.95 + procG * 0.30);
        outB = Math.min(1, 0.54 + lum * 0.40);
      } else if (worldId === 6) {
        // W6 Moonlight: glossy pearlescent ceramic swirl + sparkle peaks
        outH = lum * 0.78 + procH * 0.22;
        outG = Math.max(procG, smoothstep(0.84, 0.98, lum));
        outB = Math.min(1, 0.82 + lum * 0.18);
      } else if (worldId === 7) {
        // W7 Emerald Forest: real carved ancient Mayan temple stone relief + edge moss
        outH = lum * 0.88 + procH * 0.12;
        outG = procG;
        outB = Math.min(1, (1.0 - procG * 0.7) * (0.38 + lum * 0.55));
      } else if (worldId === 8) {
        // W8 Clockwork: anisotropic brushed brass plate + machined micro-rivets
        outH = lum * 0.82 + procH * 0.18;
        outG = Math.min(1, procG * 0.75 + lum * 0.25);
        outB = Math.min(1, 0.66 + lum * 0.32);
      } else if (worldId === 9) {
        // W9 Crystal Cavern: razor-sharp real quartz geode cleavage planes & specular ridges!
        const ridge = smoothstep(0.74, 0.96, lum);
        outH = lum;
        outG = Math.min(1, ridge * 0.92 + procG * 0.22);
        outB = Math.min(1, 0.72 + ridge * 0.28);
      } else if (worldId === 10) {
        // W10 Eternal Cosmos: swirling nebula glass + sparkling diamond star clusters + astrolabe
        const starPeak = smoothstep(0.78, 0.97, lum);
        outH = lum;
        outG = procG;
        outB = Math.min(1, starPeak * 0.96 + procB * 0.35);
      }

      d[i]     = Math.max(0, Math.min(255, Math.round(outH * 255)));
      d[i + 1] = Math.max(0, Math.min(255, Math.round(outG * 255)));
      d[i + 2] = Math.max(0, Math.min(255, Math.round(outB * 255)));
      d[i + 3] = 255;
    }

    ctx.putImageData(dst, 0, 0);
    return { pbrCanvas: procCanvas, rawCanvas: photoCanvas };
  }

  return {
    WORLD_4K_TEXTURE_PATHS,
    bakeWorldMaterialCanvas,
    merge4KPhotoIntoPBR
  };
})();
