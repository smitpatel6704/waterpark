"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const TARGET_DATE = "2027-03-15T00:00:00";

function getTimeLeft(): TimeLeft {
  const diff = +new Date(TARGET_DATE) - +new Date();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function CountdownSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTimeLeft(getTimeLeft());
    const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: "Days", value: timeLeft.days, pad: 3 },
    { label: "Hours", value: timeLeft.hours, pad: 2 },
    { label: "Minutes", value: timeLeft.minutes, pad: 2 },
    { label: "Seconds", value: timeLeft.seconds, pad: 2 },
  ];

  return (
    <section
      id="countdown"
      className="relative bg-[#032230] py-24 sm:py-32 text-white overflow-hidden"
    >
      {/* Expanding Concentric Water Ripple Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        {!prefersReducedMotion &&
          [0, 1.8, 3.6].map((delay) => (
            <motion.div
              key={delay}
              initial={{ scale: 0.35, opacity: 0.25 }}
              animate={{ scale: 2.3, opacity: 0 }}
              transition={{
                duration: 5.4,
                repeat: Infinity,
                delay,
                ease: "easeOut",
              }}
              className="absolute h-[360px] w-[360px] sm:h-[480px] sm:w-[480px] rounded-full border border-[#2dd4bf]/25"
            />
          ))}
      </div>

      <div className="container section-shell relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/15 pb-6 mb-12 sm:mb-16">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#5eead4] mb-2">
              Launching soon
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              15 March 2027
            </h2>
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/50">
            Narmada Canal · Kadi
          </p>
        </div>

        {/* Monolithic Hairline Countdown Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-white/15 pb-10">
          {units.map((unit, idx) => {
            const display = mounted
              ? String(unit.value).padStart(unit.pad, "0")
              : "--";
            return (
              <div
                key={unit.label}
                className={`relative py-6 sm:py-8 ${idx > 0 ? "lg:border-l lg:border-white/15 lg:pl-10" : ""
                  }`}
              >
                <div className="relative h-20 sm:h-28 flex items-center overflow-hidden">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={display}
                      initial={prefersReducedMotion ? false : { y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={prefersReducedMotion ? undefined : { y: -20, opacity: 0 }}
                      transition={{ duration: 0.28, ease: "easeOut" }}
                      className="text-[clamp(3.25rem,7.5vw,6.25rem)] font-extrabold leading-none tabular-nums tracking-[-0.04em] text-white"
                    >
                      {display}
                    </motion.span>
                  </AnimatePresence>
                </div>

                <span className="mt-3 block text-[11px] font-bold uppercase tracking-[0.24em] text-[#5eead4]">
                  {unit.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
