'use client';
import { useEffect, useRef } from 'react';

/* The Arboreal tree: a 3D branching structure drawn on a 2D canvas. It grows once, then turns slowly while light
   travels from the trunk to the tips. Decoration only: starts after load, stops off screen, still when motion is reduced. */
type V = [number, number, number];
type Seg = { a: V; b: V; d: number; s: number; parent: number };

function seeded(seed: number) { return () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }

function grow(depthMax: number) {
  const rnd = seeded(41), segs: Seg[] = [], leaves: { p: V; s: number; r: number; k: number }[] = [], tips: number[] = [];
  const norm = (v: V): V => { const l = Math.hypot(...v); return [v[0] / l, v[1] / l, v[2] / l]; };
  const branch = (from: V, dir: V, len: number, d: number, dist: number, parent: number) => {
    // each limb is three short pieces with a slight bend, so it looks grown and not drawn with a ruler
    let p = from, v = dir, last = parent, s = dist;
    for (let i = 0; i < 3; i++) {
      v = norm([v[0] + (rnd() - 0.5) * 0.28, v[1] + 0.05, v[2] + (rnd() - 0.5) * 0.28]);
      const q: V = [p[0] + (v[0] * len) / 3, p[1] + (v[1] * len) / 3, p[2] + (v[2] * len) / 3];
      segs.push({ a: p, b: q, d, s, parent: last }); last = segs.length - 1; p = q; s += len / 3;
      if (d >= depthMax - 2) for (let k = 0; k < 2; k++) leaves.push({ p: [q[0] + (rnd() - 0.5) * 0.16, q[1] + (rnd() - 0.5) * 0.14, q[2] + (rnd() - 0.5) * 0.16], s, r: 0.4 + rnd() * rnd() * 1.9, k: rnd() });
    }
    if (d === depthMax) { tips.push(last); leaves.push({ p, s, r: 1.2 + rnd() * 1.6, k: rnd() }); return; }
    const n = d === 0 ? 5 : d < 3 ? 3 : 2, turn = rnd() * 6.28;
    for (let i = 0; i < n; i++) {
      const a = turn + (i / n) * 6.28 + (rnd() - 0.5) * 0.7, spread = d === 0 ? 0.95 : 0.62 + rnd() * 0.35;
      branch(p, norm([v[0] + Math.cos(a) * spread, v[1] * 0.85 + 0.12, v[2] + Math.sin(a) * spread]), len * (0.7 + rnd() * 0.13), d + 1, s, last);
    }
  };
  branch([0, -1, 0], [0, 1, 0], 0.62, 0, 0, -1);
  for (let i = 0; i < 6; i++) { // roots
    const a = i * 1.05 + 0.3; let p: V = [0, -0.98, 0], s = 0, last = -1;
    for (let j = 0; j < 4; j++) { const q: V = [p[0] + Math.cos(a + j * 0.16) * 0.15, p[1] - 0.012 * j, p[2] + Math.sin(a + j * 0.16) * 0.15]; segs.push({ a: p, b: q, d: 2 + j, s, parent: last }); last = segs.length - 1; p = q; s += 0.15; }
  }
  return { segs, leaves, tips, reach: Math.max(...segs.map((x) => x.s)) + 0.1 };
}

