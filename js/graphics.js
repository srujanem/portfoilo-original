/**
 * ============================================================================
 * ORBIT PORTFOLIO — GRAPHICS ENGINE (js/graphics.js)
 * ============================================================================
 * Zero-dependency high-DPI Canvas 3D & particle engine:
 *  1. Multi-layer parallax starfield + drifting nebula + shooting stars
 *  2. Interactive 3D wireframe geodesic planet with Fresnel glow, occluded
 *     dual planetary rings, pulsing surface beacons, orbiting satellites,
 *     drag-to-spin physics, and double-click holographic pulse waves
 *  3. Physics-driven confetti burst for contact form launch
 * ============================================================================
 */

window.ORBIT_GRAPHICS = (function () {
  "use strict";

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const isLightTheme = () => document.documentElement.getAttribute("data-theme") === "light";

  // ══════════════════════════════════════════════════════════════════════════
  // 1. PARALLAX STARFIELD + NEBULA + SHOOTING STARS
  // ══════════════════════════════════════════════════════════════════════════
  function initStarfield(canvas) {
    if (!canvas) return { refresh: () => {} };
    const ctx = canvas.getContext("2d");
    if (!ctx) return { refresh: () => {} };

    let width = 0;
    let height = 0;
    let dpr = 1;
    let stars = [];
    let shootingStars = [];
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let scrollY = window.scrollY || 0;
    let rafId = null;

    function buildStars() {
      const count = Math.min(220, Math.max(95, Math.floor((width * height) / 7600)));
      const paletteDark = ["#ffffff", "#d4e7ff", "#b8a8ff", "#7eeeff", "#ffc4dd"];
      const paletteLight = ["#6344f5", "#0098c4", "#8b5cf6", "#e44782", "#475569"];
      const palette = isLightTheme() ? paletteLight : paletteDark;

      stars = Array.from({ length: count }, () => {
        const depth = Math.random() * 0.85 + 0.15;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: depth * 1.6 + 0.45,
          depth,
          baseAlpha: depth * 0.65 + 0.2,
          twinkleSpeed: Math.random() * 0.022 + 0.008,
          phase: Math.random() * Math.PI * 2,
          color: palette[Math.floor(Math.random() * palette.length)]
        };
      });
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars();
      if (prefersReducedMotion()) drawFrame(0);
    }

    function spawnShootingStar() {
      if (prefersReducedMotion() || isLightTheme()) return;
      shootingStars.push({
        x: Math.random() * width * 0.85 + width * 0.1,
        y: Math.random() * height * 0.4,
        vx: -(Math.random() * 8 + 7),
        vy: Math.random() * 3.8 + 2.8,
        len: Math.random() * 90 + 70,
        life: 1,
        decay: Math.random() * 0.018 + 0.016
      });
    }

    function drawNebula(time) {
      const light = isLightTheme();
      const shiftX = pointerX * 26;
      const shiftY = pointerY * 22;

      const clouds = light
        ? [
            { x: width * 0.16 + shiftX, y: height * 0.2 + shiftY, r: Math.max(width, height) * 0.36, c: "rgba(99, 68, 245, 0.085)" },
            { x: width * 0.84 - shiftX, y: height * 0.28 + shiftY * 0.6, r: Math.max(width, height) * 0.34, c: "rgba(0, 152, 196, 0.08)" },
            { x: width * 0.52 + Math.sin(time * 0.0004) * 35, y: height * 0.85 - shiftY, r: Math.max(width, height) * 0.32, c: "rgba(228, 71, 130, 0.06)" }
          ]
        : [
            { x: width * 0.18 + shiftX, y: height * 0.22 + shiftY, r: Math.max(width, height) * 0.4, c: "rgba(124, 92, 255, 0.14)" },
            { x: width * 0.84 - shiftX, y: height * 0.3 + shiftY * 0.5, r: Math.max(width, height) * 0.38, c: "rgba(0, 224, 255, 0.1)" },
            { x: width * 0.5 + Math.sin(time * 0.00035) * 40, y: height * 0.86 - shiftY, r: Math.max(width, height) * 0.35, c: "rgba(255, 107, 157, 0.075)" }
          ];

      for (const cloud of clouds) {
        const grad = ctx.createRadialGradient(cloud.x, cloud.y, 0, cloud.x, cloud.y, cloud.r);
        grad.addColorStop(0, cloud.c);
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }
    }

    function drawFrame(time) {
      ctx.clearRect(0, 0, width, height);
      const light = isLightTheme();

      pointerX += (targetX - pointerX) * 0.04;
      pointerY += (targetY - pointerY) * 0.04;

      drawNebula(time);

      for (const s of stars) {
        const parallaxOffsetY = (scrollY * s.depth * 0.14) % height;
        let x = s.x + pointerX * s.depth * 26;
        let y = s.y - parallaxOffsetY + pointerY * s.depth * 20;
        if (y < -4) y += height + 8;
        if (y > height + 4) y -= height + 8;
        if (x < -4) x += width + 8;
        if (x > width + 4) x -= width + 8;

        s.phase += s.twinkleSpeed;
        const twinkle = 0.62 + 0.38 * Math.sin(s.phase);
        const alpha = s.baseAlpha * twinkle * (light ? 0.38 : 1);

        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(x, y, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (!light && s.depth > 0.78 && twinkle > 0.88) {
          ctx.globalAlpha = alpha * 0.35;
          ctx.beginPath();
          ctx.arc(x, y, s.r * 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Shooting stars
      ctx.globalAlpha = 1;
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const st = shootingStars[i];
        st.x += st.vx;
        st.y += st.vy;
        st.life -= st.decay;
        if (st.life <= 0) {
          shootingStars.splice(i, 1);
          continue;
        }
        const tailX = st.x - st.vx * (st.len / 12);
        const tailY = st.y - st.vy * (st.len / 12);
        const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
        grad.addColorStop(0, `rgba(0, 224, 255, ${st.life})`);
        grad.addColorStop(0.5, `rgba(124, 92, 255, ${st.life * 0.5})`);
        grad.addColorStop(1, "rgba(124, 92, 255, 0)");

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
      }

      if (!prefersReducedMotion() && Math.random() < 0.0045) {
        spawnShootingStar();
      }
    }

    function loop(time) {
      drawFrame(time);
      rafId = requestAnimationFrame(loop);
    }

    window.addEventListener("resize", resize);
    window.addEventListener(
      "scroll",
      () => {
        scrollY = window.scrollY || 0;
        if (prefersReducedMotion()) drawFrame(0);
      },
      { passive: true }
    );
    window.addEventListener(
      "pointermove",
      (e) => {
        targetX = (e.clientX / Math.max(width, 1) - 0.5) * 2;
        targetY = (e.clientY / Math.max(height, 1) - 0.5) * 2;
      },
      { passive: true }
    );

    resize();
    if (!prefersReducedMotion()) {
      rafId = requestAnimationFrame(loop);
    } else {
      drawFrame(0);
    }

    return {
      refresh() {
        buildStars();
        drawFrame(performance.now());
      },
      destroy() {
        if (rafId) cancelAnimationFrame(rafId);
      }
    };
  }

  // ══════════════════════════════════════════════════════════════════════════
  // 2. INTERACTIVE 3D GEODESIC PLANET ENGINE
  // ══════════════════════════════════════════════════════════════════════════
  function buildGeodesicSphere() {
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
    ];

    const normalize = (v) => {
      const len = Math.hypot(v[0], v[1], v[2]) || 1;
      return [v[0] / len, v[1] / len, v[2] / len];
    };

    const vertices = rawVerts.map(normalize);
    const faces = [
      [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
      [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
      [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
      [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]
    ];

    // Subdivide once for a sleek 42-vertex geodesic sphere
    const midCache = new Map();
    function midpoint(i, j) {
      const key = i < j ? `${i}_${j}` : `${j}_${i}`;
      if (midCache.has(key)) return midCache.get(key);
      const a = vertices[i];
      const b = vertices[j];
      const idx = vertices.length;
      vertices.push(normalize([(a[0] + b[0]) * 0.5, (a[1] + b[1]) * 0.5, (a[2] + b[2]) * 0.5]));
      midCache.set(key, idx);
      return idx;
    }

    const subFaces = [];
    for (const [a, b, c] of faces) {
      const ab = midpoint(a, b);
      const bc = midpoint(b, c);
      const ca = midpoint(c, a);
      subFaces.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]);
    }

    const edgeSet = new Set();
    const edges = [];
    for (const [a, b, c] of subFaces) {
      for (const [u, v] of [[a, b], [b, c], [c, a]]) {
        const key = u < v ? `${u}_${v}` : `${v}_${u}`;
        if (!edgeSet.has(key)) {
          edgeSet.add(key);
          edges.push([u, v]);
        }
      }
    }

    return { vertices, edges };
  }

  function initPlanet3D(canvas) {
    if (!canvas) return { refresh: () => {} };
    const ctx = canvas.getContext("2d");
    if (!ctx) return { refresh: () => {} };

    const { vertices, edges } = buildGeodesicSphere();

    // Generate twin tilted planetary ring particles
    const ringParticles = [];
    const totalRingCount = 310;
    for (let i = 0; i < totalRingCount; i++) {
      const outer = i % 3 === 0;
      const angle = (i / totalRingCount) * Math.PI * 2 + Math.random() * 0.14;
      const radius = outer
        ? 1.56 + Math.random() * 0.34
        : 1.28 + Math.random() * 0.2;
      const yJitter = (Math.random() - 0.5) * 0.04;
      ringParticles.push({
        angle,
        radius,
        y: yJitter,
        size: Math.random() * 1.7 + 0.7,
        speed: (outer ? 0.0018 : 0.0032) * (outer ? -1 : 1),
        outer,
        sparkle: Math.random() * Math.PI * 2
      });
    }

    // 3 orbiting satellites
    const satellites = [
      { radius: 1.48, tiltX: 0.42, tiltZ: -0.32, angle: 0.4, speed: 0.011, color: "#00E0FF", size: 4.5 },
      { radius: 1.78, tiltX: -0.58, tiltZ: 0.48, angle: 2.6, speed: -0.008, color: "#FF6B9D", size: 4 },
      { radius: 1.65, tiltX: 0.85, tiltZ: 0.15, angle: 4.5, speed: 0.0065, color: "#9D85FF", size: 3.4 }
    ];

    // Glowing surface beacon indices
    const beacons = [0, 3, 6, 9, 13, 19, 25, 31, 38];

    let size = 460;
    let dpr = 1;
    let rotY = 0.4;
    let rotX = 0.34;
    let velY = 0.0048;
    let velX = 0;
    let isDragging = false;
    let lastPX = 0;
    let lastPY = 0;
    let hoverOffsetX = 0;
    let hoverOffsetY = 0;
    let pulseWaves = [];
    let isVisible = true;
    let rafId = null;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      size = Math.max(260, Math.min(rect.width || 460, 540));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(size * dpr);
      canvas.height = Math.floor(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (prefersReducedMotion()) render(0);
    }

    function rotatePoint(x, y, z, rx, ry) {
      // Rotate Y
      const cy = Math.cos(ry);
      const sy = Math.sin(ry);
      const x1 = x * cy - z * sy;
      const z1 = x * sy + z * cy;
      // Rotate X
      const cx = Math.cos(rx);
      const sx = Math.sin(rx);
      const y2 = y * cx - z1 * sx;
      const z2 = y * sx + z1 * cx;
      return [x1, y2, z2];
    }

    function project(x, y, z, radiusPx, cx, cy) {
      const camDist = 4.2;
      const scale = camDist / (camDist - z);
      return {
        x: cx + x * radiusPx * scale,
        y: cy + y * radiusPx * scale,
        z,
        scale
      };
    }

    function render(time) {
      ctx.clearRect(0, 0, size, size);
      const cx = size * 0.5;
      const cy = size * 0.5;
      const planetR = size * 0.255;
      const light = isLightTheme();

      if (!isDragging && !prefersReducedMotion()) {
        rotY += velY;
        rotX += velX;
        velY += (0.0046 - velY) * 0.025;
        velX *= 0.94;
        rotX += (0.34 + hoverOffsetY * 0.22 - rotX) * 0.03;
      }

      const activeRotY = rotY + hoverOffsetX * 0.16;
      const activeRotX = rotX;

      // Project ring particles and split into behind / front for authentic occlusion
      const ringBehind = [];
      const ringFront = [];
      const ringTiltX = 1.18 + activeRotX * 0.35;
      const ringTiltZ = -0.28;

      for (const p of ringParticles) {
        if (!prefersReducedMotion()) p.angle += p.speed;
        const lx = Math.cos(p.angle) * p.radius;
        const lz = Math.sin(p.angle) * p.radius;
        const ly = p.y;

        // Tilt ring plane
        const cz = Math.cos(ringTiltZ);
        const sz = Math.sin(ringTiltZ);
        const rx0 = lx * cz - ly * sz;
        const ry0 = lx * sz + ly * cz;

        const [rx, ry, rz] = rotatePoint(rx0, ry0, lz, ringTiltX, activeRotY * 0.45);
        const proj = project(rx, ry, rz, planetR, cx, cy);
        proj.p = p;
        if (rz < 0) ringBehind.push(proj);
        else ringFront.push(proj);
      }

      // 1. Back half of planetary rings
      drawRingParticles(ringBehind, time, light);

      // 2. Holographic pulse waves (triggered on double-click)
      for (let i = pulseWaves.length - 1; i >= 0; i--) {
        const w = pulseWaves[i];
        w.radius += 2.6;
        w.alpha -= 0.018;
        if (w.alpha <= 0) {
          pulseWaves.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(0, 224, 255, ${w.alpha})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, w.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 3. Planet luminous inner sphere + Fresnel rim glow
      const sphereGrad = ctx.createRadialGradient(
        cx - planetR * 0.32,
        cy - planetR * 0.32,
        planetR * 0.08,
        cx,
        cy,
        planetR * 1.12
      );
      if (light) {
        sphereGrad.addColorStop(0, "rgba(124, 92, 255, 0.28)");
        sphereGrad.addColorStop(0.58, "rgba(99, 68, 245, 0.16)");
        sphereGrad.addColorStop(0.88, "rgba(0, 152, 196, 0.28)");
        sphereGrad.addColorStop(1, "rgba(0, 152, 196, 0)");
      } else {
        sphereGrad.addColorStop(0, "rgba(124, 92, 255, 0.36)");
        sphereGrad.addColorStop(0.52, "rgba(18, 24, 54, 0.78)");
        sphereGrad.addColorStop(0.84, "rgba(0, 224, 255, 0.26)");
        sphereGrad.addColorStop(1, "rgba(0, 224, 255, 0)");
      }
      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, planetR * 1.12, 0, Math.PI * 2);
      ctx.fill();

      // Crisp Fresnel atmospheric edge + outer holographic orbital halo
      ctx.strokeStyle = light ? "rgba(91, 61, 245, 0.48)" : "rgba(0, 224, 255, 0.48)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy, planetR * 1.01, 0, Math.PI * 2);
      ctx.stroke();

      ctx.save();
      ctx.setLineDash([4, 7]);
      ctx.strokeStyle = light ? "rgba(91, 61, 245, 0.22)" : "rgba(124, 92, 255, 0.28)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, planetR * 1.18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // 4. Transform & project geodesic vertices
      const projected = vertices.map(([vx, vy, vz]) => {
        const [rx, ry, rz] = rotatePoint(vx, vy, vz, activeRotX, activeRotY);
        return project(rx, ry, rz, planetR, cx, cy);
      });

      // Draw geodesic wireframe edges with depth attenuation
      for (const [u, v] of edges) {
        const a = projected[u];
        const b = projected[v];
        const avgZ = (a.z + b.z) * 0.5;
        const depthNorm = (avgZ + 1) * 0.5; // 0 (back) -> 1 (front)
        const alpha = light
          ? 0.12 + depthNorm * 0.58
          : 0.08 + depthNorm * 0.68;

        ctx.strokeStyle =
          depthNorm > 0.58
            ? `rgba(0, ${light ? 152 : 224}, ${light ? 196 : 255}, ${alpha})`
            : `rgba(124, 92, 255, ${alpha})`;
        ctx.lineWidth = 0.6 + depthNorm * 0.85;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Draw vertices & pulsing beacons
      const pulse = 0.6 + 0.4 * Math.sin(time * 0.004);
      for (let i = 0; i < projected.length; i++) {
        const pt = projected[i];
        const depthNorm = (pt.z + 1) * 0.5;
        const isBeacon = beacons.includes(i);
        if (!isBeacon && depthNorm < 0.35) continue;

        ctx.fillStyle = isBeacon
          ? `rgba(255, 107, 157, ${0.4 + depthNorm * 0.6})`
          : `rgba(0, ${light ? 152 : 224}, ${light ? 196 : 255}, ${0.25 + depthNorm * 0.65})`;
        const r = isBeacon ? 2.4 + depthNorm * 1.6 : 1.1 + depthNorm * 1.1;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
        ctx.fill();

        if (isBeacon && depthNorm > 0.45) {
          ctx.strokeStyle = `rgba(255, 107, 157, ${(0.35 + depthNorm * 0.35) * pulse})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, r + 3.5 + pulse * 3, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // 5. Front half of planetary rings (occluding planet!)
      drawRingParticles(ringFront, time, light);

      // 6. Orbiting Satellites with glowing halos
      for (const sat of satellites) {
        if (!prefersReducedMotion()) sat.angle += sat.speed;
        const sx = Math.cos(sat.angle) * sat.radius;
        const sz = Math.sin(sat.angle) * sat.radius;
        const [rx, ry, rz] = rotatePoint(sx, 0, sz, sat.tiltX, activeRotY * 0.3 + sat.tiltZ);
        const pt = project(rx, ry, rz, planetR, cx, cy);

        // Glow halo
        const halo = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, sat.size * 3.6);
        halo.addColorStop(0, sat.color);
        halo.addColorStop(1, "rgba(0,0,0,0)");
        ctx.globalAlpha = rz > -0.2 ? 0.65 : 0.25;
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, sat.size * 3.6, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = rz > -0.2 ? 1 : 0.45;
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, sat.size * 0.65 * pt.scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    function drawRingParticles(list, time, light) {
      for (const item of list) {
        const p = item.p;
        const shimmer = 0.58 + 0.42 * Math.sin(time * 0.003 + p.sparkle);
        const depthAlpha = Math.max(0.14, Math.min(0.92, (item.z + 1.8) * 0.34));
        ctx.fillStyle = p.outer
          ? `rgba(${light ? "99, 68, 245" : "157, 133, 255"}, ${depthAlpha * shimmer})`
          : `rgba(0, ${light ? 152 : 224}, ${light ? 196 : 255}, ${depthAlpha * shimmer})`;
        ctx.beginPath();
        ctx.arc(item.x, item.y, p.size * item.scale, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loop(time) {
      if (isVisible) render(time);
      rafId = requestAnimationFrame(loop);
    }

    // Interactive Drag-to-Spin + Hover Tilt + Double-Click Pulse
    canvas.addEventListener("pointerdown", (e) => {
      isDragging = true;
      lastPX = e.clientX;
      lastPY = e.clientY;
      // Avoid hijacking vertical page scroll on touchscreens
      if (e.pointerType !== "touch") {
        canvas.setPointerCapture(e.pointerId);
      }
    });

    canvas.addEventListener("pointermove", (e) => {
      const rect = canvas.getBoundingClientRect();
      if (e.pointerType !== "touch") {
        hoverOffsetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        hoverOffsetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      }

      if (!isDragging) return;
      const dx = e.clientX - lastPX;
      const dy = e.clientY - lastPY;
      rotY += dx * 0.0085;
      if (e.pointerType !== "touch") {
        rotX = Math.max(-1.2, Math.min(1.2, rotX + dy * 0.0085));
        velX = dy * 0.0018;
      }
      velY = dx * 0.0022;
      lastPX = e.clientX;
      lastPY = e.clientY;
      if (prefersReducedMotion()) render(performance.now());
    });

    const endDrag = () => {
      isDragging = false;
    };
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);
    canvas.addEventListener("pointerleave", () => {
      hoverOffsetX = 0;
      hoverOffsetY = 0;
    });

    canvas.addEventListener("dblclick", () => {
      pulseWaves.push({ radius: size * 0.26, alpha: 0.9 });
      velY += 0.045;
      if (prefersReducedMotion()) render(performance.now());
    });

    // Pause loop when hero scrolls out of view
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.05 }
      );
      observer.observe(canvas);
    }

    window.addEventListener("resize", resize);
    resize();

    if (!prefersReducedMotion()) {
      rafId = requestAnimationFrame(loop);
    } else {
      render(0);
    }

    return {
      refresh() {
        render(performance.now());
      },
      pulse() {
        pulseWaves.push({ radius: size * 0.26, alpha: 0.95 });
      },
      destroy() {
        if (rafId) cancelAnimationFrame(rafId);
      }
    };
  }

  // ══════════════════════════════════════════════════════════════════════════
  // 3. CONFETTI BURST ENGINE (CONTACT LAUNCH CELEBRATION)
  // ══════════════════════════════════════════════════════════════════════════
  function launchConfetti(originX, originY) {
    const canvas = document.getElementById("confetti-canvas");
    if (!canvas || prefersReducedMotion()) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ["#7C5CFF", "#00E0FF", "#FF6B9D", "#22D3A8", "#FFD43B", "#FFFFFF"];
    const ox = typeof originX === "number" ? originX : width * 0.5;
    const oy = typeof originY === "number" ? originY : height * 0.65;

    const pieces = Array.from({ length: 110 }, () => {
      const angle = -Math.PI * 0.5 + (Math.random() - 0.5) * Math.PI * 0.95;
      const speed = Math.random() * 11 + 5;
      return {
        x: ox,
        y: oy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - Math.random() * 3,
        w: Math.random() * 7 + 5,
        h: Math.random() * 4 + 3,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.26,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1,
        shape: Math.random() > 0.3 ? "rect" : "circle"
      };
    });

    function frame() {
      ctx.clearRect(0, 0, width, height);
      let alive = 0;

      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.26; // gravity
        p.vx *= 0.985;
        p.rot += p.vRot;
        p.life -= 0.011;

        if (p.life <= 0 || p.y > height + 30) continue;
        alive++;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;

        if (p.shape === "circle") {
          ctx.beginPath();
          ctx.arc(0, 0, p.w * 0.42, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.w * 0.5, -p.h * 0.5, p.w, p.h);
        }
        ctx.restore();
      }

      if (alive > 0) {
        requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    }

    requestAnimationFrame(frame);
  }

  return {
    initStarfield,
    initPlanet3D,
    launchConfetti
  };
})();
