"use client";

import { useEffect, useRef } from "react";

type BurstType = "peony" | "ring" | "willow" | "crackle" | "chrys" | "name";

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  gr: number;
  kind: BurstType;
  age: number;
  hold?: number;
}

interface Spark {
  x: number;
  y: number;
  px: number;
  py: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  h: number;
  sat: number;
  drag: number;
  g: number;
  size: number;
  tail: number;
  crackle?: boolean;
  // For "Hasya" name sparks
  tx?: number;
  ty?: number;
  delay?: number;
  hold?: number;
  name?: boolean;
  free?: number;
}

interface SmokePuff {
  x: number;
  y: number;
  r: number;
  h: number;
  age: number;
  life: number;
  vx: number;
  vy: number;
}

interface Flash {
  x: number;
  y: number;
  h: number;
  age: number;
  p: number;
}

const TYPES: BurstType[] = [
  "peony",
  "ring",
  "willow",
  "crackle",
  "peony",
  "chrys",
];

const CONFIG = {
  name: "Hasya",
  hue: 340,
  rise: 0.78,
  gravity: 150,
  drag: 2.8,
  trail: 8.5,
  nameHold: 2.4,
  namePoints: 1050,
};

interface SymbolFireworksProps {
  finaleTrigger?: boolean;
}