export function LivingTree({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!, ctx = cv.getContext('2d');
    if (!ctx || !cv.offsetParent) return; // hidden on pages that have their own hero picture
    const small = innerWidth < 760, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let tree: ReturnType<typeof grow>, sprites: HTMLCanvasElement[] = [], W = 0, H = 0, raf = 0, on = false, t0 = 0, last = 0, mx = 0, my = 0, ex = 0, ey = 0, light = false;
    const pulses: { path: number[]; u: number; v: number }[] = [];
    const dust = Array.from({ length: small ? 26 : 60 }, (_, i) => ({ x: Math.sin(i * 91.7) * 1.5, z: Math.cos(i * 47.3) * 1.2, o: (i * 0.618) % 1, r: 0.5 + ((i * 0.37) % 1) }));

    const glow = (c: string) => {
      const s = document.createElement('canvas'); s.width = s.height = 64; const g = s.getContext('2d')!, r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      if (light) { r.addColorStop(0, `rgba(${c},.9)`); r.addColorStop(0.5, `rgba(${c},.72)`); r.addColorStop(0.6, `rgba(${c},.1)`); r.addColorStop(1, `rgba(${c},0)`); }
      else { r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.14, `rgba(${c},.95)`); r.addColorStop(0.4, `rgba(${c},.24)`); r.addColorStop(1, `rgba(${c},0)`); }
      g.fillStyle = r; g.fillRect(0, 0, 64, 64); return s;
    };
    // Daylight: leaves and five-petal blossoms, each drawn at four angles so the crown looks natural
    const petal = (c: string, turn: number, flower: boolean) => {
      const s = document.createElement('canvas'); s.width = s.height = 64; const g = s.getContext('2d')!;
      g.translate(32, 32); g.rotate(turn); g.fillStyle = `rgb(${c})`;
      if (flower) {
        for (let i = 0; i < 5; i++) { g.rotate((Math.PI * 2) / 5); g.beginPath(); g.ellipse(0, -11, 7.5, 10.5, 0, 0, 7); g.fill(); }
        g.fillStyle = '#FFE9A8'; g.beginPath(); g.arc(0, 0, 5, 0, 7); g.fill();
      } else {
        g.beginPath(); g.moveTo(0, -30); g.quadraticCurveTo(21, -4, 0, 30); g.quadraticCurveTo(-21, -4, 0, -30); g.fill();
        g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -20); g.lineTo(0, 26); g.stroke();
      }
      return s;
    };
    const DAY: [string, boolean][] = [['206,32,48', false], ['236,84,84', false], ['222,44,58', true], ['240,176,66', true]];
    let day: HTMLCanvasElement[][] = [];
    const paint = () => { light = document.documentElement.dataset.theme === 'light'; sprites = (light ? ['206,32,48', '236,84,84', '222,44,58', '240,176,66'] : ['255,72,72', '255,138,76', '255,64,140', '196,92,255']).map(glow); if (light && !day.length) day = DAY.map(([c, flower]) => [0.5, 1.4, 2.5, 5.4].map((a) => petal(c, a, flower))); };
    const size = () => { const r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, small ? 1.5 : 1.75); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };

    const draw = (time: number) => {
      const age = still ? 99 : (time - t0) / 1000, g = Math.min(1, age / 3.4), front = (1 - Math.pow(1 - g, 2.4)) * tree.reach;
      ex += (mx - ex) * 0.04; ey += (my - ey) * 0.04;
      const ang = 0.5 + (still ? 0 : age * 0.09) + ex * 0.5, ca = Math.cos(ang), sa = Math.sin(ang), tilt = 0.06 + ey * 0.1, ct = Math.cos(tilt), st = Math.sin(tilt);
      const k = Math.min(W * 0.36, H * 0.365), cx = W * 0.53, cy = H * 0.575;
      const pr = (p: V): V => { const x = p[0] * ca - p[2] * sa, z = p[0] * sa + p[2] * ca, y = p[1] * ct - z * st, w = 3.4 / (3.4 + z); return [cx + x * k * w, cy - y * k * w, w]; };
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = light ? 'source-over' : 'lighter';

      // light behind the crown and on the ground
      const halo = ctx.createRadialGradient(cx, cy - k * 0.35, 0, cx, cy - k * 0.35, k * 1.25), a = light ? 0.34 : 0.3;
      halo.addColorStop(0, `rgba(${light ? '255,214,120' : '255,70,80'},${a * g})`); halo.addColorStop(0.45, `rgba(${light ? '250,170,150' : '214,30,110'},${a * 0.42 * g})`); halo.addColorStop(1, light ? 'rgba(250,180,160,0)' : 'rgba(120,20,140,0)');
      ctx.fillStyle = halo; ctx.fillRect(0, 0, W, H);
      ctx.save(); ctx.translate(cx, cy + k * 0.98); ctx.scale(1, 0.16);
      const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, k * 1.15); gr.addColorStop(0, `rgba(${light ? '170,50,50,0.2' : '255,86,70,0.5'})`); gr.addColorStop(1, light ? 'rgba(240,170,120,0)' : 'rgba(200,30,110,0)'); ctx.globalAlpha = g; ctx.fillStyle = gr; ctx.fillRect(-k * 1.2, -k * 1.2, k * 2.4, k * 2.4); ctx.restore();

      // branches, one path per thickness
      const col = light ? ['#3E2326', '#53292D', '#6E2E34', '#8C333B', '#AA3A43', '#C2454C', '#D05A5A'] : ['#8E1F3C', '#B02443', '#D42F4A', '#F04350', '#FF6258', '#FF8068', '#FFA184'];
      const wid = [8.5, 5.4, 3.5, 2.2, 1.4, 0.95, 0.7], sc = k / 330;
      const P = tree.segs.map((s) => (s.s < front ? [pr(s.a), pr(s.b)] : null));
      ctx.lineCap = 'round';
      for (let d = 0; d <= 6; d++) {
        ctx.beginPath();
        tree.segs.forEach((s, i) => { const q = P[i]; if (!q || s.d !== d) return; const f = Math.min(1, (front - s.s) / 0.12); ctx.moveTo(q[0][0], q[0][1]); ctx.lineTo(q[0][0] + (q[1][0] - q[0][0]) * f, q[0][1] + (q[1][1] - q[0][1]) * f); });
        ctx.strokeStyle = col[d]; ctx.lineWidth = Math.max(0.55, wid[d] * sc); ctx.globalAlpha = light ? 0.9 : 0.86; ctx.stroke();
      }
      // leaves
      for (const l of tree.leaves) {
        if (l.s > front) continue;
        const [x, y, w] = pr(l.p), tw = still ? 0.8 : light ? 0.86 + 0.14 * Math.sin(age * 0.6 + l.k * 40) : 0.62 + 0.38 * Math.sin(age * (0.7 + l.k * 1.6) + l.k * 40), r = l.r * 7.2 * sc * w * Math.min(1, (front - l.s) / 0.2) * (light ? 1.1 : 1);
        ctx.globalAlpha = tw * Math.min(1, Math.max(0.3, (w - 0.72) * 2.1)); const c = l.k < 0.46 ? 0 : l.k < 0.74 ? 1 : l.k < 0.93 ? 2 : 3;
        ctx.drawImage(light ? day[c][(l.k * 997 | 0) % 4] : sprites[c], x - r, y - r, r * 2, r * 2);
      }
      if (!still) {
        // light travelling to the tips
        if (g === 1 && pulses.length < (small ? 5 : 11) && Math.random() < 0.07) { const path: number[] = []; let i = tree.tips[(Math.random() * tree.tips.length) | 0]; while (i >= 0) { path.unshift(i); i = tree.segs[i].parent; } pulses.push({ path, u: 0, v: 4.4 + Math.random() * 3.4 }); }
        const dt = Math.min(0.05, (time - last) / 1000);
        for (let i = pulses.length - 1; i >= 0; i--) {
          const p = pulses[i]; p.u += p.v * dt; if (p.u >= p.path.length) { pulses.splice(i, 1); continue; }
          for (let j = 0; j < 7; j++) { const u = p.u - j * 0.24; if (u < 0) break; const q = P[p.path[u | 0]]!; const f = u % 1, r = (13 - j * 1.4) * sc * (light ? 0.5 : 1); ctx.globalAlpha = 0.95 - j * 0.13; ctx.drawImage(sprites[light ? 3 : j < 2 ? 1 : 0], q[0][0] + (q[1][0] - q[0][0]) * f - r, q[0][1] + (q[1][1] - q[0][1]) * f - r, r * 2, r * 2); }
        }
        for (const s of dust) { const u = (s.o + age * 0.028 * s.r) % 1, [x, y, w] = pr([s.x + Math.sin(age * 0.3 + s.o * 9) * 0.06, -1 + u * 2.3, s.z]), r = s.r * 4 * sc * w; ctx.globalAlpha = Math.sin(u * 3.14) * 0.6 * g; ctx.drawImage(light ? day[2][0] : sprites[1], x - r, y - r, r * 2, r * 2); }
      }
      ctx.globalAlpha = 1; last = time;
    };
    const frame = (time: number) => { if (!on) return; if (!small || time - last > 30) draw(time); raf = requestAnimationFrame(frame); };
    const run = (v: boolean) => { if (v === on || still) return; on = v; if (on) { const n = performance.now(); if (!t0) t0 = n; else t0 += n - last; last = n; raf = requestAnimationFrame(frame); } else cancelAnimationFrame(raf); };

    let io: IntersectionObserver | undefined, seen = false;
    const sync = () => run(seen && !document.hidden);
    const redraw = () => { size(); if (still || !on) draw(still ? 0 : last || performance.now()); };
    const move = (e: PointerEvent) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; };
    const mo = new MutationObserver(() => { paint(); if (!on) draw(last); });
    const begin = () => {
      tree = grow(small ? 5 : 6); paint(); size(); cv.classList.add('is-ready');
      if (still) draw(0);
      io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }); io.observe(cv);
      addEventListener('resize', redraw); document.addEventListener('visibilitychange', sync);
      if (matchMedia('(hover: hover)').matches) addEventListener('pointermove', move, { passive: true });
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    };
    let timer = 0;
    const go = () => { timer = window.setTimeout(begin, small ? 350 : 60); };
    // while the opening screen is up, wait, so visitors see this tree grow too
    const queue = () => { if (document.documentElement.dataset.loader === 'on') addEventListener('al-open', go, { once: true }); else go(); };
    if (document.readyState === 'complete') queue(); else addEventListener('load', queue, { once: true });
    return () => { clearTimeout(timer); removeEventListener('load', queue); removeEventListener('al-open', go); run(false); io?.disconnect(); mo.disconnect(); removeEventListener('resize', redraw); document.removeEventListener('visibilitychange', sync); removeEventListener('pointermove', move); };
  }, []);
  return <canvas ref={ref} className={`living-tree ${className}`} aria-hidden="true" />;
}
