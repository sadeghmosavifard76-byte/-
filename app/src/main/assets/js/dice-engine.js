(() => {
  'use strict';

  const Core = window.LeatherAppCore;

  const v3 = (x, y, z) => ({ x, y, z });
  const add = (a, b) => ({ x: a.x + b.x, y: a.y + b.y, z: a.z + b.z });
  const sub = (a, b) => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z });
  const scale = (a, s) => ({ x: a.x * s, y: a.y * s, z: a.z * s });
  const dot = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z;
  const cross = (a, b) => ({
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x
  });
  const len = a => Math.hypot(a.x, a.y, a.z);
  const norm = a => {
    const l = len(a) || 1;
    return { x: a.x / l, y: a.y / l, z: a.z / l };
  };

  function qNorm(q) {
    const l = Math.hypot(q.w, q.x, q.y, q.z) || 1;
    return { w: q.w / l, x: q.x / l, y: q.y / l, z: q.z / l };
  }

  function qMul(a, b) {
    return {
      w: a.w * b.w - a.x * b.x - a.y * b.y - a.z * b.z,
      x: a.w * b.x + a.x * b.w + a.y * b.z - a.z * b.y,
      y: a.w * b.y - a.x * b.z + a.y * b.w + a.z * b.x,
      z: a.w * b.z + a.x * b.y - a.y * b.x + a.z * b.w
    };
  }

  function qFromAxisAngle(axis, angle) {
    const n = norm(axis);
    const h = angle * 0.5;
    const s = Math.sin(h);
    return { w: Math.cos(h), x: n.x * s, y: n.y * s, z: n.z * s };
  }

  function qRotateVec(q, v) {
    const qv = { x: q.x, y: q.y, z: q.z };
    const t = scale(cross(qv, v), 2);
    return add(add(v, scale(t, q.w)), cross(qv, t));
  }

  const DIE_HALF = 1.0;
  const CHAMFER_C = 0.76;

  const PIP_LAYOUTS = {
    1: [[0, 0]],
    2: [[-0.41, -0.41], [0.41, 0.41]],
    3: [[-0.42, -0.42], [0, 0], [0.42, 0.42]],
    4: [[-0.41, -0.41], [0.41, -0.41], [-0.41, 0.41], [0.41, 0.41]],
    5: [[-0.42, -0.42], [0.42, -0.42], [0, 0], [-0.42, 0.42], [0.42, 0.42]],
    6: [[-0.41, -0.44], [0.41, -0.44], [-0.41, 0], [0.41, 0], [-0.41, 0.44], [0.41, 0.44]]
  };

  const MAIN_FACES_DEF = [
    { value: 1, n: v3(0, 1, 0),  u: v3(1, 0, 0),  v: v3(0, 0, 1)  },
    { value: 6, n: v3(0, -1, 0), u: v3(1, 0, 0),  v: v3(0, 0, -1) },
    { value: 2, n: v3(0, 0, 1),  u: v3(1, 0, 0),  v: v3(0, -1, 0) },
    { value: 5, n: v3(0, 0, -1), u: v3(-1, 0, 0), v: v3(0, -1, 0) },
    { value: 3, n: v3(1, 0, 0),  u: v3(0, 0, -1), v: v3(0, -1, 0) },
    { value: 4, n: v3(-1, 0, 0), u: v3(0, 0, 1),  v: v3(0, -1, 0) }
  ];

  function buildDieMesh() {
    const facets = [];
    const c = CHAMFER_C;
    const s = DIE_HALF;
    function ensureOutward(verts, expectedNormal) {
      const cr = cross(sub(verts[1], verts[0]), sub(verts[2], verts[0]));
      return dot(cr, expectedNormal) < 0 ? verts.slice().reverse() : verts;
    }

    for (const f of MAIN_FACES_DEF) {
      const center = scale(f.n, s);
      const raw = [
        add(center, add(scale(f.u, -c), scale(f.v, -c))),
        add(center, add(scale(f.u, c),  scale(f.v, -c))),
        add(center, add(scale(f.u, c),  scale(f.v, c))),
        add(center, add(scale(f.u, -c), scale(f.v, c)))
      ];
      facets.push({ kind: 'main', value: f.value, n: f.n, u: f.u, v: f.v, center, verts: ensureOutward(raw, f.n) });
    }
    for (const sy of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const n = norm(v3(0, sy, sz));
        facets.push({ kind: 'bevel', n, verts: ensureOutward([v3(-c, sy * s, sz * c), v3(c, sy * s, sz * c), v3(c, sy * c, sz * s), v3(-c, sy * c, sz * s)], n) });
      }
    }
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const n = norm(v3(sx, 0, sz));
        facets.push({ kind: 'bevel', n, verts: ensureOutward([v3(sx * s, -c, sz * c), v3(sx * s, c, sz * c), v3(sx * c, c, sz * s), v3(sx * c, -c, sz * s)], n) });
      }
    }
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const n = norm(v3(sx, sy, 0));
        facets.push({ kind: 'bevel', n, verts: ensureOutward([v3(sx * s, sy * c, -c), v3(sx * s, sy * c, c), v3(sx * c, sy * s, c), v3(sx * c, sy * s, -c)], n) });
      }
    }
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const n = norm(v3(sx, sy, sz));
          facets.push({ kind: 'corner', n, verts: ensureOutward([v3(sx * s, sy * c, sz * c), v3(sx * c, sy * s, sz * c), v3(sx * c, sy * c, sz * s)], n) });
        }
      }
    }

    const colliderVerts = [];
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        for (const sz of [-1, 1]) {
          colliderVerts.push(v3(sx * s, sy * c, sz * c));
          colliderVerts.push(v3(sx * c, sy * s, sz * c));
          colliderVerts.push(v3(sx * c, sy * c, sz * s));
        }
      }
    }
    return { facets, colliderVerts };
  }

  const DIE_MESH = buildDieMesh();

  const MATERIALS = {
    ivory: {
      base: [243, 232, 208], bevel: [232, 217, 188], specColor: [255, 250, 235], specStrength: 0.36,
      pipDark: '#1E0D06', pipMid: '#4A2411', pipRim: 'rgba(202, 152, 74, 0.72)', aceAccent: '#7C2314', aceRing: 'rgba(206, 154, 68, 0.88)'
    },
    ebony: {
      base: [46, 33, 26], bevel: [62, 44, 33], specColor: [245, 208, 138], specStrength: 0.42,
      pipDark: '#9A691E', pipMid: '#F3CF7F', pipRim: 'rgba(255, 236, 178, 0.75)', aceAccent: '#E7B657', aceRing: 'rgba(255, 224, 152, 0.92)'
    },
    cognac: {
      base: [152, 84, 42], bevel: [130, 68, 32], specColor: [255, 224, 176], specStrength: 0.32,
      pipDark: '#693B17', pipMid: '#F5DFB0', pipRim: 'rgba(255, 234, 192, 0.65)', aceAccent: '#F8E2AF', aceRing: 'rgba(248, 215, 148, 0.85)'
    }
  };

  function createDiceEngine(options) {
    const canvas = options.canvas;
    const trayPit = options.trayPit;
    const ctx = canvas.getContext('2d');
    const onRollingChange = options.onRollingChange || (() => {});
    const onRollSettled = options.onRollSettled || (() => {});

    const TRAY_HALF_W = 3.15;
    const TRAY_HALF_D = 2.85;
    const GRAVITY = -36.5;

    let currentMaterial = 'ivory';
    let active = false;
    let viewW = 320;
    let viewH = 300;
    let dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    let dragState = null;

    const body = {
      pos: v3(0, DIE_HALF, 0.1),
      vel: v3(0, 0, 0),
      q: qNorm(qFromAxisAngle(v3(0, 1, 0), 0.42)),
      omega: v3(0, 0, 0),
      rolling: false,
      settleTimer: 0,
      lastImpactTime: 0
    };
    const impactPuffs = [];

    const CAM_POS = v3(0, 9.8, 5.1);
    const CAM_TARGET = v3(0, 0.2, 0.12);
    const CAM_FWD = norm(sub(CAM_TARGET, CAM_POS));
    const CAM_RIGHT = norm(cross(CAM_FWD, v3(0, 1, 0)));
    const CAM_UP = cross(CAM_RIGHT, CAM_FWD);
    const LIGHT_KEY = norm(v3(0.42, 0.86, 0.34));
    const LIGHT_RIM = norm(v3(-0.65, 0.38, -0.58));

    function resize() {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      if (rect.width < 20 || rect.height < 20) return;
      viewW = rect.width;
      viewH = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      canvas.width = Math.round(viewW * dpr);
      canvas.height = Math.round(viewH * dpr);
    }

    if (typeof ResizeObserver !== 'undefined' && canvas.parentElement) {
      new ResizeObserver(() => {
        if (active) resize();
      }).observe(canvas.parentElement);
    }

    function projectPoint(p) {
      const rel = sub(p, CAM_POS);
      const cx = dot(rel, CAM_RIGHT);
      const cy = dot(rel, CAM_UP);
      const cz = dot(rel, CAM_FWD);
      const focal = Math.min(viewW, viewH) * 1.46;
      const invZ = focal / Math.max(0.5, cz);
      return { x: viewW * 0.5 + cx * invZ, y: viewH * 0.52 - cy * invZ, z: cz };
    }

    function convexHull2D(pts) {
      if (pts.length <= 3) return pts;
      const sorted = pts.slice().sort((a, b) => (a.x === b.x ? a.y - b.y : a.x - b.x));
      const cross2 = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
      const lower = [];
      for (const p of sorted) {
        while (lower.length >= 2 && cross2(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop();
        lower.push(p);
      }
      const upper = [];
      for (let i = sorted.length - 1; i >= 0; i--) {
        const p = sorted[i];
        while (upper.length >= 2 && cross2(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop();
        upper.push(p);
      }
      lower.pop();
      upper.pop();
      return lower.concat(upper);
    }

    function getTopFaceValue() {
      let bestVal = 1;
      let bestDot = -2;
      for (const f of MAIN_FACES_DEF) {
        const wn = qRotateVec(body.q, f.n);
        if (wn.y > bestDot) { bestDot = wn.y; bestVal = f.value; }
      }
      return bestVal;
    }

    function launchDice(customDirX = null, customDirZ = null, customSpeed = null) {
      if (body.rolling) return;
      Core.ensureAudio();
      body.rolling = true;
      body.settleTimer = 0;

      if (customDirX !== null && customDirZ !== null) {
        const sp = Math.max(4.5, Math.min(13.5, customSpeed || 8.5));
        body.pos = v3(
          Math.max(-TRAY_HALF_W + 1.1, Math.min(TRAY_HALF_W - 1.1, body.pos.x)),
          2.45,
          Math.max(-TRAY_HALF_D + 1.1, Math.min(TRAY_HALF_D - 1.1, body.pos.z))
        );
        body.vel = v3(
          customDirX * sp + (Math.random() - 0.5) * 1.6,
          6.2 + Math.random() * 2.4,
          customDirZ * sp + (Math.random() - 0.5) * 1.6
        );
      } else {
        const side = Math.random() < 0.5 ? -1 : 1;
        body.pos = v3(side * (1.2 + Math.random() * 0.7), 3.1 + Math.random() * 0.5, 1.15 + (Math.random() - 0.5) * 0.7);
        body.vel = v3(-side * (5.2 + Math.random() * 3.8), 4.2 + Math.random() * 2.2, -(4.4 + Math.random() * 3.4));
      }

      const u1 = Math.random();
      const u2 = Math.random() * Math.PI * 2;
      const u3 = Math.random() * Math.PI * 2;
      body.q = qNorm({
        w: Math.sqrt(1 - u1) * Math.sin(u2),
        x: Math.sqrt(1 - u1) * Math.cos(u2),
        y: Math.sqrt(u1) * Math.sin(u3),
        z: Math.sqrt(u1) * Math.cos(u3)
      });

      const spinSign = () => (Math.random() < 0.5 ? -1 : 1);
      body.omega = v3(spinSign() * (10 + Math.random() * 11), spinSign() * (7 + Math.random() * 10), spinSign() * (10 + Math.random() * 11));
      onRollingChange(true);
    }

    function spawnPuff(x, z, strength) {
      const count = Math.min(6, Math.max(2, Math.round(strength * 5)));
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 0.6 + Math.random() * 1.8 * strength;
        impactPuffs.push({
          x: x + (Math.random() - 0.5) * 0.35, y: 0.04, z: z + (Math.random() - 0.5) * 0.35,
          vx: Math.cos(ang) * spd, vy: 0.5 + Math.random() * 1.1, vz: Math.sin(ang) * spd,
          life: 1.0, size: 2 + Math.random() * 2.5
        });
      }
    }

    function stepPhysics(dt) {
      if (!body.rolling) return;
      const invMass = 1.0;
      const invInertia = 1.55;
      const nowMs = performance.now();

      body.vel.y += GRAVITY * dt;
      body.pos.x += body.vel.x * dt;
      body.pos.y += body.vel.y * dt;
      body.pos.z += body.vel.z * dt;

      const dq = qMul({ w: 0, x: body.omega.x, y: body.omega.y, z: body.omega.z }, body.q);
      body.q = qNorm({
        w: body.q.w + 0.5 * dq.w * dt, x: body.q.x + 0.5 * dq.x * dt,
        y: body.q.y + 0.5 * dq.y * dt, z: body.q.z + 0.5 * dq.z * dt
      });

      let floorPenCount = 0, maxFloorPen = 0;
      let floorContactSum = v3(0, 0, 0);
      let wallLeftPen = 0, wallRightPen = 0, wallBackPen = 0, wallFrontPen = 0;
      let wallContact = null, wallNormal = null, wallMaxPen = 0;

      for (let i = 0; i < DIE_MESH.colliderVerts.length; i++) {
        const rv = qRotateVec(body.q, DIE_MESH.colliderVerts[i]);
        const wx = body.pos.x + rv.x, wy = body.pos.y + rv.y, wz = body.pos.z + rv.z;
        if (wy < 0) {
          const pen = -wy;
          if (pen > maxFloorPen) maxFloorPen = pen;
          floorContactSum = add(floorContactSum, rv);
          floorPenCount++;
        }
        if (wx < -TRAY_HALF_W) {
          const p = -TRAY_HALF_W - wx;
          if (p > wallMaxPen) { wallMaxPen = p; wallNormal = v3(1, 0, 0); wallContact = rv; }
          wallLeftPen = Math.max(wallLeftPen, p);
        } else if (wx > TRAY_HALF_W) {
          const p = wx - TRAY_HALF_W;
          if (p > wallMaxPen) { wallMaxPen = p; wallNormal = v3(-1, 0, 0); wallContact = rv; }
          wallRightPen = Math.max(wallRightPen, p);
        }
        if (wz < -TRAY_HALF_D) {
          const p = -TRAY_HALF_D - wz;
          if (p > wallMaxPen) { wallMaxPen = p; wallNormal = v3(0, 0, 1); wallContact = rv; }
          wallBackPen = Math.max(wallBackPen, p);
        } else if (wz > TRAY_HALF_D) {
          const p = wz - TRAY_HALF_D;
          if (p > wallMaxPen) { wallMaxPen = p; wallNormal = v3(0, 0, -1); wallContact = rv; }
          wallFrontPen = Math.max(wallFrontPen, p);
        }
      }

      let onFloor = false;
      if (floorPenCount > 0) {
        onFloor = true;
        body.pos.y += maxFloorPen;
        const r = scale(floorContactSum, 1 / floorPenCount);
        const n = v3(0, 1, 0);
        const vc = add(body.vel, cross(body.omega, r));
        if (vc.y < 0) {
          const rCn = cross(r, n);
          const denom = invMass + dot(rCn, rCn) * invInertia;
          const restitution = Math.abs(vc.y) < 2.0 ? 0.0 : 0.43;
          const jn = -(1 + restitution) * vc.y / denom;
          body.vel.y += jn * invMass;
          body.omega = add(body.omega, scale(rCn, jn * invInertia));

          const vt = v3(vc.x, 0, vc.z);
          const vtLen = len(vt);
          if (vtLen > 0.001) {
            const tDir = scale(vt, 1 / vtLen);
            const rCt = cross(r, tDir);
            const denomT = invMass + dot(rCt, rCt) * invInertia;
            const jt = Math.max(-jn * 0.56, Math.min(jn * 0.56, -vtLen / denomT));
            body.vel = add(body.vel, scale(tDir, jt * invMass));
            body.omega = add(body.omega, scale(rCt, jt * invInertia));
          }

          if (Math.abs(vc.y) > 1.55 && nowMs - body.lastImpactTime > 48) {
            body.lastImpactTime = nowMs;
            const strength = Math.min(1, Math.abs(vc.y) / 14);
            Core.playLeatherImpact(strength, false);
            spawnPuff(body.pos.x + r.x, body.pos.z + r.z, strength);
          }
        }
      }

      if (wallLeftPen > 0) body.pos.x += wallLeftPen;
      if (wallRightPen > 0) body.pos.x -= wallRightPen;
      if (wallBackPen > 0) body.pos.z += wallBackPen;
      if (wallFrontPen > 0) body.pos.z -= wallFrontPen;

      if (wallContact && wallNormal) {
        const vc = add(body.vel, cross(body.omega, wallContact));
        const vn = dot(vc, wallNormal);
        if (vn < 0) {
          const rCn = cross(wallContact, wallNormal);
          const denom = invMass + dot(rCn, rCn) * invInertia;
          const jn = -1.54 * vn / denom;
          body.vel = add(body.vel, scale(wallNormal, jn * invMass));
          body.omega = add(body.omega, scale(rCn, jn * invInertia));
          if (Math.abs(vn) > 1.4 && nowMs - body.lastImpactTime > 48) {
            body.lastImpactTime = nowMs;
            Core.playLeatherImpact(Math.min(1, Math.abs(vn) / 12), true);
          }
        }
      }

      body.vel = scale(body.vel, onFloor ? 0.992 : 0.9992);
      body.omega = scale(body.omega, onFloor ? 0.991 : 0.9985);

      const speed = len(body.vel);
      const angSpeed = len(body.omega);
      if (onFloor && speed < 1.35 && angSpeed < 3.2) {
        let bestN = MAIN_FACES_DEF[0].n, bestDot = -2;
        for (const f of MAIN_FACES_DEF) {
          const wn = qRotateVec(body.q, f.n);
          if (wn.y > bestDot) { bestDot = wn.y; bestN = wn; }
        }
        body.omega = add(body.omega, scale(cross(bestN, v3(0, 1, 0)), 26 * dt));
        body.omega = scale(body.omega, 0.975);
        body.vel = scale(body.vel, 0.97);
      }

      if (onFloor && speed < 0.14 && angSpeed < 0.28 && body.pos.y < DIE_HALF + 0.08) {
        body.settleTimer += dt;
        if (body.settleTimer > 0.16) finalizeRoll();
      } else {
        body.settleTimer = 0;
      }
    }

    function finalizeRoll() {
      const result = getTopFaceValue();
      let bestFace = MAIN_FACES_DEF[0], bestDot = -2;
      for (const f of MAIN_FACES_DEF) {
        const wn = qRotateVec(body.q, f.n);
        if (wn.y > bestDot) { bestDot = wn.y; bestFace = f; }
      }
      const curUp = qRotateVec(body.q, bestFace.n);
      const corrAxis = cross(curUp, v3(0, 1, 0));
      const corrLen = len(corrAxis);
      if (corrLen > 0.0001) {
        body.q = qNorm(qMul(qFromAxisAngle(corrAxis, Math.asin(Math.min(1, corrLen))), body.q));
      }
      body.pos.y = DIE_HALF;
      body.vel = v3(0, 0, 0);
      body.omega = v3(0, 0, 0);
      body.rolling = false;
      Core.callBridge('onDiceLand', result);
      Core.playRevealChime(result >= 5);
      onRollingChange(false);
      onRollSettled(result);
    }

    function shadeColor(rgb, factor, specBoost, specRgb) {
      const r = Math.min(255, Math.max(0, Math.round(rgb[0] * factor + specRgb[0] * specBoost)));
      const g = Math.min(255, Math.max(0, Math.round(rgb[1] * factor + specRgb[1] * specBoost)));
      const b = Math.min(255, Math.max(0, Math.round(rgb[2] * factor + specRgb[2] * specBoost)));
      return `rgb(${r},${g},${b})`;
    }

    function drawShadow() {
      const shadowPts = [];
      const lightDrop = norm(v3(0.28, 1.0, 0.22));
      for (let i = 0; i < DIE_MESH.colliderVerts.length; i++) {
        const wp = add(body.pos, qRotateVec(body.q, DIE_MESH.colliderVerts[i]));
        const t = Math.max(0, wp.y) / lightDrop.y;
        shadowPts.push(projectPoint(v3(wp.x - lightDrop.x * t, 0.01, wp.z - lightDrop.z * t)));
      }
      const hull = convexHull2D(shadowPts);
      if (hull.length < 3) return;
      let cx = 0, cy = 0;
      for (const p of hull) { cx += p.x; cy += p.y; }
      cx /= hull.length; cy /= hull.length;

      const lift = Math.max(0, body.pos.y - DIE_HALF);
      const softScale = 1 + lift * 0.14;
      const baseAlpha = Math.max(0.12, 0.44 - lift * 0.075);
      const layers = [
        { scale: softScale * 1.24, alpha: baseAlpha * 0.28 },
        { scale: softScale * 1.10, alpha: baseAlpha * 0.48 },
        { scale: Math.max(0.95, 1.01 - lift * 0.03), alpha: baseAlpha * 0.85 }
      ];
      for (const layer of layers) {
        ctx.beginPath();
        hull.forEach((p, i) => {
          const px = cx + (p.x - cx) * layer.scale;
          const py = cy + (p.y - cy) * layer.scale;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        });
        ctx.closePath();
        ctx.fillStyle = `rgba(6, 2, 0, ${layer.alpha.toFixed(3)})`;
        ctx.fill();
      }
    }

    function drawPip(faceCenterW, uW, vW, pu, pv, radius, isAce, mat) {
      const pipCenterW = add(faceCenterW, add(scale(uW, pu), scale(vW, pv)));
      const segs = 16;
      const ring2D = [];
      let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
      for (let i = 0; i < segs; i++) {
        const ang = (i / segs) * Math.PI * 2;
        const p2 = projectPoint(add(pipCenterW, add(scale(uW, Math.cos(ang) * radius), scale(vW, Math.sin(ang) * radius))));
        ring2D.push(p2);
        if (p2.x < minX) minX = p2.x; if (p2.x > maxX) maxX = p2.x;
        if (p2.y < minY) minY = p2.y; if (p2.y > maxY) maxY = p2.y;
      }

      const hi2D = projectPoint(add(pipCenterW, add(scale(uW, -dot(LIGHT_KEY, uW) * radius * 0.42), scale(vW, -dot(LIGHT_KEY, vW) * radius * 0.42))));
      const c2D = projectPoint(pipCenterW);
      const approxR = Math.max(2, ((maxX - minX) + (maxY - minY)) * 0.28);

      if (isAce) {
        const outerR = radius * 1.38;
        ctx.beginPath();
        for (let i = 0; i <= segs; i++) {
          const ang = (i / segs) * Math.PI * 2;
          const p2 = projectPoint(add(pipCenterW, add(scale(uW, Math.cos(ang) * outerR), scale(vW, Math.sin(ang) * outerR))));
          if (i === 0) ctx.moveTo(p2.x, p2.y); else ctx.lineTo(p2.x, p2.y);
        }
        ctx.closePath();
        ctx.strokeStyle = mat.aceRing;
        ctx.lineWidth = 1.35;
        ctx.stroke();
      }

      ctx.beginPath();
      ring2D.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.closePath();

      const grad = ctx.createRadialGradient(hi2D.x, hi2D.y, approxR * 0.12, c2D.x, c2D.y, approxR * 1.15);
      if (isAce && currentMaterial === 'ivory') {
        grad.addColorStop(0, '#B5422B'); grad.addColorStop(0.55, mat.aceAccent); grad.addColorStop(1, '#2B0A04');
      } else {
        grad.addColorStop(0, mat.pipMid); grad.addColorStop(0.68, mat.pipDark); grad.addColorStop(1, '#0F0603');
      }
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = mat.pipRim;
      ctx.lineWidth = Math.max(0.75, approxR * 0.14);
      ctx.stroke();
    }

    function drawDie() {
      const mat = MATERIALS[currentMaterial];
      const visible = [];
      for (const f of DIE_MESH.facets) {
        const wn = qRotateVec(body.q, f.n);
        const wVerts = f.verts.map(v => add(body.pos, qRotateVec(body.q, v)));
        let avg = v3(0, 0, 0);
        for (const wv of wVerts) avg = add(avg, wv);
        avg = scale(avg, 1 / wVerts.length);
        const viewDir = norm(sub(CAM_POS, avg));
        if (dot(wn, viewDir) <= 0.002) continue;
        const pVerts = wVerts.map(projectPoint);
        const depth = pVerts.reduce((acc, pv) => acc + pv.z, 0) / pVerts.length;
        visible.push({ f, wn, pVerts, viewDir, depth });
      }
      visible.sort((a, b) => b.depth - a.depth);

      for (const item of visible) {
        const { f, wn, pVerts, viewDir } = item;
        const lightFactor = 0.34 + Math.max(0, dot(wn, LIGHT_KEY)) * 0.66 + Math.max(0, dot(wn, LIGHT_RIM)) * 0.24 + Math.max(0, -wn.y) * 0.16;
        const halfVec = norm(add(LIGHT_KEY, viewDir));
        const spec = Math.pow(Math.max(0, dot(wn, halfVec)), f.kind === 'main' ? 28 : 44) * mat.specStrength * (f.kind === 'main' ? 0.65 : 1.15);
        const baseRgb = f.kind === 'main' ? mat.base : mat.bevel;
        const fillCol = shadeColor(baseRgb, lightFactor, spec, mat.specColor);

        ctx.beginPath();
        pVerts.forEach((pv, k) => (k === 0 ? ctx.moveTo(pv.x, pv.y) : ctx.lineTo(pv.x, pv.y)));
        ctx.closePath();
        if (f.kind === 'main' && pVerts.length === 4) {
          const g = ctx.createLinearGradient(pVerts[0].x, pVerts[0].y, pVerts[2].x, pVerts[2].y);
          g.addColorStop(0, shadeColor(baseRgb, lightFactor * 1.05, spec * 1.15, mat.specColor));
          g.addColorStop(1, shadeColor(baseRgb, lightFactor * 0.94, spec * 0.5, mat.specColor));
          ctx.fillStyle = g;
        } else {
          ctx.fillStyle = fillCol;
        }
        ctx.fill();
        ctx.lineJoin = 'round';
        ctx.strokeStyle = fillCol;
        ctx.lineWidth = 1.15;
        ctx.stroke();

        if (f.kind === 'main') {
          const centerW = add(body.pos, qRotateVec(body.q, f.center));
          const uW = qRotateVec(body.q, f.u);
          const vW = qRotateVec(body.q, f.v);
          const isAce = f.value === 1;
          for (const [pu, pv] of PIP_LAYOUTS[f.value]) {
            drawPip(centerW, uW, vW, pu, pv, isAce ? 0.21 : 0.142, isAce, mat);
          }
        }
      }
    }

    // Gesture handling on trayPit
    function getPointerCoords(e) {
      const rect = trayPit.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top, t: performance.now() };
    }

    trayPit.addEventListener('pointerdown', e => {
      if (body.rolling || !active) return;
      trayPit.setPointerCapture(e.pointerId);
      const pt = getPointerCoords(e);
      dragState = { start: pt, last: pt, pointerId: e.pointerId };
    });

    trayPit.addEventListener('pointermove', e => {
      if (!dragState || e.pointerId !== dragState.pointerId) return;
      dragState.last = getPointerCoords(e);
    });

    trayPit.addEventListener('pointerup', e => {
      if (!dragState || e.pointerId !== dragState.pointerId) return;
      const end = getPointerCoords(e);
      const dx = end.x - dragState.start.x;
      const dy = end.y - dragState.start.y;
      const dist = Math.hypot(dx, dy);
      const elapsed = Math.max(40, end.t - dragState.start.t);
      dragState = null;
      if (dist > 22) {
        launchDice(dx / dist, dy / dist, Math.min(13.5, Math.max(5.5, (dist / elapsed) * 7.2)));
      } else {
        launchDice();
      }
    });

    trayPit.addEventListener('pointercancel', () => { dragState = null; });

    let lastFrameTime = performance.now();
    function loop(now) {
      const frameDt = Math.min(0.05, (now - lastFrameTime) / 1000);
      lastFrameTime = now;

      if (active) {
        for (let s = 0; s < 4; s++) stepPhysics(frameDt / 4);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, viewW, viewH);
        drawShadow();
        for (let i = impactPuffs.length - 1; i >= 0; i--) {
          const p = impactPuffs[i];
          p.x += p.vx * frameDt; p.y += p.vy * frameDt; p.z += p.vz * frameDt;
          p.vy -= 4.2 * frameDt; p.life -= frameDt * 2.2;
          if (p.life <= 0) { impactPuffs.splice(i, 1); continue; }
          const proj = projectPoint(v3(p.x, Math.max(0.02, p.y), p.z));
          ctx.beginPath();
          ctx.arc(proj.x, proj.y, p.size * (1.2 - p.life * 0.4), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(226, 186, 126, ${(p.life * 0.34).toFixed(3)})`;
          ctx.fill();
        }
        drawDie();
        if (dragState) {
          const { start, last } = dragState;
          if (Math.hypot(last.x - start.x, last.y - start.y) >= 16) {
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(start.x, start.y); ctx.lineTo(last.x, last.y);
            ctx.strokeStyle = 'rgba(242, 211, 145, 0.55)'; ctx.lineWidth = 2.5;
            ctx.setLineDash([6, 6]); ctx.lineCap = 'round'; ctx.stroke();
            ctx.beginPath(); ctx.arc(last.x, last.y, 7, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(242, 211, 145, 0.78)'; ctx.fill();
            ctx.restore();
          }
        }
      }
      requestAnimationFrame(loop);
    }

    requestAnimationFrame(loop);

    return {
      resize,
      launchDice,
      setMaterial(mat) { currentMaterial = MATERIALS[mat] ? mat : 'ivory'; },
      setActive(isActive) {
        active = Boolean(isActive);
        if (active) {
          resize();
          requestAnimationFrame(() => resize());
        }
      }
    };
  }

  window.LeatherDiceEngine = { createDiceEngine };
})();
