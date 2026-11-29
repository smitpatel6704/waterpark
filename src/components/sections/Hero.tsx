"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import WaterWaveSystem from "@/components/ui/WaterWaveSystem";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Hero() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    setParallax({
      x: e.clientX / window.innerWidth - 0.5,
      y: e.clientY / window.innerHeight - 0.5,
    });
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      aria-label="AquaTown – Something Unique Is Coming to the Water"
      className="relative min-h-[46rem] lg:min-h-[100svh] w-full overflow-hidden bg-[#f4f7f8] text-[#032230] pt-24 pb-10 sm:pt-28 sm:pb-12 flex flex-col justify-between"
    >
      {/* Architectural Hairline Grid Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(3, 34, 48, 0.06) 1px, transparent 1px)",
          backgroundSize: "25% 100%",
        }}
      />

      <div className="container section-shell relative z-10 flex-1 flex flex-col justify-between gap-10">
        {/* Top Metadata Hairline Strip */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-between gap-4 border-y border-[#032230]/15 py-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#032230]/70"
        >
          <span>Kadi, GUJARAT · NARMADA CANAL</span>
          <span className="font-mono text-[#087ea4]">
            23°15&apos;26.9&quot;N 72°22&apos;25.6&quot;E
          </span>
          <span className="hidden sm:inline">GRAND LAUNCH · 15 MAR 2027</span>
        </motion.div>

        {/* Broken-Grid Editorial Display + Organic Water Portal */}
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-end my-auto">
          <div>
            <h1 className="text-[clamp(2.75rem,7.2vw,6.4rem)] font-extrabold leading-[0.94] tracking-[-0.04em] text-[#032230]">
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="block"
              >
                Something
              </motion.span>

              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.18 }}
                className="block sm:pl-[10%]"
              >
                <span className="text-[#087ea4]">Unique</span> Is Coming
              </motion.span>

              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.28 }}
                className="block"
              >
                to the Water<span className="text-[#f25430]">.</span>
              </motion.span>
            </h1>

            <div className="mt-8 sm:mt-10 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end max-w-2xl">
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.42 }}
                className="text-base sm:text-lg text-[#032230]/75 leading-relaxed"
              >
                A first-of-its-kind water experience is taking shape in Gujarat.
                Be among the first to know.
              </motion.p>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.52 }}
                className="flex items-center gap-4"
              >
                <MagneticButton
                  href="#contact"
                  className="group inline-flex items-center gap-2.5 bg-[#032230] px-6 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#087ea4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087ea4]"
                >
                  <span>Notify Me</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </MagneticButton>

                <a
                  href="#location"
                  className="inline-flex items-center gap-1.5 border-b-2 border-[#032230] pb-1 text-sm font-bold uppercase tracking-wider text-[#032230] hover:border-[#087ea4] hover:text-[#087ea4] transition-colors"
                >
                  <span>Location</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>
              </motion.div>
            </div>
          </div>

          {/* Right Architectural Organic Water Portal */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative h-[280px] sm:h-[340px] lg:h-[430px] w-full overflow-hidden border border-[#032230]/15 bg-[#042a3b]"
          >
            <WaterWaveSystem parallaxX={parallax.x} parallaxY={parallax.y} />

            {/* Portal Corner Stamp */}
            <div className="relative z-10 flex h-full flex-col justify-between p-5 text-white">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.24em] text-white/75">
                <span>Live Surface</span>
                <span className="h-2 w-2 rounded-full bg-[#2dd4bf]" />
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#5eead4]">
                  Karan Nagar · Kadi
                </p>
                <p className="mt-1 text-lg font-extrabold tracking-tight text-white">
                  15 March 2027
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Architectural Bar */}
        <div className="border-t border-[#032230]/15 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#032230]/65 font-medium">
          <span>Narmada Canal, Karan Nagar, Kadi, Gujarat 382725</span>
          <a
            href="#countdown"
            className="inline-flex items-center gap-2 font-bold uppercase tracking-[0.2em] text-[#032230] hover:text-[#087ea4] transition-colors"
          >
            <span>Countdown</span>
            <span>↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
