"use client";

import { useState } from "react";
import { useSectionProgress, range } from "@/hooks/use-scroll-journey";
import { Drop, Kicker } from "./Drop";
import ContactModal from "./ContactModal";

export default function Chapter05Contact() {
  const [ref, p] = useSectionProgress<HTMLElement>();
  const [modalOpen, setModalOpen] = useState(false);
  const fall = range(p, 0.15, 0.45);
  const splashed = fall >= 1;

  return (
    <>
      <section
        id="contact"
        ref={ref}
        className="relative grid min-h-screen place-items-center overflow-hidden bg-teal px-8 pb-28 text-center text-foam"
      >
        <Drop
          className="absolute left-1/2 w-10 -translate-x-1/2 transition-[top] ease-out duration-75"
          style={{ top: `${fall * 62}%`, opacity: splashed ? 0 : 1 }}
        />
        <div className="relative" style={{ opacity: range(p, 0.1, 0.3) }}>
          <div className="flex justify-center">
            <Kicker n="05" label="GET IN TOUCH" light />
          </div>
          <h2 className="font-display mt-8 text-7xl font-black leading-[0.85] tracking-tighter md:text-[10rem]">
            Be first
            <br />
            in<span className="text-coral">.</span>
          </h2>
          <div className="relative mt-14 inline-block">
            {splashed &&
              [0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="absolute inset-0 rounded-full border-2 border-foam/70 anim-ripple"
                  style={{ animationDelay: `${i * 0.5}s` }}
                />
              ))}
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className={`relative inline-block rounded-full bg-foam px-14 py-6 font-display text-xl font-bold text-navy transition-transform duration-300 hover:scale-110 active:scale-95 shadow-2xl cursor-pointer ${splashed ? "scale-105" : ""
                }`}
            >
              NOTIFY ME 💧
            </button>
          </div>
          <p className="mt-10 font-mono text-xs tracking-[0.3em] text-foam/60">
            Y JUNCTION · KARAN NAGAR · KADI 382725
          </p>
        </div>
      </section>

      <ContactModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
