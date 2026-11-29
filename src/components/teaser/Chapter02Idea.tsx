"use client";

import { useSectionProgress, range } from "@/hooks/use-scroll-journey";
import { Kicker } from "./Drop";

export default function Chapter02Idea() {
  const [ref, p] = useSectionProgress<HTMLElement>();
  const words = "Something unique is coming to the water.".split(" ");
  const lit = range(p, 0.2, 0.6) * words.length;

  return (
    <section id="idea" ref={ref} className="relative h-[180vh]">
      <div className="sticky top-0 flex h-screen flex-col justify-center px-8 md:px-24">
        <Kicker n="02" label="THE IDEA" />
        <h2 className="font-display mt-8 max-w-6xl text-5xl font-black leading-[0.95] tracking-tighter md:text-[7.5rem]">
          {words.map((w, i) => (
            <span
              key={i}
              className="mr-[0.25em] inline-block transition-all duration-500"
              style={{
                opacity: i < lit ? 1 : 0.12,
                transform: i < lit ? "none" : "translateY(0.15em)",
                color: w === "unique" && i < lit ? "var(--teal)" : undefined,
              }}
            >
              {w}
            </span>
          ))}
        </h2>
        <p
          className="mt-10 max-w-lg text-xl text-navy/60 transition-opacity duration-700"
          style={{ opacity: range(p, 0.55, 0.65) }}
        >
          A first-of-its-kind water experience is taking shape in Gujarat.
        </p>
      </div>
    </section>
  );
}
