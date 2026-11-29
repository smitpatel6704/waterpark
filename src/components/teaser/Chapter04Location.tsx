"use client";

import { useSectionProgress, range } from "@/hooks/use-scroll-journey";
import { Kicker } from "./Drop";
import LocationMap from "./LocationMap";

export default function Chapter04Location() {
  const [ref, p] = useSectionProgress<HTMLElement>();

  return (
    <section
      id="location"
      ref={ref}
      className="relative grid min-h-[120vh] items-center gap-12 px-8 md:grid-cols-2 md:px-24"
    >
      <div
        style={{
          opacity: range(p, 0.1, 0.3),
          transform: `translateX(${(1 - range(p, 0.1, 0.35)) * -60}px)`,
        }}
      >
        <Kicker n="04" label="LOCATION" />
        <h2 className="font-display mt-8 text-6xl font-black leading-[0.9] tracking-tighter md:text-8xl">
          Y Junction,
          <br />
          Karan Nagar,
          <br />
          <span className="text-teal">Kadi.</span>
        </h2>

        <div className="mt-8 space-y-3">
          <p className="text-lg text-navy/70">
            Y Junction, Karan Nagar, Kadi, Gujarat 382725
          </p>
          <p className="font-mono text-sm text-teal">
            23°15&apos;26.9&quot;N 72°22&apos;25.6&quot;E
          </p>
        </div>

        <div className="mt-8">
          <a
            href="https://www.google.com/maps?q=23%C2%B015%2726.9%22N+72%C2%B022%2725.6%22E"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-teal/30 bg-teal/5 px-6 py-3 font-mono text-xs font-bold tracking-[0.2em] text-teal hover:bg-teal hover:text-foam transition-all shadow-sm group cursor-pointer"
          >
            <span>OPEN IN GOOGLE MAPS</span>
            <span className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5">
              ↗
            </span>
          </a>
        </div>
      </div>

      {/* Clean White Map showing Aquatown location with red in/out pulsing animation */}
      <LocationMap />
    </section>
  );
}
