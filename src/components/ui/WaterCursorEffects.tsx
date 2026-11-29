"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface ClickRipple {
  id: number;
  x: number;
  y: number;
}

export default function WaterCursorEffects() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [cursor, setCursor] = useState({ x: -200, y: -200, visible: false });
  const [ripples, setRipples] = useState<ClickRipple[]>([]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const isCoarse = window.matchMedia("(pointer: coarse)").matches;

    const onPointerMove = (e: PointerEvent) => {
      if (isCoarse) return;
      setCursor({ x: e.clientX, y: e.clientY, visible: true });
    };

    const onPointerDown = (e: PointerEvent) => {
      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-5), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 800);
    };

    const onPointerLeave = () => {
      setCursor((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
    >
      {/* Soft Cyan Cursor Glow Follower */}
      {cursor.visible && (
        <motion.div
          animate={{ x: cursor.x - 140, y: cursor.y - 140 }}
          transition={{ type: "spring", stiffness: 180, damping: 24, mass: 0.5 }}
          className="hidden md:block absolute h-[280px] w-[280px] rounded-full opacity-35 blur-2xl"
          style={{
            background:
              "radial-gradient(circle, rgba(8,126,164,0.18) 0%, rgba(45,212,191,0.08) 45%, transparent 70%)",
          }}
        />
      )}

      {/* Click / Tap Expanding Water Ripple Rings */}
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            initial={{ scale: 0.2, opacity: 0.65 }}
            animate={{ scale: 2.2, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            style={{ left: r.x - 36, top: r.y - 36 }}
            className="absolute h-[72px] w-[72px] rounded-full border border-[#087ea4]/55"
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
