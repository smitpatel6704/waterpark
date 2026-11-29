"use client";

import { useEffect, useState } from "react";
import { Sparkles, Calendar } from "lucide-react";
import { motion } from "framer-motion";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function CountdownTimer({
  targetDate = "2027-03-15T00:00:00",
}: {
  targetDate?: string;
}) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const calculateTimeLeft = () => {
      const difference = +new Date(targetDate) - +new Date();
      if (difference > 0) {
        return {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  if (!mounted) {
    return (
      <div className="mb-6 sm:mb-8 flex items-center justify-center">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-aqua-500/20 bg-white/80 px-4 py-2 text-xs font-bold text-ocean-900 shadow-sm backdrop-blur">
          <Calendar className="h-4 w-4 text-aqua-500" />
          <span>Grand Opening Countdown · 15 March 2027</span>
        </div>
      </div>
    );
  }

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-8 flex flex-col items-center"
    >
      <div className="mb-3.5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-aqua-500/10 via-aqua-500/15 to-ocean-500/10 border border-aqua-500/20 px-3.5 py-1 text-[11px] sm:text-xs font-black uppercase tracking-wider text-ocean-900 shadow-sm">
        <Sparkles className="h-3.5 w-3.5 text-aqua-600 animate-pulse" />
        Opening Countdown
      </div>

      <div className="flex items-center justify-center gap-1.5 sm:gap-3">
        {units.map((unit, index) => (
          <div key={unit.label} className="flex items-center">
            <div className="flex flex-col items-center justify-center rounded-2xl border border-ocean-900/10 bg-white px-3 py-2 sm:px-4 sm:py-3 md:px-5 md:py-3.5 shadow-[0_8px_20px_rgba(0,51,77,0.06)] min-w-[60px] sm:min-w-[74px] md:min-w-[84px] transition-transform hover:-translate-y-0.5">
              <span className="text-xl sm:text-2xl md:text-3xl font-black text-ocean-950 font-mono tracking-tight leading-none">
                {String(unit.value).padStart(2, "0")}
              </span>
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-ocean-800/50 mt-1">
                {unit.label}
              </span>
            </div>
            {index < units.length - 1 && (
              <span className="text-base sm:text-xl font-black text-aqua-500 mx-0.5 sm:mx-1 select-none animate-pulse">
                :
              </span>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
