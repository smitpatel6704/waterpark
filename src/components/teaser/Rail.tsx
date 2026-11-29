"use client";

import { useEffect, useState } from "react";
import { Drop } from "./Drop";

export const CHAPTER_IDS = [
  "arrival",
  "idea",
  "countdown",
  "location",
  "contact",
] as const;

export default function Rail() {
  const [p, setP] = useState(0);

  useEffect(() => {
    const on = () =>
      setP(
        window.scrollY /
          Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      );
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <>
      {/* Mobile top progress bar */}
      <div className="fixed inset-x-0 top-0 z-50 h-1 bg-navy/10 md:hidden">
        <div className="h-full bg-teal" style={{ width: `${p * 100}%` }} />
      </div>

      {/* Desktop left vertical rail with traveling water droplet */}
      <div className="fixed left-8 top-[10vh] z-40 hidden h-[80vh] w-0.5 rounded bg-navy/10 mix-blend-difference md:block pointer-events-none">
        {/* Filled top track portion */}
        <div
          className="w-full rounded bg-aqua"
          style={{ height: `${p * 100}%` }}
        />

        {/* Traveling Droplet Container */}
        <div
          className="absolute -left-[11px] !w-6 !h-[33.6px] -translate-y-1/2 pointer-events-none"
          style={{ top: `${p * 100}%` }}
        >
          <Drop
            id="rail-traveling-drop"
            className="!w-6 !h-[33.6px] !max-w-none block drop-shadow-sm"
            style={{ width: "24px", height: "33.6px", maxWidth: "none" }}
          />
        </div>
      </div>
    </>
  );
}