export default function SymbolFireworks({
  finaleTrigger = false,
}: SymbolFireworksProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const finaleRef = useRef(finaleTrigger);
  const launchFinaleRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    finaleRef.current = finaleTrigger;
    if (finaleTrigger && launchFinaleRef.current) {
      launchFinaleRef.current();
    }
  }, [finaleTrigger]);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const g = cv.getContext("2d");
    if (!g) return;

    const fire = document.createElement("canvas");
    const f = fire.getContext("2d");
    if (!f) return;

    const R = Math.random;
    const hueAt = (k: number) => (((CONFIG.hue + k) % 360) + 360) % 360;

    // Glow sprites, one per hue (white-hot core, coloured halo)
    const sprites: Record<string, HTMLCanvasElement> = {};
    const getSprite = (h: number, sat = 100) => {
      const key = `${Math.round(h / 6) * 6}_${sat}`;
      if (sprites[key]) return sprites[key];
      const c = document.createElement("canvas");
      c.width = c.height = 32;
      const s = c.getContext("2d");
      if (s) {
        const r = s.createRadialGradient(16, 16, 0, 16, 16, 16);
        r.addColorStop(0, "rgba(255,255,255,1)");
        r.addColorStop(0.16, `hsla(${h},${sat}%,78%,.95)`);
        r.addColorStop(0.42, `hsla(${h},${sat}%,56%,.28)`);
        r.addColorStop(1, `hsla(${h},${sat}%,50%,0)`);
        s.fillStyle = r;
        s.fillRect(0, 0, 32, 32);
      }
      sprites[key] = c;
      return c;
    };

    const haze = (() => {
      const c = document.createElement("canvas");
      c.width = c.height = 64;
      const s = c.getContext("2d");
      if (s) {
        const r = s.createRadialGradient(32, 32, 0, 32, 32, 32);
        r.addColorStop(0, "rgba(255,255,255,.5)");
        r.addColorStop(0.5, "rgba(255,255,255,.18)");
        r.addColorStop(1, "rgba(255,255,255,0)");
        s.fillStyle = r;
        s.fillRect(0, 0, 64, 64);
      }
      return c;
    })();

    let W = 0;
    let H = 0;
    let D = 1;
    let S = 1;
    let base = 0;

    let rockets: Rocket[] = [];
    let sparks: Spark[] = [];
    let smoke: SmokePuff[] = [];
    let flashes: Flash[] = [];
    let namePts: Array<[number, number]> = [];
    const queue: Array<{
      at: number;
      x: number;
      y: number;
      kind: BurstType;
      hold?: number;
    }> = [];

    let taps = 0;
    let lastT = 0;
    let t0 = 0;
    let now = 0;
    let nextAuto = 1.1;
    let animationId = 0;

    const computeNameTargets = () => {
      const c = document.createElement("canvas");
      const s = c.getContext("2d");
      if (!s || W === 0 || H === 0) return;
      c.width = W;
      c.height = H;

      const resolvedScript = getComputedStyle(document.documentElement)
        .getPropertyValue("--font-great-vibes")
        .trim();
      const fontFamily = resolvedScript
        ? `${resolvedScript}, Georgia, serif`
        : "italic bold Georgia, serif";

      let fs = Math.min(H * 0.34, W * 0.44);
      const makeFont = (sz: number) => `${sz}px ${fontFamily}`;
      s.font = makeFont(fs);
      const measured = s.measureText(CONFIG.name).width || 1;
      fs = Math.min(fs, (fs * W * 0.78) / measured);
      s.font = makeFont(fs);
      s.fillStyle = "#ffffff";
      s.textAlign = "center";
      s.textBaseline = "middle";
      s.fillText(CONFIG.name, W / 2, H * 0.45);

      const px = s.getImageData(0, 0, W, H).data;
      const pts: Array<[number, number]> = [];
      const step = W < 640 ? 2 : 3;
      for (let y = 0; y < H; y += step) {
        for (let x = 0; x < W; x += step) {
          if (px[(y * W + x) * 4 + 3] > 100) {
            pts.push([x, y]);
          }
        }
      }
      for (let i = pts.length - 1; i > 0; i--) {
        const j = (R() * (i + 1)) | 0;
        [pts[i], pts[j]] = [pts[j], pts[i]];
      }
      namePts = pts.slice(0, Math.min(pts.length, CONFIG.namePoints));
    };

    const resize = () => {
      D = Math.min(2, window.devicePixelRatio || 1);
      W = window.innerWidth;
      H = window.innerHeight;
      S = Math.min(1.4, Math.max(0.6, H / 700));
      base = H * 0.92;
      cv.width = fire.width = W * D;
      cv.height = fire.height = H * D;
      computeNameTargets();
    };

    const launch = (
      x: number,
      y: number,
      kind: BurstType,
      hold?: number
    ) => {
      const sx = Math.max(16, Math.min(W - 16, x + (R() - 0.5) * 40));
      const h = Math.max(60, base - y);
      const riseTime = kind === "name" ? 0.45 : CONFIG.rise * (0.85 + R() * 0.3);
      const gr = (2 * h) / (riseTime * riseTime);
      rockets.push({
        x: sx,
        y: base,
        vx: (x - sx) / riseTime,
        vy: -gr * riseTime,
        gr,
        kind,
        age: 0,
        hold,
      });
    };

    const burst = (r: Rocket) => {
      const { x, y, kind } = r;
      const sz = S * (0.85 + R() * 0.3);
      const h0 =
        kind === "willow"
          ? 38
          : hueAt((R() - 0.5) * 80 + (R() < 0.3 ? 160 : 0));

      flashes.push({ x, y, h: h0, age: 0, p: kind === "name" ? 1.4 : 1 });
      for (let i = 0; i < 7; i++) {
        smoke.push({
          x: x + (R() - 0.5) * 120 * sz,
          y: y + (R() - 0.5) * 90 * sz,
          r: (40 + R() * 50) * sz,
          h: h0,
          age: 0,
          life: 6 + R() * 3,
          vx: 6 + R() * 6,
          vy: -2 - R() * 3,
        });
      }

      const add = (
        n: number,
        speed: number,
        o: {
          life: number;
          h?: number;
          sat?: number;
          drag?: number;
          g?: number;
          size?: number;
          tail?: number;
          ring?: boolean;
          crackle?: boolean;
        }
      ) => {
        for (let i = 0; i < n; i++) {
          let a = R() * Math.PI * 2;
          let sp = speed * sz;
          if (o.ring) {
            a = (i / n) * Math.PI * 2;
            sp *= 0.97 + R() * 0.06;
          } else {
            const u = R() * 2 - 1;
            sp *= Math.sqrt(1 - u * u) * 0.35 + 0.65 + R() * 0.05;
          }
          const tilt = o.ring ? 0.55 : 1;
          sparks.push({
            x,
            y,
            px: x,
            py: y,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp * tilt,
            age: 0,
            life: o.life * (0.75 + R() * 0.5),
            h: o.h ?? h0,
            sat: o.sat ?? 100,
            drag: o.drag ?? CONFIG.drag,
            g: (o.g ?? 1) * CONFIG.gravity * S,
            size: o.size ?? 7,
            tail: o.tail ?? 0,
            crackle: o.crackle,
          });
        }
      };

      if (kind === "name") {
        if (namePts.length === 0) computeNameTargets();
        const k = Math.max(1, namePts.length);
        namePts.forEach(([tx, ty], i) => {
          const a = R() * Math.PI * 2;
          const sp = (220 + R() * 200) * S;
          sparks.push({
            x,
            y,
            px: x,
            py: y,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp,
            age: 0,
            life: 99,
            h: 42,
            sat: 100,
            drag: CONFIG.drag,
            g: 0,
            size: 10,
            tail: 0,
            tx,
            ty,
            delay: 0.18 + (i / k) * 0.2,
            hold: r.hold ?? CONFIG.nameHold,
            name: true,
          });
        });
        add(80, 320, { life: 1.5, h: 42, size: 6, tail: 0.3 });
        return;
      }

      if (kind === "peony") {
        add(150, 420, { life: 1.9 });
        add(40, 230, { life: 1.4, h: hueAt(180) });
      }
      if (kind === "ring") {
        add(90, 400, { life: 1.8, ring: true });
        add(30, 120, { life: 1.2, h: 45, sat: 70 });
      }
      if (kind === "willow") {
        add(130, 330, {
          life: 3.2,
          h: 36,
          sat: 85,
          drag: 2.1,
          g: 1.5,
          size: 6,
          tail: 0.9,
        });
      }
      if (kind === "crackle") {
        add(120, 380, {
          life: 1.5,
          h: 48,
          sat: 60,
          crackle: true,
          tail: 0.4,
        });
      }
      if (kind === "chrys") {
        add(140, 450, { life: 2.1, tail: 0.5 });
        add(50, 260, { life: 1.6, h: 48, sat: 70 });
      }
    };

    const clampOutsideCenter = (x: number, y: number): [number, number] => {
      if (finaleRef.current) return [x, y];
      const inCenterX = x > W * 0.18 && x < W * 0.82;
      const inCenterY = y > H * 0.24 && y < H * 0.76;
      if (!inCenterX || !inCenterY) return [x, y];
      return [x, H * (0.1 + R() * 0.12)];
    };

    const tap = (x: number, y: number) => {
      taps++;
      const rawY =
        y > base - 40 ? H * (0.12 + R() * 0.12) : Math.max(H * 0.08, y);
      const [tx, ty] = clampOutsideCenter(x, rawY);
      launch(tx, ty, TYPES[(taps - 1) % TYPES.length]);
    };

    launchFinaleRef.current = () => {
      computeNameTargets();
      const baseTime = now || performance.now();
      // Multi-wave celebratory salvo surrounding "Hasya"
      [
        { delay: 0, x: 0.16, y: 0.24, kind: "willow" as BurstType },
        { delay: 110, x: 0.84, y: 0.22, kind: "peony" as BurstType },
        { delay: 260, x: 0.28, y: 0.16, kind: "chrys" as BurstType },
        { delay: 380, x: 0.72, y: 0.16, kind: "ring" as BurstType },
        { delay: 1500, x: 0.18, y: 0.32, kind: "crackle" as BurstType },
        { delay: 1650, x: 0.82, y: 0.3, kind: "willow" as BurstType },
      ].forEach((shot) => {
        queue.push({
          at: baseTime + shot.delay,
          x: W * shot.x,
          y: H * shot.y,
          kind: shot.kind,
        });
      });
      queue.push({
        at: baseTime,
        x: W * 0.5,
        y: H * 0.45,
        kind: "name",
        hold: 3.1,
      });
    };

    const handlePointerDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement | null)?.closest("button, a")) return;
      tap(e.clientX, e.clientY);
    };

    resize();
    if (finaleRef.current) {
      launchFinaleRef.current();
    } else {
      launch(W * 0.2, H * 0.18, "willow");
      launch(W * 0.8, H * 0.2, "peony");
    }

    window.addEventListener("resize", resize);
    window.addEventListener("pointerdown", handlePointerDown);

    const frame = (ms: number) => {
      now = ms;
      if (!t0) t0 = ms;
      const dt = Math.min(0.05, (ms - (lastT || ms)) / 1000);
      lastT = ms;
      const t = (ms - t0) / 1000;

      for (let i = queue.length - 1; i >= 0; i--) {
        if (ms >= queue[i].at) {
          const q = queue.splice(i, 1)[0];
          launch(q.x, q.y, q.kind, q.hold);
        }
      }

      if (!finaleRef.current && t > nextAuto) {
        nextAuto = t + 1.1;
        const zone = R();
        let ax = W * (0.12 + R() * 0.76);
        let ay = H * (0.09 + R() * 0.13);
        if (zone < 0.25) {
          ax = W * (0.06 + R() * 0.1);
          ay = H * (0.18 + R() * 0.55);
        } else if (zone < 0.5) {
          ax = W * (0.84 + R() * 0.1);
          ay = H * (0.18 + R() * 0.55);
        } else if (zone < 0.65) {
          ax = W * (0.15 + R() * 0.7);
          ay = H * (0.78 + R() * 0.08);
        }
        tap(ax, ay);
      }

      // Fade fire layer for glowing trails
      f.setTransform(D, 0, 0, D, 0, 0);
      f.globalCompositeOperation = "destination-out";
      f.fillStyle = `rgba(0,0,0,${1 - Math.exp(-dt * CONFIG.trail)})`;
      f.fillRect(0, 0, W, H);
      f.globalCompositeOperation = "lighter";

      rockets = rockets.filter((r) => {
        r.age += dt;
        const ox = r.x;
        const oy = r.y;
        r.vy += r.gr * dt;
        r.x += r.vx * dt + Math.sin(r.age * 40) * 0.25;
        r.y += r.vy * dt;

        for (let k = 0; k < 3; k++) {
          const m = k / 3;
          f.globalAlpha = 0.9;
          const s = 7 * S;
          f.drawImage(
            getSprite(35, 90),
            ox + (r.x - ox) * m - s / 2,
            oy + (r.y - oy) * m - s / 2,
            s,
            s
          );
        }

        if (R() < 0.8) {
          sparks.push({
            x: r.x,
            y: r.y,
            px: r.x,
            py: r.y,
            vx: (R() - 0.5) * 40,
            vy: 30 + R() * 50,
            age: 0,
            life: 0.35 + R() * 0.3,
            h: 30,
            sat: 90,
            drag: 3,
            g: CONFIG.gravity * S,
            size: 4,
            tail: 0,
          });
        }

        if (r.vy >= -12) {
          burst(r);
          return false;
        }
        return true;
      });

      const nextSparks: Spark[] = [];
      for (const p of sparks) {
        p.age += dt;
        p.px = p.x;
        p.py = p.y;

        if (p.name && p.tx !== undefined && p.ty !== undefined) {
          const a = p.age;
          const delay = p.delay ?? 0.32;
          const hold = p.hold ?? CONFIG.nameHold;
          if (a > delay && !p.free) {
            const k = Math.min(1, (a - delay) * 1.6) * 90;
            const c = 2 * Math.sqrt(k) * 1.05;
            p.vx += ((p.tx - p.x) * k - p.vx * c) * dt;
            p.vy += ((p.ty - p.y) * k - p.vy * c) * dt;
            if (a > delay + 0.9 + hold) {
              p.free = a;
              p.vx = (R() - 0.5) * 18;
              p.vy = R() * 10;
              p.life = a + 1.8 + R() * 2.2;
            }
          } else {
            const d = Math.exp(-(p.free ? 1.2 : CONFIG.drag) * dt);
            p.vx *= d;
            p.vy *= d;
            if (p.free) {
              p.vy += 22 * S * dt;
              p.vx += Math.sin(t * 1.3 + p.ty * 0.05) * 6 * dt;
            }
          }
          p.x += p.vx * dt;
          p.y += p.vy * dt;
        } else {
          const d = Math.exp(-p.drag * dt);
          p.vx *= d;
          p.vy = p.vy * d + p.g * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
        }

        if (p.age >= p.life) {
          if (p.crackle) {
            for (let k = 0; k < 2; k++) {
              nextSparks.push({
                x: p.x,
                y: p.y,
                px: p.x,
                py: p.y,
                vx: (R() - 0.5) * 90,
                vy: (R() - 0.5) * 90,
                age: 0,
                life: 0.12 + R() * 0.12,
                h: 50,
                sat: 0,
                drag: 4,
                g: 0,
                size: 9,
                tail: 0,
              });
            }
          }
          continue;
        }

        nextSparks.push(p);

        const k = p.free
          ? (p.age - p.free) / (p.life - p.free)
          : p.name
            ? 0
            : p.age / p.life;
        let a = k < 0.7 ? 1 : 1 - (k - 0.7) / 0.3;
        if (k > 0.55 && R() < (k - 0.5) * 0.9) a *= 0.15;
        if (p.name && !p.free && p.tx !== undefined) {
          a = 0.75 + 0.25 * Math.sin(t * 9 + p.tx * 0.3);
        }

        const hue = p.name ? 40 - k * 25 : p.h - k * 18 * (p.sat ? 1 : 0);
        const spr = getSprite(hue < 0 ? hue + 360 : hue, p.free ? 95 : p.sat);
        const s =
          p.size *
          S *
          (1 - k * 0.45) *
          (p.name && p.age < 0.5 ? 1.3 : 1);
        const dist = Math.hypot(p.x - p.px, p.y - p.py);
        const n = Math.min(4, 1 + ((dist / (s * 0.45)) | 0));

        f.globalAlpha = a;
        for (let j = 0; j < n; j++) {
          const m = (j + 1) / n;
          f.drawImage(
            spr,
            p.px + (p.x - p.px) * m - s / 2,
            p.py + (p.y - p.py) * m - s / 2,
            s,
            s
          );
        }

        if (p.tail && R() < p.tail * 0.5) {
          nextSparks.push({
            x: p.x,
            y: p.y,
            px: p.x,
            py: p.y,
            vx: 0,
            vy: 10,
            age: 0,
            life: 0.5 + R() * 0.5,
            h: 34,
            sat: 80,
            drag: 3,
            g: 30,
            size: 3.5,
            tail: 0,
          });
        }
      }
      sparks = nextSparks;
      f.globalAlpha = 1;

      // Pure black sky composite
      g.setTransform(D, 0, 0, D, 0, 0);
      g.globalCompositeOperation = "source-over";
      g.globalAlpha = 1;
      g.fillStyle = "#000000";
      g.fillRect(0, 0, W, H);

      g.globalCompositeOperation = "lighter";
      flashes = flashes.filter((fl) => {
        fl.age += dt;
        const a = Math.exp(-fl.age * 4.5) * 0.42 * fl.p;
        if (a < 0.01) return false;
        const grad = g.createRadialGradient(fl.x, fl.y, 0, fl.x, fl.y, W * 0.9);
        grad.addColorStop(0, `hsla(${fl.h},90%,60%,${a * 0.5})`);
        grad.addColorStop(0.4, `hsla(${fl.h},80%,45%,${a * 0.14})`);
        grad.addColorStop(1, "rgba(0,0,0,0)");
        g.fillStyle = grad;
        g.fillRect(0, 0, W, H);
        return true;
      });

      smoke = smoke.filter((s) => {
        s.age += dt;
        if (s.age > s.life) return false;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.r += 7 * dt;

        let lit = 0;
        for (const fl of flashes) {
          lit +=
            Math.exp(-fl.age * 3) *
            Math.max(0, 1 - Math.hypot(fl.x - s.x, fl.y - s.y) / (W * 0.6));
        }
        const a = Math.sin((Math.PI * s.age) / s.life) * (0.05 + lit * 0.2);

        g.globalAlpha = Math.min(0.3, a);
        g.drawImage(getSprite(s.h, 25), s.x - s.r, s.y - s.r, s.r * 2, s.r * 2);
        g.globalAlpha = Math.min(0.2, a * 0.8);
        g.drawImage(
          haze,
          s.x - s.r * 1.3,
          s.y - s.r * 1.3,
          s.r * 2.6,
          s.r * 2.6
        );
        return true;
      });

      g.globalAlpha = 1;
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.drawImage(fire, 0, 0);

      animationId = requestAnimationFrame(frame);
    };

    animationId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
