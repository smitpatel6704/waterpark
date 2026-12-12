import { useEffect, useId, useRef, useState } from "react";
import { SectionBadge } from "@/components/section-badge";
import { useCountdown } from "@/hooks/use-countdown";
import { range, useSectionProgress } from "@/hooks/use-scroll-journey";

const WAVE_PATH =
  "M 0 10 Q 55 0 110 10 T 220 10 T 330 10 T 440 10 T 550 10 T 660 10 T 770 10 T 880 10 T 990 10 T 1100 10 T 1210 10 T 1320 10 T 1430 10 T 1540 10 T 1650 10 T 1760 10 V 340 H 0 Z";

export function Chapter03Countdown() {
  const [ref, p] = useSectionProgress<HTMLElement>();
  const c = useCountdown();
  const fill = range(p, 0.25, 0.6) * 100;
  const clipId = `countdown-glyphs-${useId().replace(/:/g, "")}`;
  const textRef = useRef<SVGTextElement>(null);
  const [bbox, setBbox] = useState({ y: 18, height: 206 });

  useEffect(() => {
    let active = true;
    const measure = () => {
      if (!active || !textRef.current) return;
      try {
        const b = textRef.current.getBBox();
        if (b.height > 0) {
          setBbox({ y: b.y, height: b.height });
        }
      } catch {
        // Fallback dimensions remain active in non-layout environments such as jsdom.
      }
    };

    measure();
    if (typeof document !== "undefined" && "fonts" in document) {
      void document.fonts.ready.then(measure);
    }

    return () => {
      active = false;
    };
  }, []);

  const waterY = bbox.y - 12 + (bbox.height + 22) * (1 - fill / 100);

  return (
    <section
      id="countdown"
      ref={ref}
      className="relative h-[200vh] border-t border-aqua-300/25 bg-gradient-to-b from-[#0082ba] via-[#026492] to-[#04476b] text-white"
    >
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(102,217,255,0.22),transparent_60%)]"
        />
        <SectionBadge className="relative mb-6">The Wait Is Over</SectionBadge>
        <div className="relative w-[88vw] max-w-[920px] select-none">
          <svg
            viewBox="0 0 880 250"
            className="block h-auto w-full overflow-visible"
            role="img"
            aria-label="15.03 launch date countdown"
          >
            <defs>
              <clipPath id={clipId}>
                <text
                  x="440"
                  y="222"
                  textAnchor="middle"
                  fontSize="285"
                  className="font-tight font-black tracking-tighter"
                >
                  15.03
                </text>
              </clipPath>
            </defs>

            <text
              ref={textRef}
              x="440"
              y="222"
              textAnchor="middle"
              fontSize="285"
              className="font-tight font-black tracking-tighter"
              fill="rgba(255, 255, 255, 0.08)"
              stroke="rgba(165, 243, 252, 0.55)"
              strokeWidth="2.5"
            >
              15.03
            </text>

            {fill > 0 && (
              <g clipPath={`url(#${clipId})`}>
                <g style={{ transform: `translateY(${waterY - 10}px)` }}>
                  <g className="anim-wave-glyphs">
                    <path d={WAVE_PATH} fill="#66e3ff" />
                  </g>
                </g>
              </g>
            )}
          </svg>
        </div>
        <div
          className="mt-10 grid grid-cols-4 gap-2.5 sm:gap-3 md:gap-6"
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
              className="min-w-16 rounded-2xl border border-white/25 bg-ocean-950/35 px-2.5 py-4 text-center shadow-lg backdrop-blur-md sm:min-w-20 sm:px-4 sm:py-5 md:min-w-36"
            >
              <div
                className="font-tight flex items-center justify-center text-3xl font-black text-white tabular-nums md:text-6xl"
                style={{ perspective: "400px" }}
              >
                {c.ready ? (
                  v.split("").map((digit, charIdx) => (
                    <span key={`${charIdx}-${digit}`} className="anim-flip inline-block">
                      {digit}
                    </span>
                  ))
                ) : (
                  <span>--</span>
                )}
              </div>
              <div className="mt-2 font-mono text-[10px] tracking-[0.3em] text-[#99f0ff]">{l}</div>
            </div>
          ))}
        </div>
        <p className="relative mt-8 font-mono text-xs tracking-[0.3em] text-white/75">
          GRAND LAUNCH · 15 MARCH 2027
        </p>
      </div>
    </section>
  );
}

export default Chapter03Countdown;
