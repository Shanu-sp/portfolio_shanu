import React, { useEffect, useRef, useState } from 'react';

const GRID_STEP = 30;
const LINK_DISTANCE = 135;
const CURSOR_RADIUS = 220;

const LEFT_TELEMETRY = [
  { label: '01 // PYTHON · DJANGO', top: '26%', dot: true },
  { label: 'AGENTIC AI · WORKFLOWS', top: '66%', dot: false },
];

const RIGHT_TELEMETRY = [
  { label: '02 // REACT · VITE', top: '28%', dot: false },
  { label: 'SYSTEM · READY', top: '64%', dot: true },
];

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

function useHeroScrollOpacity() {
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    let rafId = null;

    const update = () => {
      rafId = null;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const fadeStart = 30;
      const fadeDistance = Math.max(280, window.innerHeight * 0.48);
      const next = Math.max(0, Math.min(1, 1 - Math.max(0, scrollY - fadeStart) / fadeDistance));
      setOpacity(next);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return opacity;
}

function createNodes(width, height) {
  const isWide = width >= 1024;
  const countPerSide = isWide ? 16 : 8;
  const nodes = [];

  for (let i = 0; i < countPerSide * 2; i += 1) {
    const isLeft = i < countPerSide;
    const minX = isWide ? (isLeft ? 0.04 : 0.72) : (isLeft ? 0.04 : 0.68);
    const maxX = isWide ? (isLeft ? 0.28 : 0.96) : (isLeft ? 0.32 : 0.96);
    const x = (minX + Math.random() * (maxX - minX)) * width;
    const y = (0.14 + Math.random() * 0.74) * height;

    nodes.push({
      x,
      y,
      minX: minX * width,
      maxX: maxX * width,
      minY: 0.1 * height,
      maxY: 0.9 * height,
      vx: (Math.random() - 0.5) * 0.24,
      vy: (Math.random() - 0.5) * 0.24,
      radius: Math.random() < 0.22 ? 2 : 1.35,
      emerald: Math.random() < 0.25,
      phase: Math.random() * Math.PI * 2,
    });
  }

  return nodes;
}

function pickPulse(nodes) {
  const candidates = [];
  for (let i = 0; i < nodes.length; i += 1) {
    for (let j = i + 1; j < nodes.length; j += 1) {
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      const dist = Math.hypot(dx, dy);
      if (dist > 35 && dist < LINK_DISTANCE) {
        candidates.push([i, j]);
      }
    }
  }

  if (candidates.length === 0) return null;
  const [fromIdx, toIdx] = candidates[Math.floor(Math.random() * candidates.length)];
  const reverse = Math.random() > 0.5;
  return {
    from: reverse ? toIdx : fromIdx,
    to: reverse ? fromIdx : toIdx,
    progress: 0,
    speed: 0.014 + Math.random() * 0.012,
  };
}

export default function HeroAtmosphere() {
  const canvasRef = useRef(null);
  const activeRef = useRef(true);
  const reducedMotion = useReducedMotion();
  const scrollOpacity = useHeroScrollOpacity();
  const active = scrollOpacity > 0.01;
  activeRef.current = active;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes = [];
    let pulses = [];
    let rafId = null;
    let lastPulseTime = 0;

    const pointer = {
      targetX: -9999,
      targetY: -9999,
      x: -9999,
      y: -9999,
      inside: false,
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = createNodes(width, height);
      pulses = [];
    };

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        pointer.targetX = e.clientX - rect.left;
        pointer.targetY = e.clientY - rect.top;
        pointer.inside = true;
      } else {
        pointer.inside = false;
      }
    };

    const drawFrame = (timeMs, animate) => {
      ctx.clearRect(0, 0, width, height);
      if (width === 0 || height === 0) return;

      if (pointer.inside) {
        pointer.x += (pointer.targetX - pointer.x) * 0.12;
        pointer.y += (pointer.targetY - pointer.y) * 0.12;
      } else {
        pointer.x += (-9999 - pointer.x) * 0.05;
        pointer.y += (-9999 - pointer.y) * 0.05;
      }

      // 1. Subtle radial dot-matrix blueprint with cursor illumination
      const cx = width * 0.5;
      const cy = height * 0.5;
      const maxR = Math.hypot(cx, cy);

      for (let gx = (width % GRID_STEP) / 2; gx < width; gx += GRID_STEP) {
        for (let gy = (height % GRID_STEP) / 2; gy < height; gy += GRID_STEP) {
          const edgeFade = Math.max(0, 1 - Math.hypot(gx - cx, gy - cy) / (maxR * 0.96));
          if (edgeFade <= 0.02) continue;

          // Keep center behind headline whisper-quiet
          const centerDistX = Math.abs(gx - cx) / Math.max(220, width * 0.24);
          const centerQuiet = Math.min(1, 0.35 + centerDistX * 0.65);

          let alpha = 0.055 * edgeFade * centerQuiet;
          let emeraldMix = 0;

          if (pointer.inside) {
            const pDist = Math.hypot(gx - pointer.x, gy - pointer.y);
            if (pDist < CURSOR_RADIUS) {
              const glow = 1 - pDist / CURSOR_RADIUS;
              alpha += glow * glow * 0.2;
              emeraldMix = glow * 0.35;
            }
          }

          if (emeraldMix > 0.08) {
            ctx.fillStyle = `rgba(110, 231, 183, ${alpha.toFixed(3)})`;
          } else {
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          }
          ctx.fillRect(gx - 0.6, gy - 0.6, 1.2, 1.2);
        }
      }

      // 2. Update peripheral constellation nodes
      if (animate) {
        for (const node of nodes) {
          node.x += node.vx;
          node.y += node.vy;

          if (node.x < node.minX || node.x > node.maxX) node.vx *= -1;
          if (node.y < node.minY || node.y > node.maxY) node.vy *= -1;
          node.x = Math.max(node.minX, Math.min(node.maxX, node.x));
          node.y = Math.max(node.minY, Math.min(node.maxY, node.y));
        }
      }

      // 3. Draw constellation links
      ctx.lineWidth = 0.75;
      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const a = nodes[i];
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist >= LINK_DISTANCE) continue;

          let alpha = (1 - dist / LINK_DISTANCE) * 0.12;
          let nearCursor = false;

          if (pointer.inside) {
            const midX = (a.x + b.x) * 0.5;
            const midY = (a.y + b.y) * 0.5;
            const pDist = Math.hypot(midX - pointer.x, midY - pointer.y);
            if (pDist < CURSOR_RADIUS) {
              alpha += (1 - pDist / CURSOR_RADIUS) * 0.18;
              nearCursor = true;
            }
          }

          ctx.strokeStyle = nearCursor
            ? `rgba(167, 243, 208, ${alpha.toFixed(3)})`
            : `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // 4. Draw constellation vertices
      for (const node of nodes) {
        const pulseWave = animate ? 0.65 + 0.35 * Math.sin(timeMs * 0.002 + node.phase) : 0.8;
        let alpha = (node.emerald ? 0.42 : 0.28) * pulseWave;

        if (pointer.inside) {
          const pDist = Math.hypot(node.x - pointer.x, node.y - pointer.y);
          if (pDist < CURSOR_RADIUS) {
            alpha = Math.min(0.85, alpha + (1 - pDist / CURSOR_RADIUS) * 0.45);
          }
        }

        ctx.fillStyle = node.emerald
          ? `rgba(52, 211, 153, ${alpha.toFixed(3)})`
          : `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Kinetic signal pulses traveling along edges
      if (animate) {
        if (timeMs - lastPulseTime > 1250 && pulses.length < 4) {
          const nextPulse = pickPulse(nodes);
          if (nextPulse) pulses.push(nextPulse);
          lastPulseTime = timeMs;
        }

        pulses = pulses.filter((p) => {
          p.progress += p.speed;
          if (p.progress >= 1) return false;

          const a = nodes[p.from];
          const b = nodes[p.to];
          const px = a.x + (b.x - a.x) * p.progress;
          const py = a.y + (b.y - a.y) * p.progress;
          const tailProgress = Math.max(0, p.progress - 0.18);
          const tx = a.x + (b.x - a.x) * tailProgress;
          const ty = a.y + (b.y - a.y) * tailProgress;

          const grad = ctx.createLinearGradient(tx, ty, px, py);
          grad.addColorStop(0, 'rgba(52, 211, 153, 0)');
          grad.addColorStop(0.6, 'rgba(52, 211, 153, 0.55)');
          grad.addColorStop(1, 'rgba(255, 255, 255, 0.95)');

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(px, py);
          ctx.stroke();

          ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
          ctx.beginPath();
          ctx.arc(px, py, 1.8, 0, Math.PI * 2);
          ctx.fill();

          return true;
        });
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', onPointerMove, { passive: true });

    if (reducedMotion) {
      drawFrame(0, false);
    } else {
      const loop = (timeMs) => {
        if (!document.hidden && activeRef.current) {
          drawFrame(timeMs, true);
        }
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onPointerMove);
    };
  }, [reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0 transition-opacity duration-300 ease-out"
      style={{ opacity: scrollOpacity }}
    >
      <div className="w-full h-full animate-hero-bloom">
        {/* Interactive Dot-Matrix Blueprint & Signal Constellation */}
        <canvas ref={canvasRef} className="w-full h-full block" />

      {/* Subtle Symmetric Orbital Rings */}
      <svg
        className="absolute inset-0 w-full h-full opacity-60"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <radialGradient id="heroRingFade" cx="50%" cy="46%" r="48%">
            <stop offset="45%" stopColor="#ffffff" stopOpacity="0.06" />
            <stop offset="85%" stopColor="#ffffff" stopOpacity="0.025" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse
          cx="720"
          cy="430"
          rx="520"
          ry="290"
          stroke="url(#heroRingFade)"
          strokeWidth="1"
          strokeDasharray="4 10"
        />
        <ellipse
          cx="720"
          cy="430"
          rx="660"
          ry="370"
          stroke="url(#heroRingFade)"
          strokeWidth="0.75"
        />
      </svg>

      {/* Whisper-Quiet Monochrome Micro-Telemetry (Wide Desktop Flanks Only) */}
      <div className="hidden xl:block">
        {LEFT_TELEMETRY.map((item, idx) => (
          <div
            key={item.label}
            style={{ top: item.top }}
            className={`absolute left-8 2xl:left-14 flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-zinc-500/75 uppercase ${
              idx % 2 === 0 ? 'animate-telemetry-float' : 'animate-telemetry-float-alt'
            }`}
          >
            {item.dot && (
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/70 shadow-[0_0_8px_rgba(52,211,153,0.7)]" />
            )}
            <span>{item.label}</span>
          </div>
        ))}

        {RIGHT_TELEMETRY.map((item, idx) => (
          <div
            key={item.label}
            style={{ top: item.top }}
            className={`absolute right-8 2xl:right-14 flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-zinc-500/75 uppercase ${
              idx % 2 === 0 ? 'animate-telemetry-float-alt' : 'animate-telemetry-float'
            }`}
          >
            <span>{item.label}</span>
            {item.dot && (
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/70 shadow-[0_0_8px_rgba(52,211,153,0.7)]" />
            )}
          </div>
        ))}
      </div>

        {/* Smooth Bottom Blend Into Pure Black */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black to-transparent" />
      </div>
    </div>
  );
}
