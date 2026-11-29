"use client";

import { useEffect, useState } from "react";
import { CHAPTER_IDS } from "./Rail";

const items = [
  { id: "arrival", n: "01" },
  { id: "idea", n: "02" },
  { id: "countdown", n: "03" },
  { id: "location", n: "04" },
  { id: "contact", n: "05" },
] as const;

export default function DesignNav() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.45;
      for (let i = CHAPTER_IDS.length - 1; i >= 0; i--) {
        const el = document.getElementById(CHAPTER_IDS[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveIdx(i);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id?: string) => {
    if (!id) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full border border-foam/20 bg-navy/80 p-1.5 text-xs tracking-[0.2em] text-foam shadow-2xl backdrop-blur-md select-none">
      <button
        type="button"
        onClick={() => scrollTo()}
        className="rounded-full px-3 py-2 hover:bg-foam/10 transition-colors cursor-pointer"
      >
        ALL
      </button>
      {items.map((i, idx) => (
        <button
          key={i.id}
          type="button"
          onClick={() => scrollTo(i.id)}
          className={`rounded-full px-3 py-2 transition-all cursor-pointer ${
            activeIdx === idx
              ? "bg-aqua text-navy font-bold shadow-md"
              : "hover:bg-foam/10 text-foam"
          }`}
        >
          {i.n}
        </button>
      ))}
    </nav>
  );
}
