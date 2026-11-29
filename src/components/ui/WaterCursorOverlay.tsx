"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface WakeNode {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  vx: number;
  vy: number;
}

interface Droplet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
}

export default function WaterCursorOverlay() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isTouchDevice =
      window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const target = { x: width * 0.5, y: height * 0.5, active: false };
    const smooth = { x: width * 0.5, y: height * 0.5 };
    const wakes: WakeNode[] = [];
    const droplets: Droplet[] = [];
    // Ambient floating bubble particles across the whole page
    const ambientBubbles = Array.from({ length: isTouchDevice ? 10 : 22 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.5 + Math.random() * 3.5,
      speedY: 0.25 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.08 + Math.random() * 0.16,
    }));
    let lastSpawnX = smooth.x;
    let lastSpawnY = smooth.y;

    const spawnWake = (x: number, y: number, speed: number, vx: number, vy: number) => {
      if (wakes.length > 26) wakes.shift();
      wakes.push({
        x,
        y,
        radius: 14 + Math.min(speed * 0.8, 28),
        alpha: Math.min(0.14 + speed * 0.004, 0.24),
        vx: vx * 0.06,
        vy: vy * 0.06,
      });

      // Occasional subtle water droplets on faster movement
      if (speed > 14 && droplets.length < 18 && Math.random() < 0.35) {
        const angle = Math.atan2(vy, vx) + (Math.random() - 0.5) * 1.4;
        const mag = 0.6 + Math.random() * 1.6;
        droplets.push({
          x: x + (Math.random() - 0.5) * 12,
          y: y + (Math.random() - 0.5) * 12,
          vx: Math.cos(angle) * mag,
          vy: Math.sin(angle) * mag,
          size: 1.4 + Math.random() * 2.2,
          alpha: 0.45,
        });
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isTouchDevice) return;
      target.x = e.clientX;
      target.y = e.clientY;
      target.active = true;
    };

    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      // Single gentle caustic pulse on tap
      wakes.push({
        x: t.clientX,
        y: t.clientY,
        radius: 18,
        alpha: 0.22,
        vx: 0,
        vy: 0,
      });
    };

    const onPointerLeave = () => {
      target.active = false;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const now = performance.now() * 0.001;

      // Render subtle floating bubbles across the whole page
      for (const b of ambientBubbles) {
        b.y -= b.speedY;
        if (b.y < -10) {
          b.y = height + 10;
          b.x = Math.random() * width;
        }
        const bx = b.x + Math.sin(now * 0.8 + b.phase) * 14;
        ctx.strokeStyle = `rgba(79, 209, 255, ${b.alpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(bx, b.y, b.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (!isTouchDevice && target.active) {
        // Smooth liquid inertia
        const prevX = smooth.x;
        const prevY = smooth.y;
        smooth.x += (target.x - smooth.x) * 0.14;
        smooth.y += (target.y - smooth.y) * 0.14;

        const dx = smooth.x - prevX;
        const dy = smooth.y - prevY;
        const speed = Math.hypot(dx, dy);

        const distSinceSpawn = Math.hypot(
          smooth.x - lastSpawnX,
          smooth.y - lastSpawnY
        );
        if (distSinceSpawn > 10) {
          spawnWake(smooth.x, smooth.y, speed, dx, dy);
          lastSpawnX = smooth.x;
          lastSpawnY = smooth.y;
        }

        // Soft ambient cyan/turquoise reflection under pointer
        const glow = ctx.createRadialGradient(
          smooth.x,
          smooth.y,
          0,
          smooth.x,
          smooth.y,
          90 + Math.min(speed * 2, 45)
        );
        glow.addColorStop(0, "rgba(102, 217, 255, 0.11)");
        glow.addColorStop(0.45, "rgba(0, 204, 255, 0.045)");
        glow.addColorStop(1, "rgba(0, 204, 255, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(smooth.x, smooth.y, 135, 0, Math.PI * 2);
        ctx.fill();
      }

      // Render & update liquid wake reflections
      for (let i = wakes.length - 1; i >= 0; i--) {
        const w = wakes[i];
        w.x += w.vx;
        w.y += w.vy;
        w.radius += 1.65;
        w.alpha *= 0.945;

        if (w.alpha < 0.006) {
          wakes.splice(i, 1);
          continue;
        }

        const grad = ctx.createRadialGradient(w.x, w.y, w.radius * 0.25, w.x, w.y, w.radius);
        grad.addColorStop(0, "rgba(0, 204, 255, 0)");
        grad.addColorStop(0.65, `rgba(51, 214, 255, ${w.alpha * 0.55})`);
        grad.addColorStop(0.88, `rgba(180, 245, 255, ${w.alpha * 0.35})`);
        grad.addColorStop(1, "rgba(0, 204, 255, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Render & update micro droplets
      for (let i = droplets.length - 1; i >= 0; i--) {
        const d = droplets[i];
        d.x += d.vx;
        d.y += d.vy;
        d.vx *= 0.96;
        d.vy *= 0.96;
        d.alpha *= 0.93;

        if (d.alpha < 0.02) {
          droplets.splice(i, 1);
          continue;
        }

        ctx.fillStyle = `rgba(190, 246, 255, ${d.alpha})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full mix-blend-screen"
    />
  );
}
