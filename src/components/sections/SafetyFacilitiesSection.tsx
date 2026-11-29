"use client";

import { motion } from "framer-motion";
import {
  Car,
  DoorOpen,
  LifeBuoy,
  ShieldCheck,
  Utensils,
} from "lucide-react";

const FACILITIES = [
  {
    title: "Certified Lifeguards",
    description:
      "Trained aquatic rescue teams stationed across every water zone from open to close.",
    icon: ShieldCheck,
  },
  {
    title: "Life Jackets",
    description:
      "Mandatory international-grade buoyancy vests sized for kids, teens, and adults.",
    icon: LifeBuoy,
  },
  {
    title: "Ample Parking",
    description:
      "Dedicated, well-lit parking bays for cars, two-wheelers, and tour buses.",
    icon: Car,
  },
  {
    title: "Food Court",
    description:
      "Multi-cuisine waterfront dining, refreshments, and shaded family seating.",
    icon: Utensils,
  },
  {
    title: "Changing Rooms",
    description:
      "Hygienic, modern locker suites, freshwater showers, and private changing areas.",
    icon: DoorOpen,
  },
];

export default function SafetyFacilitiesSection() {
  return (
    <section
      id="safety"
      className="relative bg-[#061E30] py-20 sm:py-28 border-t border-white/10"
    >
      <div className="container section-shell">
        <div className="max-w-2xl mb-12 sm:mb-16">
          <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#4FD1FF] mb-3">
            Safety &amp; Facilities
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Designed for{" "}
            <span className="text-[#4FD1FF]">worry-free adventure.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {FACILITIES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-6 transition-all hover:border-[#4FD1FF]/45 hover:-translate-y-1 shadow-[0_16px_44px_rgba(3,18,31,0.45)]"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#4FD1FF]/10 border border-[#4FD1FF]/25 text-[#4FD1FF] transition-transform group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
