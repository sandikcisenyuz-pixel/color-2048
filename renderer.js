// ============================================================================
// KRAL KÜP 3D — MOBILE-SAFE WEBGL + SEAMLESS CANVAS 2D 3D FALLBACK RENDERER
// Renders 5 World Trays, Rounded-Bevel Jewel Cubes, World Crust Shells,
// Sun Bombs, Lightning Beams, Rainbow Jokers, Palace Pillars & Treasure Chests
// ============================================================================

window.createKralRenderer = function createKralRenderer(stageWrap, getCanvas, setCanvas, config) {
  const { SIZE, CUBE_SIDE, HALF_S, CUBE_BEVEL, PITCH, BOARD_SPAN, BOARD_THICKNESS, BASE_CAM, CAM_TARGET } = config;

  // ---- Minimal Zero-GC Column-Major 3D Matrix Math ----
  const _mTRS = new Float32Array(16);
  const _mModel = new Float32Array(16);
  const _mNorm3 = new Float32Array(9);
  const _mBoardMVP = new Float32Array(16);
  const _zeroFx4 = new Float32Array([0, 0, 0, 0]);
  const _fx4Tmp = new Float32Array(4);
  const _shadowCol = new Float32Array([0.02, 0.02, 0.04]);
  const _boostLightPos = new Float32Array([0, 0, 0, 0]);
  const _boostLightCol = new Float32Array([1, 0.6, 0.2]);
  const _bounceColTmp = new Float32Array(3);

  function mat4MultiplyInto(a, b, out) {
    for (let col = 0; col < 4; col++) {
      const b0 = b[col * 4], b1 = b[col * 4 + 1], b2 = b[col * 4 + 2], b3 = b[col * 4 + 3];
      out[col * 4]     = a[0] * b0 + a[4] * b1 + a[8]  * b2 + a[12] * b3;
      out[col * 4 + 1] = a[1] * b0 + a[5] * b1 + a[9]  * b2 + a[13] * b3;
      out[col * 4 + 2] = a[2] * b0 + a[6] * b1 + a[10] * b2 + a[14] * b3;
      out[col * 4 + 3] = a[3] * b0 + a[7] * b1 + a[11] * b2 + a[15] * b3;
    }
    return out;
  }

  function mat4Multiply(a, b) {
    return mat4MultiplyInto(a, b, new Float32Array(16));
  }

  function mat4Perspective(fovy, aspect, near, far) {
    const f = 1.0 / Math.tan(fovy / 2);
    const nf = 1 / (near - far);
    const out = new Float32Array(16);
    out[0] = f / aspect;
    out[5] = f;
    out[10] = (far + near) * nf;
    out[11] = -1;
    out[14] = 2 * far * near * nf;
    return out;
  }

  function mat4LookAt(eye, target, up) {
    let zx = eye[0] - target[0], zy = eye[1] - target[1], zz = eye[2] - target[2];
    let len = Math.hypot(zx, zy, zz) || 1;
    zx /= len; zy /= len; zz /= len;

    let xx = up[1] * zz - up[2] * zy;
    let xy = up[2] * zx - up[0] * zz;
    let xz = up[0] * zy - up[1] * zx;
    len = Math.hypot(xx, xy, xz) || 1;
    xx /= len; xy /= len; xz /= len;

    const yx = zy * xz - zz * xy;
    const yy = zz * xx - zx * xz;
    const yz = zx * xy - zy * xx;

    return new Float32Array([
      xx, yx, zx, 0,
      xy, yy, zy, 0,
      xz, yz, zz, 0,
      -(xx * eye[0] + xy * eye[1] + xz * eye[2]),
      -(yx * eye[0] + yy * eye[1] + yz * eye[2]),
      -(zx * eye[0] + zy * eye[1] + zz * eye[2]),
      1
    ]);
  }

  function mat4TRSInto(tx, ty, tz, rx, ry, rz, sx, sy, sz, out) {
    const cx = Math.cos(rx), sxr = Math.sin(rx);
    const cy = Math.cos(ry), syr = Math.sin(ry);
    const cz = Math.cos(rz), szr = Math.sin(rz);

    const r00 = cz * cy,  r01 = -szr, r02 = cz * syr;
    const r10 = szr * cy, r11 = cz,   r12 = szr * syr;
    const r20 = -syr,     r21 = 0,    r22 = cy;

    const m00 = r00, m01 = r01, m02 = r02;
    const m10 = cx * r10 - sxr * r20;
    const m11 = cx * r11 - sxr * r21;
    const m12 = cx * r12 - sxr * r22;
    const m20 = sxr * r10 + cx * r20;
    const m21 = sxr * r11 + cx * r21;
    const m22 = sxr * r12 + cx * r22;

    out[0] = m00 * sx; out[1] = m10 * sx; out[2] = m20 * sx; out[3] = 0;
    out[4] = m01 * sy; out[5] = m11 * sy; out[6] = m21 * sy; out[7] = 0;
    out[8] = m02 * sz; out[9] = m12 * sz; out[10] = m22 * sz; out[11] = 0;
    out[12] = tx;      out[13] = ty;      out[14] = tz;       out[15] = 1;
    return out;
  }

  function mat4TRS(tx, ty, tz, rx, ry, rz, sx, sy, sz) {
    return mat4TRSInto(tx, ty, tz, rx, ry, rz, sx, sy, sz, new Float32Array(16));
  }

  function mat3NormalInto(m, out) {
    const a00 = m[0], a01 = m[1], a02 = m[2];
    const a10 = m[4], a11 = m[5], a12 = m[6];
    const a20 = m[8], a21 = m[9], a22 = m[10];

    const b01 = a22 * a11 - a12 * a21;
    const b11 = -a22 * a10 + a12 * a20;
    const b21 = a21 * a10 - a11 * a20;

    let det = a00 * b01 + a01 * b11 + a02 * b21;
    if (Math.abs(det) < 1e-8) {
      out[0]=1; out[1]=0; out[2]=0; out[3]=0; out[4]=1; out[5]=0; out[6]=0; out[7]=0; out[8]=1;
      return out;
    }
    det = 1.0 / det;
    out[0] = b01 * det;
    out[1] = b11 * det;
    out[2] = b21 * det;
    out[3] = (-a22 * a01 + a02 * a21) * det;
    out[4] = (a22 * a00 - a02 * a20) * det;
    out[5] = (-a21 * a00 + a01 * a20) * det;
    out[6] = (a12 * a01 - a02 * a11) * det;
    out[7] = (-a12 * a00 + a02 * a10) * det;
    out[8] = (a11 * a00 - a01 * a10) * det;
    return out;
  }

  function mat3NormalFromMat4(m) {
    return mat3NormalInto(m, new Float32Array(9));
  }

  function projectPt(m, x, y, z, w, h) {
    const cx = m[0] * x + m[4] * y + m[8]  * z + m[12];
    const cy = m[1] * x + m[5] * y + m[9]  * z + m[13];
    const cz = m[2] * x + m[6] * y + m[10] * z + m[14];
    const cw = m[3] * x + m[7] * y + m[11] * z + m[15] || 1;
    return {
      x: (cx / cw * 0.5 + 0.5) * w,
      y: (0.5 - cy / cw * 0.5) * h,
      z: cz / cw,
      w: cw
    };
  }

  function createRoundedBoxMesh(hx, hy, hz, radius, bevelSegs = 6) {
    const r = Math.min(radius, hx * 0.95, hy * 0.95, hz * 0.95);
    const cx = hx - r, cy = hy - r, cz = hz - r;

    function buildStops(halfExtent, core) {
      const k = core / halfExtent;
      const stops = [];
      for (let i = 0; i <= bevelSegs; i++) stops.push(-1 + (1 - k) * (i / bevelSegs));
      stops.push(0);
      for (let i = 0; i <= bevelSegs; i++) stops.push(k + (1 - k) * (i / bevelSegs));
      return stops;
    }

    const stopsX = buildStops(hx, cx);
    const stopsY = buildStops(hy, cy);
    const stopsZ = buildStops(hz, cz);

    const faces = [
      { n: [0, 1, 0],  u: [1, 0, 0],  v: [0, 0, -1], su: stopsX, sv: stopsZ },
      { n: [0, -1, 0], u: [1, 0, 0],  v: [0, 0, 1],  su: stopsX, sv: stopsZ },
      { n: [0, 0, 1],  u: [1, 0, 0],  v: [0, 1, 0],  su: stopsX, sv: stopsY },
      { n: [0, 0, -1], u: [-1, 0, 0], v: [0, 1, 0],  su: stopsX, sv: stopsY },
      { n: [1, 0, 0],  u: [0, 0, -1], v: [0, 1, 0],  su: stopsZ, sv: stopsY },
      { n: [-1, 0, 0], u: [0, 0, 1],  v: [0, 1, 0],  su: stopsZ, sv: stopsY }
    ];

    const positions = [];
    const normals = [];
    const indices = [];
    let vertOffset = 0;

    for (let fi = 0; fi < faces.length; fi++) {
      const f = faces[fi];
      const su = f.su, sv = f.sv;
      const nu = su.length, nv = sv.length;

      for (let j = 0; j < nv; j++) {
        const tv = sv[j];
        for (let i = 0; i < nu; i++) {
          const tu = su[i];
          const qx = (f.n[0] + f.u[0] * tu + f.v[0] * tv) * hx;
          const qy = (f.n[1] + f.u[1] * tu + f.v[1] * tv) * hy;
          const qz = (f.n[2] + f.u[2] * tu + f.v[2] * tv) * hz;

          const px = Math.max(-cx, Math.min(cx, qx));
          const py = Math.max(-cy, Math.min(cy, qy));
          const pz = Math.max(-cz, Math.min(cz, qz));

          const dx = qx - px, dy = qy - py, dz = qz - pz;
          const len = Math.hypot(dx, dy, dz) || 1;
          const nx = dx / len, ny = dy / len, nz = dz / len;

          positions.push(px + nx * r, py + ny * r, pz + nz * r);
          normals.push(nx, ny, nz);
        }
      }

      for (let j = 0; j < nv - 1; j++) {
        for (let i = 0; i < nu - 1; i++) {
          const a = vertOffset + j * nu + i;
          const b = a + 1;
          const c = a + nu + 1;
          const d = a + nu;
          indices.push(a, b, c, a, c, d);
        }
      }
      vertOffset += nu * nv;
    }

    return {
      positions: new Float32Array(positions),
      normals: new Float32Array(normals),
      indices: new Uint16Array(indices)
    };
  }

  // ---- High-Res 4K Sculpted Glacial Ice Cube Mesh Builder (World 2!) ----
  // 19x19 high-density subdivided bevel-box per face (2,166 verts, 3,888 tris) with
  // continuous C-infinity organic melted-glass contour modulation and analytical smooth
  // normals (ZERO low-poly triangle facets, ZERO face-edge seams!) so 4K PBR textures,
  // tangent-space normal maps & parallax refraction gleam like Octane / Blender Cycles!
  function createChippedIceCubeMesh() {
    const hx = HALF_S, hy = HALF_S, hz = HALF_S;
    const r = 0.114;
    const bevelSegs = 6;
    const cx = hx - r, cy = hy - r, cz = hz - r;
    const k = cx / hx;

    const stops = [];
    for (let i = 0; i <= bevelSegs; i++) stops.push(-1 + (1 - k) * (i / bevelSegs));
    const innerStops = [-0.56, -0.28, 0, 0.28, 0.56];
    for (let i = 0; i < innerStops.length; i++) stops.push(innerStops[i] * k);
    for (let i = 0; i <= bevelSegs; i++) stops.push(k + (1 - k) * (i / bevelSegs));

    // Continuous 3D melted-crystal contour field (smooth across all 6 faces!)
    function iceDisp(x, y, z) {
      return 0.0072 * Math.sin(x * 7.2 + y * 5.6 + 0.4) * Math.cos(z * 6.8 - x * 4.2)
           + 0.0046 * Math.cos(y * 9.4 - z * 8.1 + 0.9) * Math.sin(x * 5.3 + z * 4.7);
    }

    const eps = 0.004;
    const faces = [
      { n: [0, 1, 0],  u: [1, 0, 0],  v: [0, 0, -1] },
      { n: [0, -1, 0], u: [1, 0, 0],  v: [0, 0, 1]  },
      { n: [0, 0, 1],  u: [1, 0, 0],  v: [0, 1, 0]  },
      { n: [0, 0, -1], u: [-1, 0, 0], v: [0, 1, 0]  },
      { n: [1, 0, 0],  u: [0, 0, -1], v: [0, 1, 0]  },
      { n: [-1, 0, 0], u: [0, 0, 1],  v: [0, 1, 0]  }
    ];

    const positions = [];
    const normals = [];
    const indices = [];
    let vertOffset = 0;
    const nu = stops.length, nv = stops.length;

    for (let fi = 0; fi < faces.length; fi++) {
      const f = faces[fi];
      for (let j = 0; j < nv; j++) {
        const tv = stops[j];
        for (let i = 0; i < nu; i++) {
          const tu = stops[i];
          const qx = (f.n[0] + f.u[0] * tu + f.v[0] * tv) * hx;
          const qy = (f.n[1] + f.u[1] * tu + f.v[1] * tv) * hy;
          const qz = (f.n[2] + f.u[2] * tu + f.v[2] * tv) * hz;

          const px = Math.max(-cx, Math.min(cx, qx));
          const py = Math.max(-cy, Math.min(cy, qy));
          const pz = Math.max(-cz, Math.min(cz, qz));

          const dx = qx - px, dy = qy - py, dz = qz - pz;
          const len = Math.hypot(dx, dy, dz) || 1;
          const nx0 = dx / len, ny0 = dy / len, nz0 = dz / len;

          const bx = px + nx0 * r;
          const by = py + ny0 * r;
          const bz = pz + nz0 * r;

          const d = iceDisp(bx, by, bz);
          const gx = (iceDisp(bx + eps, by, bz) - iceDisp(bx - eps, by, bz)) / (2 * eps);
          const gy = (iceDisp(bx, by + eps, bz) - iceDisp(bx, by - eps, bz)) / (2 * eps);
          const gz = (iceDisp(bx, by, bz + eps) - iceDisp(bx, by, bz - eps)) / (2 * eps);

          let nx = nx0 - gx * 0.65;
          let ny = ny0 - gy * 0.65;
          let nz = nz0 - gz * 0.65;
          const nl = Math.hypot(nx, ny, nz) || 1;
          nx /= nl; ny /= nl; nz /= nl;

          positions.push(bx + nx0 * d, by + ny0 * d, bz + nz0 * d);
          normals.push(nx, ny, nz);
        }
      }

      for (let j = 0; j < nv - 1; j++) {
        for (let i = 0; i < nu - 1; i++) {
          const a = vertOffset + j * nu + i;
          const b = a + 1;
          const c = a + nu + 1;
          const d = a + nu;
          indices.push(a, b, c, a, c, d);
        }
      }
      vertOffset += nu * nv;
    }

    return {
      positions: new Float32Array(positions),
      normals: new Float32Array(normals),
      indices: new Uint16Array(indices)
    };
  }

  // ---- Sculpted 17x17 Per-World 3D Cube Mesh Builder (Worlds 1, 3, 4, 5, 7, 8, 9, 10!) ----
  function createSculptedWorldCubeMesh(style) {
    const hx = HALF_S, hy = HALF_S, hz = HALF_S;
    const cfg = {
      sandstone: { r: 0.118, flat: false, amp: 0.0085 },
      obsidian:  { r: 0.074, flat: false, amp: 0.0145 },
      coral:     { r: 0.162, flat: false, amp: 0.0095 },
      marble:    { r: 0.124, flat: false, amp: 0.0055 },
      jungle:    { r: 0.106, flat: false, amp: 0.0110 },
      clockwork: { r: 0.086, flat: false, amp: 0.0075 },
      crystal:   { r: 0.068, flat: true,  amp: 0.0140 },
      cosmos:    { r: 0.142, flat: false, amp: 0.0045 }
    }[style] || { r: 0.12, flat: false, amp: 0.006 };

    const r = cfg.r;
    const cx = hx - r, cy = hy - r, cz = hz - r;
    const gridN = 17;
    const stops = [];
    for (let i = 0; i < gridN; i++) stops.push(-1 + (2 * i) / (gridN - 1));

    function surfDisp(x, y, z) {
      const ax = Math.abs(x), ay = Math.abs(y), az = Math.abs(z);
      const faceRad = ay >= ax && ay >= az ? Math.hypot(x, z)
                    : (ax >= az ? Math.hypot(y, z) : Math.hypot(x, y));
      const boxEdge = ay >= ax && ay >= az ? Math.max(ax, az)
                    : (ax >= az ? Math.max(ay, az) : Math.max(ax, ay));
      if (style === 'sandstone') {
        const dish = boxEdge < 0.30 ? -0.010 * (1 - boxEdge / 0.30) : 0;
        return dish + cfg.amp * Math.sin(y * 14.0 + x * 5.0) * Math.cos(z * 9.0);
      }
      if (style === 'obsidian') {
        return cfg.amp * (Math.sin(x * 11.5 + y * 9.2) * Math.cos(z * 11.0 - x * 7.5)
          + 0.45 * Math.cos(y * 18.0 - z * 15.0));
      }
      if (style === 'coral') {
        return cfg.amp * (Math.sin(faceRad * 14.0) * 0.65 + Math.cos(x * 8.0 + z * 8.0) * 0.35);
      }
      if (style === 'jungle') {
        const step = boxEdge < 0.31 ? 0.008 : 0;
        return step + cfg.amp * Math.sin(x * 12.0 + z * 10.0) * Math.cos(y * 11.0);
      }
      if (style === 'clockwork') {
        const dome = faceRad < 0.24 ? 0.015 * Math.cos((faceRad / 0.24) * Math.PI * 0.5) : 0;
        const rim = Math.abs(faceRad - 0.28) < 0.04 ? -0.009 : 0;
        return dome + rim;
      }
      if (style === 'crystal') {
        return cfg.amp * (Math.abs(Math.sin(x * 7.5 + y * 6.5)) - 0.5)
             + cfg.amp * 0.6 * (Math.abs(Math.cos(z * 8.5 - x * 6.0)) - 0.5);
      }
      return cfg.amp * Math.sin(x * 7.0 + y * 6.0) * Math.cos(z * 7.0);
    }

    const eps = 0.006;
    const faces = [
      { n: [0, 1, 0],  u: [1, 0, 0],  v: [0, 0, -1] },
      { n: [0, -1, 0], u: [1, 0, 0],  v: [0, 0, 1]  },
      { n: [0, 0, 1],  u: [1, 0, 0],  v: [0, 1, 0]  },
      { n: [0, 0, -1], u: [-1, 0, 0], v: [0, 1, 0]  },
      { n: [1, 0, 0],  u: [0, 0, -1], v: [0, 1, 0]  },
      { n: [-1, 0, 0], u: [0, 0, 1],  v: [0, 1, 0]  }
    ];

    const positions = [];
    const normals = [];
    const indices = [];
    let vertOffset = 0;

    for (let fi = 0; fi < faces.length; fi++) {
      const f = faces[fi];
      for (let j = 0; j < gridN; j++) {
        const tv = stops[j];
        for (let i = 0; i < gridN; i++) {
          const tu = stops[i];
          const qx = (f.n[0] + f.u[0] * tu + f.v[0] * tv) * hx;
          const qy = (f.n[1] + f.u[1] * tu + f.v[1] * tv) * hy;
          const qz = (f.n[2] + f.u[2] * tu + f.v[2] * tv) * hz;
          const px = Math.max(-cx, Math.min(cx, qx));
          const py = Math.max(-cy, Math.min(cy, qy));
          const pz = Math.max(-cz, Math.min(cz, qz));
          const dx = qx - px, dy = qy - py, dz = qz - pz;
          const len = Math.hypot(dx, dy, dz) || 1;
          const nx0 = dx / len, ny0 = dy / len, nz0 = dz / len;
          const bx = px + nx0 * r, by = py + ny0 * r, bz = pz + nz0 * r;
          const d = surfDisp(bx, by, bz);
          const gx = (surfDisp(bx + eps, by, bz) - surfDisp(bx - eps, by, bz)) / (2 * eps);
          const gy = (surfDisp(bx, by + eps, bz) - surfDisp(bx, by - eps, bz)) / (2 * eps);
          const gz = (surfDisp(bx, by, bz + eps) - surfDisp(bx, by, bz - eps)) / (2 * eps);
          let nx = nx0 - gx * 0.72, ny = ny0 - gy * 0.72, nz = nz0 - gz * 0.72;
          const nl = Math.hypot(nx, ny, nz) || 1;
          positions.push(bx + nx0 * d, by + ny0 * d, bz + nz0 * d);
          normals.push(nx / nl, ny / nl, nz / nl);
        }
      }
      for (let j = 0; j < gridN - 1; j++) {
        for (let i = 0; i < gridN - 1; i++) {
          const a = vertOffset + j * gridN + i;
          const b = a + 1, c = a + gridN + 1, d = a + gridN;
          indices.push(a, b, c, a, c, d);
        }
      }
      vertOffset += gridN * gridN;
    }

    return {
      positions: new Float32Array(positions),
      normals: new Float32Array(normals),
      indices: new Uint16Array(indices)
    };
  }

  // ---- Real 3D Procedural Spiky Bomb / Sea-Mine / Crystal-Spike Mesh Builder ----
  // Appends outward-facing CCW 4-sided faceted 3D spikes onto a rounded core cube!
  function createSpikyCubeMesh(coreHalf, coreRadius, coreSegs, spikeSpecs) {
    const base = createRoundedBoxMesh(coreHalf, coreHalf, coreHalf, coreRadius, coreSegs);
    const positions = Array.from(base.positions);
    const normals = Array.from(base.normals);
    const indices = Array.from(base.indices);

    function addSpike(dir, baseDist, baseR, tipDist) {
      const dl = Math.hypot(dir[0], dir[1], dir[2]) || 1;
      const nx = dir[0] / dl, ny = dir[1] / dl, nz = dir[2] / dl;

      // Right-handed tangent basis (U x V = N)
      const upx = Math.abs(ny) < 0.9 ? 0 : 1;
      const upy = Math.abs(ny) < 0.9 ? 1 : 0;
      const upz = 0;

      let ux = upy * nz - upz * ny;
      let uy = upz * nx - upx * nz;
      let uz = upx * ny - upy * nx;
      const ul = Math.hypot(ux, uy, uz) || 1;
      ux /= ul; uy /= ul; uz /= ul;

      const vx = ny * uz - nz * uy;
      const vy = nz * ux - nx * uz;
      const vz = nx * uy - ny * ux;

      const bx = nx * baseDist, by = ny * baseDist, bz = nz * baseDist;
      const tx = nx * tipDist,  ty = ny * tipDist,  tz = nz * tipDist;

      const corners = [
        [bx + ux * baseR, by + uy * baseR, bz + uz * baseR],
        [bx + vx * baseR, by + vy * baseR, bz + vz * baseR],
        [bx - ux * baseR, by - uy * baseR, bz - uz * baseR],
        [bx - vx * baseR, by - vy * baseR, bz - vz * baseR]
      ];
      const tip = [tx, ty, tz];

      for (let k = 0; k < 4; k++) {
        const a = corners[k];
        const b = corners[(k + 1) % 4];
        const e1x = b[0] - a[0], e1y = b[1] - a[1], e1z = b[2] - a[2];
        const e2x = tip[0] - a[0], e2y = tip[1] - a[1], e2z = tip[2] - a[2];
        let fnx = e1y * e2z - e1z * e2y;
        let fny = e1z * e2x - e1x * e2z;
        let fnz = e1x * e2y - e1y * e2x;
        const fl = Math.hypot(fnx, fny, fnz) || 1;
        fnx /= fl; fny /= fl; fnz /= fl;

        const baseIdx = positions.length / 3;
        positions.push(a[0], a[1], a[2], b[0], b[1], b[2], tip[0], tip[1], tip[2]);
        normals.push(fnx, fny, fnz, fnx, fny, fnz, fnx, fny, fnz);
        indices.push(baseIdx, baseIdx + 1, baseIdx + 2);
      }
    }

    for (let i = 0; i < spikeSpecs.length; i++) {
      const s = spikeSpecs[i];
      addSpike(s.dir, s.baseDist, s.baseR, s.tipDist);
    }

    return {
      positions: new Float32Array(positions),
      normals: new Float32Array(normals),
      indices: new Uint16Array(indices)
    };
  }

  const AXIAL_DIRS = [
    [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]
  ];
  const DIAG_DIRS = [
    [ 1,  1,  1], [-1,  1,  1], [ 1, -1,  1], [-1, -1,  1],
    [ 1,  1, -1], [-1,  1, -1], [ 1, -1, -1], [-1, -1, -1]
  ];

  function buildWorldBombSpikes(worldId) {
    if (worldId === 2) {
      // World 2 Glacier: 14 BOLD long ice-crystal spikes (unmistakably spiky from top-down camera!)
      return AXIAL_DIRS.map((d) => ({ dir: d, baseDist: 0.28, baseR: 0.145, tipDist: 0.590 }))
        .concat(DIAG_DIRS.map((d) => ({ dir: d, baseDist: 0.40, baseR: 0.125, tipDist: 0.765 })));
    }
    if (worldId === 3) {
      // World 3 Volcano: 8 thick forged iron-magma corner horns + 6 axial studs
      return DIAG_DIRS.map((d) => ({ dir: d, baseDist: 0.48, baseR: 0.130, tipDist: 0.695 }))
        .concat(AXIAL_DIRS.map((d) => ({ dir: d, baseDist: 0.35, baseR: 0.120, tipDist: 0.535 })));
    }
    if (worldId === 4) {
      // World 4 Atlantis: 6 classic brass coral sea-mine detonator horns on all 6 faces
      return AXIAL_DIRS.map((d) => ({ dir: d, baseDist: 0.34, baseR: 0.130, tipDist: 0.565 }));
    }
    if (worldId === 5) {
      // World 5 Sky Citadel: 14 slender celestial golden starburst rays
      return AXIAL_DIRS.map((d) => ({ dir: d, baseDist: 0.34, baseR: 0.118, tipDist: 0.570 }))
        .concat(DIAG_DIRS.map((d) => ({ dir: d, baseDist: 0.49, baseR: 0.095, tipDist: 0.705 })));
    }
    if (worldId === 6) {
      // World 6 Moonlight Brick Kingdom: 14 bold cyan & magenta moon-crystal spires!
      return AXIAL_DIRS.map((d) => ({ dir: d, baseDist: 0.34, baseR: 0.132, tipDist: 0.575 }))
        .concat(DIAG_DIRS.map((d) => ({ dir: d, baseDist: 0.48, baseR: 0.105, tipDist: 0.715 })));
    }
    if (worldId === 7) {
      // World 7 Emerald Forest: 14 thorny emerald bramble spikes!
      return AXIAL_DIRS.map((d) => ({ dir: d, baseDist: 0.34, baseR: 0.136, tipDist: 0.580 }))
        .concat(DIAG_DIRS.map((d) => ({ dir: d, baseDist: 0.46, baseR: 0.108, tipDist: 0.710 })));
    }
    if (worldId === 8) {
      // World 8 Clockwork Citadel: 6 brass steam-valve horns + 8 corner cogs!
      return AXIAL_DIRS.map((d) => ({ dir: d, baseDist: 0.34, baseR: 0.145, tipDist: 0.570 }))
        .concat(DIAG_DIRS.map((d) => ({ dir: d, baseDist: 0.48, baseR: 0.112, tipDist: 0.680 })));
    }
    if (worldId === 9) {
      // World 9 Crystal Cavern: 14 long sharp amethyst-turquoise crystal spires!
      return AXIAL_DIRS.map((d) => ({ dir: d, baseDist: 0.31, baseR: 0.135, tipDist: 0.595 }))
        .concat(DIAG_DIRS.map((d) => ({ dir: d, baseDist: 0.43, baseR: 0.112, tipDist: 0.745 })));
    }
    if (worldId === 10) {
      // World 10 Eternal Cosmos: 14 radiant supernova starburst rays!
      return AXIAL_DIRS.map((d) => ({ dir: d, baseDist: 0.33, baseR: 0.125, tipDist: 0.590 }))
        .concat(DIAG_DIRS.map((d) => ({ dir: d, baseDist: 0.46, baseR: 0.102, tipDist: 0.735 })));
    }
    return [];
  }

  // ---- AAA 3D Armored Royal Forge Bomb (Cast-Iron Sphere + Gold Armor Belt + Rivets + Faceted Ruby-Ember Spikes + Brass Fuse Turret!) ----
  function createSpikySphereBombMesh() {
    const positions = [];
    const normals = [];
    const indices = [];

    const bc = [0, -0.02, 0.02];
    const sphereR = 0.372;
    const fRaw = [0.48, 0.75, -0.45];
    const fLen = Math.hypot(fRaw[0], fRaw[1], fRaw[2]);
    const fuseDir = [fRaw[0] / fLen, fRaw[1] / fLen, fRaw[2] / fLen];

    const P0 = [bc[0] + fuseDir[0] * 0.415, bc[1] + fuseDir[1] * 0.415, bc[2] + fuseDir[2] * 0.415];
    const P1 = [bc[0] + fuseDir[0] * 0.565, bc[1] + fuseDir[1] * 0.565, bc[2] + fuseDir[2] * 0.565];
    const P2 = [0.410, 0.455, -0.270];
    const P3 = [0.515, 0.435, -0.245]; // Exact local fuse tip (synced with game.js & vfx.js!)

    function pushTriOutward(i0, i1, i2, ox, oy, oz) {
      const p0x = positions[i0 * 3], p0y = positions[i0 * 3 + 1], p0z = positions[i0 * 3 + 2];
      const e1x = positions[i1 * 3] - p0x, e1y = positions[i1 * 3 + 1] - p0y, e1z = positions[i1 * 3 + 2] - p0z;
      const e2x = positions[i2 * 3] - p0x, e2y = positions[i2 * 3 + 1] - p0y, e2z = positions[i2 * 3 + 2] - p0z;
      const cx = e1y * e2z - e1z * e2y;
      const cy = e1z * e2x - e1x * e2z;
      const cz = e1x * e2y - e1y * e2x;
      if (cx * ox + cy * oy + cz * oz >= 0) indices.push(i0, i1, i2);
      else indices.push(i0, i2, i1);
    }

    function pushFlatTri(p0, p1, p2, ox, oy, oz) {
      const e1x = p1[0] - p0[0], e1y = p1[1] - p0[1], e1z = p1[2] - p0[2];
      const e2x = p2[0] - p0[0], e2y = p2[1] - p0[1], e2z = p2[2] - p0[2];
      let nx = e1y * e2z - e1z * e2y;
      let ny = e1z * e2x - e1x * e2z;
      let nz = e1x * e2y - e1y * e2x;
      if (nx * ox + ny * oy + nz * oz < 0) {
        const tmp = p1; p1 = p2; p2 = tmp;
        nx = -nx; ny = -ny; nz = -nz;
      }
      const nl = Math.hypot(nx, ny, nz) || 1;
      nx /= nl; ny /= nl; nz /= nl;
      const base = positions.length / 3;
      positions.push(p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], p2[0], p2[1], p2[2]);
      normals.push(nx, ny, nz, nx, ny, nz, nx, ny, nz);
      indices.push(base, base + 1, base + 2);
    }

    function orthoBasis(dx, dy, dz) {
      const upx = Math.abs(dy) < 0.9 ? 0 : 1;
      const upy = Math.abs(dy) < 0.9 ? 1 : 0;
      let ux = upy * dz, uy = -upx * dz, uz = upx * dy - upy * dx;
      const ul = Math.hypot(ux, uy, uz) || 1;
      ux /= ul; uy /= ul; uz /= ul;
      return { ux, uy, uz, vx: dy * uz - dz * uy, vy: dz * ux - dx * uz, vz: dx * uy - dy * ux };
    }

    function addUVSphere(cx, cy, cz, radius, lonSegs, latSegs) {
      const baseV = positions.length / 3;
      for (let iy = 0; iy <= latSegs; iy++) {
        const phi = (iy / latSegs) * Math.PI;
        const sinP = Math.sin(phi), cosP = Math.cos(phi);
        for (let ix = 0; ix <= lonSegs; ix++) {
          const theta = (ix / lonSegs) * Math.PI * 2;
          const nx = sinP * Math.cos(theta), ny = cosP, nz = sinP * Math.sin(theta);
          positions.push(cx + nx * radius, cy + ny * radius, cz + nz * radius);
          normals.push(nx, ny, nz);
        }
      }
      const stride = lonSegs + 1;
      for (let iy = 0; iy < latSegs; iy++) {
        for (let ix = 0; ix < lonSegs; ix++) {
          const a = baseV + iy * stride + ix, b = a + stride, c = b + 1, d = a + 1;
          const ox = normals[a * 3] + normals[b * 3] + normals[c * 3] + normals[d * 3];
          const oy = normals[a * 3 + 1] + normals[b * 3 + 1] + normals[c * 3 + 1] + normals[d * 3 + 1];
          const oz = normals[a * 3 + 2] + normals[b * 3 + 2] + normals[c * 3 + 2] + normals[d * 3 + 2];
          if (iy > 0) pushTriOutward(a, d, b, ox, oy, oz);
          if (iy < latSegs - 1) pushTriOutward(b, d, c, ox, oy, oz);
        }
      }
    }

    // 1) Hammered Forged Cast-Iron Core Sphere
    addUVSphere(bc[0], bc[1], bc[2], sphereR, 24, 16);

    // 2) Sculpted 3D Brushed-Gold Equatorial Armor Band + 8 Raised Golden Stud Rivets!
    const beltSegs = 28;
    const beltProfile = [
      [0.365, -0.062,  0.0, -1.0],
      [0.398, -0.048,  0.7, -0.7],
      [0.404, -0.028,  1.0,  0.0],
      [0.404,  0.028,  1.0,  0.0],
      [0.398,  0.048,  0.7,  0.7],
      [0.365,  0.062,  0.0,  1.0]
    ];
    const pCount = beltProfile.length;
    const beltStart = positions.length / 3;
    for (let k = 0; k < beltSegs; k++) {
      const ang = (k / beltSegs) * Math.PI * 2;
      const ca = Math.cos(ang), sa = Math.sin(ang);
      for (let p = 0; p < pCount; p++) {
        const [br, by, nr, ny] = beltProfile[p];
        positions.push(bc[0] + ca * br, bc[1] + by, bc[2] + sa * br);
        const nl = Math.hypot(ca * nr, ny, sa * nr) || 1;
        normals.push((ca * nr) / nl, ny / nl, (sa * nr) / nl);
      }
    }
    for (let k = 0; k < beltSegs; k++) {
      const k2 = (k + 1) % beltSegs;
      for (let p = 0; p < pCount - 1; p++) {
        const a0 = beltStart + k * pCount + p, a1 = a0 + 1;
        const b0 = beltStart + k2 * pCount + p, b1 = b0 + 1;
        const ox = normals[a0 * 3] + normals[b0 * 3] + normals[a1 * 3];
        const oy = normals[a0 * 3 + 1] + normals[b0 * 3 + 1] + normals[a1 * 3 + 1];
        const oz = normals[a0 * 3 + 2] + normals[b0 * 3 + 2] + normals[a1 * 3 + 2];
        pushTriOutward(a0, b0, b1, ox, oy, oz);
        pushTriOutward(a0, b1, a1, ox, oy, oz);
      }
    }
    // 8 raised sculpted bronze-gold rivets around the armor belt
    for (let r = 0; r < 8; r++) {
      const ang = (r / 8) * Math.PI * 2 + Math.PI / 8;
      addUVSphere(bc[0] + Math.cos(ang) * 0.402, bc[1], bc[2] + Math.sin(ang) * 0.402, 0.028, 8, 6);
    }

    // 3) 11 Regal Faceted 6-Sided Crystal-Ruby Spikes with Chamfered Golden Socket Collars!
    const spikeDirs = [];
    for (let k = 0; k < 6; k++) {
      const az = (k / 6) * Math.PI * 2 + 0.30;
      const latU = 0.66;
      const d = [Math.cos(latU) * Math.cos(az), Math.sin(latU), Math.cos(latU) * Math.sin(az)];
      if (d[0] * fuseDir[0] + d[1] * fuseDir[1] + d[2] * fuseDir[2] <= 0.62) spikeDirs.push(d);
    }
    for (let k = 0; k < 6; k++) {
      const az = (k / 6) * Math.PI * 2 + 0.82;
      const latL = -0.60;
      spikeDirs.push([Math.cos(latL) * Math.cos(az), Math.sin(latL), Math.cos(latL) * Math.sin(az)]);
    }
    const facetSegs = 6;
    for (let s = 0; s < spikeDirs.length; s++) {
      const [dx, dy, dz] = spikeDirs[s];
      const { ux, uy, uz, vx, vy, vz } = orthoBasis(dx, dy, dz);
      const tipDist = dy < -0.5 ? 0.495 : 0.535;
      const ringAt = (dist, rad) => {
        const pts = [];
        for (let k = 0; k < facetSegs; k++) {
          const ang = (k / facetSegs) * Math.PI * 2;
          const ca = Math.cos(ang), sa = Math.sin(ang);
          const rx = ux * ca + vx * sa, ry = uy * ca + vy * sa, rz = uz * ca + vz * sa;
          pts.push([bc[0] + dx * dist + rx * rad, bc[1] + dy * dist + ry * rad, bc[2] + dz * dist + rz * rad]);
        }
        return pts;
      };
      // Golden socket collar (r0 -> r1) + Faceted ruby crystal shaft (r1 -> r2 -> apex)
      const r0 = ringAt(0.352, 0.094);
      const r1 = ringAt(0.402, 0.080);
      const r2 = ringAt(0.478, 0.052);
      const apex = [bc[0] + dx * tipDist, bc[1] + dy * tipDist, bc[2] + dz * tipDist];
      for (let k = 0; k < facetSegs; k++) {
        const k2 = (k + 1) % facetSegs;
        const ox = (r0[k][0] + r0[k2][0]) * 0.5 - bc[0] + dx * 0.25;
        const oy = (r0[k][1] + r0[k2][1]) * 0.5 - bc[1] + dy * 0.25;
        const oz = (r0[k][2] + r0[k2][2]) * 0.5 - bc[2] + dz * 0.25;
        pushFlatTri(r0[k], r0[k2], r1[k2], ox, oy, oz);
        pushFlatTri(r0[k], r1[k2], r1[k], ox, oy, oz);
        pushFlatTri(r1[k], r1[k2], r2[k2], ox, oy, oz);
        pushFlatTri(r1[k], r2[k2], r2[k], ox, oy, oz);
        pushFlatTri(r2[k], r2[k2], apex, ox + dx * 0.3, oy + dy * 0.3, oz + dz * 0.3);
      }
    }

    // 4) Machined Stepped Brass-Iron Fuse Turret Collar
    const collarSegs = 16;
    const collarD0 = 0.320, collarD1 = 0.428, collarDTop = 0.446;
    const collarR = 0.122, collarBevelR = 0.106;
    const fBasis = orthoBasis(fuseDir[0], fuseDir[1], fuseDir[2]);
    const colWallStart = positions.length / 3;
    for (let k = 0; k < collarSegs; k++) {
      const ang = (k / collarSegs) * Math.PI * 2;
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const rx = fBasis.ux * ca + fBasis.vx * sa, ry = fBasis.uy * ca + fBasis.vy * sa, rz = fBasis.uz * ca + fBasis.vz * sa;
      positions.push(bc[0] + fuseDir[0] * collarD0 + rx * collarR, bc[1] + fuseDir[1] * collarD0 + ry * collarR, bc[2] + fuseDir[2] * collarD0 + rz * collarR);
      normals.push(rx, ry, rz);
      positions.push(bc[0] + fuseDir[0] * collarD1 + rx * collarR, bc[1] + fuseDir[1] * collarD1 + ry * collarR, bc[2] + fuseDir[2] * collarD1 + rz * collarR);
      normals.push(rx, ry, rz);
      const bnx = rx * 0.55 + fuseDir[0] * 0.84, bny = ry * 0.55 + fuseDir[1] * 0.84, bnz = rz * 0.55 + fuseDir[2] * 0.84;
      const bnl = Math.hypot(bnx, bny, bnz) || 1;
      positions.push(bc[0] + fuseDir[0] * collarDTop + rx * collarBevelR, bc[1] + fuseDir[1] * collarDTop + ry * collarBevelR, bc[2] + fuseDir[2] * collarDTop + rz * collarBevelR);
      normals.push(bnx / bnl, bny / bnl, bnz / bnl);
    }
    for (let k = 0; k < collarSegs; k++) {
      const k2 = (k + 1) % collarSegs;
      const a0 = colWallStart + k * 3, a1 = a0 + 1, a2 = a0 + 2;
      const b0 = colWallStart + k2 * 3, b1 = b0 + 1, b2 = b0 + 2;
      const ox = normals[a0 * 3] + normals[b0 * 3], oy = normals[a0 * 3 + 1] + normals[b0 * 3 + 1], oz = normals[a0 * 3 + 2] + normals[b0 * 3 + 2];
      pushTriOutward(a0, b0, b1, ox, oy, oz);
      pushTriOutward(a0, b1, a1, ox, oy, oz);
      pushTriOutward(a1, b1, b2, ox + fuseDir[0], oy + fuseDir[1], oz + fuseDir[2]);
      pushTriOutward(a1, b2, a2, ox + fuseDir[0], oy + fuseDir[1], oz + fuseDir[2]);
    }
    const capCenterIdx = positions.length / 3;
    positions.push(bc[0] + fuseDir[0] * collarDTop, bc[1] + fuseDir[1] * collarDTop, bc[2] + fuseDir[2] * collarDTop);
    normals.push(fuseDir[0], fuseDir[1], fuseDir[2]);
    const capRingStart = positions.length / 3;
    for (let k = 0; k < collarSegs; k++) {
      const ang = (k / collarSegs) * Math.PI * 2;
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const rx = fBasis.ux * ca + fBasis.vx * sa, ry = fBasis.uy * ca + fBasis.vy * sa, rz = fBasis.uz * ca + fBasis.vz * sa;
      positions.push(bc[0] + fuseDir[0] * collarDTop + rx * collarBevelR, bc[1] + fuseDir[1] * collarDTop + ry * collarBevelR, bc[2] + fuseDir[2] * collarDTop + rz * collarBevelR);
      normals.push(fuseDir[0], fuseDir[1], fuseDir[2]);
    }
    for (let k = 0; k < collarSegs; k++) {
      const k2 = (k + 1) % collarSegs;
      pushTriOutward(capCenterIdx, capRingStart + k, capRingStart + k2, fuseDir[0], fuseDir[1], fuseDir[2]);
    }

    // 5) Curved Thick Braided Rope Fuse + White-Gold Molten Ember Core
    function evalBezier(t) {
      const u = 1 - t;
      const w0 = u * u * u, w1 = 3 * u * u * t, w2 = 3 * u * t * t, w3 = t * t * t;
      return [
        w0 * P0[0] + w1 * P1[0] + w2 * P2[0] + w3 * P3[0],
        w0 * P0[1] + w1 * P1[1] + w2 * P2[1] + w3 * P3[1],
        w0 * P0[2] + w1 * P1[2] + w2 * P2[2] + w3 * P3[2]
      ];
    }
    const ropeSteps = 10, ropeSegs = 10, ropeR = 0.034;
    const ropeStart = positions.length / 3;
    for (let i = 0; i <= ropeSteps; i++) {
      const t = i / ropeSteps;
      const pt = evalBezier(t), ptA = evalBezier(Math.max(0, t - 0.02)), ptB = evalBezier(Math.min(1, t + 0.02));
      let tx = ptB[0] - ptA[0], ty = ptB[1] - ptA[1], tz = ptB[2] - ptA[2];
      const tl = Math.hypot(tx, ty, tz) || 1;
      tx /= tl; ty /= tl; tz /= tl;
      let ux = ty, uy = -tx, uz = 0;
      const ul = Math.hypot(ux, uy, uz) || 1;
      ux /= ul; uy /= ul; uz /= ul;
      const vx = ty * uz - tz * uy, vy = tz * ux - tx * uz, vz = tx * uy - ty * ux;
      for (let k = 0; k < ropeSegs; k++) {
        const ang = (k / ropeSegs) * Math.PI * 2;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const rx = ux * ca + vx * sa, ry = uy * ca + vy * sa, rz = uz * ca + vz * sa;
        positions.push(pt[0] + rx * ropeR, pt[1] + ry * ropeR, pt[2] + rz * ropeR);
        normals.push(rx, ry, rz);
      }
    }
    for (let i = 0; i < ropeSteps; i++) {
      const r0 = ropeStart + i * ropeSegs, r1 = ropeStart + (i + 1) * ropeSegs;
      for (let k = 0; k < ropeSegs; k++) {
        const k2 = (k + 1) % ropeSegs;
        const a0 = r0 + k, a1 = r0 + k2, b0 = r1 + k, b1 = r1 + k2;
        const ox = normals[a0 * 3] + normals[a1 * 3], oy = normals[a0 * 3 + 1] + normals[a1 * 3 + 1], oz = normals[a0 * 3 + 2] + normals[a1 * 3 + 2];
        pushTriOutward(a0, a1, b1, ox, oy, oz);
        pushTriOutward(a0, b1, b0, ox, oy, oz);
      }
    }
    addUVSphere(P3[0], P3[1], P3[2], 0.048, 10, 8);

    return {
      positions: new Float32Array(positions),
      normals: new Float32Array(normals),
      indices: new Uint16Array(indices)
    };
  }

  // ---- AAA 3D Royal Crown-Cut Rainbow Prism Diamond Mesh (joker!) ----
  // Brilliant-cut octagonal faceted gemstone + brushed-gold royal girdle bezel + 8 corner prong claws!
  function createRoyalPrismGemMesh() {
    const positions = [];
    const normals = [];
    const indices = [];

    function pushFlatTri(p0, p1, p2, ox, oy, oz) {
      const e1x = p1[0] - p0[0], e1y = p1[1] - p0[1], e1z = p1[2] - p0[2];
      const e2x = p2[0] - p0[0], e2y = p2[1] - p0[1], e2z = p2[2] - p0[2];
      let nx = e1y * e2z - e1z * e2y;
      let ny = e1z * e2x - e1x * e2z;
      let nz = e1x * e2y - e1y * e2x;
      if (nx * ox + ny * oy + nz * oz < 0) {
        const t = p1; p1 = p2; p2 = t;
        nx = -nx; ny = -ny; nz = -nz;
      }
      const nl = Math.hypot(nx, ny, nz) || 1;
      nx /= nl; ny /= nl; nz /= nl;
      const base = positions.length / 3;
      positions.push(p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], p2[0], p2[1], p2[2]);
      normals.push(nx, ny, nz, nx, ny, nz, nx, ny, nz);
      indices.push(base, base + 1, base + 2);
    }

    const segs = 8;
    const makeRing = (y, r, phase) => {
      const pts = [];
      for (let k = 0; k < segs; k++) {
        const a = ((k + phase) / segs) * Math.PI * 2;
        pts.push([Math.cos(a) * r, y, Math.sin(a) * r]);
      }
      return pts;
    };

    const culet = [0, -0.45, 0];
    const rPav  = makeRing(-0.22, 0.34, 0.5);
    const rGBot = makeRing(-0.042, 0.456, 0.0);
    const rGTop = makeRing( 0.042, 0.456, 0.0);
    const rCrn  = makeRing( 0.265, 0.352, 0.5);
    const rTab  = makeRing( 0.455, 0.236, 0.0);
    const tabCen = [0, 0.455, 0];

    for (let k = 0; k < segs; k++) {
      const k2 = (k + 1) % segs;
      const km = (k + segs - 1) % segs;
      // Lower pavilion facets (culet -> rPav -> rGBot)
      pushFlatTri(culet, rPav[k], rPav[k2], rPav[k][0] + rPav[k2][0], -1.0, rPav[k][2] + rPav[k2][2]);
      pushFlatTri(rPav[k], rGBot[k2], rPav[k2], rGBot[k2][0], -0.4, rGBot[k2][2]);
      pushFlatTri(rPav[k], rGBot[k], rGBot[k2], rPav[k][0], -0.35, rPav[k][2]);
      // Girdle facets
      pushFlatTri(rGBot[k], rGBot[k2], rGTop[k2], rGBot[k][0] + rGBot[k2][0], 0, rGBot[k][2] + rGBot[k2][2]);
      pushFlatTri(rGBot[k], rGTop[k2], rGTop[k], rGBot[k][0] + rGBot[k2][0], 0, rGBot[k][2] + rGBot[k2][2]);
      // Crown bezel & star facets (rGTop -> rCrn -> rTab)
      pushFlatTri(rGTop[k], rGTop[k2], rCrn[k], rCrn[k][0], 0.45, rCrn[k][2]);
      pushFlatTri(rGTop[k2], rCrn[k2], rCrn[k], rGTop[k2][0], 0.48, rGTop[k2][2]);
      pushFlatTri(rCrn[k], rTab[k], rTab[k2], rCrn[k][0], 0.65, rCrn[k][2]);
      pushFlatTri(rCrn[km], rTab[k], rCrn[k], rTab[k][0], 0.62, rTab[k][2]);
      // Flat octagonal mirror table top
      pushFlatTri(tabCen, rTab[k], rTab[k2], 0, 1, 0);
    }

    // Sculpted 16-sided Brushed-Gold Royal Filigree Girdle Belt + 8 Corner Prong Clasps!
    const gSegs = 16;
    const gProf = [
      [0.448, -0.056],
      [0.482, -0.036],
      [0.486,  0.000],
      [0.482,  0.036],
      [0.448,  0.056]
    ];
    for (let k = 0; k < gSegs; k++) {
      const a0 = (k / gSegs) * Math.PI * 2, a1 = ((k + 1) / gSegs) * Math.PI * 2;
      const c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
      for (let p = 0; p < gProf.length - 1; p++) {
        const p00 = [c0 * gProf[p][0], gProf[p][1], s0 * gProf[p][0]];
        const p10 = [c1 * gProf[p][0], gProf[p][1], s1 * gProf[p][0]];
        const p11 = [c1 * gProf[p + 1][0], gProf[p + 1][1], s1 * gProf[p + 1][0]];
        const p01 = [c0 * gProf[p + 1][0], gProf[p + 1][1], s0 * gProf[p + 1][0]];
        const ox = c0 + c1, oy = (gProf[p][1] + gProf[p + 1][1]) * 4.0, oz = s0 + s1;
        pushFlatTri(p00, p10, p11, ox, oy, oz);
        pushFlatTri(p00, p11, p01, ox, oy, oz);
      }
    }
    // 8 raised royal gold prong claws gripping the crown corners
    for (let k = 0; k < segs; k++) {
      const a = (k / segs) * Math.PI * 2;
      const ca = Math.cos(a), sa = Math.sin(a);
      const tx = -sa, tz = ca;
      const w0 = 0.036, w1 = 0.022;
      const bL = [ca * 0.486 - tx * w0, 0.015, sa * 0.486 - tz * w0];
      const bR = [ca * 0.486 + tx * w0, 0.015, sa * 0.486 + tz * w0];
      const tL = [ca * 0.392 - tx * w1, 0.245, sa * 0.392 - tz * w1];
      const tR = [ca * 0.392 + tx * w1, 0.245, sa * 0.392 + tz * w1];
      const cap = [ca * 0.345, 0.285, sa * 0.345];
      pushFlatTri(bL, bR, tR, ca, 0.35, sa);
      pushFlatTri(bL, tR, tL, ca, 0.35, sa);
      pushFlatTri(tL, tR, cap, ca * 0.5, 0.9, sa * 0.5);
    }

    return {
      positions: new Float32Array(positions),
      normals: new Float32Array(normals),
      indices: new Uint16Array(indices)
    };
  }

  // ---- AAA 3D FRACTURED CHARCOAL-SLATE PLASMA MONOLITH ELECTRIC CUBE (Afanasenko.art Masterpiece!) ----
  // True high-contrast multi-chunk sculpted 3D architecture:
  //  1) Blazing recessed Inner Cyan-Turquoise Plasma Energy Core (maxAbs <= 0.438)
  //  2) 10 irregular jagged chiseled dark charcoal-slate stone slabs reaching cleanly to 0.486
  //     (outer faces stay 100% crisp dark matte stone, zero blue wash; jagged asymmetric canyons
  //     zig-zag organically across the top & sides with a bold primary firing rift along H or V!)
  //  3) Twin sleek glowing cyan crystal directional blades emerging from the firing rift exits!
  function createFracturedElectricCubeMesh(axis) {
    const isHoriz = axis === 'h';
    const positions = [];
    const normals = [];
    const indices = [];

    function pushTransformedMesh(mesh, tx, ty, tz, rx, ry, rz, sx = 1, sy = 1, sz = 1, rockWarp = 0) {
      const m = mat4TRS(tx, ty, tz, rx, ry, rz, sx, sy, sz);
      const nm = mat3NormalFromMat4(m);
      const off = positions.length / 3;
      for (let i = 0; i < mesh.positions.length; i += 3) {
        let x = mesh.positions[i], y = mesh.positions[i + 1], z = mesh.positions[i + 2];
        // Subtle angular rock-chiseling warp so slabs feel like hand-carved stone fragments, not boxes!
        if (rockWarp > 0) {
          const ch1 = Math.sin(x * 9.5 + y * 7.2 + tx * 11.0) * Math.cos(z * 8.8 - x * 6.4);
          const ch2 = Math.cos(y * 10.4 - z * 7.6 + tz * 9.0) * Math.sin(x * 7.8 + z * 6.2);
          x += mesh.normals[i]     * ch1 * rockWarp;
          y += mesh.normals[i + 1] * ch2 * rockWarp * 0.7;
          z += mesh.normals[i + 2] * (ch1 - ch2) * 0.5 * rockWarp;
        }
        let wx = m[0] * x + m[4] * y + m[8]  * z + m[12];
        let wy = m[1] * x + m[5] * y + m[9]  * z + m[13];
        let wz = m[2] * x + m[6] * y + m[10] * z + m[14];
        let nx = mesh.normals[i], ny = mesh.normals[i + 1], nz = mesh.normals[i + 2];
        let wnx = nm[0] * nx + nm[3] * ny + nm[6] * nz;
        let wny = nm[1] * nx + nm[4] * ny + nm[7] * nz;
        let wnz = nm[2] * nx + nm[5] * ny + nm[8] * nz;
        const nl = Math.hypot(wnx, wny, wnz) || 1;
        wnx /= nl; wny /= nl; wnz /= nl;

        if (!isHoriz) {
          const rxp = -wz, rzp = wx;
          const rnx = -wnz, rnz = wnx;
          wx = rxp; wz = rzp;
          wnx = rnx; wnz = rnz;
        }
        positions.push(wx, wy, wz);
        normals.push(wnx, wny, wnz);
      }
      for (let i = 0; i < mesh.indices.length; i++) indices.push(off + mesh.indices[i]);
    }

    function pushFlatTri(p0, p1, p2, ox, oy, oz) {
      const rot = (p) => (isHoriz ? p : [-p[2], p[1], p[0]]);
      const a = rot(p0), b = rot(p1), c = rot(p2);
      const o = rot([ox, oy, oz]);
      const e1x = b[0] - a[0], e1y = b[1] - a[1], e1z = b[2] - a[2];
      const e2x = c[0] - a[0], e2y = c[1] - a[1], e2z = c[2] - a[2];
      let nx = e1y * e2z - e1z * e2y;
      let ny = e1z * e2x - e1x * e2z;
      let nz = e1x * e2y - e1y * e2x;
      let pb = b, pc = c;
      if (nx * o[0] + ny * o[1] + nz * o[2] < 0) {
        pb = c; pc = b;
        nx = -nx; ny = -ny; nz = -nz;
      }
      const nl = Math.hypot(nx, ny, nz) || 1;
      nx /= nl; ny /= nl; nz /= nl;
      const base = positions.length / 3;
      positions.push(a[0], a[1], a[2], pb[0], pb[1], pb[2], pc[0], pc[1], pc[2]);
      normals.push(nx, ny, nz, nx, ny, nz, nx, ny, nz);
      indices.push(base, base + 1, base + 2);
    }

    // 1) Blazing Recessed Inner Turquoise-Cyan Plasma Core (strictly inside maxAbs <= 0.436!)
    const coreMesh = createRoundedBoxMesh(0.434, 0.434, 0.434, 0.068, 4);
    pushTransformedMesh(coreMesh, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0);

    // 2) 10 Asymmetric Sculpted Dark-Slate Rock Slabs (outer faces reach 0.484..0.489, sharp chiseled bevels!)
    // Carefully composed to avoid any straight '+' gift-box cross: staggered sizes & diagonal tilts create
    // an authentic Afanasenko.art zig-zagging turquoise plasma chasm along X (rotated to Z for beam_v)!
    const rockSlabs = [
      // Upper-Front-Center-Left HERO MONOLITH (iconic chunky dark cube slab facing camera!)
      { c: [-0.105,  0.224,  0.278], h: [0.275, 0.258, 0.204], r: 0.036, rot: [ 0.025,  0.075,  0.018] },
      // Upper-Front-Far-Left Chiseled Corner Wedge
      { c: [-0.388,  0.236,  0.305], h: [0.098, 0.244, 0.174], r: 0.028, rot: [ 0.048, -0.140,  0.042] },
      // Upper-Front-Right Diagonal Shattered Slab (creates sweeping angled canyon on front-right!)
      { c: [ 0.328,  0.232,  0.295], h: [0.156, 0.248, 0.184], r: 0.032, rot: [ 0.042, -0.165, -0.036] },
      // Upper-Back-Left Broad Angled Slab (staggered opposite hero front slab -> zig-zag lightning rift!)
      { c: [-0.258,  0.228, -0.278], h: [0.226, 0.254, 0.202], r: 0.035, rot: [-0.035, -0.110,  0.028] },
      // Upper-Back-Right Chiseled Monolith Slab
      { c: [ 0.215,  0.226, -0.280], h: [0.264, 0.256, 0.200], r: 0.036, rot: [-0.028,  0.125, -0.024] },
      // Lower-Front-Left Shattered Base Slab
      { c: [-0.272, -0.248,  0.282], h: [0.208, 0.234, 0.198], r: 0.034, rot: [-0.028,  0.085, -0.024] },
      // Lower-Front-Right Heavy Base Slab
      { c: [ 0.208, -0.246,  0.278], h: [0.268, 0.236, 0.202], r: 0.035, rot: [-0.022, -0.095,  0.026] },
      // Lower-Back-Left Heavy Base Slab
      { c: [-0.208, -0.246, -0.278], h: [0.268, 0.236, 0.202], r: 0.035, rot: [ 0.022,  0.095, -0.024] },
      // Lower-Back-Right Shattered Base Slab
      { c: [ 0.272, -0.248, -0.282], h: [0.208, 0.234, 0.198], r: 0.034, rot: [ 0.028, -0.085,  0.024] },
      // Small Dramatic Angular Floating Rock Splinter bridging back-center edge slightly
      { c: [ 0.025,  0.295, -0.345], h: [0.105, 0.175, 0.125], r: 0.026, rot: [-0.065,  0.220,  0.045] }
    ];

    for (let i = 0; i < rockSlabs.length; i++) {
      const s = rockSlabs[i];
      const slabMesh = createRoundedBoxMesh(s.h[0], s.h[1], s.h[2], s.r, 2);
      pushTransformedMesh(slabMesh, s.c[0], s.c[1], s.c[2], s.rot[0], s.rot[1], s.rot[2], 1, 1, 1, 0.014);
    }

    // 3) Twin Sleek Glowing Cyan Crystal Arrowheads emerging cleanly from the +/-X firing rift mouths!
    const arrowSides = [1, -1];
    for (let a = 0; a < arrowSides.length; a++) {
      const sgn = arrowSides[a];
      const tip  = [sgn * 0.542, 0.135,  0.000];
      const bTop = [sgn * 0.435, 0.218,  0.000];
      const bBot = [sgn * 0.435, 0.052,  0.000];
      const bLft = [sgn * 0.445, 0.135, -0.092];
      const bRgt = [sgn * 0.445, 0.135,  0.092];
      const rear = [sgn * 0.390, 0.135,  0.000];
      pushFlatTri(tip, bTop, bRgt, sgn,  0.6,  0.6);
      pushFlatTri(tip, bRgt, bBot, sgn, -0.6,  0.6);
      pushFlatTri(tip, bBot, bLft, sgn, -0.6, -0.6);
      pushFlatTri(tip, bLft, bTop, sgn,  0.6, -0.6);
      pushFlatTri(rear, bRgt, bTop, -sgn,  0.6,  0.6);
      pushFlatTri(rear, bBot, bRgt, -sgn, -0.6,  0.6);
      pushFlatTri(rear, bLft, bBot, -sgn, -0.6, -0.6);
      pushFlatTri(rear, bTop, bLft, -sgn,  0.6, -0.6);
    }

    return {
      positions: new Float32Array(positions),
      normals: new Float32Array(normals),
      indices: new Uint16Array(indices)
    };
  }

  // ---- Real 3D Toy-Brick Studded Cube Mesh Builder (World 6: Moonlight Brick Kingdom!) ----
  function createToyBrickCubeMesh(coreHalf = 0.462, coreRadius = 0.092, coreSegs = 3) {
    const base = createRoundedBoxMesh(coreHalf, coreHalf, coreHalf, coreRadius, coreSegs);
    const positions = Array.from(base.positions);
    const normals = Array.from(base.normals);
    const indices = Array.from(base.indices);

    const studOffsets = [[-0.165, -0.165], [0.165, -0.165], [0.165, 0.165], [-0.165, 0.165]];
    const studR = 0.094;
    const baseDist = coreHalf - 0.008;
    const tipDist = 0.506;
    const segs = 8;

    for (let f = 0; f < AXIAL_DIRS.length; f++) {
      const N = AXIAL_DIRS[f];
      const nx = N[0], ny = N[1], nz = N[2];
      const upx = Math.abs(ny) < 0.9 ? 0 : 1;
      const upy = Math.abs(ny) < 0.9 ? 1 : 0;
      const upz = 0;

      let ux = upy * nz - upz * ny;
      let uy = upz * nx - upx * nz;
      let uz = upx * ny - upy * nx;
      const ul = Math.hypot(ux, uy, uz) || 1;
      ux /= ul; uy /= ul; uz /= ul;

      const vx = ny * uz - nz * uy;
      const vy = nz * ux - nx * uz;
      const vz = nx * uy - ny * ux;

      for (let s = 0; s < studOffsets.length; s++) {
        const ou = studOffsets[s][0];
        const ov = studOffsets[s][1];
        const cx = ux * ou + vx * ov;
        const cy = uy * ou + vy * ov;
        const cz = uz * ou + vz * ov;

        // Top cap center
        const topCenterIdx = positions.length / 3;
        positions.push(cx + nx * tipDist, cy + ny * tipDist, cz + nz * tipDist);
        normals.push(nx, ny, nz);

        const topRingStart = positions.length / 3;
        for (let k = 0; k < segs; k++) {
          const ang = (k * Math.PI * 2) / segs;
          const ca = Math.cos(ang), sa = Math.sin(ang);
          const dx = (ux * ca + vx * sa) * studR;
          const dy = (uy * ca + vy * sa) * studR;
          const dz = (uz * ca + vz * sa) * studR;
          positions.push(cx + dx + nx * tipDist, cy + dy + ny * tipDist, cz + dz + nz * tipDist);
          normals.push(nx, ny, nz);
        }
        for (let k = 0; k < segs; k++) {
          indices.push(topCenterIdx, topRingStart + k, topRingStart + ((k + 1) % segs));
        }

        // Smooth cylindrical side wall
        const sideStart = positions.length / 3;
        for (let k = 0; k < segs; k++) {
          const ang = (k * Math.PI * 2) / segs;
          const ca = Math.cos(ang), sa = Math.sin(ang);
          const rnx = ux * ca + vx * sa;
          const rny = uy * ca + vy * sa;
          const rnz = uz * ca + vz * sa;
          const dx = rnx * studR, dy = rny * studR, dz = rnz * studR;
          positions.push(cx + dx + nx * baseDist, cy + dy + ny * baseDist, cz + dz + nz * baseDist);
          normals.push(rnx, rny, rnz);
          positions.push(cx + dx + nx * tipDist, cy + dy + ny * tipDist, cz + dz + nz * tipDist);
          normals.push(rnx, rny, rnz);
        }
        for (let k = 0; k < segs; k++) {
          const k2 = (k + 1) % segs;
          const b0 = sideStart + k * 2;
          const t0 = b0 + 1;
          const b1 = sideStart + k2 * 2;
          const t1 = b1 + 1;
          indices.push(b0, b1, t1, b0, t1, t0);
        }
      }
    }

    return {
      positions: new Float32Array(positions),
      normals: new Float32Array(normals),
      indices: new Uint16Array(indices)
    };
  }

  // ---- AAA 3D WINGED ROYAL GOLDEN SEEKER / PROPELLER MESH (seeker!) ----
  // Sculpted 24K golden octagonal royal compass hub + crimson ruby dome + 4 pitched
  // aerodynamic gilded propeller wings that spin smoothly in 3D on the board!
  function createRoyalSeekerMesh() {
    const positions = [];
    const normals = [];
    const indices = [];

    function pushPart(mesh, tx, ty, tz, rx, ry, rz, sx, sy, sz) {
      const m = mat4TRS(tx, ty, tz, rx, ry, rz, sx, sy, sz);
      const nm = mat3NormalFromMat4(m);
      const off = positions.length / 3;
      for (let i = 0; i < mesh.positions.length; i += 3) {
        const x = mesh.positions[i], y = mesh.positions[i + 1], z = mesh.positions[i + 2];
        positions.push(
          m[0] * x + m[4] * y + m[8] * z + m[12],
          m[1] * x + m[5] * y + m[9] * z + m[13],
          m[2] * x + m[6] * y + m[10] * z + m[14]
        );
        const nx = mesh.normals[i], ny = mesh.normals[i + 1], nz = mesh.normals[i + 2];
        const wx = nm[0] * nx + nm[3] * ny + nm[6] * nz;
        const wy = nm[1] * nx + nm[4] * ny + nm[7] * nz;
        const wz = nm[2] * nx + nm[5] * ny + nm[8] * nz;
        const l = Math.hypot(wx, wy, wz) || 1;
        normals.push(wx / l, wy / l, wz / l);
      }
      for (let i = 0; i < mesh.indices.length; i++) indices.push(off + mesh.indices[i]);
    }

    // 1) Sculpted central 24K gold compass hub + ruby crystal dome cap
    const hub = createRoundedBoxMesh(0.185, 0.165, 0.185, 0.085, 3);
    pushPart(hub, 0, 0.01, 0, 0, Math.PI / 4, 0, 1, 1, 1);

    const rubyCap = createRoundedBoxMesh(0.125, 0.115, 0.125, 0.075, 3);
    pushPart(rubyCap, 0, 0.135, 0, 0, 0, 0, 1, 1, 1);

    // 2) Four sweeping aerodynamic gilded propeller wings radiating outward at 90 deg steps!
    const blade = createRoundedBoxMesh(0.22, 0.042, 0.105, 0.036, 3);
    for (let k = 0; k < 4; k++) {
      const ang = (k * Math.PI) / 2;
      const dist = 0.255;
      const bx = Math.cos(ang) * dist;
      const bz = -Math.sin(ang) * dist;
      pushPart(blade, bx, 0.035, bz, 0.28, ang, 0.06, 1.0, 1.0, 1.0);
    }

    // 3) Subtle golden lower base ring so Seeker sits crisply grounded above the slot
    const base = createRoundedBoxMesh(0.22, 0.055, 0.22, 0.048, 2);
    pushPart(base, 0, -0.145, 0, 0, Math.PI / 4, 0, 1, 1, 1);

    return {
      positions: new Float32Array(positions),
      normals: new Float32Array(normals),
      indices: new Uint16Array(indices)
    };
  }

  // ---- SHARED 3D SCULPTING HELPER FOR AAA OBSTACLE MESHES ----
  function makeSculptBuilder() {
    const positions = [];
    const normals = [];
    const indices = [];

    function pushMesh(mesh, tx, ty, tz, rx, ry, rz, sx = 1, sy = 1, sz = 1, rockWarp = 0) {
      const m = mat4TRS(tx, ty, tz, rx, ry, rz, sx, sy, sz);
      const nm = mat3NormalFromMat4(m);
      const off = positions.length / 3;
      for (let i = 0; i < mesh.positions.length; i += 3) {
        let x = mesh.positions[i], y = mesh.positions[i + 1], z = mesh.positions[i + 2];
        if (rockWarp > 0) {
          const w1 = Math.sin(x * 11.0 + y * 8.5 + tx * 9.0) * Math.cos(z * 10.2 - x * 7.4);
          const w2 = Math.cos(y * 12.0 - z * 9.1 + tz * 7.0) * Math.sin(x * 8.4 + z * 7.2);
          x += mesh.normals[i]     * w1 * rockWarp;
          y += mesh.normals[i + 1] * w2 * rockWarp * 0.8;
          z += mesh.normals[i + 2] * (w1 - w2) * 0.5 * rockWarp;
        }
        positions.push(
          m[0] * x + m[4] * y + m[8]  * z + m[12],
          m[1] * x + m[5] * y + m[9]  * z + m[13],
          m[2] * x + m[6] * y + m[10] * z + m[14]
        );
        const nx = mesh.normals[i], ny = mesh.normals[i + 1], nz = mesh.normals[i + 2];
        const wx = nm[0] * nx + nm[3] * ny + nm[6] * nz;
        const wy = nm[1] * nx + nm[4] * ny + nm[7] * nz;
        const wz = nm[2] * nx + nm[5] * ny + nm[8] * nz;
        const l = Math.hypot(wx, wy, wz) || 1;
        normals.push(wx / l, wy / l, wz / l);
      }
      for (let i = 0; i < mesh.indices.length; i++) indices.push(off + mesh.indices[i]);
    }

    function pushFlatTri(p0, p1, p2, ox, oy, oz) {
      const e1x = p1[0] - p0[0], e1y = p1[1] - p0[1], e1z = p1[2] - p0[2];
      const e2x = p2[0] - p0[0], e2y = p2[1] - p0[1], e2z = p2[2] - p0[2];
      let nx = e1y * e2z - e1z * e2y;
      let ny = e1z * e2x - e1x * e2z;
      let nz = e1x * e2y - e1y * e2x;
      if (nx * ox + ny * oy + nz * oz < 0) {
        const t = p1; p1 = p2; p2 = t;
        nx = -nx; ny = -ny; nz = -nz;
      }
      const nl = Math.hypot(nx, ny, nz) || 1;
      nx /= nl; ny /= nl; nz /= nl;
      const base = positions.length / 3;
      positions.push(p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], p2[0], p2[1], p2[2]);
      normals.push(nx, ny, nz, nx, ny, nz, nx, ny, nz);
      indices.push(base, base + 1, base + 2);
    }

    function addPrismRing(y0, y1, r0, r1, segs, fluteAmp = 0, rotOffset = 0, cx = 0, cz = 0) {
      const ring = (y, r) => {
        const pts = [];
        for (let k = 0; k < segs; k++) {
          const a = (k / segs) * Math.PI * 2 + rotOffset;
          const fr = fluteAmp !== 0 ? r * (1.0 + fluteAmp * Math.cos(k * Math.PI)) : r;
          pts.push([cx + Math.cos(a) * fr, y, cz + Math.sin(a) * fr]);
        }
        return pts;
      };
      const bot = ring(y0, r0);
      const top = ring(y1, r1);
      const cBot = [cx, y0, cz], cTop = [cx, y1, cz];
      for (let k = 0; k < segs; k++) {
        const k2 = (k + 1) % segs;
        const ox = (bot[k][0] + bot[k2][0]) * 0.5 - cx;
        const oz = (bot[k][2] + bot[k2][2]) * 0.5 - cz;
        const dy = (r0 - r1) * 0.5;
        pushFlatTri(bot[k], bot[k2], top[k2], ox, dy, oz);
        pushFlatTri(bot[k], top[k2], top[k], ox, dy, oz);
        pushFlatTri(cTop, top[k], top[k2], 0, 1, 0);
        pushFlatTri(cBot, bot[k2], bot[k], 0, -1, 0);
      }
    }

    function addTube(pts, radius, segs = 7) {
      const rings = [];
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        const pPrev = pts[Math.max(0, i - 1)];
        const pNext = pts[Math.min(pts.length - 1, i + 1)];
        let tx = pNext[0] - pPrev[0], ty = pNext[1] - pPrev[1], tz = pNext[2] - pPrev[2];
        const tl = Math.hypot(tx, ty, tz) || 1;
        tx /= tl; ty /= tl; tz /= tl;
        let ax = Math.abs(ty) < 0.9 ? 0 : 1, ay = Math.abs(ty) < 0.9 ? 1 : 0, az = 0;
        let ux = ty * az - tz * ay, uy = tz * ax - tx * az, uz = tx * ay - ty * ax;
        const ul = Math.hypot(ux, uy, uz) || 1;
        ux /= ul; uy /= ul; uz /= ul;
        const vx = ty * uz - tz * uy, vy = tz * ux - tx * uz, vz = tx * uy - ty * ux;
        const rHere = typeof radius === 'function' ? radius(i / Math.max(1, pts.length - 1)) : radius;
        const ring = [];
        for (let k = 0; k < segs; k++) {
          const a = (k / segs) * Math.PI * 2;
          const ca = Math.cos(a), sa = Math.sin(a);
          ring.push([
            p[0] + (ux * ca + vx * sa) * rHere,
            p[1] + (uy * ca + vy * sa) * rHere,
            p[2] + (uz * ca + vz * sa) * rHere
          ]);
        }
        rings.push({ p, ring });
      }
      for (let i = 0; i < rings.length - 1; i++) {
        const r0 = rings[i], r1 = rings[i + 1];
        for (let k = 0; k < segs; k++) {
          const k2 = (k + 1) % segs;
          const ox = (r0.ring[k][0] + r0.ring[k2][0]) * 0.5 - r0.p[0];
          const oy = (r0.ring[k][1] + r0.ring[k2][1]) * 0.5 - r0.p[1];
          const oz = (r0.ring[k][2] + r0.ring[k2][2]) * 0.5 - r0.p[2];
          pushFlatTri(r0.ring[k], r0.ring[k2], r1.ring[k2], ox, oy, oz);
          pushFlatTri(r0.ring[k], r1.ring[k2], r1.ring[k], ox, oy, oz);
        }
      }
    }

    return {
      pushMesh,
      pushFlatTri,
      addPrismRing,
      addTube,
      finish() {
        return {
          positions: new Float32Array(positions),
          normals: new Float32Array(normals),
          indices: new Uint16Array(indices)
        };
      }
    };
  }

  // ---- 1) AAA 3D SCULPTED ROYAL ARCHED TREASURE CHEST (2HP Sealed & 1HP Cracked Open!) ----
  function createRoyalChestMesh(cracked = false) {
    const b = makeSculptBuilder();
    const boxBase = createRoundedBoxMesh(0.42, 0.235, 0.34, 0.045, 2);
    b.pushMesh(boxBase, 0, -0.215, 0, 0, 0, 0);

    // Lower golden base plinth trim & corner armor brackets
    const footTrim = createRoundedBoxMesh(0.445, 0.042, 0.365, 0.02, 1);
    b.pushMesh(footTrim, 0, -0.425, 0, 0, 0, 0);
    const lipTrim = createRoundedBoxMesh(0.448, 0.040, 0.372, 0.018, 1);
    b.pushMesh(lipTrim, 0, 0.018, 0, 0, 0, 0);

    // Side golden carry handles
    const handle = createRoundedBoxMesh(0.036, 0.085, 0.14, 0.018, 1);
    b.pushMesh(handle, -0.445, -0.18, 0, 0, 0, 0);
    b.pushMesh(handle,  0.445, -0.18, 0, 0, 0, 0);

    // Lower vertical front/back gold armor straps
    const strapLo = createRoundedBoxMesh(0.056, 0.23, 0.376, 0.014, 1);
    b.pushMesh(strapLo, -0.30, -0.21, 0, 0, 0, 0);
    b.pushMesh(strapLo,  0.30, -0.21, 0, 0, 0, 0);

    // Glowing golden treasure mound peeking out when HP == 1 (cracked open!)
    if (cracked) {
      const goldMound = createRoundedBoxMesh(0.35, 0.075, 0.26, 0.05, 2);
      b.pushMesh(goldMound, 0, 0.055, 0.02, 0, 0, 0);
    }

    // Arched Vaulted Barrel Lid (tilts open backward by 16 deg when cracked == true!)
    const lidPitch = cracked ? -0.29 : 0.0;
    const hingeY = 0.045, hingeZ = -0.34;
    const cP = Math.cos(lidPitch), sP = Math.sin(lidPitch);
    const rotLidPt = (x, y, z) => {
      const dy = y - hingeY, dz = z - hingeZ;
      return [x, hingeY + dy * cP - dz * sP, hingeZ + dy * sP + dz * cP];
    };

    const lidSegs = 10;
    const lidR = 0.345;
    const lidX = 0.422;
    const arcPts = (xPos, rad) => {
      const arr = [];
      for (let k = 0; k <= lidSegs; k++) {
        const ang = (k / lidSegs) * Math.PI; // 0 = front (+Z), PI = back (-Z)
        arr.push(rotLidPt(xPos, hingeY + Math.sin(ang) * rad, Math.cos(ang) * rad));
      }
      return arr;
    };
    const leftArc = arcPts(-lidX, lidR);
    const rightArc = arcPts(lidX, lidR);
    const cLeft = rotLidPt(-lidX, hingeY, 0);
    const cRight = rotLidPt(lidX, hingeY, 0);
    for (let k = 0; k < lidSegs; k++) {
      const aMid = ((k + 0.5) / lidSegs) * Math.PI;
      const ony = Math.sin(aMid), onz = Math.cos(aMid);
      b.pushFlatTri(leftArc[k], rightArc[k], rightArc[k + 1], 0, ony, onz);
      b.pushFlatTri(leftArc[k], rightArc[k + 1], leftArc[k + 1], 0, ony, onz);
      // Side endcaps
      b.pushFlatTri(cLeft, leftArc[k + 1], leftArc[k], -1, 0, 0);
      b.pushFlatTri(cRight, rightArc[k], rightArc[k + 1], 1, 0, 0);
    }
    // Underside of barrel lid so opening gap looks solid
    b.pushFlatTri(leftArc[0], leftArc[lidSegs], rightArc[lidSegs], 0, -1, 0);
    b.pushFlatTri(leftArc[0], rightArc[lidSegs], rightArc[0], 0, -1, 0);

    // 3 Protruding Arched Sculpted Gold Bands wrapping over the barrel lid!
    [-0.31, 0.0, 0.31].forEach((bx) => {
      const halfW = bx === 0 ? 0.044 : 0.048;
      const bL = arcPts(bx - halfW, lidR + 0.028);
      const bR = arcPts(bx + halfW, lidR + 0.028);
      const iL = arcPts(bx - halfW, lidR - 0.002);
      const iR = arcPts(bx + halfW, lidR - 0.002);
      for (let k = 0; k < lidSegs; k++) {
        const aMid = ((k + 0.5) / lidSegs) * Math.PI;
        const ony = Math.sin(aMid), onz = Math.cos(aMid);
        b.pushFlatTri(bL[k], bR[k], bR[k + 1], 0, ony, onz);
        b.pushFlatTri(bL[k], bR[k + 1], bL[k + 1], 0, ony, onz);
        b.pushFlatTri(iL[k], bL[k], bL[k + 1], -1, 0, 0);
        b.pushFlatTri(iL[k], bL[k + 1], iL[k + 1], -1, 0, 0);
        b.pushFlatTri(iR[k], bR[k + 1], bR[k], 1, 0, 0);
        b.pushFlatTri(iR[k], iR[k + 1], bR[k + 1], 1, 0, 0);
      }
    });

    // Protruding Front Royal Gold Escutcheon Lock Plate + Faceted Ruby Center Jewel!
    const lockPlate = createRoundedBoxMesh(0.145, 0.145, 0.048, 0.024, 2);
    const lpCenter = rotLidPt(0, 0.06, 0.362);
    b.pushMesh(lockPlate, lpCenter[0], lpCenter[1], lpCenter[2], lidPitch, 0, 0);
    const gemStud = createRoundedBoxMesh(0.068, 0.068, 0.036, 0.022, 1);
    const gmCenter = rotLidPt(0, 0.06, 0.394);
    b.pushMesh(gemStud, gmCenter[0], gmCenter[1], gmCenter[2], lidPitch, 0, Math.PI / 4);

    return b.finish();
  }

  // ---- 2) AAA 3D ARCHITECTURAL PALACE PILLAR / 10-WORLD OBELISK MESH ----
  function createRoyalPillarMesh() {
    const b = makeSculptBuilder();
    // Stepped square architectural marble base plinth
    b.pushMesh(createRoundedBoxMesh(0.45, 0.075, 0.45, 0.025, 2), 0, -0.395, 0, 0, 0, 0);
    b.pushMesh(createRoundedBoxMesh(0.39, 0.055, 0.39, 0.022, 2), 0, -0.295, 0, 0, 0, 0);

    // Lower golden collar ring
    b.addPrismRing(-0.26, -0.19, 0.37, 0.34, 16, 0, 0);

    // 16-Fluted Classical Sculpted Column Shaft (true physical concave/convex fluting!)
    b.addPrismRing(-0.20, 0.22, 0.33, 0.315, 24, 0.075, 0);

    // Upper gilded necking collar & flared Corinthian capital
    b.addPrismRing(0.21, 0.28, 0.33, 0.40, 16, 0, 0);
    b.pushMesh(createRoundedBoxMesh(0.435, 0.068, 0.435, 0.024, 2), 0, 0.338, 0, 0, 0, 0);

    // Crowned Chamfered Top Obelisk / Royal Seal Pedestal (immediately reads from above!)
    b.addPrismRing(0.38, 0.485, 0.31, 0.14, 4, 0, Math.PI / 4);
    b.pushMesh(createRoundedBoxMesh(0.115, 0.055, 0.115, 0.024, 1), 0, 0.475, 0, 0, Math.PI / 4, 0);

    return b.finish();
  }

  // ---- 3) AAA 3D ORGANIC LIVING JUNGLE VINE MESH (Twisted Tendrils + Arching Emerald Leaves + Buds!) ----
  function createOrganicVineMesh() {
    const b = makeSculptBuilder();
    // Dark mossy gnarled root core
    b.pushMesh(createRoundedBoxMesh(0.31, 0.29, 0.31, 0.14, 3), 0, -0.06, 0, 0.15, 0.4, 0.1, 1, 1, 1, 0.028);

    // 4 Thick Sweeping 3D Helical Vine Tendrils wrapping organically around the cell
    for (let v = 0; v < 4; v++) {
      const baseA = (v / 4) * Math.PI * 2 + 0.35;
      const pts = [];
      const steps = 11;
      for (let s = 0; s <= steps; s++) {
        const t = s / steps;
        const ang = baseA + t * Math.PI * 1.15;
        const rad = 0.39 - Math.abs(t - 0.5) * 0.12 + Math.sin(t * Math.PI * 2) * 0.03;
        const yy = -0.38 + t * 0.78;
        pts.push([Math.cos(ang) * rad, yy, Math.sin(ang) * rad]);
      }
      b.addTube(pts, (t) => 0.072 * (1.0 - t * 0.32), 7);
    }

    // 8 Sculpted Arching 3D Emerald Leaves fanning out around the crown & sides!
    const makeLeaf = (ang, yOff, tilt, len, wid) => {
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const tx = -sa, tz = ca;
      const pBase = [ca * 0.08, yOff, sa * 0.08];
      const pMidL = [ca * (0.08 + len * 0.48) - tx * wid, yOff + len * 0.30 * tilt, sa * (0.08 + len * 0.48) - tz * wid];
      const pMidR = [ca * (0.08 + len * 0.48) + tx * wid, yOff + len * 0.30 * tilt, sa * (0.08 + len * 0.48) + tz * wid];
      const pMidC = [ca * (0.08 + len * 0.48), yOff + len * 0.38 * tilt + 0.045, sa * (0.08 + len * 0.48)];
      const pTip  = [ca * (0.08 + len), yOff + len * 0.12 * tilt - 0.04, sa * (0.08 + len)];
      const pMidB = [ca * (0.08 + len * 0.48), yOff + len * 0.30 * tilt - 0.04, sa * (0.08 + len * 0.48)];
      // Top glossy leaf facets
      b.pushFlatTri(pBase, pMidL, pMidC, -tx * 0.3, 1, -tz * 0.3);
      b.pushFlatTri(pBase, pMidC, pMidR,  tx * 0.3, 1,  tz * 0.3);
      b.pushFlatTri(pMidL, pTip,  pMidC,  ca * 0.4, 0.9, sa * 0.4);
      b.pushFlatTri(pMidC, pTip,  pMidR,  ca * 0.4, 0.9, sa * 0.4);
      // Thick underside for clean back-face culling
      b.pushFlatTri(pBase, pMidB, pMidL, 0, -1, 0);
      b.pushFlatTri(pBase, pMidR, pMidB, 0, -1, 0);
      b.pushFlatTri(pMidL, pMidB, pTip,  0, -1, 0);
      b.pushFlatTri(pMidB, pMidR, pTip,  0, -1, 0);
    };
    for (let k = 0; k < 5; k++) {
      makeLeaf((k / 5) * Math.PI * 2 + 0.2, 0.20, 0.85, 0.42, 0.16);
    }
    for (let k = 0; k < 3; k++) {
      makeLeaf((k / 3) * Math.PI * 2 + 0.7, 0.30, 1.35, 0.30, 0.13);
    }

    // 4 Glowing Chartreuse-Gold Thorn Buds perched near the crown!
    const bud = createRoundedBoxMesh(0.085, 0.105, 0.085, 0.055, 2);
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2 + Math.PI / 4;
      b.pushMesh(bud, Math.cos(a) * 0.19, 0.38, Math.sin(a) * 0.19, 0.2, a, 0.15);
    }

    return b.finish();
  }

  // ---- 4) AAA 3D JEWELED ROYAL GOLDEN CROWN RELIC ON VELVET CUSHION! ----
  function createRoyalCrownRelicMesh() {
    const b = makeSculptBuilder();
    // Plush Crimson Velvet Display Cushion + 4 Golden Corner Tassels at base
    b.pushMesh(createRoundedBoxMesh(0.42, 0.115, 0.42, 0.088, 3), 0, -0.32, 0, 0, 0, 0);
    const tassel = createRoundedBoxMesh(0.072, 0.058, 0.072, 0.036, 2);
    [[-0.38, -0.38], [0.38, -0.38], [-0.38, 0.38], [0.38, 0.38]].forEach(([tx, tz]) => {
      b.pushMesh(tassel, tx, -0.34, tz, 0, Math.PI / 4, 0);
    });

    // Sculpted 3D Golden Royal Crown Base Band + Crimson Velvet Crown Cap inside
    b.addPrismRing(-0.20, -0.02, 0.30, 0.34, 16, 0, 0);
    b.addPrismRing(-0.22, -0.17, 0.32, 0.32, 16, 0, 0); // lower gold rim bead
    b.addPrismRing(-0.04,  0.01, 0.35, 0.35, 16, 0, 0); // upper gold rim bead
    // Soft plush crimson velvet dome filling inside the crown
    b.addPrismRing(-0.02, 0.21, 0.27, 0.15, 12, 0, 0);
    b.addPrismRing( 0.21, 0.30, 0.15, 0.03, 12, 0, 0);

    // 5 Tall Flared Sculpted Golden Crown Spires + Gleaming Pearl Orbs + Jewels!
    const spires = 5;
    const orb = createRoundedBoxMesh(0.068, 0.068, 0.068, 0.042, 2);
    const jewel = createRoundedBoxMesh(0.065, 0.078, 0.042, 0.02, 1);
    for (let k = 0; k < spires; k++) {
      const a = (k / spires) * Math.PI * 2 - Math.PI / 2;
      const aL = a - 0.36, aR = a + 0.36;
      const ca = Math.cos(a), sa = Math.sin(a);
      const rB = 0.34, rT = 0.405, rIn = 0.27;
      const bL = [Math.cos(aL) * rB, -0.01, Math.sin(aL) * rB];
      const bR = [Math.cos(aR) * rB, -0.01, Math.sin(aR) * rB];
      const tip = [ca * rT, 0.35, sa * rT];
      const bLi = [Math.cos(aL) * rIn, -0.01, Math.sin(aL) * rIn];
      const bRi = [Math.cos(aR) * rIn, -0.01, Math.sin(aR) * rIn];
      const tipI = [ca * (rT - 0.06), 0.34, sa * (rT - 0.06)];
      // Outer & inner golden spire faces + thickness edges
      b.pushFlatTri(bL, bR, tip, ca, 0.2, sa);
      b.pushFlatTri(bRi, bLi, tipI, -ca, 0.2, -sa);
      b.pushFlatTri(bL, tip, tipI, -sa, 0.1, ca);
      b.pushFlatTri(bL, tipI, bLi, -sa, 0.1, ca);
      b.pushFlatTri(bR, tipI, tip, sa, 0.1, -ca);
      b.pushFlatTri(bR, bRi, tipI, sa, 0.1, -ca);
      // Golden pearl orb atop every spire!
      b.pushMesh(orb, ca * rT, 0.39, sa * rT, 0, 0, 0);
      // Faceted ruby/sapphire jewel mounted on the golden circlet band!
      b.pushMesh(jewel, ca * 0.345, -0.105, sa * 0.345, 0, -a + Math.PI / 2, Math.PI / 4);
    }
    // Top royal finial orb above the velvet cap
    b.pushMesh(orb, 0, 0.36, 0, 0, 0, 0, 1.3, 1.3, 1.3);

    return b.finish();
  }

  // ---- 5) AAA PHYSICAL 3D CRUSTED SHELL ARMOR CAGE (2HP Heavy Frame -> 1HP Half-Broken Shards!) ----
  function createShellCageMesh(hpLevel = 2) {
    const b = makeSculptBuilder();
    const isFull = hpLevel >= 2;
    const cornerChunk = createRoundedBoxMesh(0.155, 0.155, 0.155, 0.042, 2);
    const barX = createRoundedBoxMesh(0.26, 0.088, 0.088, 0.028, 1);
    const barY = createRoundedBoxMesh(0.088, 0.26, 0.088, 0.028, 1);
    const barZ = createRoundedBoxMesh(0.088, 0.088, 0.26, 0.028, 1);

    const cPos = 0.362;
    const corners = [
      [-1, -1, -1], [1, -1, -1], [-1, 1, -1], [1, 1, -1],
      [-1, -1,  1], [1, -1,  1], [-1, 1,  1], [1, 1,  1]
    ];
    corners.forEach(([sx, sy, sz], idx) => {
      // At 1 HP, shatter half the corner chunks away so damage is 100% physically unmistakable!
      if (!isFull && ((sx * sy * sz) < 0)) return;
      const sc = isFull ? 1.0 : 0.86;
      b.pushMesh(cornerChunk, sx * cPos, sy * cPos, sz * cPos, sx * 0.06, idx * 0.08, sz * 0.05, sc, sc, sc, 0.024);
    });

    const ePos = 0.428;
    // 12 outer frame crust bars (full 12 at 2 HP, jagged 5 remnants at 1 HP!)
    const xEdges = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
    xEdges.forEach(([sy, sz], i) => {
      if (!isFull && i % 2 === 0) return;
      b.pushMesh(barX, 0, sy * ePos, sz * ePos, 0.04 * sy, 0, 0, isFull ? 1.0 : 0.65, 1, 1, 0.020);
    });
    const zEdges = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
    zEdges.forEach(([sx, sy], i) => {
      if (!isFull && i % 2 === 1) return;
      b.pushMesh(barZ, sx * ePos, sy * ePos, 0, 0, 0, 0.04 * sx, 1, 1, isFull ? 1.0 : 0.65, 0.020);
    });
    const yEdges = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
    yEdges.forEach(([sx, sz], i) => {
      if (!isFull && i !== 0 && i !== 3) return;
      b.pushMesh(barY, sx * ePos, 0, sz * ePos, 0, 0.05 * sx, 0, 1, isFull ? 1.0 : 0.62, 1, 0.020);
    });

    return b.finish();
  }

  // ---- 6) AAA PHYSICAL 3D FORGED-IRON INTERLOCKING CHAINS + PROTRUDING 3D GOLDEN PADLOCK! ----
  function createIronChainMesh() {
    const b = makeSculptBuilder();
    const linkMesh = createRoundedBoxMesh(0.088, 0.042, 0.054, 0.022, 1);

    // Helper: lay a physical row of alternating-roll 3D forged-iron chain links along a surface line!
    function layChainLine(p0, p1, normalAxis, count) {
      for (let i = 0; i <= count; i++) {
        const t = i / count;
        const x = p0[0] + (p1[0] - p0[0]) * t;
        const y = p0[1] + (p1[1] - p0[1]) * t;
        const z = p0[2] + (p1[2] - p0[2]) * t;
        const dx = p1[0] - p0[0], dy = p1[1] - p0[1], dz = p1[2] - p0[2];
        const yaw = Math.atan2(-dz, dx);
        const pitch = Math.atan2(dy, Math.hypot(dx, dz));
        const twist = (i % 2 === 0) ? 0.32 : -0.32;
        if (normalAxis === 'y') {
          b.pushMesh(linkMesh, x, y, z, twist, yaw, 0, 1.0, 1.0, 1.0);
        } else if (normalAxis === 'z') {
          b.pushMesh(linkMesh, x, y, z, 0, 0, Math.atan2(dy, dx) + twist * 0.25, 1.0, 1.0, 1.0);
        } else {
          b.pushMesh(linkMesh, x, y, z, Math.atan2(dy, dz) + twist * 0.25, Math.PI / 2, 0, 1.0, 1.0, 1.0);
        }
      }
    }

    const r = 0.486;
    // Criss-crossing 3D Forged-Iron Chains over TOP (+Y), FRONT (+Z), BACK (-Z), LEFT (-X), RIGHT (+X)!
    layChainLine([-0.40, r, -0.40], [ 0.40, r,  0.40], 'y', 7);
    layChainLine([-0.40, r,  0.40], [ 0.40, r, -0.40], 'y', 7);
    layChainLine([-0.40, -0.40, r], [ 0.40,  0.40, r], 'z', 7);
    layChainLine([-0.40,  0.40, r], [ 0.40, -0.40, r], 'z', 7);
    layChainLine([-0.40, -0.40, -r], [ 0.40,  0.40, -r], 'z', 5);
    layChainLine([-r, -0.40, -0.40], [-r,  0.40,  0.40], 'x', 6);
    layChainLine([ r, -0.40, -0.40], [ r,  0.40,  0.40], 'x', 6);

    // 4 Corner Forged-Iron Shackle Rivets
    const shackle = createRoundedBoxMesh(0.085, 0.085, 0.085, 0.032, 1);
    [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([sx, sz]) => {
      b.pushMesh(shackle, sx * 0.455, 0.455, sz * 0.455, 0, 0, 0);
    });

    // HERO PROTRUDING 3D GOLDEN ROYAL PADLOCK ON TOP CENTER (+Y = 0.49..0.57) + MINI FRONT LOCK BOSS!
    const lockBody = createRoundedBoxMesh(0.145, 0.068, 0.165, 0.028, 2);
    b.pushMesh(lockBody, 0, 0.518, 0.025, 0, 0, 0);
    // Curved steel shackle arch on the top padlock (extending toward -Z)
    b.addTube([
      [-0.068, 0.518, -0.05],
      [-0.072, 0.525, -0.145],
      [ 0.000, 0.530, -0.185],
      [ 0.072, 0.525, -0.145],
      [ 0.068, 0.518, -0.05]
    ], 0.026, 6);
    // Front clasp gold boss on +Z center
    b.pushMesh(createRoundedBoxMesh(0.115, 0.115, 0.048, 0.024, 1), 0, 0, 0.505, 0, 0, 0);

    return b.finish();
  }

  // ---- SCULPTED 3D ROYAL TEMPLE CORNER CAP / GILDED RIVET MESH ----
  // Stepped octagonal gilded corner clasp + faceted crown boss sitting flush on
  // all 4 corners of the 3D board tray!
  function createBoardCornerCapMesh() {
    const b = makeSculptBuilder();
    // Recessed bronze socket collar
    b.addPrismRing(-0.012, 0.024, 0.148, 0.136, 8, 0, Math.PI / 8);
    // Raised chamfered royal-gold bezel plinth
    b.addPrismRing(0.024, 0.062, 0.122, 0.094, 8, 0, Math.PI / 8);
    // Faceted jewel rivet crown cap
    b.addPrismRing(0.062, 0.092, 0.082, 0.036, 8, 0, 0);
    return b.finish();
  }

  // ---- WEBGL SHADERS (GLSL ES 1.00 STRICT MOBILE-SAFE) ----
  const cubeVS = `
    attribute vec3 aPos;
    attribute vec3 aNorm;
    uniform mat4 uProjView;
    uniform mat4 uModel;
    uniform mat3 uNormalMat;
    varying vec3 vWorldPos;
    varying vec3 vLocalPos;
    varying vec3 vLocalNorm;
    varying vec3 vBasisX;
    varying vec3 vBasisY;
    varying vec3 vBasisZ;
    void main() {
      vec4 wp = uModel * vec4(aPos, 1.0);
      vWorldPos = wp.xyz;
      vLocalPos = aPos;
      vLocalNorm = aNorm;
      vBasisX = uNormalMat * vec3(1.0, 0.0, 0.0);
      vBasisY = uNormalMat * vec3(0.0, 1.0, 0.0);
      vBasisZ = uNormalMat * vec3(0.0, 0.0, 1.0);
      gl_Position = uProjView * wp;
    }
  `;

  // uTileType:
  //  -1.0 = World Board Slab
  //   0.0 = Royal Jewel Block (optional uShell = 1.0 or 2.0 crust overlay)
  //   1.0 = Sun Bomb (3x3 explosive power cube)
  //   2.0 = Horizontal Lightning Beam Cube
  //   3.0 = Vertical Lightning Beam Cube
  //   4.0 = Rainbow Joker Prism Cube
  //   5.0 = Immovable Palace Pillar
  //   6.0 = Royal Treasure Chest (uShell = remaining hp 1..2)
  const cubeFS = `
    #ifdef GL_FRAGMENT_PRECISION_HIGH
    precision highp float;
    #else
    precision mediump float;
    #endif
    varying vec3 vWorldPos;
    varying vec3 vLocalPos;
    varying vec3 vLocalNorm;
    varying vec3 vBasisX;
    varying vec3 vBasisY;
    varying vec3 vBasisZ;

    uniform vec3 uCamPos;
    uniform vec3 uColor;
    uniform vec3 uTrimColor;
    uniform vec3 uShellColor;
    uniform vec3 uShellDark;
    uniform float uTileType;
    uniform float uShell;
    uniform float uFlash;
    uniform float uTime;
    uniform float uWorldId;
    uniform vec4 uFxFlags;
    uniform vec4 uBoostLightPos;
    uniform vec3 uBoostLightCol;
    uniform sampler2D uIceTexA;
    uniform sampler2D uIceTexB;
    uniform sampler2D uIceNormA;
    uniform sampler2D uIceNormB;
    uniform float uIceTexReady;

    float sdRoundBox(vec2 p, vec2 b, float r) {
      vec2 q = abs(p) - b + vec2(r);
      return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
    }

    float sdOctagon(vec2 p, float r) {
      vec2 q = abs(p);
      return max(max(q.x, q.y), (q.x + q.y) * 0.7071) - r;
    }

    float texLum(vec3 c) {
      return dot(c, vec3(0.299, 0.587, 0.114));
    }

    vec3 rainbowHue(float t) {
      return 0.54 + 0.44 * cos(6.28318 * (t + vec3(0.0, 0.33, 0.67)));
    }

    void checkElecSeed(vec3 w, vec3 s, float idx, inout float d1, inout float d2, inout float cid) {
      vec3 dd = w - s;
      float d = dot(dd, dd);
      if (d < d1) { d2 = d1; d1 = d; cid = idx; }
      else if (d < d2) { d2 = d; }
    }

    float triWave(float v) {
      return abs(fract(v) - 0.5) * 2.0 - 0.5;
    }

    vec3 evalElecField(vec3 lp, float isHoriz) {
      float m = max(0.001, max(abs(lp.x), max(abs(lp.y), abs(lp.z))));
      vec3 p = lp * (0.5 / m);
      vec3 w = vec3(
        p.x + 0.062 * triWave(p.y * 1.35 + p.z * 0.85 + 0.25),
        p.y + 0.062 * triWave(p.z * 1.35 + p.x * 0.85 + 0.60),
        p.z + 0.062 * triWave(p.x * 1.35 + p.y * 0.85 + 0.10)
      );

      float d1 = 99.0;
      float d2 = 99.0;
      float cid = 0.0;
      checkElecSeed(w, vec3( 0.02,  0.10,  0.34), 0.0, d1, d2, cid);
      checkElecSeed(w, vec3(-0.46,  0.28, -0.06), 1.0, d1, d2, cid);
      checkElecSeed(w, vec3( 0.48,  0.26, -0.08), 2.0, d1, d2, cid);
      checkElecSeed(w, vec3(-0.04,  0.46, -0.42), 3.0, d1, d2, cid);
      checkElecSeed(w, vec3(-0.36, -0.42,  0.22), 4.0, d1, d2, cid);
      checkElecSeed(w, vec3( 0.38, -0.40,  0.20), 5.0, d1, d2, cid);

      float vEdge = sqrt(d2) - sqrt(d1);
      float dAxis;
      if (isHoriz > 0.5) {
        float jagH = 0.075 * triWave(p.x * 1.45 + 0.22);
        dAxis = min(
          abs(p.z - jagH) + max(0.0, 0.34 - abs(p.y)) * 1.7,
          abs(p.y - jagH * 0.85) + max(0.0, 0.34 - abs(p.z)) * 1.7
        );
      } else {
        float jagVz = 0.075 * triWave(p.z * 1.45 + 0.22);
        float jagVy = 0.075 * triWave(p.y * 1.45 + 0.22);
        dAxis = min(
          abs(p.x - jagVz) + max(0.0, 0.34 - abs(p.y)) * 1.7,
          abs(p.x - jagVy) + max(0.0, 0.34 - abs(p.z)) * 1.7
        );
      }
      float crackD = min(vEdge, dAxis * 1.55);
      return vec3(crackD, dAxis, cid);
    }

    void main() {
      vec3 ln = normalize(vLocalNorm);
      vec3 V = normalize(uCamPos - vWorldPos);
      vec3 L1 = normalize(vec3(-0.58, 0.76, 0.34));
      vec3 L2 = normalize(vec3(0.62, 0.48, -0.44));
      vec3 Ltop = normalize(vec3(-0.18, 0.94, 0.28));

      vec3 col = uColor;

      // -------------------------------------------------------------
      // BOARD TRAY (uTileType < -0.5) — 3D Royal Temple Stone Pedestal
      // -------------------------------------------------------------
      if (uTileType < -0.5) {
        vec3 N = normalize(vBasisX * ln.x + vBasisY * ln.y + vBasisZ * ln.z);
        float grain = sin(vLocalPos.x * 4.8 + sin(vLocalPos.z * 3.4) * 1.1) * 0.022
                    + sin(vLocalPos.z * 7.2 - vLocalPos.x * 2.9) * 0.014;
        // Organic diagonal marble / travertine stone veining
        float vWave = sin(vLocalPos.x * 2.5 + vLocalPos.z * 1.9 + sin(vLocalPos.z * 3.7 - vLocalPos.x * 2.4) * 1.35);
        float marbleVein = pow(clamp(1.0 - abs(vWave), 0.0, 1.0), 8.0) * 0.13;
        float vWave2 = sin(vLocalPos.x * 4.4 - vLocalPos.z * 3.2 + cos(vLocalPos.x * 2.8) * 1.1);
        float fineVein = pow(clamp(1.0 - abs(vWave2), 0.0, 1.0), 11.0) * 0.07;
        vec3 stoneCol = uColor * (1.0 + grain) + mix(uColor * 0.35 + vec3(0.08), uTrimColor * 0.55, 0.42) * (marbleVein + fineVein);

        float topMask = smoothstep(0.78, 0.96, ln.y);
        float dRim = sdRoundBox(vLocalPos.xz, vec2(${(BOARD_SPAN / 2 - 0.165).toFixed(4)}), 0.12);
        float rimTrim = (1.0 - smoothstep(0.014, 0.028, abs(dRim))) * topMask;
        float rimGroove = (1.0 - smoothstep(0.022, 0.056, abs(dRim))) * (1.0 - rimTrim) * topMask;

        // Subtle recessed inner arena AO bevel framing the 4x4 grid slots
        float dInner = sdRoundBox(vLocalPos.xz, vec2(${(BOARD_SPAN / 2 - 0.255).toFixed(4)}), 0.10);
        float innerAO = smoothstep(-0.08, 0.02, dInner) * (1.0 - smoothstep(0.02, 0.12, dInner)) * topMask * 0.24;
        float innerBead = (1.0 - smoothstep(0.008, 0.018, abs(dInner - 0.012))) * topMask * 0.38;

        float sideMask = 1.0 - smoothstep(0.25, 0.55, abs(ln.y));
        float sideTrim = (1.0 - smoothstep(0.018, 0.036, abs(vLocalPos.y))) * sideMask * 0.84;
        float sideLip = (1.0 - smoothstep(0.012, 0.026, abs(vLocalPos.y + ${(BOARD_THICKNESS * 0.32).toFixed(4)}))) * sideMask * 0.42;
        float trayTrim = clamp(rimTrim + innerBead + sideTrim + sideLip, 0.0, 1.0);

        float d1 = clamp((dot(N, L1) + 0.18) / 1.18, 0.0, 1.0);
        float d2 = max(dot(N, L2), 0.0) * 0.18;
        float trayLit = clamp(d1 * 0.62 + d2 * 0.32 + 0.34, 0.0, 1.04);

        vec3 litStone = mix(stoneCol * 0.56, stoneCol * 1.05, trayLit) * (1.0 - rimGroove * 0.40 - innerAO);
        float rimEdge = pow(max(1.0 - abs(N.y), 0.0001), 2.0) * max(N.y, 0.0) * 0.16;
        litStone += uTrimColor * rimEdge * 1.05;

        vec3 H1 = normalize(L1 + V);
        float ndh1 = max(dot(N, H1), 0.0001);
        // Subtle polished stone top sheen
        litStone += mix(vec3(1.0, 0.96, 0.88), uTrimColor, 0.32) * pow(ndh1, 30.0) * (0.11 * topMask);

        vec3 trimCol = mix(uTrimColor * 0.42, uTrimColor * 1.10, clamp(d1 * 0.86 + 0.18, 0.0, 1.0))
                     + vec3(1.0, 0.97, 0.84) * pow(ndh1, 48.0) * 0.66;

        col = mix(litStone, trimCol, trayTrim);

        // Dynamic Booster point-light bounce across the 3D stone pedestal!
        if (uBoostLightPos.w > 0.01) {
          vec3 toBL = uBoostLightPos.xyz - vWorldPos;
          float blD2 = dot(toBL, toBL);
          if (blD2 < 16.0) {
            float blAtt = uBoostLightPos.w / (1.0 + blD2 * 1.18);
            vec3 blDir = toBL / max(sqrt(blD2), 0.02);
            float blNd = clamp(dot(N, blDir) * 0.65 + 0.35, 0.0, 1.0);
            col += uBoostLightCol * blAtt * blNd * 0.36;
          }
        }

      // -------------------------------------------------------------
      // SCULPTED 3D ROYAL TEMPLE CORNER CAP / GILDED RIVET (uTileType 12.0)
      // -------------------------------------------------------------
      } else if (uTileType > 11.5) {
        vec3 N = normalize(vBasisX * ln.x + vBasisY * ln.y + vBasisZ * ln.z);
        float d1 = clamp((dot(N, L1) + 0.22) / 1.22, 0.0, 1.0);
        float d2 = max(dot(N, L2), 0.0) * 0.26;
        vec3 H1 = normalize(L1 + V);
        vec3 Htop = normalize(Ltop + V);
        float ndh1 = max(dot(N, H1), 0.0001);
        float ndht = max(dot(N, Htop), 0.0001);
        float nv = max(1.0 - max(dot(N, V), 0.0), 0.0001);

        float isSocket = 1.0 - smoothstep(0.018, 0.028, vLocalPos.y);
        float isCrown = smoothstep(0.058, 0.068, vLocalPos.y);
        vec3 baseMetal = mix(uTrimColor * 0.38, uTrimColor * 1.14, clamp(d1 * 0.86 + d2 + 0.16, 0.0, 1.0));
        vec3 socketCol = mix(uColor * 0.38, uTrimColor * 0.56, clamp(d1 * 0.72 + 0.15, 0.0, 1.0));
        vec3 crownCol = mix(uTrimColor * 0.72, vec3(1.0, 0.96, 0.78), clamp(d1 * 0.82 + 0.22, 0.0, 1.0));
        col = mix(baseMetal, socketCol, isSocket);
        col = mix(col, crownCol, isCrown);
        col += vec3(1.0, 0.98, 0.86) * (pow(ndh1, 56.0) * 0.95 + pow(ndht, 32.0) * 0.36)
             + uTrimColor * pow(nv, 2.8) * 0.28;
        if (uBoostLightPos.w > 0.01) {
          vec3 toBL = uBoostLightPos.xyz - vWorldPos;
          float blD2 = dot(toBL, toBL);
          if (blD2 < 16.0) {
            float blAtt = uBoostLightPos.w / (1.0 + blD2 * 1.15);
            col += uBoostLightCol * blAtt * 0.32;
          }
        }

      // -------------------------------------------------------------
      // PALACE PILLAR / 10-WORLD ARCHITECTURAL OBELISK (uTileType 5.0)
      // -------------------------------------------------------------
      } else if (uTileType > 4.5 && uTileType < 5.5) {
        vec3 N = normalize(vBasisX * ln.x + vBasisY * ln.y + vBasisZ * ln.z);
        float d1 = clamp((dot(N, L1) + 0.22) / 1.22, 0.0, 1.0);
        float d2 = max(dot(N, L2), 0.0) * 0.22;
        vec3 H1 = normalize(L1 + V);
        float ndh1 = max(dot(N, H1), 0.0001);
        float nv = max(1.0 - max(dot(N, V), 0.0), 0.0001);

        // Identify sculpted architectural zones from 3D height!
        float isCollar = step(0.195, vLocalPos.y) * (1.0 - step(0.285, vLocalPos.y))
                       + step(-0.265, vLocalPos.y) * (1.0 - step(-0.185, vLocalPos.y));
        float isCapGem = step(0.452, vLocalPos.y);
        float isAbacusTrim = step(0.305, vLocalPos.y) * (1.0 - step(0.375, vLocalPos.y)) * (1.0 - smoothstep(0.35, 0.42, max(abs(vLocalPos.x), abs(vLocalPos.z)) * 0.92));
        float trimMask = clamp(isCollar + isCapGem, 0.0, 1.0);

        float stoneGrain = sin(vLocalPos.x * 24.0 + vLocalPos.y * 19.0) * cos(vLocalPos.z * 22.0) * 0.055;
        vec3 baseStone = uColor * (0.96 + stoneGrain);
        vec3 accentGlow = vec3(0.0);

        // 10-World Thematic Pillar Material Adaptation!
        if (uWorldId > 1.5 && uWorldId < 2.5) {
          // World 2 Glacier: translucent frosted crystal-ice obelisk!
          baseStone = mix(vec3(0.26, 0.68, 0.94), vec3(0.82, 0.96, 1.0), clamp(d1 * 0.72 + nv * 0.42, 0.0, 1.0));
          accentGlow = vec3(0.45, 0.90, 1.0) * (pow(nv, 2.2) * 0.35 + isCapGem * 0.45);
        } else if (uWorldId > 2.5 && uWorldId < 3.5) {
          // World 3 Volcano: dark forged basalt pillar with pulsing molten lava veins!
          baseStone = vec3(0.18, 0.14, 0.15) * (1.0 + stoneGrain * 2.0);
          float lavaCrack = 1.0 - smoothstep(0.02, 0.09, abs(sin(vLocalPos.y * 16.0 + vLocalPos.x * 11.0 + vLocalPos.z * 11.0)));
          float lavaPulse = 0.70 + 0.30 * sin(uTime * 3.8 + vLocalPos.y * 6.0);
          accentGlow = vec3(1.0, 0.38, 0.06) * (lavaCrack * 0.68 + isCapGem * 0.95) * lavaPulse;
        } else if (uWorldId > 6.5 && uWorldId < 7.5) {
          // World 7 Jungle: moss-draped ancient temple stone!
          float moss = smoothstep(-0.08, 0.25, sin(vLocalPos.x * 10.0 + vLocalPos.z * 12.0) + vLocalPos.y * 0.6);
          baseStone = mix(baseStone, vec3(0.16, 0.54, 0.20), moss * 0.42);
        } else if (uWorldId > 8.5) {
          // World 9 Crystal / World 10 Cosmos: luminous amethyst-astral monolith!
          accentGlow = mix(vec3(0.32, 0.92, 0.96), vec3(0.95, 0.76, 1.0), step(9.5, uWorldId)) * (pow(nv, 2.5) * 0.36 + isCapGem * 0.55);
        }

        vec3 litStone = mix(baseStone * 0.42, baseStone * 1.06, clamp(d1 * 0.82 + d2 + 0.12, 0.0, 1.0))
                      + vec3(1.0, 0.97, 0.90) * pow(ndh1, 36.0) * 0.24;
        vec3 trimLit  = mix(uTrimColor * 0.44, uTrimColor * 1.10, clamp(d1 * 0.85 + 0.18, 0.0, 1.0))
                      + vec3(1.0, 0.96, 0.80) * pow(ndh1, 52.0) * 0.74;
        col = mix(litStone, trimLit, trimMask) + accentGlow;

      // -------------------------------------------------------------
      // AAA 3D ARCHED ROYAL TREASURE CHEST (uTileType 6.0)
      // -------------------------------------------------------------
      } else if (uTileType > 5.5 && uTileType < 6.5) {
        vec3 N = normalize(vBasisX * ln.x + vBasisY * ln.y + vBasisZ * ln.z);
        float d1 = clamp((dot(N, L1) + 0.20) / 1.20, 0.0, 1.0);
        float d2 = max(dot(N, L2), 0.0) * 0.20;
        vec3 H1 = normalize(L1 + V);
        float ndh1 = max(dot(N, H1), 0.0001);

        // Distinguish sculpted 3D wood planks, protruding gold armor bands, front lock & ruby gem!
        float isFootOrLip = (1.0 - step(-0.382, vLocalPos.y))
                          + step(-0.005, vLocalPos.y) * (1.0 - step(0.042, vLocalPos.y));
        float isSideHandle = step(0.426, abs(vLocalPos.x));
        float isLidStrapX = (1.0 - smoothstep(0.048, 0.068, abs(abs(vLocalPos.x) - 0.30))) + step(0.365, abs(vLocalPos.x));
        float isLidGoldBand = step(0.045, vLocalPos.y) * clamp(isLidStrapX, 0.0, 1.0);
        float isBoxStrap = (1.0 - step(0.04, vLocalPos.y)) * step(0.348, abs(vLocalPos.z)) * (1.0 - smoothstep(0.045, 0.065, abs(abs(vLocalPos.x) - 0.30)));
        float isLockPlate = step(0.345, vLocalPos.z) * (1.0 - smoothstep(0.145, 0.165, abs(vLocalPos.x))) * (1.0 - smoothstep(0.145, 0.165, abs(vLocalPos.y - 0.06)));
        float isRubyGem = step(0.382, vLocalPos.z) * (1.0 - smoothstep(0.075, 0.095, length(vec2(vLocalPos.x, vLocalPos.y - 0.06))));
        float goldMask = clamp(isFootOrLip + isSideHandle + isLidGoldBand + isBoxStrap + isLockPlate, 0.0, 1.0);

        // Rich varnished mahogany planks with horizontal plank grooves
        float plankGroove = 1.0 - smoothstep(0.015, 0.055, abs(sin(vLocalPos.y * 28.0 + vLocalPos.z * 8.0)));
        float woodGrain = sin(vLocalPos.x * 26.0 + vLocalPos.y * 9.0) * 0.045;
        vec3 woodBase = vec3(0.46, 0.21, 0.09) * (1.0 + woodGrain) * (1.0 - plankGroove * 0.28);
        vec3 litWood = mix(woodBase * 0.42, woodBase * 1.10, clamp(d1 * 0.82 + d2 + 0.12, 0.0, 1.0))
                     + vec3(1.0, 0.88, 0.72) * pow(ndh1, 28.0) * 0.18;

        vec3 goldLit = mix(vec3(0.46, 0.26, 0.04), vec3(1.00, 0.84, 0.28), clamp(d1 * 0.86 + d2 + 0.16, 0.0, 1.0))
                     + vec3(1.0, 0.98, 0.82) * pow(ndh1, 48.0) * 0.82;
        vec3 rubyLit = mix(vec3(0.54, 0.04, 0.12), vec3(1.00, 0.22, 0.34), clamp(d1 * 0.85 + 0.22, 0.0, 1.0))
                     + vec3(1.0, 0.94, 0.96) * pow(ndh1, 64.0) * 0.90;

        col = mix(litWood, goldLit, goldMask);
        col = mix(col, rubyLit, isRubyGem);

        // Blazing golden treasure radiance pouring out of the cracked-open chest when HP == 1!
        if (uShell < 1.5) {
          float pulse = 0.74 + 0.26 * sin(uTime * 6.5);
          float isMound = step(0.012, vLocalPos.y) * (1.0 - step(0.145, vLocalPos.y))
                        * (1.0 - step(0.32, abs(vLocalPos.x))) * (1.0 - step(0.28, abs(vLocalPos.z)));
          float gapGlow = (1.0 - smoothstep(0.015, 0.095, abs(vLocalPos.y - 0.055)))
                        * smoothstep(0.14, 0.36, vLocalPos.z) * (1.0 - step(0.34, abs(vLocalPos.x)));
          col = mix(col, goldLit * 1.18, clamp(isMound, 0.0, 1.0));
          col += vec3(1.0, 0.86, 0.24) * (isMound * 0.72 + gapGlow * 0.58) * pulse;
        }

      // -------------------------------------------------------------
      // AAA 3D ORGANIC LIVING JUNGLE VINE (uTileType 7.0)
      // -------------------------------------------------------------
      } else if (uTileType > 6.5 && uTileType < 7.5) {
        vec3 N = normalize(vBasisX * ln.x + vBasisY * ln.y + vBasisZ * ln.z);
        float d1 = clamp((dot(N, L1) + 0.20) / 1.20, 0.0, 1.0);
        float d2 = max(dot(N, L2), 0.0) * 0.22;
        vec3 H1 = normalize(L1 + V);
        float ndh1 = max(dot(N, H1), 0.0001);
        float nv = max(1.0 - max(dot(N, V), 0.0), 0.0001);
        float pulse = 0.55 + 0.45 * sin(uTime * 4.2 + vLocalPos.x * 6.0);

        float isCrownLeaf = smoothstep(0.16, 0.28, vLocalPos.y);
        float isGlowBud   = smoothstep(0.33, 0.39, vLocalPos.y) * (1.0 - smoothstep(0.24, 0.32, length(vLocalPos.xz)));
        float isCore      = 1.0 - smoothstep(0.28, 0.35, length(vLocalPos));

        vec3 barkCol = vec3(0.07, 0.24, 0.09);
        vec3 stemCol = vec3(0.12, 0.52, 0.16);
        vec3 leafCol = vec3(0.22, 0.80, 0.26);
        vec3 budCol  = vec3(0.84, 1.00, 0.36);

        vec3 baseV = mix(stemCol, leafCol, isCrownLeaf);
        baseV = mix(baseV, barkCol, isCore * 0.72);
        vec3 litV = mix(baseV * 0.42, baseV * 1.12, clamp(d1 * 0.84 + d2 + 0.14, 0.0, 1.0));
        col = mix(litV, budCol * (0.95 + 0.35 * pulse), isGlowBud);
        col += vec3(0.78, 1.0, 0.58) * (pow(ndh1, 44.0) * 0.48 + pow(nv, 2.6) * 0.28);

      // -------------------------------------------------------------
      // AAA 3D JEWELED ROYAL GOLDEN CROWN RELIC (uTileType 8.0)
      // -------------------------------------------------------------
      } else if (uTileType > 7.5 && uTileType < 8.5) {
        vec3 N = normalize(vBasisX * ln.x + vBasisY * ln.y + vBasisZ * ln.z);
        float d1 = clamp((dot(N, L1) + 0.22) / 1.22, 0.0, 1.0);
        float d2 = max(dot(N, L2), 0.0) * 0.26;
        vec3 H1 = normalize(L1 + V);
        float ndh1 = max(dot(N, H1), 0.0001);
        float nv = max(1.0 - max(dot(N, V), 0.0), 0.0001);
        float pulse = 0.55 + 0.45 * sin(uTime * 4.5);

        float isCushion = (1.0 - step(-0.215, vLocalPos.y)) * (1.0 - step(0.45, length(vLocalPos.xz)));
        float isTassel  = (1.0 - step(-0.26, vLocalPos.y)) * step(0.45, length(vLocalPos.xz));
        float isCapVelvet = step(-0.015, vLocalPos.y) * (1.0 - step(0.31, vLocalPos.y)) * (1.0 - step(0.275, length(vLocalPos.xz)));
        float isJewel   = step(-0.17, vLocalPos.y) * (1.0 - step(-0.04, vLocalPos.y)) * step(0.335, length(vLocalPos.xz));

        vec3 velvet = mix(vec3(0.42, 0.04, 0.09), vec3(0.86, 0.14, 0.22), clamp(d1 * 0.80 + d2 + 0.16, 0.0, 1.0))
                    + vec3(1.0, 0.65, 0.70) * pow(nv, 2.4) * 0.28;
        vec3 goldLit = mix(vec3(0.52, 0.28, 0.04), vec3(1.00, 0.88, 0.30), clamp(d1 * 0.86 + d2 + 0.18, 0.0, 1.0))
                     + vec3(1.0, 0.99, 0.85) * (pow(ndh1, 58.0) * 0.95 + pow(nv, 2.6) * (0.28 + 0.18 * pulse));
        vec3 rubyLit = mix(vec3(0.62, 0.03, 0.12), vec3(1.00, 0.24, 0.38), clamp(d1 * 0.85 + 0.24, 0.0, 1.0))
                     + vec3(1.0, 0.95, 0.98) * pow(ndh1, 72.0) * 0.95;

        col = goldLit;
        col = mix(col, velvet, clamp(isCushion + isCapVelvet, 0.0, 1.0) * (1.0 - isTassel));
        col = mix(col, rubyLit, isJewel);

      // -------------------------------------------------------------
      // AAA PHYSICAL 3D CRUSTED SHELL ARMOR CAGE (uTileType 10.0)
      // -------------------------------------------------------------
      } else if (uTileType > 9.5 && uTileType < 10.5) {
        vec3 N = normalize(vBasisX * ln.x + vBasisY * ln.y + vBasisZ * ln.z);
        float d1 = clamp((dot(N, L1) + 0.22) / 1.22, 0.0, 1.0);
        float d2 = max(dot(N, L2), 0.0) * 0.24;
        vec3 H1 = normalize(L1 + V);
        float ndh1 = max(dot(N, H1), 0.0001);
        float nv = max(1.0 - max(dot(N, V), 0.0), 0.0001);

        float rocky = sin(vLocalPos.x * 26.0 + vLocalPos.y * 21.0) * cos(vLocalPos.z * 24.0 - vLocalPos.x * 16.0);
        float crack = 1.0 - smoothstep(0.02, 0.08, abs(sin(vLocalPos.x * 18.0 - vLocalPos.y * 15.0 + vLocalPos.z * 14.0)));
        float isCracked = 1.0 - step(1.5, uShell);

        vec3 baseCrust = mix(uShellDark, uShellColor, clamp(d1 * 0.80 + d2 + 0.22 + rocky * 0.14, 0.0, 1.0));
        if (uWorldId > 1.5 && uWorldId < 2.5) {
          // Glacier frosty translucent crystal shell!
          baseCrust = mix(vec3(0.32, 0.78, 0.98), vec3(0.92, 0.99, 1.0), clamp(d1 * 0.65 + nv * 0.55 + rocky * 0.10, 0.0, 1.0));
        } else if (uWorldId > 2.5 && uWorldId < 3.5) {
          // Volcano cracked obsidian crust with glowing magma fracture lines!
          baseCrust = mix(vec3(0.16, 0.11, 0.12), vec3(0.34, 0.22, 0.18), clamp(d1 * 0.85 + 0.15, 0.0, 1.0));
          baseCrust += vec3(1.0, 0.42, 0.08) * crack * (0.45 + 0.45 * isCracked);
        }
        baseCrust = mix(baseCrust, uShellDark * 0.55, crack * (0.35 + 0.45 * isCracked));
        col = baseCrust + vec3(1.0, 0.98, 0.94) * (pow(ndh1, 32.0) * 0.36 + pow(nv, 2.4) * 0.20);

      // -------------------------------------------------------------
      // AAA PHYSICAL 3D FORGED-IRON CHAINS & GOLDEN PADLOCK (uTileType 11.0)
      // -------------------------------------------------------------
      } else if (uTileType > 10.5 && uTileType < 11.5) {
        vec3 N = normalize(vBasisX * ln.x + vBasisY * ln.y + vBasisZ * ln.z);
        float d1 = clamp((dot(N, L1) + 0.22) / 1.22, 0.0, 1.0);
        float d2 = max(dot(N, L2), 0.0) * 0.24;
        vec3 H1 = normalize(L1 + V);
        float ndh1 = max(dot(N, H1), 0.0001);

        float isTopPadlock = step(0.478, vLocalPos.y) * (1.0 - step(0.165, abs(vLocalPos.x))) * step(-0.065, vLocalPos.z) * (1.0 - step(0.195, vLocalPos.z));
        float isFrontBoss  = step(0.475, vLocalPos.z) * (1.0 - step(0.125, max(abs(vLocalPos.x), abs(vLocalPos.y))));
        float isKeyhole    = isTopPadlock * (1.0 - smoothstep(0.025, 0.042, length(vec2(vLocalPos.x, vLocalPos.z - 0.03))));

        float linkRidge = 0.76 + 0.24 * cos((vLocalPos.x + vLocalPos.z + vLocalPos.y) * 52.0);
        float linkNotch = 0.80 + 0.20 * cos((vLocalPos.x - vLocalPos.z + vLocalPos.y) * 52.0);
        vec3 ironLit = mix(vec3(0.10, 0.13, 0.18), vec3(0.72, 0.80, 0.90), clamp(d1 * 0.84 + d2 + 0.14, 0.0, 1.0)) * (linkRidge * linkNotch)
                     + vec3(0.95, 0.98, 1.0) * pow(ndh1, 48.0) * 0.82;
        vec3 goldLit = mix(vec3(0.50, 0.28, 0.04), vec3(1.00, 0.88, 0.30), clamp(d1 * 0.86 + d2 + 0.18, 0.0, 1.0))
                     + vec3(1.0, 0.98, 0.82) * pow(ndh1, 56.0) * 0.94;

        col = mix(ironLit, goldLit, clamp(isTopPadlock + isFrontBoss, 0.0, 1.0));
        col = mix(col, vec3(0.08, 0.04, 0.02), isKeyhole);

      // -------------------------------------------------------------
      // GEM CUBES + SPECIAL POWER CUBES (uTileType 0..4)
      // -------------------------------------------------------------
      } else {
        vec3 an = abs(ln);
        vec2 fuv;
        vec3 tAxis;
        vec3 bAxis;
        float maxAxis;
        if (an.y >= an.x && an.y >= an.z) {
          fuv = vLocalPos.xz;
          tAxis = vec3(1.0, 0.0, 0.0);
          bAxis = vec3(0.0, 0.0, 1.0);
          maxAxis = an.y;
        } else if (an.x >= an.z) {
          fuv = vLocalPos.zy;
          tAxis = vec3(0.0, 0.0, 1.0);
          bAxis = vec3(0.0, 1.0, 0.0);
          maxAxis = an.x;
        } else {
          fuv = vLocalPos.xy;
          tAxis = vec3(1.0, 0.0, 0.0);
          bAxis = vec3(0.0, 1.0, 0.0);
          maxAxis = an.z;
        }

        float flatMask = smoothstep(0.92, 0.992, maxAxis);

        // ---- SPECIAL POWER CUBE 1: AAA ARMORED ROYAL FORGE BOMB (HAMMERED IRON + GOLD BELT + RUBY CRYSTAL SPIKES!) ----
        if (uTileType > 0.5 && uTileType < 1.5) {
          float pulse = 0.55 + 0.45 * sin(uTime * 5.4);
          // Subtle micro-hammered cast-iron normal perturbation on the forged sphere!
          float h1 = sin(vLocalPos.x * 38.0 + vLocalPos.y * 29.0) * cos(vLocalPos.z * 34.0 - vLocalPos.x * 23.0);
          float h2 = cos(vLocalPos.y * 42.0 - vLocalPos.z * 31.0) * sin(vLocalPos.x * 27.0 + vLocalPos.z * 35.0);
          vec3 bc = vec3(0.0, -0.02, 0.02);
          vec3 q = vLocalPos - bc;
          float rLen = length(q);
          vec3 qDir = q / max(rLen, 0.0001);
          vec3 fuseDir = normalize(vec3(0.48, 0.75, -0.45));
          vec3 fuseTip = vec3(0.515, 0.435, -0.245);
          float projF = dot(q, fuseDir);
          float perpF = length(q - fuseDir * projF);
          float fCone = dot(qDir, fuseDir);
          float distTip = length(vLocalPos - fuseTip);

          float hammerMask = step(rLen, 0.376) * (1.0 - step(0.84, fCone));
          vec3 nLocB = normalize(ln + vec3(h1, h2, h1 - h2) * (0.048 * hammerMask));
          vec3 N = normalize(vBasisX * nLocB.x + vBasisY * nLocB.y + vBasisZ * nLocB.z);
          float d1 = clamp((dot(N, L1) + 0.22) / 1.22, 0.0, 1.0);
          float d2 = max(dot(N, L2), 0.0) * 0.24;
          vec3 H1 = normalize(L1 + V);
          vec3 Htop = normalize(Ltop + V);
          float ndh1 = max(dot(N, H1), 0.0001);
          float ndht = max(dot(N, Htop), 0.0001);
          float nv = max(1.0 - max(dot(N, V), 0.0), 0.0001);

          vec3 worldSheen = mix(vec3(0.54, 0.60, 0.70), uTrimColor, 0.44);
          float sparkGlowProx = (1.0 - smoothstep(0.06, 0.44, distTip)) * (0.26 + 0.16 * pulse);
          float isBelt = step(abs(vLocalPos.y - bc.y), 0.068) * step(0.374, rLen);

          if (distTip < 0.056) {
            // 1) MOLTEN WHITE-GOLD FUSE EMBER BEAD
            float hot = pow(ndh1, 16.0) * 0.55 + (1.0 - smoothstep(0.0, 0.048, distTip)) * 0.65;
            col = mix(vec3(1.0, 0.34, 0.06), vec3(1.0, 0.96, 0.72), clamp(hot + pulse * 0.28, 0.0, 1.0));

          } else if (fCone > 0.83 && projF > 0.448) {
            // 2) TWISTED BRAIDED HEMP/CHARCOAL ROPE WICK
            float stripeWave = sin((vLocalPos.x * 1.15 + vLocalPos.y * 0.85 - vLocalPos.z * 0.65) * 92.0);
            float cordBand = smoothstep(-0.20, 0.22, stripeWave);
            float grooveAO = 0.65 + 0.35 * smoothstep(-0.75, 0.35, stripeWave);
            vec3 cordCol = mix(vec3(0.24, 0.18, 0.14), vec3(0.92, 0.86, 0.74), cordBand);
            col = cordCol * (0.48 + 0.56 * d1 + d2 * 0.30) * grooveAO + vec3(1.0, 0.58, 0.16) * sparkGlowProx * 0.95;

          } else if (fCone > 0.83 && rLen > 0.366 && projF <= 0.448) {
            // 3) MACHINED BRASS-AND-IRON FUSE TURRET COLLAR
            float brassLip = smoothstep(0.415, 0.438, projF);
            vec3 ironTurret = mix(vec3(0.11, 0.125, 0.155), vec3(0.36, 0.40, 0.47), clamp(d1 * 0.88 + d2 + 0.10, 0.0, 1.0));
            vec3 brassGold = mix(vec3(0.48, 0.28, 0.05), vec3(1.00, 0.86, 0.36), clamp(d1 * 0.88 + d2 + 0.14, 0.0, 1.0));
            vec3 colM = mix(ironTurret, brassGold, brassLip) + vec3(1.0, 0.96, 0.84) * (pow(ndh1, 44.0) * 0.76 + pow(ndht, 26.0) * 0.24);
            float isTopCap = smoothstep(0.436, 0.444, projF);
            float boreHole = (1.0 - smoothstep(0.036, 0.048, perpF)) * isTopCap;
            col = mix(colM, vec3(0.04, 0.045, 0.06), boreHole * 0.92) + vec3(1.0, 0.62, 0.20) * sparkGlowProx * 0.45;

          } else if (isBelt > 0.5) {
            // 4) BRUSHED ROYAL-GOLD EQUATORIAL ARMOR BAND & RAISED RIVETS
            float brushed = 0.92 + 0.08 * sin(atan(q.z, q.x) * 48.0);
            vec3 goldDeep = vec3(0.44, 0.24, 0.04);
            vec3 goldHi   = vec3(1.00, 0.88, 0.38) * brushed;
            float specG = pow(ndh1, 42.0) * 0.88 + pow(ndht, 24.0) * 0.34;
            col = mix(goldDeep, goldHi, clamp(d1 * 0.88 + d2 + 0.14, 0.0, 1.0))
                + vec3(1.0, 0.98, 0.84) * specG
                + vec3(1.0, 0.78, 0.30) * pow(nv, 2.8) * 0.24;

          } else if (rLen > 0.402) {
            // 5) FACETED TRANSLUCENT RUBY-EMBER CRYSTAL SPIKES (RAZOR GEM FACETS!)
            float tipFactor = smoothstep(0.404, 0.532, rLen);
            vec3 rubyDeep = vec3(0.38, 0.02, 0.06);
            vec3 rubyVivid = vec3(0.96, 0.12, 0.18);
            vec3 emberGlow = vec3(1.00, 0.52, 0.14);
            vec3 spCol = mix(rubyDeep, rubyVivid, clamp(d1 * 0.86 + d2 + 0.16, 0.0, 1.0));
            spCol = mix(spCol, emberGlow, tipFactor * (0.34 + 0.22 * pulse));
            float crystalSpec = pow(ndh1, 96.0) * 1.15 + pow(ndht, 42.0) * 0.36;
            float crystalRim = pow(nv, 2.6) * (0.34 + 0.16 * pulse);
            col = spCol + vec3(1.0, 0.94, 0.88) * crystalSpec + vec3(1.0, 0.42, 0.26) * crystalRim;

          } else if (rLen > 0.375) {
            // 6) FORGED GOLD SPIKE MOUNTING SOCKETS
            vec3 sockGold = mix(vec3(0.42, 0.22, 0.04), vec3(0.98, 0.82, 0.32), clamp(d1 * 0.86 + d2 + 0.12, 0.0, 1.0));
            col = sockGold + vec3(1.0, 0.96, 0.82) * pow(ndh1, 38.0) * 0.72;

          } else {
            // 7) HAMMERED DARK TITANIUM-IRON SPHERE BODY
            vec3 ironDark = vec3(0.065, 0.075, 0.095);
            vec3 ironLit  = vec3(0.265, 0.295, 0.345);
            vec3 body = mix(ironDark, ironLit, clamp(d1 * 0.86 + d2 + 0.08, 0.0, 1.0));
            float beltWarmth = (1.0 - smoothstep(0.065, 0.165, abs(vLocalPos.y - bc.y))) * 0.22;
            float softSpec = pow(ndh1, 24.0) * 0.24 + pow(ndh1, 76.0) * 0.58 + pow(ndht, 46.0) * 0.24;
            float fresnel = pow(nv, 3.0) * (0.28 + 0.08 * pulse);
            col = body
                + vec3(0.88, 0.62, 0.18) * beltWarmth
                + vec3(0.96, 0.98, 1.0) * softSpec
                + worldSheen * fresnel * (0.35 + 0.65 * max(N.y, 0.0))
                + vec3(1.0, 0.58, 0.18) * sparkGlowProx * 0.42;
          }

        // ---- SPECIAL POWER CUBE 2 & 3: AAA 3D FRACTURED CHARCOAL-SLATE PLASMA MONOLITH (Afanasenko.art!) ----
        } else if (uTileType > 1.5 && uTileType < 3.5) {
          float isHoriz = uTileType < 2.5 ? 1.0 : 0.0;
          float pulse = 0.55 + 0.45 * sin(uTime * 6.4);
          float maxAbs = max(abs(vLocalPos.x), max(abs(vLocalPos.y), abs(vLocalPos.z)));
          float axCoord = isHoriz > 0.5 ? abs(vLocalPos.x) : abs(vLocalPos.z);
          float perpCoord = isHoriz > 0.5 ? abs(vLocalPos.z) : abs(vLocalPos.x);
          float flowCoord = isHoriz > 0.5 ? vLocalPos.x : vLocalPos.z;

          vec3 N = normalize(vBasisX * ln.x + vBasisY * ln.y + vBasisZ * ln.z);
          float d1 = clamp((dot(N, L1) + 0.22) / 1.22, 0.0, 1.0);
          float d2 = max(dot(N, L2), 0.0) * 0.22;
          vec3 H1 = normalize(L1 + V);
          vec3 Htop = normalize(Ltop + V);
          float ndh1 = max(dot(N, H1), 0.0001);
          float ndht = max(dot(N, Htop), 0.0001);
          float nv = max(1.0 - max(dot(N, V), 0.0), 0.0001);

          // 1) Twin Sculpted Cyan Crystal Direction Arrowheads protruding cleanly from rift mouths!
          float isCrystalTip = step(0.436, axCoord) * step(perpCoord, 0.096) * step(abs(vLocalPos.y - 0.135), 0.088);

          if (isCrystalTip > 0.5) {
            float tipHot = smoothstep(0.440, 0.535, axCoord);
            float surge = 0.5 + 0.5 * sin(axCoord * 22.0 - uTime * 11.0);
            vec3 crysBase = mix(vec3(0.02, 0.84, 0.86), vec3(0.58, 1.00, 0.96), clamp(d1 * 0.50 + tipHot * 0.48 + surge * 0.22, 0.0, 1.0));
            crysBase = mix(crysBase, vec3(0.96, 1.00, 1.00), clamp(pow(ndh1, 24.0) * 0.82 + tipHot * 0.42 + pulse * 0.14, 0.0, 1.0));
            col = crysBase + vec3(0.32, 1.00, 0.94) * pow(nv, 2.0) * 0.42;

          } else if (maxAbs < 0.438) {
            // 2) BLAZING TURQUOISE-MINT INNER PLASMA ENERGY CORE (Deep Electric Glow Inside the Cracks!)
            float surge = 0.5 + 0.5 * sin(abs(flowCoord) * 18.0 - uTime * 9.5);
            float crossWave = 0.5 + 0.5 * sin((vLocalPos.x * 16.0 + vLocalPos.y * 12.0 - vLocalPos.z * 14.0) + uTime * 5.0);
            float mainRift = 1.0 - smoothstep(0.012, 0.095, perpCoord);
            float energyCore = clamp(mainRift * (0.68 + 0.32 * surge) + crossWave * 0.26 + pulse * 0.16, 0.0, 1.0);

            vec3 deepTeal  = vec3(0.00, 0.54, 0.62);
            vec3 neonMint  = vec3(0.10, 0.98, 0.84);
            vec3 whiteHot  = vec3(0.94, 1.00, 0.98);

            vec3 pCol = mix(deepTeal, neonMint, clamp(0.48 + crossWave * 0.42 + mainRift * 0.38, 0.0, 1.0));
            pCol = mix(pCol, whiteHot, smoothstep(0.48, 0.90, energyCore));
            col = pCol;

          } else {
            // 3) DEEP MATTE CHARCOAL-SLATE CHISELED STONE SLABS (Exact High-Contrast Afanasenko.art Stone!)
            // ZERO cyan wash on outer top/front faces — turquoise light strictly hugs inner canyon cliff walls!
            float quadId = step(0.0, vLocalPos.x) * 1.4 + step(0.0, vLocalPos.z) * 2.3 + step(0.0, vLocalPos.y) * 0.9;
            float slabTone = 0.92 + 0.11 * sin(quadId * 2.7 + 0.4);
            float microGrain = sin(vLocalPos.x * 46.0 + vLocalPos.z * 39.0) * cos(vLocalPos.y * 42.0 - vLocalPos.x * 31.0);
            float rockPit = smoothstep(0.58, 0.94, sin(vLocalPos.x * 22.0 - vLocalPos.z * 19.0) * sin(vLocalPos.y * 24.0 + vLocalPos.z * 16.0));

            vec3 charcoalDark = vec3(0.095, 0.108, 0.138);
            vec3 charcoalMid  = vec3(0.210, 0.232, 0.278) * slabTone;
            vec3 charcoalTop  = vec3(0.325, 0.355, 0.415) * slabTone;

            float topSlope = smoothstep(0.46, 0.92, ln.y);
            vec3 stone = mix(charcoalDark, charcoalMid, clamp(d1 * 0.84 + d2 + 0.07 + microGrain * 0.04, 0.0, 1.0));
            stone = mix(stone, charcoalTop, topSlope * (0.48 + 0.42 * d1));
            stone *= (1.0 - rockPit * 0.18);

            // Crisp stylized cool-silver edge-wear catchlight along outer stone bevels (hand-painted look!)
            float outerBevel = (1.0 - smoothstep(0.84, 0.985, maxAxis)) * smoothstep(0.458, 0.482, maxAbs);
            float edgeCatch = outerBevel * (0.35 + 0.65 * max(N.y, 0.0)) * (0.42 + 0.58 * d1);
            stone += vec3(0.66, 0.72, 0.82) * (edgeCatch * 0.42 + pow(ndh1, 38.0) * 0.22 + pow(ndht, 28.0) * 0.10);

            // STRICTLY LOCALIZED TURQUOISE-MINT CANYON WALL BOUNCE (ONLY inside recessed cleft walls < 0.464!)
            float deepCliff = 1.0 - smoothstep(0.436, 0.464, maxAbs);
            // Also detect inward-facing vertical cliff faces (normal pointing toward center of cube!)
            float inwardWall = clamp(-dot(ln, normalize(vLocalPos + vec3(0.0001))), 0.0, 1.0);
            float tightRim = (1.0 - smoothstep(0.436, 0.472, maxAbs)) * (0.30 + 0.85 * inwardWall);
            float cliffLight = clamp(deepCliff * 1.05 + tightRim * 0.80, 0.0, 1.15) * (0.86 + 0.16 * pulse);

            vec3 aquaBounce = mix(vec3(0.02, 0.78, 0.78), vec3(0.42, 1.00, 0.92), clamp(deepCliff * 0.90, 0.0, 1.0));
            stone += aquaBounce * cliffLight * 0.95;

            // Delicate dark-indigo / cool rim ONLY on steep grazing silhouette
            stone += vec3(0.18, 0.44, 0.64) * pow(nv, 3.6) * 0.22;
            col = stone;
          }

        // ---- SPECIAL POWER CUBE 4: AAA ROYAL CROWN-CUT CHROMATIC DISPERSION DIAMOND PRISM (joker!) ----
        } else if (uTileType > 3.5 && uTileType < 4.5) {
          vec3 N = normalize(vBasisX * ln.x + vBasisY * ln.y + vBasisZ * ln.z);
          float d1 = clamp((dot(N, L1) + 0.20) / 1.20, 0.0, 1.0);
          float d2 = max(dot(N, L2), 0.0) * 0.26;
          vec3 H1 = normalize(L1 + V);
          vec3 Htop = normalize(Ltop + V);
          float ndh1 = max(dot(N, H1), 0.0001);
          float ndht = max(dot(N, Htop), 0.0001);
          float ndv = max(dot(N, V), 0.0001);
          float fresnel = 0.06 + 0.94 * pow(1.0 - ndv, 3.0);

          float rXZ = length(vLocalPos.xz);
          float rCrownEdge = 0.456 - max(vLocalPos.y - 0.042, 0.0) * 0.466;
          bool isGoldSetting = (abs(vLocalPos.y) < 0.058 && rXZ > 0.448)
                            || (vLocalPos.y >= 0.010 && vLocalPos.y <= 0.292 && rXZ > rCrownEdge + 0.014);

          if (isGoldSetting) {
            // 24K Royal Brushed-Gold Filigree Girdle & 8 Crown Prong Clasps
            vec3 goldDark = vec3(0.46, 0.26, 0.04);
            vec3 goldHi   = vec3(1.00, 0.90, 0.42);
            col = mix(goldDark, goldHi, clamp(d1 * 0.88 + d2 + 0.16, 0.0, 1.0))
                + vec3(1.0, 0.99, 0.88) * (pow(ndh1, 52.0) * 0.96 + pow(ndht, 28.0) * 0.34)
                + vec3(1.0, 0.86, 0.40) * fresnel * 0.28;
          } else {
            // True Physical Multi-Wavelength Chromatic Dispersion Diamond Prism!
            vec3 refrR = refract(-V, N, 0.62);
            vec3 refrG = refract(-V, N, 0.65);
            vec3 refrB = refract(-V, N, 0.68);
            float dispPhase = uTime * 0.42 + dot(ln, vec3(1.7, 2.3, 1.9)) * 0.55;

            // Spectral dispersion fire flashing sharply across every angled crystal facet!
            float fireR = 0.5 + 0.5 * sin(dot(refrR, vec3(5.2, 4.1, 6.0)) + dispPhase * 6.28);
            float fireG = 0.5 + 0.5 * sin(dot(refrG, vec3(5.2, 4.1, 6.0)) + dispPhase * 6.28 + 2.09);
            float fireB = 0.5 + 0.5 * sin(dot(refrB, vec3(5.2, 4.1, 6.0)) + dispPhase * 6.28 + 4.18);
            vec3 spectralFire = vec3(fireR, fireG, fireB);
            vec3 prismHue = rainbowHue(dispPhase * 0.65 + (vLocalPos.x - vLocalPos.z) * 0.72 + (1.0 - ndv) * 0.55);

            // Pure luminous diamond crystal clarity + golden royal heart deep inside the table!
            float isTable = smoothstep(0.95, 0.995, ln.y);
            float heartDist = length(vLocalPos.xz);
            float royalHeart = (1.0 - smoothstep(0.04, 0.17, heartDist)) * (0.45 + 0.55 * isTable);

            vec3 crystalBody = mix(vec3(0.76, 0.88, 1.00), vec3(0.98, 0.99, 1.00), clamp(d1 * 0.65 + 0.35, 0.0, 1.0));
            // Angled crown & pavilion facets blaze with vivid prismatic rainbow dispersion!
            float facetFireStrength = mix(0.76, 0.34, isTable);
            vec3 gemCol = mix(crystalBody, mix(prismHue, spectralFire, 0.45) * 1.12, facetFireStrength);
            // Warm glowing royal gold-pearl core radiating from deep inside the diamond
            gemCol = mix(gemCol, vec3(1.00, 0.96, 0.80), royalHeart * (0.58 + 0.18 * sin(uTime * 4.2)));
            // Crisp prismatic rim reflection + razor diamond-hard specular pinpoints!
            gemCol = mix(gemCol, mix(vec3(1.0, 0.98, 1.0), prismHue, 0.42), fresnel * 0.62);
            float diamondGlint = pow(ndh1, 220.0) * 1.95 + pow(ndh1, 56.0) * 0.42 + pow(ndht, 110.0) * 0.85;
            col = gemCol + vec3(1.0, 0.995, 0.98) * diamondGlint;
          }

        // ---- SPECIAL POWER CUBE 9: AAA 3D WINGED ROYAL GOLDEN SEEKER / PROPELLER (seeker!) ----
        } else if (uTileType > 8.5 && uTileType < 9.5) {
          vec3 N = normalize(vBasisX * ln.x + vBasisY * ln.y + vBasisZ * ln.z);
          float d1 = clamp((dot(N, L1) + 0.22) / 1.22, 0.0, 1.0);
          float d2 = max(dot(N, L2), 0.0) * 0.28;
          vec3 H1 = normalize(L1 + V);
          vec3 Htop = normalize(Ltop + V);
          float ndh1 = max(dot(N, H1), 0.0001);
          float ndht = max(dot(N, Htop), 0.0001);
          float ndv = max(dot(N, V), 0.0001);
          float fresnel = 0.06 + 0.94 * pow(1.0 - ndv, 3.0);
          float rXZ = length(vLocalPos.xz);

          bool isRubyCore = (vLocalPos.y > 0.075 && rXZ < 0.145);
          if (isRubyCore) {
            float pulse = 0.88 + 0.14 * sin(uTime * 6.0);
            vec3 rubyDark = vec3(0.45, 0.03, 0.10);
            vec3 rubyBright = vec3(1.00, 0.24, 0.34) * pulse;
            col = mix(rubyDark, rubyBright, clamp(d1 * 0.85 + d2 + 0.22, 0.0, 1.0))
                + vec3(1.0, 0.94, 0.90) * (pow(ndh1, 140.0) * 1.45 + pow(ndht, 64.0) * 0.45)
                + vec3(1.0, 0.65, 0.40) * fresnel * 0.45;
          } else {
            // 24K Brushed Royal Gold Propeller Wings & Compass Hub + Luminous Pearl Wing Tips!
            float tipGlow = smoothstep(0.32, 0.48, rXZ);
            vec3 goldDeep = vec3(0.48, 0.26, 0.04);
            vec3 goldMid  = vec3(0.98, 0.78, 0.20);
            vec3 goldHi   = vec3(1.00, 0.96, 0.68);
            vec3 bladeCol = mix(goldDeep, mix(goldMid, goldHi, tipGlow * 0.55), clamp(d1 * 0.86 + d2 + 0.16, 0.0, 1.0));
            col = bladeCol
                + vec3(1.0, 0.99, 0.86) * (pow(ndh1, 68.0) * 1.15 + pow(ndht, 34.0) * 0.42)
                + vec3(1.0, 0.90, 0.48) * fresnel * 0.38;
          }

        // ---- NORMAL WORLD-THEMED JEWEL BLOCK (uTileType == 0.0) + OPTIONAL CRUST SHELL ----
        } else if (uWorldId > 1.5 && uWorldId < 2.5) {
          // =========================================================================
          // WORLD 2 GLACIER: TRUE 4K PBR TEXTURED + NORMAL-MAPPED + PARALLAX
          // REFRACTED VOLUMETRIC CRYSTAL ICE CUBE!
          // Seamless triplanar 1024x1024 carved glacial ice textures + real tangent-
          // space normal map + IOR 1.31 internal depth parallax + Beer-Lambert jewel
          // optical absorption + SSS glow + wet clearcoat + sunset sky Fresnel!
          // =========================================================================
          float invSpan = ${(1.0 / (2.0 * HALF_S)).toFixed(4)};

          // Seamless triplanar UVs with unique orientation per face (no cloned sides!)
          vec2 uvY = clamp(vec2(ln.y >= 0.0 ? vLocalPos.x : -vLocalPos.x, vLocalPos.z) * invSpan + 0.5, 0.004, 0.996);
          vec2 uvZ = clamp(vec2(ln.z >= 0.0 ? vLocalPos.x : -vLocalPos.x, -vLocalPos.y) * invSpan + 0.5, 0.004, 0.996);
          vec2 uvX = clamp(vec2(ln.x >= 0.0 ? -vLocalPos.z : vLocalPos.z, -vLocalPos.y) * invSpan + 0.5, 0.004, 0.996);
          // Rotate X-face UV 90 deg so left/right faces differ organically from front/back!
          vec2 uvXRot = vec2(1.0 - uvX.y, uvX.x);

          // Tight cubic triplanar blend across rounded 3D crystal bevels (ZERO seams!)
          vec3 tw = pow(max(an, vec3(0.0001)), vec3(8.0));
          tw /= max(tw.x + tw.y + tw.z, 0.0001);

          // Sample 4K surface crystal luminance & tangent-space normal map!
          float lumY = texLum(texture2D(uIceTexA, uvY).rgb);
          float lumZ = texLum(texture2D(uIceTexB, uvZ).rgb);
          float lumX = texLum(texture2D(uIceTexB, uvXRot).rgb);
          float lumSurf = lumY * tw.y + lumZ * tw.z + lumX * tw.x;

          vec3 nMapY = texture2D(uIceNormA, uvY).xyz * 2.0 - 1.0;
          vec3 nMapZ = texture2D(uIceNormB, uvZ).xyz * 2.0 - 1.0;
          vec3 nMapX = texture2D(uIceNormB, uvXRot).xyz * 2.0 - 1.0;

          // Build exact per-face local normal perturbation so wet speculars glide smoothly over carved ice!
          vec3 locNY = vec3(nMapY.x * (ln.y >= 0.0 ? 1.0 : -1.0), 0.0, nMapY.y);
          vec3 locNZ = vec3(nMapZ.x * (ln.z >= 0.0 ? 1.0 : -1.0), -nMapZ.y, 0.0);
          vec3 locNX = vec3(0.0, -nMapX.x, nMapX.y * (ln.x >= 0.0 ? -1.0 : 1.0));
          vec3 bumpLoc = (locNY * tw.y + locNZ * tw.z + locNX * tw.x) * (0.44 * uIceTexReady);

          vec3 nLoc = normalize(ln + bumpLoc);
          vec3 N = normalize(vBasisX * nLoc.x + vBasisY * nLoc.y + vBasisZ * nLoc.z);

          // True 3D IOR 1.31 refracted interior parallax ray (deep crystal planes shift in 3D!)
          vec3 refrW = refract(-V, N, 0.763);
          vec3 refrL = vec3(dot(refrW, vBasisX), dot(refrW, vBasisY), dot(refrW, vBasisZ));

          vec2 uvYDeep = clamp(uvY + refrL.xz * 0.135, 0.01, 0.99);
          vec2 uvZDeep = clamp(uvZ + vec2(refrL.x, -refrL.y) * 0.135, 0.01, 0.99);
          vec2 uvXDeep = clamp(uvXRot + vec2(refrL.y, -refrL.z) * 0.135, 0.01, 0.99);

          // Cross-sample alternate 4K crystal texture inside the volume for genuine 3D depth!
          float deepY = texLum(texture2D(uIceTexB, vec2(1.0 - uvYDeep.y, uvYDeep.x)).rgb);
          float deepZ = texLum(texture2D(uIceTexA, uvZDeep).rgb);
          float deepX = texLum(texture2D(uIceTexA, uvXDeep).rgb);
          float lumDeep = deepY * tw.y + deepZ * tw.z + deepX * tw.x;

          // Expand 4K texture optical dynamic range [0.34..0.96] -> [0.0..1.0]
          float cSurf = mix(0.55, clamp((lumSurf - 0.34) / 0.62, 0.0, 1.0), uIceTexReady);
          float cDeep = mix(0.50, clamp((lumDeep - 0.34) / 0.62, 0.0, 1.0), uIceTexReady);

          float d1 = clamp((dot(N, L1) + 0.20) / 1.20, 0.0, 1.0);
          float d2 = max(dot(N, L2), 0.0) * 0.28;
          float topFace = max(N.y, 0.0);
          vec3 H1 = normalize(L1 + V);
          vec3 Htop = normalize(Ltop + V);
          float ndh1 = max(dot(N, H1), 0.0001);
          float ndht = max(dot(N, Htop), 0.0001);
          float ndv = max(dot(N, V), 0.0001);
          float fresnel = 0.04 + 0.96 * pow(1.0 - ndv, 3.4);
          float bevelZone = 1.0 - flatMask;

          // Beer-Lambert Colored Jewel Ice Volume:
          // Deep recessed crystal core -> lush saturated transparent jewel depth
          // Translucent mid volume -> crisp vivid glowing crystal ice
          // Internal refracted caustic planes -> luminous electric icy scatter
          vec3 deepCore   = pow(max(uColor, vec3(0.015)), vec3(1.90)) * 0.38;
          vec3 vividIce   = mix(uColor * 1.14, uColor * vec3(0.86, 1.06, 1.20), 0.22);
          vec3 causticIce = mix(uColor * 1.44 + vec3(0.10, 0.16, 0.24), vec3(0.96, 0.995, 1.0), 0.52);

          // Combine 3D directional lighting + crisp crystal clarity + deep parallax refraction!
          float volLight = clamp(d1 * 0.72 + d2 + topFace * 0.24 + 0.08, 0.0, 1.0);
          float crystalT = clamp(cSurf * 0.48 + cDeep * 0.52, 0.0, 1.0);

          vec3 iceCol = mix(deepCore, vividIce, clamp(volLight * 0.72 + crystalT * 0.46 - 0.12, 0.0, 1.0));
          // Glowing internal caustic glow where light refracts through deep crystal facets!
          float causticMask = smoothstep(0.42, 0.86, cDeep) * (0.38 + 0.62 * volLight);
          iceCol = mix(iceCol, causticIce, causticMask * 0.56);

          // Physical Subsurface Scattering (SSS): light passing THROUGH the ice block glows out edges!
          float sss = pow(clamp(dot(V, normalize(-L1 + N * 0.55)), 0.0, 1.0), 2.2) * (0.42 + 0.58 * cDeep);
          iceCol += causticIce * sss * 0.42;

          // Razor-sharp 4K carved crystal ridge highlights, specular refraction bands & air bubbles!
          float ridgeGlint = smoothstep(0.68, 0.95, cSurf);
          vec3 glintCol = mix(uColor * 1.30, vec3(0.98, 0.998, 1.0), 0.84);
          iceCol = mix(iceCol, glintCol, ridgeGlint * 0.72);

          // Crisp luminous wet-crystal total internal reflection along the 3D sculpted bevel!
          vec3 bevelCol = mix(uColor * 1.28, vec3(0.95, 0.995, 1.0), 0.74);
          iceCol = mix(iceCol, bevelCol, clamp(bevelZone * (0.32 + 0.48 * max(d1, topFace)), 0.0, 0.78));

          // Sunset-Glacier Sky Mirror Reflection (warm peach-lavender clouds + glacier cyan zenith!)
          vec3 R = reflect(-V, N);
          vec3 skyPeach = vec3(1.0, 0.86, 0.84);
          vec3 skyGlacier = vec3(0.80, 0.97, 1.0);
          vec3 envSky = mix(skyPeach, skyGlacier, clamp(R.y * 1.35 + 0.35, 0.0, 1.0));
          iceCol = mix(iceCol, envSky, fresnel * 0.44);

          // Crisp 4K wet-ice dual clearcoat specular pinpoints (glides dynamically over normal map!)
          float specSharp = pow(ndh1, 220.0) * 1.55 + pow(ndh1, 48.0) * 0.26;
          float specTop   = pow(ndht, 96.0) * 0.62;
          col = iceCol + vec3(1.0, 0.995, 0.99) * specSharp + vec3(0.92, 0.99, 1.0) * specTop;

          // WORLD 2 CRUSTED FROST SHELL OVERLAY (uShell == 1 cracked, uShell == 2 thick!)
          if (uShell > 0.5) {
            float thick = step(1.5, uShell);
            float dDiaIce = abs(fuv.x) + abs(fuv.y);
            float winR = mix(0.21, 0.135, thick);
            float crustMask = smoothstep(winR - 0.025, winR + 0.035, dDiaIce);
            vec3 shellIce = mix(uShellDark, uShellColor, clamp(d1 * 0.68 + cSurf * 0.46, 0.0, 1.0))
                          + vec3(0.96, 0.995, 1.0) * (ridgeGlint * 0.35 + pow(ndh1, 48.0) * 0.46);
            float crackL = 1.0 - smoothstep(0.010, 0.024, abs(fuv.x - fuv.y * 0.85 + sin(fuv.y * 18.0) * 0.03));
            shellIce = mix(shellIce, vec3(0.10, 0.34, 0.62), crackL * 0.72);
            col = mix(col, shellIce, mix(0.74, 0.89, thick) * clamp(crustMask + bevelZone * 0.85, 0.0, 1.0));
          }

        // ---- UNIVERSAL PBR NORMAL-MAPPED + OPTICAL DEPTH BLOCKS (Worlds 1, 3, 4, 5, 6, 7, 8, 9, 10!) ----
        } else {
          float invSpan = ${(1.0 / (2.0 * HALF_S)).toFixed(4)};
          vec2 uvY = clamp(vec2(ln.y >= 0.0 ? vLocalPos.x : -vLocalPos.x, vLocalPos.z) * invSpan + 0.5, 0.004, 0.996);
          vec2 uvZ = clamp(vec2(ln.z >= 0.0 ? vLocalPos.x : -vLocalPos.x, -vLocalPos.y) * invSpan + 0.5, 0.004, 0.996);
          vec2 uvX = clamp(vec2(ln.x >= 0.0 ? -vLocalPos.z : vLocalPos.z, -vLocalPos.y) * invSpan + 0.5, 0.004, 0.996);
          vec2 uvXRot = vec2(1.0 - uvX.y, uvX.x);

          vec3 tw = pow(max(an, vec3(0.0001)), vec3(8.0));
          tw /= max(tw.x + tw.y + tw.z, 0.0001);

          // Sample seamless triplanar 512px/4K PBR relief & accent channels (R=height, G=accent, B=spec/stars)
          vec3 mY = texture2D(uIceTexA, uvY).rgb;
          vec3 mZ = texture2D(uIceTexB, uvZ).rgb;
          vec3 mX = texture2D(uIceTexB, uvXRot).rgb;
          vec3 matS = mY * tw.y + mZ * tw.z + mX * tw.x;
          float hSurf = mix(0.55, matS.r, uIceTexReady);
          float gAcc  = mix(0.0,  matS.g, uIceTexReady);
          float bSpec = mix(0.55, matS.b, uIceTexReady);

          // Genuine 512x512 Multi-Scale Scharr Tangent-Space Normal Map Perturbation!
          vec3 nMapY = texture2D(uIceNormA, uvY).xyz * 2.0 - 1.0;
          vec3 nMapZ = texture2D(uIceNormB, uvZ).xyz * 2.0 - 1.0;
          vec3 nMapX = texture2D(uIceNormB, uvXRot).xyz * 2.0 - 1.0;
          vec3 locNY = vec3(nMapY.x * (ln.y >= 0.0 ? 1.0 : -1.0), 0.0, nMapY.y);
          vec3 locNZ = vec3(nMapZ.x * (ln.z >= 0.0 ? 1.0 : -1.0), -nMapZ.y, 0.0);
          vec3 locNX = vec3(0.0, -nMapX.x, nMapX.y * (ln.x >= 0.0 ? -1.0 : 1.0));
          float bumpAmp = (uWorldId > 5.5 && uWorldId < 6.5) ? 0.20 : 0.44;
          vec3 nLoc = normalize(ln + (locNY * tw.y + locNZ * tw.z + locNX * tw.x) * (bumpAmp * uIceTexReady));
          vec3 N = normalize(vBasisX * nLoc.x + vBasisY * nLoc.y + vBasisZ * nLoc.z);

          // Optical parallax interior sample (powers Atlantis caustics, Crystal geode depth, Cosmos 3D starfield!)
          vec3 refrW = refract(-V, N, 0.74);
          vec3 refrL = vec3(dot(refrW, vBasisX), dot(refrW, vBasisY), dot(refrW, vBasisZ));
          vec2 uvYDeep = clamp(uvY + refrL.xz * 0.14, 0.01, 0.99);
          vec2 uvZDeep = clamp(uvZ + vec2(refrL.x, -refrL.y) * 0.14, 0.01, 0.99);
          vec2 uvXDeep = clamp(uvXRot + vec2(refrL.y, -refrL.z) * 0.14, 0.01, 0.99);
          vec3 matDeep = texture2D(uIceTexB, vec2(1.0 - uvYDeep.y, uvYDeep.x)).rgb * tw.y
                       + texture2D(uIceTexA, uvZDeep).rgb * tw.z
                       + texture2D(uIceTexA, uvXDeep).rgb * tw.x;

          float d1 = clamp((dot(N, L1) + 0.20) / 1.20, 0.0, 1.0);
          float d2 = max(dot(N, L2), 0.0) * 0.22;
          float topFace = max(N.y, 0.0);
          vec3 H1 = normalize(L1 + V);
          vec3 Htop = normalize(Ltop + V);
          float ndh1 = max(dot(N, H1), 0.0001);
          float ndht = max(dot(N, Htop), 0.0001);
          float ndv = max(dot(N, V), 0.0001);
          float fresnel = 0.04 + 0.96 * pow(1.0 - ndv, 3.3);
          float bevelZone = 1.0 - flatMask;
          float dDia = abs(fuv.x) + abs(fuv.y);
          float rLen = length(fuv);

          vec3 deepTone = pow(max(uColor, vec3(0.02)), vec3(1.68)) * 0.42;
          vec3 brightTone = uColor * 1.12;
          float litT = clamp(d1 * 0.80 + d2 + topFace * 0.18 + 0.08, 0.0, 1.0);

          if (uWorldId > 2.5 && uWorldId < 3.5) {
            // WORLD 3 VOLCANO: CRACKED OBSIDIAN BASALT + BLAZING COLORED MOLTEN MAGMA VEINS!
            float pulseV = 0.86 + 0.14 * sin(uTime * 3.6 + vLocalPos.x * 4.0);
            vec3 basaltStone = mix(vec3(0.09, 0.08, 0.095), vec3(0.26, 0.23, 0.25), clamp(litT * 0.72 + hSurf * 0.38, 0.0, 1.0));
            // Subtle colored heat tint on the volcanic rock slabs so color reads instantly from afar!
            vec3 heatedSlab = mix(basaltStone, deepTone * 1.45, 0.46);
            vec3 magmaCore = mix(uColor * 1.25, uColor * 1.55 + vec3(0.32, 0.22, 0.08), smoothstep(0.45, 0.92, gAcc));
            float veinMask = smoothstep(0.22, 0.72, gAcc);
            // Center glowing gem-magma heart + cracked volcanic veins!
            float heartMask = (1.0 - smoothstep(0.14, 0.29, rLen)) * flatMask;
            col = mix(heatedSlab, magmaCore * pulseV, clamp(veinMask * 0.92 + heartMask * 0.78, 0.0, 1.0));
            col += vec3(1.0, 0.86, 0.65) * pow(ndh1, 52.0) * (0.48 * bSpec);
            col += uColor * fresnel * 0.46;

          } else if (uWorldId > 3.5 && uWorldId < 4.5) {
            // WORLD 4 ATLANTIS: TRANSLUCENT SEA-GLASS + PARALLAX CAUSTICS + PEARLESCENT SHELL LUSTER!
            float caustic = clamp(matDeep.g * 0.62 + gAcc * 0.48, 0.0, 1.0);
            vec3 seaVol = mix(deepTone * 0.95, brightTone * vec3(0.90, 1.08, 1.12), clamp(litT * 0.74 + hSurf * 0.34, 0.0, 1.0));
            vec3 causticLight = mix(uColor * 1.40 + vec3(0.12, 0.22, 0.26), vec3(0.95, 1.00, 0.99), 0.50);
            seaVol = mix(seaVol, causticLight, smoothstep(0.38, 0.88, caustic) * 0.58);
            // Mother-of-pearl iridescent sheen along scalloped edges
            vec3 pearlIridescence = mix(vec3(0.66, 0.98, 0.95), vec3(1.00, 0.80, 0.94), clamp(N.x * 0.5 + 0.5, 0.0, 1.0));
            seaVol = mix(seaVol, pearlIridescence, fresnel * 0.48 + bevelZone * 0.20);
            col = seaVol + vec3(1.0, 0.99, 0.98) * (pow(ndh1, 170.0) * 1.25 + pow(ndht, 72.0) * 0.46);

          } else if (uWorldId > 4.5 && uWorldId < 5.5) {
            // WORLD 5 SKY CITADEL: VEINED SUNLIT ROYAL MARBLE + BACKLIT CATHEDRAL STAINED GLASS!
            float glassMask = (1.0 - smoothstep(0.21, 0.29, rLen)) * flatMask;
            float goldRing = (1.0 - smoothstep(0.010, 0.024, abs(rLen - 0.255))) * flatMask;
            // Cream-tinted sunlit marble tinted softly with tile color on outer casing
            vec3 marbleLight = mix(vec3(0.96, 0.93, 0.88), uColor * 1.08, 0.56);
            vec3 marbleVeinCol = mix(deepTone * 1.2, vec3(0.76, 0.62, 0.34), 0.45);
            vec3 marbleCol = mix(marbleLight * (0.48 + 0.56 * litT), marbleVeinCol, gAcc * 0.42);
            // Radiant backlit stained-glass medallion in the center
            vec3 stainedCol = mix(deepTone * 1.1, uColor * 1.38 + vec3(0.14, 0.12, 0.06), clamp(litT * 0.68 + matDeep.r * 0.42, 0.0, 1.0));
            vec3 skyGold = mix(vec3(0.54, 0.34, 0.06), vec3(1.00, 0.90, 0.42), litT) + vec3(1.0, 0.98, 0.85) * pow(ndh1, 46.0) * 0.78;
            col = mix(marbleCol, stainedCol, glassMask);
            col = mix(col, skyGold, clamp(goldRing + bevelZone * 0.24 * gAcc, 0.0, 1.0));
            col += vec3(1.0, 0.97, 0.90) * (pow(ndh1, 110.0) * (0.45 + 0.65 * glassMask) + pow(ndht, 48.0) * 0.26);
            col += vec3(1.0, 0.90, 0.78) * fresnel * 0.28;

          } else if (uWorldId > 5.5 && uWorldId < 6.5) {
            // WORLD 6 MOONLIGHT CANDY-BRICK: GLOSSY GLAZED 4-STUD ENAMEL + SUGAR SPARKLE!
            float maxAbsPos = max(abs(vLocalPos.x), max(abs(vLocalPos.y), abs(vLocalPos.z)));
            float studRaised = smoothstep(0.464, 0.486, maxAbsPos);
            vec3 candy = mix(deepTone, brightTone * 1.04, clamp(litT * 0.86 + hSurf * 0.14, 0.0, 1.0));
            candy += (uColor * 0.22 + vec3(0.14)) * studRaised * 0.42;
            // Crystalline sugar-glaze micro sparkles + vibrant moonlight pink/cyan rim!
            candy += vec3(1.0, 0.96, 1.0) * smoothstep(0.58, 0.92, gAcc) * (0.35 + 0.65 * pow(ndh1, 24.0)) * 0.55;
            vec3 moonRim = mix(vec3(0.42, 0.90, 1.0), vec3(1.0, 0.50, 0.88), clamp(N.x * 0.5 + 0.5, 0.0, 1.0));
            col = candy + moonRim * fresnel * 0.42 + vec3(1.0, 0.98, 1.0) * (pow(ndh1, 140.0) * 1.10 + pow(ndht, 64.0) * 0.38);

          } else if (uWorldId > 6.5 && uWorldId < 7.5) {
            // WORLD 7 EMERALD FOREST: MOSSY CARVED ANCIENT TEMPLE STONE + SUNLIT JUNGLE GEM!
            float gemMask = (1.0 - smoothstep(0.20, 0.28, dDia)) * flatMask;
            float goldFrame = (1.0 - smoothstep(0.010, 0.022, abs(dDia - 0.255))) * flatMask;
            vec3 templeStone = mix(deepTone * 1.15, mix(uColor * 0.94, vec3(0.68, 0.60, 0.38), 0.34), clamp(litT * 0.78 + hSurf * 0.28, 0.0, 1.0));
            // Velvet emerald jungle moss clinging softly along the outer bevels!
            vec3 velvetMoss = mix(vec3(0.08, 0.34, 0.12), vec3(0.36, 0.78, 0.22), clamp(litT * 0.85 + 0.15, 0.0, 1.0));
            float mossOnEdge = gAcc * smoothstep(0.24, 0.40, max(abs(fuv.x), abs(fuv.y))) * 0.68;
            vec3 carvedBody = mix(templeStone, velvetMoss, mossOnEdge);
            vec3 jungleGem = mix(deepTone, uColor * 1.32, clamp(litT * 0.75 + matDeep.r * 0.32, 0.0, 1.0))
                           + vec3(1.0, 0.98, 0.84) * pow(ndh1, 130.0) * 1.15;
            vec3 tempGold = mix(vec3(0.46, 0.30, 0.06), vec3(0.98, 0.84, 0.32), litT);
            col = mix(carvedBody, jungleGem, gemMask);
            col = mix(col, tempGold, goldFrame * 0.88);
            col += vec3(0.95, 1.00, 0.80) * (pow(ndh1, 64.0) * (0.34 * bSpec) + fresnel * 0.24);

          } else if (uWorldId > 7.5 && uWorldId < 8.5) {
            // WORLD 8 CLOCKWORK CITADEL: BRUSHED RIVETED BRASS CASING + PRESSURIZED GLASS GAUGE LENS!
            float lensMask = (1.0 - smoothstep(0.215, 0.255, rLen)) * flatMask;
            float brassBezel = (1.0 - smoothstep(0.014, 0.030, abs(rLen - 0.245))) * flatMask;
            // Brushed bronze-brass casing subtly tinted by tile color + vibrant glowing pressurized glass lens!
            vec3 brassMetal = mix(vec3(0.28, 0.16, 0.06), vec3(0.92, 0.68, 0.28), clamp(litT * 0.84 + hSurf * 0.26, 0.0, 1.0));
            vec3 coloredCasing = mix(mix(deepTone, uColor * 0.96, litT), brassMetal, clamp(gAcc * 0.44 + bevelZone * 0.32, 0.0, 0.62));
            vec3 glassLens = mix(deepTone * 0.9, uColor * 1.42 + vec3(0.12, 0.10, 0.05), clamp(litT * 0.65 + (1.0 - rLen * 2.2) * 0.45, 0.0, 1.0));
            glassLens += vec3(1.0, 0.98, 0.92) * (pow(ndh1, 180.0) * 1.45 + pow(ndht, 72.0) * 0.48);
            col = mix(coloredCasing, glassLens, lensMask);
            col = mix(col, brassMetal + vec3(1.0, 0.95, 0.78) * pow(ndh1, 48.0) * 0.76, brassBezel);
            col += vec3(1.0, 0.92, 0.72) * (pow(ndh1, 56.0) * 0.38 + fresnel * 0.22);

          } else if (uWorldId > 8.5 && uWorldId < 9.5) {
            // WORLD 9 CRYSTAL CAVERN: TRUE GLACIER-GRADE PARALLAX-REFRACTED NATURAL GEODE CRYSTAL!
            float cSurf = clamp(hSurf, 0.0, 1.0);
            float cDeep = clamp(matDeep.r, 0.0, 1.0);
            vec3 deepGeo = pow(max(uColor, vec3(0.015)), vec3(1.95)) * 0.34;
            vec3 vividGeo = uColor * 1.18;
            vec3 causticGeo = mix(uColor * 1.48 + vec3(0.14, 0.12, 0.24), vec3(0.98, 0.96, 1.00), 0.52);
            vec3 geoCol = mix(deepGeo, vividGeo, clamp(litT * 0.70 + (cSurf * 0.46 + cDeep * 0.54) * 0.52 - 0.10, 0.0, 1.0));
            geoCol = mix(geoCol, causticGeo, smoothstep(0.40, 0.85, cDeep) * 0.56);
            // Bioluminescent subterranean subsurface glow + razor-sharp crystal cleavage glints!
            float sss = pow(clamp(dot(V, normalize(-L1 + N * 0.55)), 0.0, 1.0), 2.2) * (0.45 + 0.55 * cDeep);
            geoCol += causticGeo * sss * 0.44;
            geoCol = mix(geoCol, mix(uColor * 1.35, vec3(0.98, 0.95, 1.0), 0.82), smoothstep(0.62, 0.92, gAcc) * 0.68);
            vec3 caveRim = mix(vec3(0.90, 0.52, 1.00), vec3(0.38, 0.98, 0.94), clamp(N.y * 0.6 + 0.4, 0.0, 1.0));
            geoCol = mix(geoCol, caveRim, fresnel * 0.48 + bevelZone * 0.30);
            col = geoCol + vec3(1.0, 0.98, 1.0) * (pow(ndh1, 220.0) * 1.65 + pow(ndht, 84.0) * 0.62);

          } else if (uWorldId > 9.5) {
            // WORLD 10 ETERNAL COSMOS: DEEP PARALLAX 2-LAYER STARFIELD NEBULA GLASS + GOLDEN ASTROLABE!
            float nebGlow = clamp(matDeep.r * 0.65 + hSurf * 0.35, 0.0, 1.0);
            float starLayer1 = smoothstep(0.76, 0.96, bSpec);
            float starLayer2 = smoothstep(0.72, 0.95, matDeep.b);
            vec3 cosDeep = pow(max(uColor, vec3(0.015)), vec3(1.85)) * 0.34;
            vec3 cosVivid = uColor * 1.18;
            vec3 cosCol = mix(cosDeep, cosVivid, clamp(litT * 0.68 + nebGlow * 0.48, 0.0, 1.0));
            // Twinkling multi-depth parallax stars floating inside the cosmic crystal!
            float twinkle = 0.72 + 0.28 * sin(uTime * 5.2 + vLocalPos.x * 24.0 + vLocalPos.z * 19.0);
            cosCol += vec3(1.0, 0.97, 0.84) * (starLayer1 * 0.75 + starLayer2 * 0.95) * twinkle;
            // Gleaming 24K golden astrolabe ring engraving
            vec3 astralGold = mix(vec3(0.56, 0.36, 0.06), vec3(1.00, 0.90, 0.40), litT)
                            + vec3(1.0, 0.98, 0.84) * pow(ndh1, 52.0) * 0.82;
            cosCol = mix(cosCol, astralGold, clamp(gAcc * flatMask * 0.88, 0.0, 1.0));
            cosCol = mix(cosCol, mix(vec3(0.62, 0.78, 1.0), vec3(1.0, 0.88, 0.52), fresnel), fresnel * 0.42);
            col = cosCol + vec3(1.0, 0.99, 0.94) * (pow(ndh1, 180.0) * 1.38 + pow(ndht, 76.0) * 0.48);

          } else {
            // WORLD 1 DESERT: CARVED SUNLIT PYRAMID SANDSTONE + RECESSED PHARAOH ENAMEL JEWEL!
            float jewelWin = (1.0 - smoothstep(0.24, 0.32, max(abs(fuv.x), abs(fuv.y)))) * flatMask;
            float goldFrame = (1.0 - smoothstep(0.011, 0.025, abs(sdRoundBox(fuv, vec2(0.282, 0.282), 0.065)))) * flatMask;
            float diaRim = (1.0 - smoothstep(0.008, 0.018, abs(dDia - 0.155))) * flatMask;
            // Warm sunlit carved sandstone bevels tinted softly by tile color for instant readability!
            vec3 sandStone = mix(deepTone * 1.12, mix(uColor * 0.98, vec3(0.95, 0.82, 0.58), 0.22), clamp(litT * 0.80 + hSurf * 0.26, 0.0, 1.0));
            // Glossy enameled Pharaoh jewel centerpiece
            vec3 pharaohGem = mix(deepTone, uColor * 1.24 * vec3(1.0, 0.97, 0.88), clamp(litT * 0.78 + matDeep.r * 0.28, 0.0, 1.0));
            pharaohGem += vec3(1.0, 0.97, 0.86) * (pow(ndh1, 120.0) * 0.92 + pow(ndht, 56.0) * 0.34);
            vec3 pharaohGold = mix(vec3(0.52, 0.30, 0.05), vec3(1.00, 0.88, 0.36), clamp(litT + 0.12, 0.0, 1.0))
                             + vec3(1.0, 0.98, 0.82) * pow(ndh1, 44.0) * 0.76;
            col = mix(sandStone, pharaohGem, jewelWin);
            col = mix(col, pharaohGold, clamp(goldFrame + diaRim * 0.86, 0.0, 1.0));
            col += vec3(1.0, 0.92, 0.72) * (pow(ndh1, 52.0) * (0.30 * bSpec) + fresnel * 0.22);
          }

          // WORLD CRUST SHELL OVERLAY (uShell == 1.0 cracked, uShell == 2.0 thick!)
          if (uShell > 0.5) {
            float thick = step(1.5, uShell);
            float windowRadius = mix(0.20, 0.13, thick);
            float crustMask = smoothstep(windowRadius - 0.025, windowRadius + 0.035, dDia);
            float rocky = sin(vLocalPos.x * 18.0 + vLocalPos.y * 13.0) * cos(vLocalPos.z * 16.0 - vLocalPos.x * 11.0);
            vec3 crustCol = mix(uShellDark, uShellColor, clamp(d1 * 0.78 + 0.24 + rocky * 0.14, 0.0, 1.0));
            crustCol += vec3(1.0, 0.98, 0.95) * pow(ndh1, 24.0) * 0.24;
            float crackLine = 1.0 - smoothstep(0.012, 0.026, abs(fuv.x - fuv.y * 0.85 + sin(fuv.y * 18.0) * 0.03));
            float crackLine2 = 1.0 - smoothstep(0.012, 0.026, abs(fuv.x * 0.7 + fuv.y + cos(fuv.x * 16.0) * 0.03));
            float cracks = clamp((crackLine + crackLine2 * (1.0 - thick)) * flatMask, 0.0, 1.0);
            crustCol = mix(crustCol, uShellDark * 0.65, cracks * 0.75);
            float shellOpacity = mix(0.76, 0.93, thick) * clamp(crustMask + bevelZone * 0.85, 0.0, 1.0);
            col = mix(col, crustCol, shellOpacity);
          }
        }

        // ---- SHARED 500-LEVEL GEM MECHANIC OVERLAYS + CLEARCOAT, GLINT SWEEP & BOOSTER LIGHT ----
        if (uTileType < 0.5) {
          vec3 Nc = normalize(vBasisX * ln.x + vBasisY * ln.y + vBasisZ * ln.z);
          float ndvC = clamp(dot(Nc, V), 0.0, 0.9999);
          // 0a) All-10-World Crisp Wet-Clearcoat Fresnel Rim Highlight (clamped for strict D3D11/ANGLE safety)
          float coatRim = pow(1.0 - ndvC, 3.8) * (0.48 + 0.52 * max(Nc.y, 0.0));
          col += mix(vec3(1.0, 0.985, 0.95), uTrimColor * 1.15, 0.24) * coatRim * 0.24;

          // 0b) Subtle Periodic Diagonal Specular Glint Sweep Across the Board (~5.2s cycle)
          float sweepCy = fract(uTime * 0.19);
          float sweepPos = sweepCy * 4.6 - 1.65;
          float sweepD = (vWorldPos.x * 0.72 + vWorldPos.z * 0.68) * 0.26 - sweepPos;
          float glintSweep = exp(-sweepD * sweepD * 18.0) * smoothstep(-0.15, 0.62, Nc.y);
          col += mix(vec3(1.0, 0.99, 0.92), uTrimColor * 1.25, 0.22) * glintSweep * 0.20;

          // 0c) Dynamic Real-Time Booster Point-Light Illumination on Neighboring Cubes!
          if (uBoostLightPos.w > 0.01) {
            vec3 toBL = uBoostLightPos.xyz - vWorldPos;
            float blD2 = dot(toBL, toBL);
            if (blD2 > 0.004 && blD2 < 14.0) {
              vec3 blDir = toBL / sqrt(blD2);
              float blAtt = uBoostLightPos.w / (1.0 + blD2 * 1.25);
              float blDiff = clamp(dot(Nc, blDir) * 0.72 + 0.28, 0.0, 1.0);
              vec3 blH = normalize(blDir + V);
              float blSpec = pow(max(dot(Nc, blH), 0.0001), 36.0);
              col += uBoostLightCol * blAtt * (blDiff * 0.34 + blSpec * 0.52);
            }
          }

          // 1) CHAMELEON SHIFTING PRISM HALO (uFxFlags.y > 0.5)
          if (uFxFlags.y > 0.5) {
            float chPhase = uTime * 0.85 + (fuv.x - fuv.y) * 1.4;
            vec3 chPrism = rainbowHue(chPhase);
            float chRing = (1.0 - smoothstep(0.012, 0.032, abs(length(fuv) - 0.22))) * flatMask;
            float chEdge = (1.0 - flatMask) * 0.52;
            col = mix(col, chPrism * 1.15, clamp(chRing * 0.82 + chEdge * 0.45, 0.0, 0.85));
          }

          // 2) COUNTDOWN CLOCK PULSING DANGER RIM (uFxFlags.z > 0.05)
          if (uFxFlags.z > 0.05) {
            float cdSpeed = mix(4.2, 11.0, uFxFlags.z);
            float cdPulse = 0.5 + 0.5 * sin(uTime * cdSpeed);
            float dCd = sdRoundBox(fuv, vec2(0.315, 0.315), 0.06);
            float cdFrame = (1.0 - smoothstep(0.012, 0.034, abs(dCd))) * flatMask;
            float cdRim = (1.0 - flatMask) * 0.72;
            vec3 cdCol = mix(vec3(0.24, 0.06, 0.08), vec3(1.0, 0.16, 0.20), clamp(0.35 + 0.65 * cdPulse * uFxFlags.z, 0.0, 1.0));
            col = mix(col, cdCol, clamp(cdFrame * 0.90 + cdRim * (0.45 + 0.35 * uFxFlags.z), 0.0, 0.88));
          }

          // 3) FORGED IRON X-CHAINS + GOLDEN PADLOCK BOSS (uFxFlags.x > 0.5)
          if (uFxFlags.x > 0.5) {
            float dDiag1 = abs(fuv.x - fuv.y) * 0.7071;
            float dDiag2 = abs(fuv.x + fuv.y) * 0.7071;
            float chainStrap = 1.0 - smoothstep(0.036, 0.054, min(dDiag1, dDiag2));
            float linkWave = 0.5 + 0.5 * sin((fuv.x + fuv.y) * 44.0) * cos((fuv.x - fuv.y) * 44.0);
            float lockBoss = (1.0 - smoothstep(0.088, 0.112, length(fuv))) * flatMask;
            float lockHole = (1.0 - smoothstep(0.025, 0.036, length(fuv))) * flatMask;
            vec3 ironCol = mix(vec3(0.16, 0.20, 0.26), vec3(0.76, 0.82, 0.88), clamp(0.35 + 0.55 * linkWave, 0.0, 1.0));
            vec3 lockGold = mix(vec3(0.55, 0.32, 0.06), vec3(1.0, 0.88, 0.36), clamp(0.65 + 0.35 * max(ln.y, 0.0), 0.0, 1.0));
            col = mix(col, ironCol, chainStrap * 0.92);
            col = mix(col, lockGold, lockBoss * 0.96);
            col = mix(col, vec3(0.12, 0.06, 0.03), lockHole * 0.92);
          }
        }
      }

      col = mix(col, vec3(1.0, 0.985, 0.92), uFlash);

      vec3 hi = 0.82 + (col - 0.82) / (1.0 + max(col - 0.82, 0.0) * 3.6);
      col = mix(col, hi, step(0.82, col));

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `;

  const quadVS = `
    attribute vec2 aQuad;
    uniform mat4 uProjView;
    uniform mat4 uModel;
    varying vec2 vUV;
    void main() {
      vUV = aQuad;
      gl_Position = uProjView * uModel * vec4(aQuad.x * 0.5, 0.0, aQuad.y * 0.5, 1.0);
    }
  `;

  // uMode: 0.0 = soft shadow, 1.0 = recessed grid slot, 2.0 = shockwave ring, 3.0 = glowing laser beam bar,
  //        4.0 = carved void-chasm hole, 5.0 = illuminated brushed-gold x2 floor tile, 6.0 = colored floor bounce-light!
  const quadFS = `
    #ifdef GL_FRAGMENT_PRECISION_HIGH
    precision highp float;
    #else
    precision mediump float;
    #endif
    varying vec2 vUV;
    uniform float uMode;
    uniform vec3 uColor;
    uniform vec3 uBorderColor;
    uniform float uAlpha;
    uniform float uBlur;

    float sdRoundBox(vec2 p, vec2 b, float r) {
      vec2 q = abs(p) - b + vec2(r);
      return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
    }

    void main() {
      if (uMode < 0.5) {
        float d = sdRoundBox(vUV, vec2(0.56, 0.56), 0.22);
        float a = (1.0 - smoothstep(-0.18, 0.34 + uBlur, d)) * uAlpha;
        gl_FragColor = vec4(uColor * a, a);
      } else if (uMode < 1.5) {
        float d = sdRoundBox(vUV, vec2(0.94, 0.94), 0.26);
        float mask = 1.0 - smoothstep(-0.018, 0.018, d);
        if (mask < 0.01) discard;
        float borderBand = smoothstep(-0.075, -0.02, d);
        float topInsetShadow = smoothstep(-0.48, -0.94, vUV.y) * 0.22;
        float innerDepth = smoothstep(-0.24, -0.01, d) * 0.10;
        vec3 col = mix(uColor * (1.0 - topInsetShadow - innerDepth), uBorderColor, borderBand * 0.85);
        float a = mask * uAlpha;
        gl_FragColor = vec4(col * a, a);
      } else if (uMode < 2.5) {
        float d = abs(sdRoundBox(vUV, vec2(0.76, 0.76), 0.26));
        float ring = (1.0 - smoothstep(0.0, 0.12, d)) * uAlpha;
        float goldCore = 1.0 - smoothstep(0.0, 0.045, d);
        vec3 ringCol = mix(uColor, vec3(1.0, 0.90, 0.52), goldCore * 0.58);
        gl_FragColor = vec4(ringCol * ring, ring);
      } else if (uMode < 3.5) {
        // Blazing energy beam bar (horizontal or vertical depending on model scale)
        float core = 1.0 - smoothstep(0.0, 0.45, abs(vUV.y));
        float glow = 1.0 - smoothstep(0.0, 0.98, abs(vUV.y));
        float endFade = 1.0 - smoothstep(0.82, 1.0, abs(vUV.x));
        vec3 col = mix(uColor, vec3(1.0, 0.99, 0.92), core * 0.82);
        float a = glow * endFade * uAlpha;
        gl_FragColor = vec4(col * a, a);
      } else if (uMode < 4.5) {
        // Carved sunken void chasm hole (impassable temple pit cutout)
        float d = sdRoundBox(vUV, vec2(0.95, 0.95), 0.24);
        float mask = 1.0 - smoothstep(-0.016, 0.016, d);
        if (mask < 0.01) discard;
        float innerPit = 1.0 - smoothstep(-0.18, -0.10, d);
        float rimLit = smoothstep(-0.11, -0.02, d) * smoothstep(-0.4, 0.75, vUV.y + vUV.x * 0.45);
        float diag = smoothstep(0.55, 0.92, sin((vUV.x - vUV.y) * 20.0) * 0.5 + 0.5) * 0.055;
        vec3 abyss = vec3(0.024, 0.020, 0.032) + vec3(diag);
        vec3 wallCol = mix(uColor * 0.48, uBorderColor * 0.62, rimLit);
        vec3 col = mix(wallCol, abyss, innerPit);
        float a = mask * 0.99;
        gl_FragColor = vec4(col * a, a);
      } else if (uMode < 5.5) {
        // Illuminated brushed-gold x2 multiplier floor tile with animated specular glint!
        float d = sdRoundBox(vUV, vec2(0.94, 0.94), 0.26);
        float mask = 1.0 - smoothstep(-0.018, 0.018, d);
        if (mask < 0.01) discard;
        float outerRim = smoothstep(-0.12, -0.02, d);
        float innerTrim = 1.0 - smoothstep(0.0, 0.042, abs(sdRoundBox(vUV, vec2(0.72, 0.72), 0.16)));
        float sweepPos = fract(uBlur * 0.32) * 3.4 - 1.7;
        float glint = exp(-pow((vUV.x + vUV.y * 0.7 - sweepPos) * 4.2, 2.0));
        float pulse = 0.86 + 0.14 * sin(uBlur * 3.6);
        vec3 baseGold = mix(vec3(0.56, 0.35, 0.07), vec3(0.95, 0.74, 0.22), 0.55 - vUV.y * 0.26);
        vec3 rimGold = vec3(1.0, 0.90, 0.48) * pulse;
        vec3 col = mix(baseGold, rimGold, outerRim * 0.88);
        col = mix(col, vec3(1.0, 0.96, 0.72), innerTrim * 0.72);
        col += vec3(1.0, 0.97, 0.82) * glint * 0.34;
        float a = mask * 0.99;
        gl_FragColor = vec4(col * a, a);
      } else {
        // Pure additive colored gem / booster ground bounce-light pool (premultiplied a=0!)
        float r2 = dot(vUV, vUV);
        float pool = exp(-r2 * 3.0) * (1.0 - smoothstep(0.55, 1.0, r2));
        float a = pool * uAlpha;
        gl_FragColor = vec4(uColor * a, 0.0);
      }
    }
  `;

  let gl = null, ctx2d = null, renderMode = 'none';
  let cubeProg = null, quadProg = null;
  let cubeMeshGL = null, glacierBoosterMeshGL = null, beamHMeshGL = null, beamVMeshGL = null, jokerMeshGL = null, seekerMeshGL = null, vineMeshGL = null, chestMeshGL = null, chestCrackedMeshGL = null, pillarMeshGL = null, relicMeshGL = null, shell2MeshGL = null, shell1MeshGL = null, chainMeshGL = null, boardMeshGL = null, boardCornerCapMeshGL = null, quadVBO = null;
  let worldCubeMeshesGL = {};
  let worldBombMeshesGL = {};
  let worldMatCache = {};
  let uCube = {}, uQuad = {};
  let lastCamState = null;

  function createSolidTextureGL(r, g, b, a) {
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([r, g, b, a]));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return tex;
  }

  let cachedAnisoExt = null;
  let cachedAnisoLevel = 0;
  let boundMatWorldId = -1;
  let boundMatReady = -1;

  function applyAnisotropy(tex) {
    if (cachedAnisoExt === null) {
      cachedAnisoExt = gl.getExtension('EXT_texture_filter_anisotropic')
        || gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic')
        || gl.getExtension('MOZ_EXT_texture_filter_anisotropic')
        || false;
      cachedAnisoLevel = cachedAnisoExt ? Math.min(8, gl.getParameter(cachedAnisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT) || 4) : 0;
    }
    if (cachedAnisoExt && cachedAnisoLevel > 1) {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameterf(gl.TEXTURE_2D, cachedAnisoExt.TEXTURE_MAX_ANISOTROPY_EXT, cachedAnisoLevel);
    }
  }

  function uploadNormalMapFromImageGL(normTex, img) {
    try {
      const N = 256;
      const c = document.createElement('canvas');
      c.width = N; c.height = N;
      const ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0, N, N);
      const data = ctx.getImageData(0, 0, N, N).data;
      const hRaw = new Float32Array(N * N);
      for (let i = 0; i < N * N; i++) {
        hRaw[i] = (data[i * 4] * 0.299 + data[i * 4 + 1] * 0.587 + data[i * 4 + 2] * 0.114) / 255;
      }
      // Smooth once with 3x3 binomial kernel to remove JPEG micro-noise while preserving sharp crystal ridges
      const h = new Float32Array(N * N);
      for (let y = 0; y < N; y++) {
        const ym = Math.max(0, y - 1) * N, y0 = y * N, yp = Math.min(N - 1, y + 1) * N;
        for (let x = 0; x < N; x++) {
          const xm = Math.max(0, x - 1), xp = Math.min(N - 1, x + 1);
          h[y0 + x] = (
            hRaw[ym + xm] + 2 * hRaw[ym + x] + hRaw[ym + xp] +
            2 * hRaw[y0 + xm] + 4 * hRaw[y0 + x] + 2 * hRaw[y0 + xp] +
            hRaw[yp + xm] + 2 * hRaw[yp + x] + hRaw[yp + xp]
          ) * 0.0625;
        }
      }
      const out = new Uint8Array(N * N * 4);
      const strength = 2.15;
      for (let y = 0; y < N; y++) {
        const ym1 = Math.max(0, y - 1) * N, y0 = y * N, yp1 = Math.min(N - 1, y + 1) * N;
        const ym3 = Math.max(0, y - 3) * N, yp3 = Math.min(N - 1, y + 3) * N;
        for (let x = 0; x < N; x++) {
          const xm1 = Math.max(0, x - 1), xp1 = Math.min(N - 1, x + 1);
          const xm3 = Math.max(0, x - 3), xp3 = Math.min(N - 1, x + 3);
          // Multi-scale Scharr derivative (captures both fine trapped bubbles & broad carved ice facets!)
          const gx1 = (3 * h[ym1 + xp1] + 10 * h[y0 + xp1] + 3 * h[yp1 + xp1])
                    - (3 * h[ym1 + xm1] + 10 * h[y0 + xm1] + 3 * h[yp1 + xm1]);
          const gy1 = (3 * h[yp1 + xm1] + 10 * h[yp1 + x] + 3 * h[yp1 + xp1])
                    - (3 * h[ym1 + xm1] + 10 * h[ym1 + x] + 3 * h[ym1 + xp1]);
          const gx3 = (h[y0 + xp3] - h[y0 + xm3]) * 6.0;
          const gy3 = (h[yp3 + x] - h[ym3 + x]) * 6.0;
          const gx = (gx1 * 0.045 + gx3 * 0.22) * strength;
          const gy = (gy1 * 0.045 + gy3 * 0.22) * strength;
          let nx = -gx, ny = -gy, nz = 1.0;
          const invL = 1.0 / (Math.hypot(nx, ny, nz) || 1);
          nx *= invL; ny *= invL; nz *= invL;
          const idx = (y0 + x) * 4;
          out[idx]     = Math.max(0, Math.min(255, Math.round((nx * 0.5 + 0.5) * 255)));
          out[idx + 1] = Math.max(0, Math.min(255, Math.round((ny * 0.5 + 0.5) * 255)));
          out[idx + 2] = Math.max(0, Math.min(255, Math.round((nz * 0.5 + 0.5) * 255)));
          out[idx + 3] = Math.max(0, Math.min(255, Math.round(h[y0 + x] * 255)));
        }
      }
      gl.bindTexture(gl.TEXTURE_2D, normTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, N, N, 0, gl.RGBA, gl.UNSIGNED_BYTE, out);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      applyAnisotropy(normTex);
    } catch (_) {
      // Safe fallback under restricted file:// origins (keeps flat tangent normal)
    }
  }

  function uploadTexture2DFromSourceGL(tex, src) {
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    applyAnisotropy(tex);
  }

  // Universal 10-World 4K PBR Material & Multi-Scale Scharr Normal Map Manager!
  // Automatically loads drop-in 4K AI textures from KRAL_MATERIALS.WORLD_4K_TEXTURE_PATHS
  // (e.g. World 2 Glacier ice_cube_4k_a/b.jpg), or instantaneously bakes bespoke 512x512
  // PBR relief + Scharr normal maps per world on first visit (cached cleanly in GPU!).
  function getWorldMatSet(worldId) {
    const id = worldId || 1;
    if (worldMatCache[id]) return worldMatCache[id];

    const entry = {
      texA:  createSolidTextureGL(150, 128, 128, 255),
      texB:  createSolidTextureGL(150, 128, 128, 255),
      normA: createSolidTextureGL(128, 128, 255, 180),
      normB: createSolidTextureGL(128, 128, 255, 180),
      ready: 0,
      isExternal4K: false
    };
    worldMatCache[id] = entry;

    const mats = window.KRAL_MATERIALS;
    const extPaths = mats && mats.WORLD_4K_TEXTURE_PATHS && mats.WORLD_4K_TEXTURE_PATHS[id];

    if (extPaths && extPaths.length >= 2) {
      entry.isExternal4K = true;
      if (id === 2) {
        // World 2 Glacier: dedicated dual 4K ice textures directly sampled as luminance + normal maps
        let loadedCount = 0;
        const loadPair = (src, cTex, nTex) => {
          const img = new Image();
          img.onload = () => {
            if (!gl || gl.isContextLost()) return;
            uploadTexture2DFromSourceGL(cTex, img);
            uploadNormalMapFromImageGL(nTex, img);
            loadedCount++;
            if (loadedCount >= 2) entry.ready = 1.0;
          };
          img.src = src;
        };
        loadPair(extPaths[0], entry.texA, entry.normA);
        loadPair(extPaths[1], entry.texB, entry.normB);
      } else {
        // Worlds 1, 3–10: immediate procedural pre-fill (zero flash) -> seamless upgrade to 1024x1024 4K AI PBR!
        if (mats && typeof mats.bakeWorldMaterialCanvas === 'function') {
          const cA = mats.bakeWorldMaterialCanvas(id, 0);
          const cB = mats.bakeWorldMaterialCanvas(id, 1);
          uploadTexture2DFromSourceGL(entry.texA, cA);
          uploadTexture2DFromSourceGL(entry.texB, cB);
          uploadNormalMapFromImageGL(entry.normA, cA);
          uploadNormalMapFromImageGL(entry.normB, cB);
          entry.ready = 1.0;
        }
        const img = new Image();
        img.onload = () => {
          if (!gl || gl.isContextLost()) return;
          if (mats && typeof mats.merge4KPhotoIntoPBR === 'function') {
            const mA = mats.merge4KPhotoIntoPBR(id, img, 0);
            const mB = mats.merge4KPhotoIntoPBR(id, img, 1);
            uploadTexture2DFromSourceGL(entry.texA, mA.pbrCanvas);
            uploadTexture2DFromSourceGL(entry.texB, mB.pbrCanvas);
            uploadNormalMapFromImageGL(entry.normA, mA.rawCanvas);
            uploadNormalMapFromImageGL(entry.normB, mB.rawCanvas);
          } else {
            uploadTexture2DFromSourceGL(entry.texA, img);
            uploadTexture2DFromSourceGL(entry.texB, img);
            uploadNormalMapFromImageGL(entry.normA, img);
            uploadNormalMapFromImageGL(entry.normB, img);
          }
          entry.ready = 1.0;
        };
        img.src = extPaths[0];
      }
    } else if (mats && typeof mats.bakeWorldMaterialCanvas === 'function') {
      const cA = mats.bakeWorldMaterialCanvas(id, 0);
      const cB = mats.bakeWorldMaterialCanvas(id, 1);
      uploadTexture2DFromSourceGL(entry.texA, cA);
      uploadTexture2DFromSourceGL(entry.texB, cB);
      uploadNormalMapFromImageGL(entry.normA, cA);
      uploadNormalMapFromImageGL(entry.normB, cB);
      entry.ready = 1.0;
    }
    return entry;
  }

  function load4KIceTextures() {
    worldMatCache = {};
    // Pre-warm World 1 (Lobby/Start) and World 2 (4K AI Glacier Ice) immediately!
    getWorldMatSet(1);
    getWorldMatSet(2);
  }

  function compileShader(type, src) {
    const sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.warn('Shader compile error:', gl.getShaderInfoLog(sh));
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  function linkProgram(vsSrc, fsSrc) {
    const vs = compileShader(gl.VERTEX_SHADER, vsSrc);
    const fs = compileShader(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.warn('Program link error:', gl.getProgramInfoLog(prog));
      gl.deleteProgram(prog);
      return null;
    }
    return prog;
  }

  function uploadMesh(mesh) {
    const posBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
    gl.bufferData(gl.ARRAY_BUFFER, mesh.positions, gl.STATIC_DRAW);

    const normBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, normBuf);
    gl.bufferData(gl.ARRAY_BUFFER, mesh.normals, gl.STATIC_DRAW);

    const idxBuf = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW);

    return { posBuf, normBuf, idxBuf, count: mesh.indices.length };
  }

  function switchToCanvas2DFallback() {
    gl = null;
    const oldCanvas = getCanvas();
    const fresh = document.createElement('canvas');
    fresh.id = 'glCanvas';
    fresh.className = 'stage-canvas';
    oldCanvas.replaceWith(fresh);
    setCanvas(fresh);
    ctx2d = fresh.getContext('2d');
    renderMode = ctx2d ? '2d' : 'none';
  }

  function init() {
    const canvas = getCanvas();
    try {
      const opts = { alpha: true, antialias: true, premultipliedAlpha: true, preserveDrawingBuffer: false, powerPreference: 'high-performance' };
      gl = canvas.getContext('webgl', opts)
        || canvas.getContext('experimental-webgl', opts)
        || canvas.getContext('webgl', { alpha: true, preserveDrawingBuffer: false });
    } catch (_) {
      gl = null;
    }

    if (!gl) {
      switchToCanvas2DFallback();
      return renderMode;
    }

    cubeProg = linkProgram(cubeVS, cubeFS);
    quadProg = linkProgram(quadVS, quadFS);
    if (!cubeProg || !quadProg) {
      switchToCanvas2DFallback();
      return renderMode;
    }

    uCube = {
      aPos: gl.getAttribLocation(cubeProg, 'aPos'),
      aNorm: gl.getAttribLocation(cubeProg, 'aNorm'),
      uProjView: gl.getUniformLocation(cubeProg, 'uProjView'),
      uModel: gl.getUniformLocation(cubeProg, 'uModel'),
      uNormalMat: gl.getUniformLocation(cubeProg, 'uNormalMat'),
      uCamPos: gl.getUniformLocation(cubeProg, 'uCamPos'),
      uColor: gl.getUniformLocation(cubeProg, 'uColor'),
      uTrimColor: gl.getUniformLocation(cubeProg, 'uTrimColor'),
      uShellColor: gl.getUniformLocation(cubeProg, 'uShellColor'),
      uShellDark: gl.getUniformLocation(cubeProg, 'uShellDark'),
      uTileType: gl.getUniformLocation(cubeProg, 'uTileType'),
      uShell: gl.getUniformLocation(cubeProg, 'uShell'),
      uFlash: gl.getUniformLocation(cubeProg, 'uFlash'),
      uTime: gl.getUniformLocation(cubeProg, 'uTime'),
      uWorldId: gl.getUniformLocation(cubeProg, 'uWorldId'),
      uFxFlags: gl.getUniformLocation(cubeProg, 'uFxFlags'),
      uBoostLightPos: gl.getUniformLocation(cubeProg, 'uBoostLightPos'),
      uBoostLightCol: gl.getUniformLocation(cubeProg, 'uBoostLightCol'),
      uIceTexA: gl.getUniformLocation(cubeProg, 'uIceTexA'),
      uIceTexB: gl.getUniformLocation(cubeProg, 'uIceTexB'),
      uIceNormA: gl.getUniformLocation(cubeProg, 'uIceNormA'),
      uIceNormB: gl.getUniformLocation(cubeProg, 'uIceNormB'),
      uIceTexReady: gl.getUniformLocation(cubeProg, 'uIceTexReady')
    };

    uQuad = {
      aQuad: gl.getAttribLocation(quadProg, 'aQuad'),
      uProjView: gl.getUniformLocation(quadProg, 'uProjView'),
      uModel: gl.getUniformLocation(quadProg, 'uModel'),
      uMode: gl.getUniformLocation(quadProg, 'uMode'),
      uColor: gl.getUniformLocation(quadProg, 'uColor'),
      uBorderColor: gl.getUniformLocation(quadProg, 'uBorderColor'),
      uAlpha: gl.getUniformLocation(quadProg, 'uAlpha'),
      uBlur: gl.getUniformLocation(quadProg, 'uBlur')
    };

    // World-Specific 3D Block Geometries!
    // World 1 (Desert): classic smooth royal rounded bevel (100% preserved)
    // World 2 (Glacier): crisp faceted ice-crystal bevel (segs=1) + 14-spike frost bomb!
    // World 3 (Volcano): chiseled forged dragon-armor bevel (segs=2) + studded magma bomb!
    // World 4 (Atlantis): lush pillowy sea-glass pearl bevel + 6-horn sea-mine bomb!
    // World 5 (Sky Citadel): luminous celestial bevel + 14-ray golden starburst bomb!
    cubeMeshGL = uploadMesh(createRoundedBoxMesh(HALF_S, HALF_S, HALF_S, CUBE_BEVEL, 7));
    glacierBoosterMeshGL = uploadMesh(createRoundedBoxMesh(HALF_S, HALF_S, HALF_S, CUBE_BEVEL * 0.85, 1));
    beamHMeshGL = uploadMesh(createFracturedElectricCubeMesh('h'));
    beamVMeshGL = uploadMesh(createFracturedElectricCubeMesh('v'));
    jokerMeshGL = uploadMesh(createRoyalPrismGemMesh());
    seekerMeshGL = uploadMesh(createRoyalSeekerMesh());
    vineMeshGL = uploadMesh(createOrganicVineMesh());
    chestMeshGL = uploadMesh(createRoyalChestMesh(false));
    chestCrackedMeshGL = uploadMesh(createRoyalChestMesh(true));
    pillarMeshGL = uploadMesh(createRoyalPillarMesh());
    relicMeshGL = uploadMesh(createRoyalCrownRelicMesh());
    shell2MeshGL = uploadMesh(createShellCageMesh(2));
    shell1MeshGL = uploadMesh(createShellCageMesh(1));
    chainMeshGL = uploadMesh(createIronChainMesh());
    worldCubeMeshesGL = {
      1: uploadMesh(createSculptedWorldCubeMesh('sandstone')),
      2: uploadMesh(createChippedIceCubeMesh()),
      3: uploadMesh(createSculptedWorldCubeMesh('obsidian')),
      4: uploadMesh(createSculptedWorldCubeMesh('coral')),
      5: uploadMesh(createSculptedWorldCubeMesh('marble')),
      6: uploadMesh(createToyBrickCubeMesh(0.462, 0.092, 3)),
      7: uploadMesh(createSculptedWorldCubeMesh('jungle')),
      8: uploadMesh(createSculptedWorldCubeMesh('clockwork')),
      9: uploadMesh(createSculptedWorldCubeMesh('crystal')),
      10: uploadMesh(createSculptedWorldCubeMesh('cosmos'))
    };
    const spikySphereBombMeshGL = uploadMesh(createSpikySphereBombMesh());
    worldBombMeshesGL = {
      1: spikySphereBombMeshGL,
      2: spikySphereBombMeshGL,
      3: spikySphereBombMeshGL,
      4: spikySphereBombMeshGL,
      5: spikySphereBombMeshGL,
      6: spikySphereBombMeshGL,
      7: spikySphereBombMeshGL,
      8: spikySphereBombMeshGL,
      9: spikySphereBombMeshGL,
      10: spikySphereBombMeshGL
    };
    boardMeshGL = uploadMesh(createRoundedBoxMesh(BOARD_SPAN / 2, BOARD_THICKNESS / 2, BOARD_SPAN / 2, 0.11, 5));
    boardCornerCapMeshGL = uploadMesh(createBoardCornerCapMesh());

    quadVBO = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadVBO);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1,-1,  -1,1,  1,1,   -1,-1,  1,1,  1,-1]),
      gl.STATIC_DRAW
    );

    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);
    gl.cullFace(gl.BACK);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    load4KIceTextures();
    gl.useProgram(cubeProg);
    if (uCube.uIceTexA) gl.uniform1i(uCube.uIceTexA, 0);
    if (uCube.uIceTexB) gl.uniform1i(uCube.uIceTexB, 1);
    if (uCube.uIceNormA) gl.uniform1i(uCube.uIceNormA, 2);
    if (uCube.uIceNormB) gl.uniform1i(uCube.uIceNormB, 3);

    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      switchToCanvas2DFallback();
    });

    renderMode = 'webgl';
    return renderMode;
  }

  let cachedSize = null;
  let sizeDirty = true;

  function invalidateSize() {
    sizeDirty = true;
  }

  function resizeCanvas() {
    if (!sizeDirty && cachedSize) return cachedSize;
    const canvas = getCanvas();
    const cw = stageWrap.clientWidth || 320;
    const ch = stageWrap.clientHeight || 280;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    const w = Math.max(1, Math.round(cw * dpr));
    const h = Math.max(1, Math.round(ch * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      if (gl) gl.viewport(0, 0, w, h);
    }
    cachedSize = { w, h, dpr, cw, ch };
    sizeDirty = false;
    return cachedSize;
  }

  function computeCamera(w, h, tiltX, tiltZ, shakeX, shakeY, camZoom = 1.0, camLift = 0.0) {
    const aspect = w / Math.max(1, h);
    const distScale = (aspect < 1.08 ? 1.08 / Math.max(0.55, aspect) : 1.0) * (camZoom || 1.0);
    const lift = camLift || 0;
    const camPos = [
      BASE_CAM[0] + (shakeX || 0),
      BASE_CAM[1] * distScale + lift + (shakeY || 0),
      BASE_CAM[2] * distScale + lift * 0.42
    ];
    const proj = mat4Perspective((34 * Math.PI) / 180, aspect, 0.5, 45.0);
    const view = mat4LookAt(camPos, [CAM_TARGET[0] + (shakeX || 0) * 0.4, CAM_TARGET[1], CAM_TARGET[2]], [0, 1, 0]);
    const projView = mat4Multiply(proj, view);
    const boardRot = mat4TRS(0, 0, 0, tiltX, 0, tiltZ, 1, 1, 1);
    return { camPos, projView, boardRot };
  }

  function tileTypeCode(kind) {
    switch (kind) {
      case 'bomb':   return 1.0;
      case 'beam_h': return 2.0;
      case 'beam_v': return 3.0;
      case 'joker':  return 4.0;
      case 'pillar': return 5.0;
      case 'chest':  return 6.0;
      case 'vine':   return 7.0;
      case 'relic':  return 8.0;
      case 'seeker': return 9.0;
      default:       return 0.0;
    }
  }

  function bindCubeMeshGL(mesh) {
    if (uQuad.aQuad >= 0 && uQuad.aQuad !== uCube.aPos && uQuad.aQuad !== uCube.aNorm) {
      gl.disableVertexAttribArray(uQuad.aQuad);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.posBuf);
    gl.enableVertexAttribArray(uCube.aPos);
    gl.vertexAttribPointer(uCube.aPos, 3, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.normBuf);
    gl.enableVertexAttribArray(uCube.aNorm);
    gl.vertexAttribPointer(uCube.aNorm, 3, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, mesh.idxBuf);
  }

  function bindQuadGL() {
    if (uCube.aNorm >= 0 && uCube.aNorm !== uQuad.aQuad) gl.disableVertexAttribArray(uCube.aNorm);
    if (uCube.aPos >= 0 && uCube.aPos !== uQuad.aQuad) gl.disableVertexAttribArray(uCube.aPos);
    gl.bindBuffer(gl.ARRAY_BUFFER, quadVBO);
    gl.enableVertexAttribArray(uQuad.aQuad);
    gl.vertexAttribPointer(uQuad.aQuad, 2, gl.FLOAT, false, 0, 0);
  }

  function drawMeshGL(mesh, modelMat, rgb, tileType, shell, flash, fxFlags) {
    gl.uniformMatrix4fv(uCube.uModel, false, modelMat);
    gl.uniformMatrix3fv(uCube.uNormalMat, false, mat3NormalInto(modelMat, _mNorm3));
    gl.uniform3fv(uCube.uColor, rgb);
    gl.uniform1f(uCube.uTileType, tileType);
    gl.uniform1f(uCube.uShell, shell || 0);
    gl.uniform1f(uCube.uFlash, flash || 0);
    if (uCube.uFxFlags) gl.uniform4fv(uCube.uFxFlags, fxFlags || _zeroFx4);
    gl.drawElements(gl.TRIANGLES, mesh.count, gl.UNSIGNED_SHORT, 0);
  }

  // ---- CANVAS 2D 3D FALLBACK HELPERS ----
  function rgbToCss(c, alpha = 1) {
    const r = Math.round(Math.max(0, Math.min(1, c[0])) * 255);
    const g = Math.round(Math.max(0, Math.min(1, c[1])) * 255);
    const b = Math.round(Math.max(0, Math.min(1, c[2])) * 255);
    return alpha < 1 ? `rgba(${r},${g},${b},${alpha.toFixed(3)})` : `rgb(${r},${g},${b})`;
  }

  function convexHull2D(pts) {
    const sorted = pts.slice().sort((a, b) => a.x - b.x || a.y - b.y);
    const cross = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
    const lower = [];
    for (let i = 0; i < sorted.length; i++) {
      while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], sorted[i]) <= 0) lower.pop();
      lower.push(sorted[i]);
    }
    const upper = [];
    for (let i = sorted.length - 1; i >= 0; i--) {
      while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], sorted[i]) <= 0) upper.pop();
      upper.push(sorted[i]);
    }
    lower.pop();
    upper.pop();
    return lower.concat(upper);
  }

  function tracePoly(ctx, pts) {
    if (pts.length < 3) return;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.closePath();
  }

  function shadeStudio2D(rgb, nx, ny, nz, flash = 0) {
    const l1x = -0.571, l1y = 0.749, l1z = 0.335;
    const d1 = Math.max(0, Math.min(1, (nx * l1x + ny * l1y + nz * l1z + 0.18) / 1.18));
    const d2 = Math.max(0, nx * 0.69 + ny * 0.53 - nz * 0.49) * 0.15;
    const sandBounce = Math.max(0, -ny) * 0.12;
    const lit = Math.min(1, d1 * 0.84 + d2 + 0.07);
    const sunTint = [1.0, 0.975, 0.92];
    const sandTint = [1.0, 0.78, 0.42];
    const out = [0, 0, 0];
    for (let k = 0; k < 3; k++) {
      const deep = (rgb[k] * rgb[k] * 0.58 + rgb[k] * 0.42) * 0.43;
      let v = deep + (rgb[k] * 0.98 * sunTint[k] - deep) * lit + (rgb[k] * 0.58 + sandTint[k] * 0.42) * sandBounce;
      v = v + (1 - v) * flash;
      out[k] = Math.max(0, Math.min(1, v));
    }
    return out;
  }

  const CUBE_FACES_2D = [
    { n: [0, 1, 0],  c: [[-1, 1,-1], [ 1, 1,-1], [ 1, 1, 1], [-1, 1, 1]] },
    { n: [0,-1, 0],  c: [[-1,-1, 1], [ 1,-1, 1], [ 1,-1,-1], [-1,-1,-1]] },
    { n: [0, 0, 1],  c: [[-1, 1, 1], [ 1, 1, 1], [ 1,-1, 1], [-1,-1, 1]] },
    { n: [0, 0,-1],  c: [[ 1, 1,-1], [-1, 1,-1], [-1,-1,-1], [ 1,-1,-1]] },
    { n: [1, 0, 0],  c: [[ 1, 1, 1], [ 1, 1,-1], [ 1,-1,-1], [ 1,-1, 1]] },
    { n: [-1, 0, 0], c: [[-1, 1,-1], [-1, 1, 1], [-1,-1, 1], [-1,-1,-1]] }
  ];

  const TAN_HALF_FOV = Math.tan((17 * Math.PI) / 180);

  function projectFaceLocalPt(mvp, f, u, v, w, h) {
    const n = f.n;
    let x, y, z;
    if (n[1] !== 0) { x = u; y = n[1] * HALF_S; z = v; }
    else if (n[0] !== 0) { x = n[0] * HALF_S; y = v; z = u; }
    else { x = u; y = v; z = n[2] * HALF_S; }
    return projectPt(mvp, x, y, z, w, h);
  }

  function drawRoundedCube2D(ctx, mvp, model, camPos, item, world, timeSec, w, h) {
    const kind = item.kind || 'gem';
    const shell = item.shell || 0;
    const flash = item.flash || 0;
    let rgb = item.rgb;

    if (kind === 'bomb') {
      // Canvas 2D Fallback: Glossy Charcoal Spiky Sphere Bomb + Crimson Spikes + Collar + Braided Fuse!
      const pCen = projectPt(mvp, 0, -0.03, 0.02, w, h);
      const pEdge = projectPt(mvp, 0.365, -0.03, 0.02, w, h);
      const bRad = Math.max(8, Math.hypot(pEdge.x - pCen.x, pEdge.y - pCen.y));
      ctx.save();
      // Perimeter crimson conical spikes
      for (let k = 0; k < 10; k++) {
        const a = (k / 10) * Math.PI * 2 + 0.15;
        if (Math.cos(a) > 0.45 && Math.sin(a) < -0.35) continue;
        const tipX = pCen.x + Math.cos(a) * bRad * 1.50;
        const tipY = pCen.y + Math.sin(a) * bRad * 1.50;
        const b1x = pCen.x + Math.cos(a - 0.24) * bRad * 0.86;
        const b1y = pCen.y + Math.sin(a - 0.24) * bRad * 0.86;
        const b2x = pCen.x + Math.cos(a + 0.24) * bRad * 0.86;
        const b2y = pCen.y + Math.sin(a + 0.24) * bRad * 0.86;
        ctx.fillStyle = '#E5192B';
        ctx.beginPath(); ctx.moveTo(b1x, b1y); ctx.lineTo(tipX, tipY); ctx.lineTo(b2x, b2y); ctx.closePath();
        ctx.fill();
      }
      // Glossy dark charcoal sphere body
      const sg = ctx.createRadialGradient(pCen.x - bRad * 0.32, pCen.y - bRad * 0.34, bRad * 0.08, pCen.x, pCen.y, bRad);
      sg.addColorStop(0, '#5A6170');
      sg.addColorStop(0.38, '#282C34');
      sg.addColorStop(1, '#0F1116');
      ctx.fillStyle = sg;
      ctx.beginPath(); ctx.arc(pCen.x, pCen.y, bRad, 0, Math.PI * 2); ctx.fill();
      // Front crimson spikes
      [[-0.36, -0.25], [0.22, -0.10], [-0.10, 0.24], [0.36, 0.32]].forEach(([ox, oy]) => {
        const sx = pCen.x + ox * bRad, sy = pCen.y + oy * bRad;
        ctx.fillStyle = '#F01D2E';
        ctx.beginPath(); ctx.arc(sx, sy, bRad * 0.20, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FF7E86';
        ctx.beginPath(); ctx.arc(sx - bRad * 0.05, sy - bRad * 0.06, bRad * 0.07, 0, Math.PI * 2); ctx.fill();
      });
      // Collar + curved braided fuse
      const pCol = projectPt(mvp, 0.22, 0.28, -0.19, w, h);
      const pTip = projectPt(mvp, 0.555, 0.405, -0.255, w, h);
      ctx.strokeStyle = '#333944';
      ctx.lineWidth = Math.max(4, bRad * 0.32);
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(pCen.x + bRad * 0.45, pCen.y - bRad * 0.50); ctx.lineTo(pCol.x, pCol.y); ctx.stroke();
      ctx.strokeStyle = '#F4F2EC';
      ctx.lineWidth = Math.max(2.6, bRad * 0.16);
      ctx.beginPath(); ctx.moveTo(pCol.x, pCol.y); ctx.quadraticCurveTo((pCol.x + pTip.x) * 0.5, pTip.y - bRad * 0.35, pTip.x, pTip.y); ctx.stroke();
      ctx.strokeStyle = '#1E2128';
      ctx.setLineDash([3, 3]);
      ctx.stroke();
      ctx.restore();
      return;
    }
    else if (kind === 'beam_h' || kind === 'beam_v') rgb = [0.27, 0.30, 0.36];
    else if (kind === 'joker') {
      const t = timeSec * 0.45;
      rgb = [
        0.54 + 0.42 * Math.cos(6.283 * t),
        0.54 + 0.42 * Math.cos(6.283 * (t + 0.33)),
        0.54 + 0.42 * Math.cos(6.283 * (t + 0.67))
      ];
    } else if (kind === 'seeker') {
      // Canvas 2D Fallback: 4 Spinning Golden Wings + Crimson Ruby Core!
      const pCen = projectPt(mvp, 0, 0.06, 0, w, h);
      const pEdge = projectPt(mvp, 0.44, 0.06, 0, w, h);
      const rad = Math.max(10, Math.hypot(pEdge.x - pCen.x, pEdge.y - pCen.y));
      ctx.save();
      ctx.translate(pCen.x, pCen.y);
      ctx.rotate(timeSec * 3.8);
      for (let k = 0; k < 4; k++) {
        ctx.rotate(Math.PI / 2);
        ctx.fillStyle = '#F5B82E';
        ctx.strokeStyle = '#5C2B06';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(rad * 0.48, 0, rad * 0.44, rad * 0.18, 0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.fillStyle = '#E11D38';
      ctx.strokeStyle = '#FFF5B3';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, rad * 0.28, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      return;
    } else if (kind === 'pillar') rgb = world.pillarRgb;
    else if (kind === 'chest') rgb = [0.46, 0.25, 0.11];

    const core = HALF_S - CUBE_BEVEL;
    const pCenter = projectPt(mvp, 0, 0, 0, w, h);
    const worldScale = Math.hypot(model[0], model[1], model[2]) || 1;
    const rPx = Math.max(1.8, (CUBE_BEVEL * worldScale / Math.max(0.5, pCenter.w)) * (h / (2 * TAN_HALF_FOV)));

    const corePts = [];
    for (let sx = -1; sx <= 1; sx += 2) {
      for (let sy = -1; sy <= 1; sy += 2) {
        for (let sz = -1; sz <= 1; sz += 2) {
          corePts.push(projectPt(mvp, sx * core, sy * core, sz * core, w, h));
        }
      }
    }
    const hull = convexHull2D(corePts);
    if (hull.length < 3) return;

    const baseShade = shadeStudio2D(rgb, 0.2, 0.1, 0.6, flash);
    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    tracePoly(ctx, hull);
    ctx.fillStyle = rgbToCss(baseShade);
    ctx.strokeStyle = rgbToCss(baseShade);
    ctx.lineWidth = rPx * 2.02;
    ctx.fill();
    ctx.stroke();

    const nMat = mat3NormalFromMat4(model);
    const wx = model[12], wy = model[13], wz = model[14];
    const vx = camPos[0] - wx, vy = camPos[1] - wy, vz = camPos[2] - wz;
    const isGoldBlock = kind === 'gem' && rgb[0] > 0.78 && rgb[1] > 0.64 && rgb[2] < 0.56;

    const visible = [];
    for (let i = 0; i < CUBE_FACES_2D.length; i++) {
      const f = CUBE_FACES_2D[i];
      const nx = nMat[0] * f.n[0] + nMat[3] * f.n[1] + nMat[6] * f.n[2];
      const ny = nMat[1] * f.n[0] + nMat[4] * f.n[1] + nMat[7] * f.n[2];
      const nz = nMat[2] * f.n[0] + nMat[5] * f.n[1] + nMat[8] * f.n[2];
      const nLen = Math.hypot(nx, ny, nz) || 1;
      const nnx = nx / nLen, nny = ny / nLen, nnz = nz / nLen;
      const viewDot = nnx * vx + nny * vy + nnz * vz;
      if (viewDot > -0.15) visible.push({ f, nx: nnx, ny: nny, nz: nnz, viewDot });
    }
    visible.sort((a, b) => a.viewDot - b.viewDot);

    const faceScale = HALF_S - CUBE_BEVEL * 0.55;
    for (let i = 0; i < visible.length; i++) {
      const vf = visible[i];
      const fPts = vf.f.c.map((pt) => projectPt(mvp, pt[0] * faceScale, pt[1] * faceScale, pt[2] * faceScale, w, h));
      const col = shadeStudio2D(rgb, vf.nx, vf.ny, vf.nz, flash);
      tracePoly(ctx, fPts);
      ctx.fillStyle = rgbToCss(col);
      ctx.strokeStyle = rgbToCss(col);
      ctx.lineWidth = rPx * 0.92;
      ctx.fill();
      ctx.stroke();

      if (rPx >= 4.0 && vf.viewDot > 0.25) {
        const litFace = Math.max(0.35, Math.min(1, 0.52 + vf.ny * 0.45 - vf.nx * 0.22));
        const trimCss = rgbToCss(world.trimRgb, 0.92 * litFace);

        if (kind === 'gem') {
          if (world.id === 2) {
            // World 2 Glacier 2D Fallback: Luminous Translucent 4K Crystal Ice Block!
            tracePoly(ctx, fPts);
            ctx.strokeStyle = `rgba(235,253,255,${(0.92 * litFace).toFixed(3)})`;
            ctx.lineWidth = Math.max(1.8, rPx * 0.24);
            ctx.stroke();
            const gSheen = ctx.createLinearGradient(fPts[0].x, fPts[0].y, fPts[2].x, fPts[2].y);
            gSheen.addColorStop(0, `rgba(255,255,255,${(0.42 * litFace).toFixed(3)})`);
            gSheen.addColorStop(0.5, `rgba(180,242,255,${(0.14 * litFace).toFixed(3)})`);
            gSheen.addColorStop(1, 'rgba(10,35,75,0.22)');
            ctx.fillStyle = gSheen;
            ctx.fill();
          } else if (world.id === 3) {
            // World 3 Volcano: Dragon Armor Octagon + Corner Rivets
            const k = 0.28, d = 0.19;
            const octPts = [
              projectFaceLocalPt(mvp, vf.f, -d, -k, w, h), projectFaceLocalPt(mvp, vf.f, d, -k, w, h),
              projectFaceLocalPt(mvp, vf.f,  k, -d, w, h), projectFaceLocalPt(mvp, vf.f, k,  d, w, h),
              projectFaceLocalPt(mvp, vf.f,  d,  k, w, h), projectFaceLocalPt(mvp, vf.f, -d, k, w, h),
              projectFaceLocalPt(mvp, vf.f, -k,  d, w, h), projectFaceLocalPt(mvp, vf.f, -k,-d, w, h)
            ];
            tracePoly(ctx, octPts);
            ctx.strokeStyle = trimCss;
            ctx.lineWidth = Math.max(1.5, rPx * 0.22);
            ctx.stroke();
            const dr = 0.155;
            const shPts = [
              projectFaceLocalPt(mvp, vf.f, 0, -dr, w, h),
              projectFaceLocalPt(mvp, vf.f, dr * 0.85, -dr * 0.2, w, h),
              projectFaceLocalPt(mvp, vf.f, 0, dr, w, h),
              projectFaceLocalPt(mvp, vf.f, -dr * 0.85, -dr * 0.2, w, h)
            ];
            tracePoly(ctx, shPts);
            ctx.stroke();
          } else if (world.id === 4) {
            // World 4 Atlantis: Double Pearl Medallion Rings
            const pc = projectFaceLocalPt(mvp, vf.f, 0, 0, w, h);
            const pr = projectFaceLocalPt(mvp, vf.f, 0.23, 0, w, h);
            const rad = Math.max(3, Math.hypot(pr.x - pc.x, pr.y - pc.y));
            ctx.strokeStyle = trimCss;
            ctx.lineWidth = Math.max(1.3, rPx * 0.18);
            ctx.beginPath(); ctx.ellipse(pc.x, pc.y, rad, rad * 0.84, 0, 0, Math.PI * 2); ctx.stroke();
            ctx.beginPath(); ctx.ellipse(pc.x, pc.y, rad * 0.58, rad * 0.48, 0, 0, Math.PI * 2); ctx.stroke();
          } else if (world.id === 5) {
            // World 5 Sky Citadel: Celestial 8-Point Star Crest
            const k = 0.27;
            const framePts = [
              projectFaceLocalPt(mvp, vf.f, -k, -k, w, h), projectFaceLocalPt(mvp, vf.f, k, -k, w, h),
              projectFaceLocalPt(mvp, vf.f,  k,  k, w, h), projectFaceLocalPt(mvp, vf.f, -k, k, w, h)
            ];
            tracePoly(ctx, framePts);
            ctx.strokeStyle = trimCss;
            ctx.lineWidth = Math.max(1.2, rPx * 0.18);
            ctx.stroke();
            const dr = 0.165, sq = 0.115;
            tracePoly(ctx, [
              projectFaceLocalPt(mvp, vf.f, 0, -dr, w, h), projectFaceLocalPt(mvp, vf.f, dr, 0, w, h),
              projectFaceLocalPt(mvp, vf.f, 0,  dr, w, h), projectFaceLocalPt(mvp, vf.f, -dr, 0, w, h)
            ]);
            ctx.stroke();
            tracePoly(ctx, [
              projectFaceLocalPt(mvp, vf.f, -sq, -sq, w, h), projectFaceLocalPt(mvp, vf.f, sq, -sq, w, h),
              projectFaceLocalPt(mvp, vf.f,  sq,  sq, w, h), projectFaceLocalPt(mvp, vf.f, -sq, sq, w, h)
            ]);
            ctx.stroke();
          } else if (world.id === 6) {
            // World 6 Moonlight Toy-Brick: 4 Glossy Raised Stud Circles
            const studCoords = [[-0.16, -0.16], [0.16, -0.16], [0.16, 0.16], [-0.16, 0.16]];
            const pRef = projectFaceLocalPt(mvp, vf.f, 0.09, 0, w, h);
            const pOrig = projectFaceLocalPt(mvp, vf.f, 0, 0, w, h);
            const sr = Math.max(2.2, Math.hypot(pRef.x - pOrig.x, pRef.y - pOrig.y));
            studCoords.forEach(([su, sv]) => {
              const ps = projectFaceLocalPt(mvp, vf.f, su, sv, w, h);
              ctx.fillStyle = `rgba(255,255,255,${(0.22 * litFace).toFixed(3)})`;
              ctx.strokeStyle = trimCss;
              ctx.lineWidth = Math.max(1.1, rPx * 0.15);
              ctx.beginPath();
              ctx.ellipse(ps.x, ps.y, sr, sr * 0.82, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();
            });
          } else {
            // World 1 Desert: Classic Royal Gold Frame + Cut Diamond
            const k = 0.266;
            const framePts = [
              projectFaceLocalPt(mvp, vf.f, -k, -k, w, h),
              projectFaceLocalPt(mvp, vf.f,  k, -k, w, h),
              projectFaceLocalPt(mvp, vf.f,  k,  k, w, h),
              projectFaceLocalPt(mvp, vf.f, -k,  k, w, h)
            ];
            tracePoly(ctx, framePts);
            ctx.strokeStyle = isGoldBlock ? `rgba(110,62,10,${(0.55 * litFace).toFixed(3)})` : `rgba(45,22,6,${(0.36 * litFace).toFixed(3)})`;
            ctx.lineWidth = Math.max(2.0, rPx * 0.34);
            ctx.stroke();
            ctx.strokeStyle = isGoldBlock ? `rgba(255,244,188,${(0.92 * litFace).toFixed(3)})` : trimCss;
            ctx.lineWidth = Math.max(1.2, rPx * 0.18);
            ctx.stroke();

            const dr = 0.148;
            let dTop = projectFaceLocalPt(mvp, vf.f, 0, -dr, w, h);
            let dRight = projectFaceLocalPt(mvp, vf.f, dr, 0, w, h);
            let dBot = projectFaceLocalPt(mvp, vf.f, 0, dr, w, h);
            let dLeft = projectFaceLocalPt(mvp, vf.f, -dr, 0, w, h);
            const dMid = projectFaceLocalPt(mvp, vf.f, 0, 0, w, h);
            if (dTop.y > dBot.y) { const t = dTop; dTop = dBot; dBot = t; }
            if (dLeft.x > dRight.x) { const t = dLeft; dLeft = dRight; dRight = t; }
            tracePoly(ctx, [dLeft, dTop, dRight, dMid]);
            ctx.fillStyle = `rgba(255,250,224,${(0.24 * litFace).toFixed(3)})`;
            ctx.fill();
            tracePoly(ctx, [dTop, dRight, dBot, dLeft]);
            ctx.strokeStyle = isGoldBlock ? `rgba(255,244,188,${(0.9 * litFace).toFixed(3)})` : trimCss;
            ctx.lineWidth = Math.max(1.0, rPx * 0.13);
            ctx.stroke();
          }

          if (shell > 0) {
            tracePoly(ctx, fPts);
            ctx.strokeStyle = rgbToCss(world.shellRgb, shell > 1 ? 0.94 : 0.78);
            ctx.lineWidth = Math.max(3, rPx * (shell > 1 ? 1.1 : 0.72));
            ctx.stroke();
          }
        } else if (kind === 'bomb') {
          const pc = projectFaceLocalPt(mvp, vf.f, 0, 0, w, h);
          const pr = projectFaceLocalPt(mvp, vf.f, 0.21, 0, w, h);
          const rad = Math.max(3, Math.hypot(pr.x - pc.x, pr.y - pc.y));
          if (world.id >= 2) {
            // Projected 3D spike tip jutting out of each visible face in 2D fallback!
            const spTip = projectPt(mvp, vf.f.n[0] * 0.59, vf.f.n[1] * 0.59, vf.f.n[2] * 0.59, w, h);
            const b1 = projectFaceLocalPt(mvp, vf.f, -0.14, -0.14, w, h);
            const b2 = projectFaceLocalPt(mvp, vf.f,  0.14, -0.14, w, h);
            const b3 = projectFaceLocalPt(mvp, vf.f,  0.14,  0.14, w, h);
            const b4 = projectFaceLocalPt(mvp, vf.f, -0.14,  0.14, w, h);
            const spikeFill = world.id === 2 ? '#E0F7FF' : world.id === 3 ? '#FB923C' : world.id === 4 ? '#5EEAD4' : world.id === 6 ? '#67E8F9' : '#FEF08A';
            const spikeStroke = world.id === 2 ? '#0369A1' : world.id === 3 ? '#431407' : world.id === 4 ? '#78350F' : world.id === 6 ? '#BE185D' : '#581C87';
            [[b1, b2], [b2, b3], [b3, b4], [b4, b1]].forEach(([pA, pB]) => {
              tracePoly(ctx, [pA, pB, spTip]);
              ctx.fillStyle = spikeFill;
              ctx.strokeStyle = spikeStroke;
              ctx.lineWidth = 1.2;
              ctx.fill();
              ctx.stroke();
            });
          } else {
            const grad = ctx.createRadialGradient(pc.x, pc.y, rad * 0.1, pc.x, pc.y, rad);
            grad.addColorStop(0, '#FFF7B8');
            grad.addColorStop(0.55, '#F59E0B');
            grad.addColorStop(1, 'rgba(234,88,12,0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(pc.x, pc.y, rad * 1.15, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (kind === 'beam_h' || kind === 'beam_v') {
          const isH = kind === 'beam_h';
          const p0 = isH ? projectFaceLocalPt(mvp, vf.f, -0.44, -0.04, w, h) : projectFaceLocalPt(mvp, vf.f, -0.04, -0.44, w, h);
          const p1 = isH ? projectFaceLocalPt(mvp, vf.f, -0.14,  0.06, w, h) : projectFaceLocalPt(mvp, vf.f,  0.06, -0.14, w, h);
          const p2 = isH ? projectFaceLocalPt(mvp, vf.f,  0.16, -0.05, w, h) : projectFaceLocalPt(mvp, vf.f, -0.05,  0.16, w, h);
          const p3 = isH ? projectFaceLocalPt(mvp, vf.f,  0.44,  0.04, w, h) : projectFaceLocalPt(mvp, vf.f,  0.04,  0.44, w, h);
          const bA = projectFaceLocalPt(mvp, vf.f, -0.26, -0.40, w, h);
          const bB = projectFaceLocalPt(mvp, vf.f,  0.28,  0.40, w, h);
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.strokeStyle = 'rgba(20, 240, 224, 0.72)';
          ctx.lineWidth = Math.max(4.5, rPx * 0.78);
          ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.lineTo(p3.x, p3.y); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(bA.x, bA.y); ctx.moveTo(p2.x, p2.y); ctx.lineTo(bB.x, bB.y); ctx.stroke();
          ctx.strokeStyle = '#DCFFFD';
          ctx.lineWidth = Math.max(1.8, rPx * 0.28);
          ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.lineTo(p3.x, p3.y); ctx.stroke();
        } else if (kind === 'joker') {
          const dr = 0.19;
          const pts = [
            projectFaceLocalPt(mvp, vf.f, 0, -dr, w, h),
            projectFaceLocalPt(mvp, vf.f, dr, 0, w, h),
            projectFaceLocalPt(mvp, vf.f, 0, dr, w, h),
            projectFaceLocalPt(mvp, vf.f, -dr, 0, w, h)
          ];
          tracePoly(ctx, pts);
          ctx.fillStyle = 'rgba(255,252,235,0.92)';
          ctx.fill();
        } else if (kind === 'chest') {
          const k = 0.27;
          const fBox = [
            projectFaceLocalPt(mvp, vf.f, -k, -k, w, h),
            projectFaceLocalPt(mvp, vf.f,  k, -k, w, h),
            projectFaceLocalPt(mvp, vf.f,  k,  k, w, h),
            projectFaceLocalPt(mvp, vf.f, -k,  k, w, h)
          ];
          tracePoly(ctx, fBox);
          ctx.strokeStyle = 'rgba(250,204,21,0.92)';
          ctx.lineWidth = Math.max(2, rPx * 0.28);
          ctx.stroke();
          const pc = projectFaceLocalPt(mvp, vf.f, 0, 0, w, h);
          ctx.fillStyle = shell < 1.5 ? '#FEF08A' : '#EF4444';
          ctx.beginPath();
          ctx.arc(pc.x, pc.y, Math.max(3, rPx * 0.45), 0, Math.PI * 2);
          ctx.fill();
        } else if (kind === 'pillar') {
          const k = 0.24;
          const fBox = [
            projectFaceLocalPt(mvp, vf.f, -k, -k, w, h),
            projectFaceLocalPt(mvp, vf.f,  k, -k, w, h),
            projectFaceLocalPt(mvp, vf.f,  k,  k, w, h),
            projectFaceLocalPt(mvp, vf.f, -k,  k, w, h)
          ];
          tracePoly(ctx, fBox);
          ctx.strokeStyle = trimCss;
          ctx.lineWidth = Math.max(1.4, rPx * 0.20);
          ctx.stroke();
        }
      }

      if (vf.ny > 0.35 && kind !== 'pillar') {
        const g = ctx.createLinearGradient(fPts[0].x, fPts[0].y, fPts[2].x, fPts[2].y);
        g.addColorStop(0, `rgba(255,248,224,${(0.30 * vf.ny).toFixed(3)})`);
        g.addColorStop(0.45, `rgba(255,246,220,${(0.08 * vf.ny).toFixed(3)})`);
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g;
        ctx.fill();
      }
    }
    ctx.restore();
  }

  // ---- MAIN RENDER ENTRY POINT ----
  function render(scene) {
    const { w, h, dpr } = resizeCanvas();
    const { world, tiltX, tiltZ, shakeX, shakeY, camZoom, camLift, timeSec, cellXZ, drawQueue, shardAnims, ringAnims, beamAnims } = scene;
    const { camPos, projView, boardRot } = computeCamera(w, h, tiltX, tiltZ, shakeX, shakeY, camZoom, camLift);
    mat4MultiplyInto(projView, boardRot, _mBoardMVP);
    lastCamState = { projView, boardRot, boardMVP: _mBoardMVP, w, h, dpr };

    if (renderMode === 'webgl') {
      if (!gl || gl.isContextLost()) {
        switchToCanvas2DFallback();
      } else {
        gl.viewport(0, 0, w, h);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

        // Find strongest active Booster on board for dynamic real-time point-light glow!
        let bestBooster = null;
        let bestPriority = 0;
        for (let i = 0; i < drawQueue.length; i++) {
          const it = drawQueue[i];
          let pri = 0;
          if (it.kind === 'joker') pri = 4;
          else if (it.kind === 'bomb') pri = 3;
          else if (it.kind === 'beam_h' || it.kind === 'beam_v') pri = 2;
          else if (it.kind === 'seeker') pri = 1;
          if (pri > bestPriority) {
            bestPriority = pri;
            bestBooster = it;
          }
        }
        if (bestBooster) {
          const bx = bestBooster.x, by = (bestBooster.y || HALF_S) + 0.16, bz = bestBooster.z;
          // Transform board-local booster light center into world space via boardRot
          _boostLightPos[0] = boardRot[0] * bx + boardRot[4] * by + boardRot[8] * bz + boardRot[12];
          _boostLightPos[1] = boardRot[1] * bx + boardRot[5] * by + boardRot[9] * bz + boardRot[13];
          _boostLightPos[2] = boardRot[2] * bx + boardRot[6] * by + boardRot[10] * bz + boardRot[14];
          const pulseL = 0.88 + 0.18 * Math.sin(timeSec * 5.2);
          _boostLightPos[3] = (bestPriority >= 3 ? 1.18 : 0.96) * pulseL;
          if (bestBooster.kind === 'bomb') {
            _boostLightCol[0] = 1.00; _boostLightCol[1] = 0.44; _boostLightCol[2] = 0.10;
          } else if (bestBooster.kind === 'beam_h' || bestBooster.kind === 'beam_v') {
            _boostLightCol[0] = 0.10; _boostLightCol[1] = 0.96; _boostLightCol[2] = 0.92;
          } else if (bestBooster.kind === 'joker') {
            const jt = timeSec * 0.55;
            _boostLightCol[0] = 0.62 + 0.36 * Math.cos(6.283 * jt);
            _boostLightCol[1] = 0.58 + 0.36 * Math.cos(6.283 * (jt + 0.33));
            _boostLightCol[2] = 0.66 + 0.32 * Math.cos(6.283 * (jt + 0.67));
          } else {
            _boostLightCol[0] = 1.00; _boostLightCol[1] = 0.84; _boostLightCol[2] = 0.28;
          }
        } else {
          _boostLightPos[3] = 0.0;
        }

        // PASS 0: Grounded drop shadow under 3D tray
        gl.enable(gl.BLEND);
        gl.depthMask(false);
        gl.useProgram(quadProg);
        gl.uniformMatrix4fv(uQuad.uProjView, false, projView);
        bindQuadGL();
        gl.uniform1f(uQuad.uMode, 0.0);
        gl.uniform3fv(uQuad.uColor, _shadowCol);
        gl.uniform3fv(uQuad.uBorderColor, world.borderRgb);
        gl.uniform1f(uQuad.uAlpha, 0.44);
        gl.uniform1f(uQuad.uBlur, 0.22);
        mat4MultiplyInto(boardRot, mat4TRSInto(0, -BOARD_THICKNESS - 0.04, 0.16, 0, 0, 0, BOARD_SPAN * 1.38, 1, BOARD_SPAN * 1.38, _mTRS), _mModel);
        gl.uniformMatrix4fv(uQuad.uModel, false, _mModel);
        gl.drawArrays(gl.TRIANGLES, 0, 6);

        // PASS 1: Carved World 3D Temple Board Slab + 4 Sculpted Gilded Corner Caps!
        gl.disable(gl.BLEND);
        gl.depthMask(true);
        gl.useProgram(cubeProg);
        gl.uniformMatrix4fv(uCube.uProjView, false, projView);
        gl.uniform3fv(uCube.uCamPos, camPos);
        gl.uniform3fv(uCube.uTrimColor, world.trimRgb);
        gl.uniform3fv(uCube.uShellColor, world.shellRgb);
        gl.uniform3fv(uCube.uShellDark, world.shellDarkRgb);
        gl.uniform1f(uCube.uTime, timeSec);
        if (uCube.uBoostLightPos) gl.uniform4fv(uCube.uBoostLightPos, _boostLightPos);
        if (uCube.uBoostLightCol) gl.uniform3fv(uCube.uBoostLightCol, _boostLightCol);
        const wId = world.id || 1;
        gl.uniform1f(uCube.uWorldId, wId);
        const activeMat = getWorldMatSet(wId);
        gl.uniform1f(uCube.uIceTexReady, activeMat.ready);
        if (activeMat && activeMat.texA && (boundMatWorldId !== wId || boundMatReady !== activeMat.ready)) {
          gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, activeMat.texA);
          gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, activeMat.texB);
          gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, activeMat.normA);
          gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, activeMat.normB);
          boundMatWorldId = wId;
          boundMatReady = activeMat.ready;
        }
        bindCubeMeshGL(boardMeshGL);
        mat4MultiplyInto(boardRot, mat4TRSInto(0, -BOARD_THICKNESS / 2, 0, 0, 0, 0, 1, 1, 1, _mTRS), _mModel);
        drawMeshGL(boardMeshGL, _mModel, world.boardRgb, -1.0, 0, 0);

        // 4 Sculpted 3D Gilded Corner Caps sitting flush on the board corners!
        if (boardCornerCapMeshGL) {
          const capOff = BOARD_SPAN / 2 - 0.165;
          bindCubeMeshGL(boardCornerCapMeshGL);
          mat4MultiplyInto(boardRot, mat4TRSInto(-capOff, 0.0, -capOff, 0, 0, 0, 1, 1, 1, _mTRS), _mModel);
          drawMeshGL(boardCornerCapMeshGL, _mModel, world.boardRgb, 12.0, 0, 0);
          mat4MultiplyInto(boardRot, mat4TRSInto( capOff, 0.0, -capOff, 0, 0, 0, 1, 1, 1, _mTRS), _mModel);
          drawMeshGL(boardCornerCapMeshGL, _mModel, world.boardRgb, 12.0, 0, 0);
          mat4MultiplyInto(boardRot, mat4TRSInto( capOff, 0.0,  capOff, 0, 0, 0, 1, 1, 1, _mTRS), _mModel);
          drawMeshGL(boardCornerCapMeshGL, _mModel, world.boardRgb, 12.0, 0, 0);
          mat4MultiplyInto(boardRot, mat4TRSInto(-capOff, 0.0,  capOff, 0, 0, 0, 1, 1, 1, _mTRS), _mModel);
          drawMeshGL(boardCornerCapMeshGL, _mModel, world.boardRgb, 12.0, 0, 0);
        }

        // PASS 2: Recessed 4x4 Slots (+ Void Chasm Holes & Illuminated Gold x2 Floor Tiles!)
        gl.enable(gl.BLEND);
        gl.depthMask(false);
        gl.useProgram(quadProg);
        bindQuadGL();

        const holeArr = scene.holes || null;
        const goldArr = scene.goldTiles || null;
        const isCellInList = (list, rr, cc) => {
          if (!list) return false;
          for (let k = 0; k < list.length; k++) {
            if (list[k][0] === rr && list[k][1] === cc) return true;
          }
          return false;
        };

        gl.uniform3fv(uQuad.uColor, world.slotRgb);
        gl.uniform3fv(uQuad.uBorderColor, world.borderRgb);
        gl.uniform1f(uQuad.uAlpha, 0.98);
        let activeSlotMode = -1;
        for (let r = 0; r < SIZE; r++) {
          for (let c = 0; c < SIZE; c++) {
            const cellMode = isCellInList(holeArr, r, c) ? 4.0 : (isCellInList(goldArr, r, c) ? 5.0 : 1.0);
            if (cellMode !== activeSlotMode) {
              gl.uniform1f(uQuad.uMode, cellMode);
              gl.uniform1f(uQuad.uBlur, cellMode > 4.5 ? timeSec : 0.0);
              activeSlotMode = cellMode;
            }
            const p = cellXZ(r, c);
            mat4MultiplyInto(boardRot, mat4TRSInto(p.x, cellMode > 4.5 ? 0.007 : 0.004, p.z, 0, 0, 0, CUBE_SIDE * 1.02, 1, CUBE_SIDE * 1.02, _mTRS), _mModel);
            gl.uniformMatrix4fv(uQuad.uModel, false, _mModel);
            gl.drawArrays(gl.TRIANGLES, 0, 6);
          }
        }

        gl.uniform1f(uQuad.uMode, 0.0);
        gl.uniform3fv(uQuad.uColor, _shadowCol);
        for (let i = 0; i < drawQueue.length; i++) {
          const item = drawQueue[i];
          const lift = Math.max(0, item.y - HALF_S);
          const liftRatio = Math.min(1, lift / 1.1);
          const sc = (1.30 + liftRatio * 0.34) * Math.min(item.sx, item.sz);
          const alpha = Math.max(0, 0.56 * (1 - liftRatio * 0.58) * Math.min(1, item.sx));
          if (alpha < 0.01) continue;
          gl.uniform1f(uQuad.uAlpha, alpha);
          gl.uniform1f(uQuad.uBlur, liftRatio * 0.28);
          mat4MultiplyInto(boardRot, mat4TRSInto(item.x + 0.04, 0.010, item.z + 0.06, 0, 0, 0, sc, 1, sc, _mTRS), _mModel);
          gl.uniformMatrix4fv(uQuad.uModel, false, _mModel);
          gl.drawArrays(gl.TRIANGLES, 0, 6);
        }

        // Colored Ground Bounce-Light Pools Cast by Cubes & Boosters onto the 3D Board Floor!
        gl.uniform1f(uQuad.uMode, 6.0);
        gl.uniform1f(uQuad.uBlur, 0.0);
        for (let i = 0; i < drawQueue.length; i++) {
          const item = drawQueue[i];
          if (item.kind === 'pillar' || item.kind === 'vine' || item.kind === 'chest') continue;
          const lift = Math.max(0, item.y - HALF_S);
          const liftRatio = Math.min(1, lift / 1.25);
          const isBoost = item.kind === 'bomb' || item.kind === 'beam_h' || item.kind === 'beam_v' || item.kind === 'joker' || item.kind === 'seeker';
          const baseA = isBoost ? (0.56 + 0.10 * Math.sin(timeSec * 5.2 + i)) : 0.34;
          const alpha = baseA * (1 - liftRatio * 0.65) * Math.min(1, item.sx);
          if (alpha < 0.02) continue;
          if (item.kind === 'bomb') {
            _bounceColTmp[0] = 1.00; _bounceColTmp[1] = 0.44; _bounceColTmp[2] = 0.08;
          } else if (item.kind === 'beam_h' || item.kind === 'beam_v') {
            _bounceColTmp[0] = 0.08; _bounceColTmp[1] = 0.96; _bounceColTmp[2] = 0.92;
          } else if (item.kind === 'joker') {
            const jt = timeSec * 0.65 + i * 0.2;
            _bounceColTmp[0] = 0.62 + 0.36 * Math.cos(6.283 * jt);
            _bounceColTmp[1] = 0.56 + 0.36 * Math.cos(6.283 * (jt + 0.33));
            _bounceColTmp[2] = 0.68 + 0.30 * Math.cos(6.283 * (jt + 0.67));
          } else if (item.kind === 'seeker' || item.kind === 'relic') {
            _bounceColTmp[0] = 1.00; _bounceColTmp[1] = 0.84; _bounceColTmp[2] = 0.26;
          } else {
            _bounceColTmp[0] = item.rgb[0]; _bounceColTmp[1] = item.rgb[1]; _bounceColTmp[2] = item.rgb[2];
          }
          const gScale = (isBoost ? 1.66 : 1.44) * Math.min(item.sx, item.sz);
          gl.uniform3fv(uQuad.uColor, _bounceColTmp);
          gl.uniform1f(uQuad.uAlpha, alpha);
          mat4MultiplyInto(boardRot, mat4TRSInto(item.x, 0.013, item.z, 0, 0, 0, gScale, 1, gScale, _mTRS), _mModel);
          gl.uniformMatrix4fv(uQuad.uModel, false, _mModel);
          gl.drawArrays(gl.TRIANGLES, 0, 6);
        }

        if (ringAnims.length > 0) {
          gl.uniform1f(uQuad.uMode, 2.0);
          gl.uniform1f(uQuad.uBlur, 0.0);
          for (let i = 0; i < ringAnims.length; i++) {
            const rg = ringAnims[i];
            gl.uniform3fv(uQuad.uColor, rg.rgb);
            gl.uniform1f(uQuad.uAlpha, rg.alpha);
            mat4MultiplyInto(boardRot, mat4TRSInto(rg.x, 0.022, rg.z, 0, 0, 0, rg.scale, 1, rg.scale, _mTRS), _mModel);
            gl.uniformMatrix4fv(uQuad.uModel, false, _mModel);
            gl.drawArrays(gl.TRIANGLES, 0, 6);
          }
        }

        // PASS 3: 3D World-Themed Cubes, Spiky Bombs, Boosters, Obstacles & Shards
        // (All per-frame cubeProg uniforms & textures are already bound cleanly from Pass 1!)
        gl.disable(gl.BLEND);
        gl.depthMask(true);
        gl.useProgram(cubeProg);

        const worldCubeMesh = worldCubeMeshesGL[wId] || cubeMeshGL;
        const worldBombMesh = worldBombMeshesGL[wId] || cubeMeshGL;
        let boundMesh = null;

        for (let i = 0; i < drawQueue.length; i++) {
          const item = drawQueue[i];
          const targetMesh = item.kind === 'bomb'
            ? worldBombMesh
            : (item.kind === 'beam_h'
                ? beamHMeshGL
                : (item.kind === 'beam_v'
                    ? beamVMeshGL
                    : (item.kind === 'joker'
                        ? jokerMeshGL
                        : (item.kind === 'seeker'
                            ? seekerMeshGL
                            : (item.kind === 'vine'
                                ? vineMeshGL
                                : (item.kind === 'chest'
                                    ? ((item.shell || 2) < 1.5 ? chestCrackedMeshGL : chestMeshGL)
                                    : (item.kind === 'pillar'
                                        ? pillarMeshGL
                                        : (item.kind === 'relic'
                                            ? relicMeshGL
                                            : (wId === 2 && item.kind !== 'gem' ? glacierBoosterMeshGL : worldCubeMesh)))))))));
          if (targetMesh !== boundMesh) {
            bindCubeMeshGL(targetMesh);
            boundMesh = targetMesh;
          }
          const isSeeker = item.kind === 'seeker';
          const isRelic = item.kind === 'relic';
          const spinY = isSeeker ? ((item.ry || 0) + timeSec * 4.4)
                      : (isRelic ? ((item.ry || 0) + timeSec * 1.15) : item.ry);
          const bobY = isSeeker ? (item.y + 0.04 + Math.sin(timeSec * 5.2 + item.x * 2.0) * 0.055)
                     : (isRelic ? (item.y + 0.02 + Math.sin(timeSec * 3.0 + item.x) * 0.028) : item.y);
          mat4MultiplyInto(
            boardRot,
            mat4TRSInto(item.x, bobY, item.z, item.rx, spinY, item.rz, item.sx, item.sy, item.sz, _mTRS),
            _mModel
          );
          const tCode = tileTypeCode(item.kind);
          const colRgb = item.kind === 'pillar' ? world.pillarRgb : item.rgb;
          const cdUrg = item.countdown > 0 ? Math.max(0.2, Math.min(1, 1.15 - item.countdown * 0.14)) : 0;
          const passShell = item.kind === 'gem' ? 0 : (item.shell || 0);
          _fx4Tmp[0] = 0; _fx4Tmp[1] = item.chameleon ? 1 : 0; _fx4Tmp[2] = cdUrg; _fx4Tmp[3] = 0;
          drawMeshGL(targetMesh, _mModel, colRgb, tCode, passShell, item.flash || 0, _fx4Tmp);

          if (item.kind === 'gem' && item.shell > 0) {
            const shMesh = item.shell >= 2 ? shell2MeshGL : shell1MeshGL;
            bindCubeMeshGL(shMesh);
            boundMesh = shMesh;
            drawMeshGL(shMesh, _mModel, colRgb, 10.0, item.shell, item.flash || 0, _zeroFx4);
          }
          if (item.kind === 'gem' && item.chained) {
            bindCubeMeshGL(chainMeshGL);
            boundMesh = chainMeshGL;
            drawMeshGL(chainMeshGL, _mModel, colRgb, 11.0, 0, item.flash || 0, _zeroFx4);
          }
        }

        if (shardAnims.length > 0 && boundMesh !== worldCubeMesh) {
          bindCubeMeshGL(worldCubeMesh);
          boundMesh = worldCubeMesh;
        }
        for (let i = 0; i < shardAnims.length; i++) {
          const sp = shardAnims[i];
          mat4MultiplyInto(
            boardRot,
            mat4TRSInto(sp.x, sp.y, sp.z, sp.rx, sp.ry, sp.rz, sp.sc, sp.sc, sp.sc, _mTRS),
            _mModel
          );
          drawMeshGL(worldCubeMesh, _mModel, sp.rgb, 0.0, 0, sp.flash != null ? sp.flash : 0.14);
        }

        // PASS 4: Blazing 3D Lightning Beam Bars (above cubes!)
        if (beamAnims && beamAnims.length > 0) {
          gl.enable(gl.BLEND);
          gl.depthMask(false);
          gl.useProgram(quadProg);
          bindQuadGL();
          gl.uniform1f(uQuad.uMode, 3.0);
          gl.uniform1f(uQuad.uBlur, 0.0);
          for (let i = 0; i < beamAnims.length; i++) {
            const bm = beamAnims[i];
            gl.uniform3fv(uQuad.uColor, bm.rgb);
            gl.uniform1f(uQuad.uAlpha, bm.alpha);
            const rotY = bm.axis === 'v' ? Math.PI / 2 : 0;
            mat4MultiplyInto(boardRot, mat4TRSInto(bm.x, 0.56, bm.z, 0, rotY, 0, BOARD_SPAN * 1.05, 1, bm.thickness, _mTRS), _mModel);
            gl.uniformMatrix4fv(uQuad.uModel, false, _mModel);
            gl.drawArrays(gl.TRIANGLES, 0, 6);
          }
        }
        return;
      }
    }

    // ---- CANVAS 2D 3D FALLBACK ----
    if (renderMode === '2d' && ctx2d) {
      ctx2d.clearRect(0, 0, w, h);
      const boardMVP = mat4Multiply(projView, boardRot);
      const hb = BOARD_SPAN / 2;

      const shPts = [
        projectPt(boardMVP, -hb, -BOARD_THICKNESS - 0.03, -hb + 0.16, w, h),
        projectPt(boardMVP,  hb, -BOARD_THICKNESS - 0.03, -hb + 0.16, w, h),
        projectPt(boardMVP,  hb, -BOARD_THICKNESS - 0.03,  hb + 0.16, w, h),
        projectPt(boardMVP, -hb, -BOARD_THICKNESS - 0.03,  hb + 0.16, w, h)
      ];
      ctx2d.save();
      ctx2d.shadowColor = 'rgba(0,0,0,0.48)';
      ctx2d.shadowBlur = w * 0.045;
      ctx2d.shadowOffsetY = h * 0.02;
      ctx2d.lineJoin = 'round';
      tracePoly(ctx2d, shPts);
      ctx2d.fillStyle = rgbToCss(world.boardRgb, 0.9);
      ctx2d.strokeStyle = rgbToCss(world.boardRgb, 0.9);
      ctx2d.lineWidth = w * 0.035;
      ctx2d.fill();
      ctx2d.stroke();
      ctx2d.restore();

      const topPts = [
        projectPt(boardMVP, -hb, 0, -hb, w, h),
        projectPt(boardMVP,  hb, 0, -hb, w, h),
        projectPt(boardMVP,  hb, 0,  hb, w, h),
        projectPt(boardMVP, -hb, 0,  hb, w, h)
      ];
      const botPts = [
        projectPt(boardMVP, -hb, -BOARD_THICKNESS, -hb, w, h),
        projectPt(boardMVP,  hb, -BOARD_THICKNESS, -hb, w, h),
        projectPt(boardMVP,  hb, -BOARD_THICKNESS,  hb, w, h),
        projectPt(boardMVP, -hb, -BOARD_THICKNESS,  hb, w, h)
      ];
      ctx2d.save();
      ctx2d.lineJoin = 'round';
      const trayRadius = w * 0.032;
      const sideRgb = world.boardRgb.map((v) => v * 0.72);
      tracePoly(ctx2d, botPts);
      ctx2d.fillStyle = rgbToCss(sideRgb);
      ctx2d.strokeStyle = rgbToCss(sideRgb);
      ctx2d.lineWidth = trayRadius;
      ctx2d.fill();
      ctx2d.stroke();
      tracePoly(ctx2d, [topPts[3], topPts[2], botPts[2], botPts[3]]);
      ctx2d.fill();
      ctx2d.stroke();
      tracePoly(ctx2d, topPts);
      ctx2d.fillStyle = rgbToCss(world.boardRgb);
      ctx2d.strokeStyle = rgbToCss(world.boardRgb);
      ctx2d.lineWidth = trayRadius;
      ctx2d.fill();
      ctx2d.stroke();

      const rimHb = hb - 0.165;
      const goldRimPts = [
        projectPt(boardMVP, -rimHb, 0.002, -rimHb, w, h),
        projectPt(boardMVP,  rimHb, 0.002, -rimHb, w, h),
        projectPt(boardMVP,  rimHb, 0.002,  rimHb, w, h),
        projectPt(boardMVP, -rimHb, 0.002,  rimHb, w, h)
      ];
      tracePoly(ctx2d, goldRimPts);
      ctx2d.strokeStyle = rgbToCss(world.trimRgb, 0.85);
      ctx2d.lineWidth = Math.max(2, w * 0.0075);
      ctx2d.stroke();
      ctx2d.restore();

      const hs = CUBE_SIDE * 0.45;
      const holeArr2d = scene.holes || null;
      const goldArr2d = scene.goldTiles || null;
      const hasCoord2d = (list, rr, cc) => Boolean(list && list.some((pt) => pt[0] === rr && pt[1] === cc));
      ctx2d.save();
      ctx2d.lineJoin = 'round';
      for (let r = 0; r < SIZE; r++) {
        for (let c = 0; c < SIZE; c++) {
          const p = cellXZ(r, c);
          const sp = [
            projectPt(boardMVP, p.x - hs, 0.005, p.z - hs, w, h),
            projectPt(boardMVP, p.x + hs, 0.005, p.z - hs, w, h),
            projectPt(boardMVP, p.x + hs, 0.005, p.z + hs, w, h),
            projectPt(boardMVP, p.x - hs, 0.005, p.z + hs, w, h)
          ];
          tracePoly(ctx2d, sp);
          if (hasCoord2d(holeArr2d, r, c)) {
            ctx2d.fillStyle = 'rgba(8, 7, 12, 0.96)';
            ctx2d.strokeStyle = 'rgba(110, 92, 72, 0.55)';
          } else if (hasCoord2d(goldArr2d, r, c)) {
            ctx2d.fillStyle = 'rgba(222, 165, 36, 0.92)';
            ctx2d.strokeStyle = 'rgba(255, 236, 148, 0.96)';
          } else {
            ctx2d.fillStyle = rgbToCss(world.slotRgb);
            ctx2d.strokeStyle = rgbToCss(world.borderRgb, 0.85);
          }
          ctx2d.lineWidth = Math.max(2, w * 0.008);
          ctx2d.fill();
          ctx2d.stroke();
        }
      }
      ctx2d.restore();

      for (let i = 0; i < drawQueue.length; i++) {
        const item = drawQueue[i];
        const lift = Math.max(0, item.y - HALF_S);
        const liftRatio = Math.min(1, lift / 1.1);
        const pc = projectPt(boardMVP, item.x + 0.03, 0.01, item.z + 0.05, w, h);
        const pr = projectPt(boardMVP, item.x + HALF_S * 1.15, 0.01, item.z + 0.05, w, h);
        const rad = Math.max(4, Math.hypot(pr.x - pc.x, pr.y - pc.y) * (1 + liftRatio * 0.22) * Math.min(item.sx, item.sz));
        const alpha = Math.max(0, 0.48 * (1 - liftRatio * 0.55) * Math.min(1, item.sx));
        if (alpha < 0.01) continue;
        const g = ctx2d.createRadialGradient(pc.x, pc.y, rad * 0.2, pc.x, pc.y, rad);
        g.addColorStop(0, `rgba(0,0,0,${alpha.toFixed(3)})`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx2d.fillStyle = g;
        ctx2d.beginPath();
        ctx2d.ellipse(pc.x, pc.y, rad, rad * 0.72, 0, 0, Math.PI * 2);
        ctx2d.fill();
      }

      for (let i = 0; i < ringAnims.length; i++) {
        const rg = ringAnims[i];
        const pc = projectPt(boardMVP, rg.x, 0.02, rg.z, w, h);
        const pr = projectPt(boardMVP, rg.x + rg.scale * 0.45, 0.02, rg.z, w, h);
        const rad = Math.max(4, Math.hypot(pr.x - pc.x, pr.y - pc.y));
        ctx2d.strokeStyle = rgbToCss(rg.rgb, rg.alpha);
        ctx2d.lineWidth = Math.max(2, w * 0.01);
        ctx2d.beginPath();
        ctx2d.ellipse(pc.x, pc.y, rad, rad * 0.74, 0, 0, Math.PI * 2);
        ctx2d.stroke();
      }

      const all3D = [];
      for (let i = 0; i < drawQueue.length; i++) {
        const it = drawQueue[i];
        const model = mat4Multiply(boardRot, mat4TRS(it.x, it.y, it.z, it.rx, it.ry, it.rz, it.sx, it.sy, it.sz));
        const mvp = mat4Multiply(projView, model);
        const cp = projectPt(mvp, 0, 0, 0, w, h);
        all3D.push({ model, mvp, depth: cp.w, item: it });
      }
      for (let i = 0; i < shardAnims.length; i++) {
        const sp = shardAnims[i];
        const model = mat4Multiply(boardRot, mat4TRS(sp.x, sp.y, sp.z, sp.rx, sp.ry, sp.rz, sp.sc, sp.sc, sp.sc));
        const mvp = mat4Multiply(projView, model);
        const cp = projectPt(mvp, 0, 0, 0, w, h);
        all3D.push({ model, mvp, depth: cp.w, item: { kind: 'gem', rgb: sp.rgb, shell: 0, flash: 0.14 } });
      }
      all3D.sort((a, b) => b.depth - a.depth);
      for (let i = 0; i < all3D.length; i++) {
        drawRoundedCube2D(ctx2d, all3D[i].mvp, all3D[i].model, camPos, all3D[i].item, world, timeSec, w, h);
      }

      if (beamAnims && beamAnims.length > 0) {
        ctx2d.save();
        ctx2d.lineCap = 'round';
        for (let i = 0; i < beamAnims.length; i++) {
          const bm = beamAnims[i];
          const p1 = bm.axis === 'h'
            ? projectPt(boardMVP, -hb, 0.56, bm.z, w, h)
            : projectPt(boardMVP, bm.x, 0.56, -hb, w, h);
          const p2 = bm.axis === 'h'
            ? projectPt(boardMVP, hb, 0.56, bm.z, w, h)
            : projectPt(boardMVP, bm.x, 0.56, hb, w, h);
          ctx2d.strokeStyle = rgbToCss(bm.rgb, bm.alpha * 0.85);
          ctx2d.lineWidth = Math.max(8, w * 0.04 * bm.thickness);
          ctx2d.beginPath();
          ctx2d.moveTo(p1.x, p1.y);
          ctx2d.lineTo(p2.x, p2.y);
          ctx2d.stroke();
          ctx2d.strokeStyle = `rgba(255,255,245,${(bm.alpha * 0.95).toFixed(3)})`;
          ctx2d.lineWidth = Math.max(3, w * 0.015 * bm.thickness);
          ctx2d.stroke();
        }
        ctx2d.restore();
      }
    }
  }

  // Exact 3D screen-space cell picker for tapping Power Cubes (Bomb / Beam / Joker)!
  function pickCellAtClientPos(clientX, clientY, cellXZ) {
    if (!lastCamState) return null;
    const rect = stageWrap.getBoundingClientRect();
    const px = (clientX - rect.left) * lastCamState.dpr;
    const py = (clientY - rect.top) * lastCamState.dpr;
    const boardMVP = mat4Multiply(lastCamState.projView, lastCamState.boardRot);
    let best = null;
    let bestDist = Infinity;
    const maxHit = Math.min(lastCamState.w, lastCamState.h) * 0.14;

    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        const pos = cellXZ(r, c);
        const pt = projectPt(boardMVP, pos.x, HALF_S, pos.z, lastCamState.w, lastCamState.h);
        const dist = Math.hypot(pt.x - px, pt.y - py);
        if (dist < bestDist && dist <= maxHit) {
          bestDist = dist;
          best = { r, c };
        }
      }
    }
    return best;
  }

  // Project any 3D board-local point into CSS pixels relative to stageWrap (zero-allocation!)
  function projectWorldPoint(x, y, z) {
    if (!lastCamState) return null;
    const pt = projectPt(lastCamState.boardMVP, x, y, z, lastCamState.w, lastCamState.h);
    return {
      x: pt.x / lastCamState.dpr,
      y: pt.y / lastCamState.dpr,
      scale: (lastCamState.h / lastCamState.dpr) / Math.max(2.5, pt.w)
    };
  }

  return { init, render, pickCellAtClientPos, projectWorldPoint, invalidateSize };
};
