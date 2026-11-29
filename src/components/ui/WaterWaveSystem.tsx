"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface WaterWaveSystemProps {
  parallaxX?: number;
  parallaxY?: number;
}

const BUBBLES = [
  { left: "10%", size: 7, delay: "0s", dur: "12s" },
  { left: "24%", size: 10, delay: "2.2s", dur: "15s" },
  { left: "38%", size: 6, delay: "1.1s", dur: "11s" },
  { left: "53%", size: 11, delay: "3.6s", dur: "14s" },
  { left: "69%", size: 8, delay: "0.7s", dur: "13s" },
  { left: "84%", size: 9, delay: "2.9s", dur: "12.5s" },
];

export default function WaterWaveSystem({
  parallaxX = 0,
  parallaxY = 0,
}: WaterWaveSystemProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const turbRef = useRef<SVGFETurbulenceElement>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;
    let rafId = 0;
    let start = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - start) * 0.001;
      if (turbRef.current) {
        // Organic, continuous water surface flow
        const bfX = 0.012 + Math.sin(elapsed * 0.35) * 0.002;
        const bfY = 0.048 + Math.cos(elapsed * 0.45) * 0.006;
        turbRef.current.setAttribute("baseFrequency", `${bfX.toFixed(4)} ${bfY.toFixed(4)}`);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion]);

  return (
    <motion.div
      aria-hidden="true"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* SVG Organic Water Refraction Filter */}
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id="natural-water-ripple" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              ref={turbRef}
              type="fractalNoise"
              baseFrequency="0.012 0.048"
              numOctaves="3"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="28"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Organic Displaced Water Surface (No Cartoon Sine Cutouts) */}
      <div
        style={{
          transform: `translate3d(${parallaxX * -14}px, ${parallaxY * -6}px, 0) scale(1.06)`,
          transition: "transform 0.35s ease-out",
          filter: prefersReducedMotion ? undefined : "url(#natural-water-ripple)",
        }}
        className="absolute inset-0"
      >
        {/* Multi-tone natural lagoon depth + sunlit caustic bands */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(6,59,82,0) 0%, rgba(11,94,122,0.52) 24%, rgba(16,130,158,0.68) 52%, rgba(7,63,87,0.92) 82%, #042a3b 100%)",
          }}
        />

        {/* Sunlit Horizontal Caustic Shimmer Streaks */}
        <div
          className="animate-wave-shimmer absolute top-[26%] left-0 h-10 w-[55%] rounded-full blur-xl opacity-40"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(125,232,245,0.55), rgba(255,255,255,0.4), transparent)",
          }}
        />
        <div
          className="animate-wave-shimmer absolute top-[48%] left-[15%] h-14 w-[65%] rounded-full blur-2xl opacity-35"
          style={{
            animationDelay: "-3.2s",
            background:
              "linear-gradient(90deg, transparent, rgba(45,212,191,0.45), rgba(186,242,255,0.35), transparent)",
          }}
        />
        <div
          className="animate-wave-shimmer absolute top-[68%] left-[-10%] h-12 w-[50%] rounded-full blur-xl opacity-30"
          style={{
            animationDelay: "-5.1s",
            background:
              "linear-gradient(90deg, transparent, rgba(56,189,248,0.45), transparent)",
          }}
        />
      </div>

      {/* Soft Horizon Mist Blend */}
      <div
        className="absolute inset-x-0 top-0 h-24"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,59,82,0.95) 0%, rgba(6,59,82,0) 100%)",
        }}
      />

      {/* Rising Translucent Bubbles */}
      <div className="absolute inset-0 overflow-hidden">
        {BUBBLES.map((b, idx) => (
          <span
            key={idx}
            style={
              {
                left: b.left,
                bottom: "-16px",
                width: `${b.size}px`,
                height: `${b.size}px`,
                animationDelay: b.delay,
                "--bubble-dur": b.dur,
              } as React.CSSProperties
            }
            className="animate-bubble-rise absolute rounded-full border border-white/35 bg-white/10"
          />
        ))}
      </div>

      {/* Bottom Seamless Fade into Next Section */}
      <div
        className="absolute inset-x-0 bottom-0 h-20"
        style={{
          background:
            "linear-gradient(180deg, rgba(4,42,59,0) 0%, #042a3b 100%)",
        }}
      />
    </motion.div>
  );
}
