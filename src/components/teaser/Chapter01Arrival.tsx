"use client";

import { useSectionProgress, range } from "@/hooks/use-scroll-journey";
import { Drop, Kicker } from "./Drop";

export default function Chapter01Arrival({
  onScrollDown,
}: {
  onScrollDown?: () => void;
}) {
  const [ref, p] = useSectionProgress<HTMLElement>();
  const out = range(p, 0.5, 1);

  return (
    <section
      id="arrival"
      ref={ref}
      className="relative grid min-h-screen place-items-center overflow-hidden px-8 text-center"
    >
      <div className="absolute left-1/2 top-0 -translate-x-1/2">
        <Drop className="w-12 anim-drop" style={{ animationDelay: ".2s" }} />
      </div>
      <div className="pointer-events-none absolute left-1/2 top-[62%]">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="absolute -left-40 -top-10 h-20 w-80 rounded-[50%] border-2 border-teal/40 anim-ripple"
            style={{ animationDelay: `${1.2 + i * 0.8}s` }}
          />
        ))}
      </div>
      <div
        style={{
          transform: `translateY(${out * -120}px) scale(${1 - out * 0.15})`,
          opacity: 1 - out,
        }}
      >
        <div className="flex justify-center">
          <Kicker n="01" label="ARRIVAL" />
        </div>
        <h1 className="font-display mt-8 text-7xl font-black leading-[0.85] tracking-tighter md:text-[11rem]">
          <span className="block overflow-hidden">
            <span className="block anim-rise" style={{ animationDelay: ".9s" }}>
              Follow
            </span>
          </span>
          <span className="block overflow-hidden pb-4">
            <span
              className="block anim-rise text-shimmer"
              style={{
                animationDelay: "1.05s",
                backgroundImage:
                  "linear-gradient(90deg, var(--teal), var(--aqua), var(--teal))",
              }}
            >
              the drop.
            </span>
          </span>
        </h1>
        <p
          className="mx-auto mt-8 max-w-md text-lg text-navy/60 anim-fade-up"
          style={{ animationDelay: "1.4s" }}
        >
          Five chapters. One splash. Aquatown — Y Junction, Karan Nagar, Kadi.
        </p>
        <div
          onClick={onScrollDown}
          role="button"
          tabIndex={0}
          aria-label="Scroll down to the idea chapter"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              onScrollDown?.();
            }
          }}
          className="mx-auto mt-12 flex h-14 w-8 justify-center rounded-full border-2 border-navy/30 pt-2 anim-fade-up cursor-pointer hover:border-teal transition-colors"
          style={{ animationDelay: "1.6s" }}
        >
          <span className="size-2 animate-bounce rounded-full bg-teal" />
        </div>
      </div>
    </section>
  );
}
