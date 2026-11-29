"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";

const MAPS_LINK =
  "https://www.google.com/maps?q=23%C2%B015%2726.9%22N+72%C2%B022%2725.6%22E";
const MAPS_EMBED =
  "https://www.google.com/maps?q=23.257472,72.373778&z=16&output=embed";

export default function LocationSection() {
  return (
    <section
      id="location"
      className="relative bg-[#eef5f7] py-24 sm:py-32 text-[#032230] border-t border-[#032230]/10 overflow-hidden"
    >
      <div className="container section-shell relative z-10">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          {/* Left Location Details */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#087ea4] mb-3">
              Location
            </p>

            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.06] mb-5">
              Narmada Canal,{" "}
              <span className="text-[#087ea4]">Karan Nagar.</span>
            </h2>

            <p className="text-base text-[#032230]/70 leading-relaxed mb-8 max-w-md">
              Positioned along the scenic Narmada Canal in Kadi, within easy
              driving distance from both Ahmedabad and Gandhinagar.
            </p>

            {/* Hairline Distance Rows */}
            <div className="border-y border-[#032230]/15 divide-y divide-[#032230]/15 mb-8 text-sm">
              <div className="py-3.5 flex items-center justify-between">
                <span className="font-bold uppercase tracking-wider text-xs text-[#032230]/60">
                  From Ahmedabad
                </span>
                <span className="font-extrabold text-[#032230]">
                  ~35 mins · 28 km
                </span>
              </div>
              <div className="py-3.5 flex items-center justify-between">
                <span className="font-bold uppercase tracking-wider text-xs text-[#032230]/60">
                  From Gandhinagar
                </span>
                <span className="font-extrabold text-[#032230]">
                  ~25 mins · 18 km
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3 mb-7">
              <MapPin className="h-5 w-5 text-[#087ea4] shrink-0 mt-0.5" />
              <address className="not-italic text-sm sm:text-base font-bold leading-snug">
                Narmada Canal, Karan Nagar, Kadi, Gujarat 382725, India
              </address>
            </div>

            <a
              href={MAPS_LINK}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 bg-[#032230] px-7 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#087ea4]"
            >
              <span>Get Directions</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>

          {/* Right Architectural Map Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="relative h-[380px] sm:h-[460px] lg:h-[500px] overflow-hidden border border-[#032230]/15 bg-[#032230]"
          >
            <iframe
              title="AquaTown location map — Narmada Canal, Karan Nagar, Kadi"
              src={MAPS_EMBED}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
