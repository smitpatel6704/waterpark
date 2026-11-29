"use client";

import { useSectionProgress, range } from "@/hooks/use-scroll-journey";
import { useCountdown } from "@/hooks/use-countdown";
import { Kicker } from "./Drop";

export default function Chapter03Countdown() {
  const [ref, p] = useSectionProgress<HTMLElement>();
  const c = useCountdown();
  const fill = range(p, 0.25, 0.6) * 100;

  return (
    <section
      id="countdown"
      ref={ref}
      className="relative h-[200vh] bg-navy text-foam"
    >
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-6">
        <Kicker n="03" label="COUNTDOWN" light />
        <div className="relative mt-6 select-none">
          <p className="font-display text-[24vw] font-black leading-none tracking-tighter text-foam/[0.07] [-webkit-text-stroke:2px_color-mix(in_oklab,var(--aqua)_40%,transparent)]">
            15.03
          </p>
          <div
            className="absolute inset-0"
            style={{ clipPath: `inset(${100 - fill}% -10% -5% 0)` }}
          >
            <p className="font-display text-[24vw] font-black leading-none tracking-tighter text-aqua">
              15.03
            </p>
          </div>
          <div
            className="pointer-events-none absolute h-6 overflow-hidden"
            style={{
              top: `calc(${100 - fill}% - 12px)`,
              left: "1.4%",
              right: "-0.8%",
              opacity: fill > 2 && fill < 98 ? 1 : 0,
            }}
          >
            <svg
              viewBox="0 0 1440 24"
              preserveAspectRatio="none"
              className="h-full w-[200%] anim-wave text-aqua"
              aria-hidden
            >
              <path
                d="M0 12 Q 90 0 180 12 T 360 12 T 540 12 T 720 12 T 900 12 T 1080 12 T 1260 12 T 1440 12 V24 H0Z"
                fill="currentColor"
              />
            </svg>
          </div>
        </div>
        <div
          className="mt-10 grid grid-cols-4 gap-3 md:gap-6"
          style={{ opacity: range(p, 0.45, 0.6) }}
        >
          {(
            [
              ["DAYS", c.days],
              ["HRS", c.hours],
              ["MIN", c.minutes],
              ["SEC", c.seconds],
            ] as const
          ).map(([l, v]) => (
            <div
              key={l}
              className="min-w-20 rounded-2xl border border-aqua/20 bg-foam/5 px-4 py-5 text-center backdrop-blur-md md:min-w-36"
            >
              <div
                className="flex items-center justify-center font-display text-3xl font-black tabular-nums md:text-6xl"
                style={{ perspective: "400px" }}
              >
                {c.ready ? (
                  v.split("").map((digit, charIdx) => (
                    <span
                      key={`${charIdx}-${digit}`}
                      className="inline-block anim-flip"
                    >
                      {digit}
                    </span>
                  ))
                ) : (
                  <span>--</span>
                )}
              </div>
              <div className="mt-2 font-mono text-[10px] tracking-[0.3em] text-aqua">
                {l}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-8 font-mono text-xs tracking-[0.3em] text-foam/50">
          GRAND LAUNCH · 15 MARCH 2027
        </p>
      </div>
    </section>
  );
}
