"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface StatItem {
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

const STATS: StatItem[] = [
  {
    value: 10,
    suffix: "+",
    label: "Water Activities",
    detail: "From high-speed Jet Skis & Flyboards to serene Night Canal Cruises.",
  },
  {
    value: 15,
    suffix: "+",
    label: "Waterfront Acres",
    detail: "Expansive open-air destination along Narmada Canal, Karan Nagar.",
  },
  {
    value: 2500,
    suffix: "+",
    label: "Daily Guest Capacity",
    detail: "Engineered for smooth flow, zero crowding, and full-day comfort.",
  },
  {
    value: 100,
    suffix: "%",
    label: "Safety Standards",
    detail: "Certified lifeguards, international life gear, and continuous monitoring.",
  },
];

function AnimatedCounter({
  value,
  suffix,
  inView,
}: {
  value: number;
  suffix: string;
  inView: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const totalFrames = 48;
    const timer = requestAnimationFrame(function step() {
      frame += 1;
      const progress = Math.min(frame / totalFrames, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(value * eased));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    });
    return () => cancelAnimationFrame(timer);
  }, [inView, value]);

  return (
    <span className="tabular-nums">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function WhyAquaTownSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="why-aquatown"
      className="relative bg-[#061E30] py-20 sm:py-28 border-y border-white/10"
    >
      <div ref={ref} className="container section-shell">
        <div className="mb-12 sm:mb-16 max-w-2xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#4FD1FF] mb-3">
            Why AquaTown
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Built at a scale Gujarat has{" "}
            <span className="text-[#4FD1FF]">never seen before.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-7 shadow-[0_18px_50px_rgba(3,18,31,0.45)]"
            >
              <div className="text-4xl sm:text-5xl font-extrabold text-[#4FD1FF] tracking-tight mb-3">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  inView={inView}
                />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                {stat.label}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {stat.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
