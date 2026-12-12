import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Check, HardHat, Lightbulb, Plane, Rocket, Search, Sparkles } from "lucide-react";
import { SectionBadge } from "./section-badge";

const milestones = [
  {
    step: "01",
    year: "2023",
    title: "The Vision Begins",
    description:
      "A bold dream was born — to create an unforgettable water adventure experience unlike anything India had ever seen.",
    icon: Lightbulb,
    nodeGradient: "from-amber-400 to-orange-500",
    nodeShadow: "shadow-amber-400/40",
    status: "completed",
    statusLabel: "Completed",
  },
  {
    step: "02",
    year: "2024",
    title: "Inspiration from Dubai",
    description:
      "A visit to Dubai introduced us to world-class inflatable water attractions and immersive entertainment.",
    icon: Plane,
    nodeGradient: "from-aqua-400 to-ocean-600",
    nodeShadow: "shadow-aqua-400/40",
    status: "completed",
    statusLabel: "Completed",
  },
  {
    step: "03",
    year: "2025",
    title: "Research & Planning",
    description:
      "A year dedicated to extensive research, market analysis, location selection, global partnerships, and designing the perfect experience.",
    icon: Search,
    nodeGradient: "from-emerald-400 to-green-600",
    nodeShadow: "shadow-emerald-400/40",
    status: "completed",
    statusLabel: "Completed",
  },
  {
    step: "04",
    year: "2026",
    title: "Start to Build Up",
    description:
      "The dream turned into action! We began building India's BIGGEST inflatable water park with unmatched attractions.",
    icon: HardHat,
    nodeGradient: "from-coral-400 to-rose-600",
    nodeShadow: "shadow-coral-500/45",
    status: "current",
    statusLabel: "Now Building",
  },
  {
    step: "05",
    year: "2027",
    title: "Something BIG is Coming!",
    description:
      "Get ready for the next level of adventure. A whole new experience is on the horizon! Stay tuned!",
    icon: Rocket,
    nodeGradient: "from-violet-400 via-purple-500 to-fuchsia-600",
    nodeShadow: "shadow-purple-500/45",
    status: "upcoming",
    statusLabel: "Stay Tuned",
  },
] as const;

export function JourneyTimeline() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={containerRef}
      id="journey"
      aria-labelledby="timeline-heading"
      className="relative overflow-hidden bg-gradient-to-b from-ocean-950 via-ocean-900 to-ocean-950 py-20 sm:py-24 lg:py-32"
    >
      {/* Ambient background glow & subtle radial depth */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-24 -left-48 h-[520px] w-[520px] rounded-full bg-aqua-500/10 blur-3xl" />
        <div className="absolute -right-48 bottom-24 h-[520px] w-[520px] rounded-full bg-ocean-400/12 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-aqua-400/8 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center sm:mb-18 lg:mb-24"
        >
          <SectionBadge className="mb-4">Our Story</SectionBadge>
          <h2
            id="timeline-heading"
            className="mb-4 font-display text-4xl tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Our{" "}
            <span className="bg-gradient-to-r from-aqua-300 via-aqua-100 to-sun bg-clip-text text-transparent">
              Journey
            </span>
          </h2>
          <p className="mx-auto max-w-xl text-base leading-relaxed font-medium text-white/65 sm:text-lg">
            From a bold vision to India&apos;s biggest inflatable water adventure — follow the
            Aquatown story.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mx-auto max-w-5xl">
          {/* Central Vertical Track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-5 w-px bg-gradient-to-b from-white/5 via-white/15 to-white/5 sm:left-6 md:left-1/2 md:-translate-x-1/2"
          />

          {/* Animated Scroll Progress Beam */}
          <motion.div
            style={{ height: lineHeight }}
            aria-hidden="true"
            className="absolute top-2 left-5 max-h-[75%] w-0.5 origin-top rounded-full bg-gradient-to-b from-aqua-300 via-aqua-400 to-ocean-400 shadow-[0_0_12px_rgba(56,189,248,0.45)] sm:left-6 md:left-1/2 md:-translate-x-1/2"
          />

          {/* Milestone Items */}
          {milestones.map((milestone, index) => {
            const Icon = milestone.icon;
            const isLeft = index % 2 === 0;
            const isCurrent = milestone.status === "current";
            const isUpcoming = milestone.status === "upcoming";

            return (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="relative mb-10 last:mb-0 sm:mb-12 lg:mb-16"
              >
                {/* Horizontal Connector Arm (Desktop) */}
                <div
                  aria-hidden="true"
                  className={`hidden md:block absolute top-1/2 z-10 h-px w-10 -translate-y-1/2 ${
                    isLeft ? "right-1/2 mr-7 bg-gradient-to-l" : "left-1/2 ml-7 bg-gradient-to-r"
                  } ${
                    isCurrent
                      ? "from-aqua-400/70 to-aqua-400/10"
                      : isUpcoming
                        ? "from-aqua-300/60 to-aqua-300/10"
                        : "from-aqua-400/50 to-aqua-400/10"
                  }`}
                />

                {/* Timeline Node — Center */}
                <div
                  aria-hidden="true"
                  className="absolute top-6 left-5 z-20 -translate-x-1/2 sm:left-6 md:top-1/2 md:left-1/2 md:-translate-y-1/2"
                >
                  <div
                    className={`relative flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-ocean-950 bg-gradient-to-br shadow-lg sm:h-12 sm:w-12 md:h-14 md:w-14 ${milestone.nodeGradient} ${milestone.nodeShadow} ${
                      isCurrent
                        ? "ring-4 ring-coral-400/45 ring-offset-2 ring-offset-ocean-950"
                        : isUpcoming
                          ? "ring-4 ring-purple-400/35 ring-offset-2 ring-offset-ocean-950"
                          : ""
                    }`}
                  >
                    <Icon size={20} className="text-white md:h-[22px] md:w-[22px]" />
                    {isCurrent && (
                      <span className="absolute -top-0.5 -right-0.5 h-3.5 w-3.5 animate-ping rounded-full bg-coral-400" />
                    )}
                  </div>
                </div>

                {/* Card — alternating sides */}
                <div
                  className={`ml-13 sm:ml-16 md:ml-0 md:w-[calc(50%-4.25rem)] ${
                    isLeft ? "md:mr-auto" : "md:ml-auto"
                  }`}
                >
                  <article
                    className={`group relative overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 sm:p-7 ${
                      isCurrent
                        ? "border-aqua-400/45 bg-gradient-to-br from-ocean-800/90 via-ocean-900/95 to-ocean-950/95 shadow-2xl shadow-aqua-500/15 backdrop-blur-xl hover:border-aqua-400/70"
                        : isUpcoming
                          ? "border-aqua-300/35 bg-gradient-to-br from-ocean-800/75 via-ocean-900/90 to-ocean-950/90 shadow-xl shadow-aqua-500/15 backdrop-blur-xl hover:border-aqua-300/60"
                          : "border-white/10 bg-ocean-800/55 shadow-lg shadow-black/20 backdrop-blur-md hover:border-aqua-400/35 hover:bg-ocean-800/75 hover:shadow-aqua-500/10"
                    }`}
                  >
                    {/* Top shimmer hairline */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent ${
                        isCurrent
                          ? "via-aqua-300/70"
                          : isUpcoming
                            ? "via-aqua-200/60"
                            : "via-aqua-300/40"
                      }`}
                    />

                    {/* Subtle corner glow */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full blur-2xl transition-opacity duration-300 group-hover:opacity-100 ${
                        isCurrent
                          ? "bg-aqua-400/20 opacity-80"
                          : isUpcoming
                            ? "bg-ocean-400/25 opacity-80"
                            : "bg-aqua-400/10 opacity-0"
                      }`}
                    />

                    {/* Subtle watermark year */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute right-4 bottom-2 font-display text-5xl leading-none tracking-tight select-none sm:text-6xl ${
                        isCurrent
                          ? "text-aqua-300/[0.08]"
                          : isUpcoming
                            ? "text-aqua-200/[0.08]"
                            : "text-white/[0.04]"
                      }`}
                    >
                      {milestone.year}
                    </span>

                    {/* Card Header: Year Badge + Status */}
                    <div className="relative mb-4 flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-xs font-bold tracking-[0.2em] uppercase ${
                          isCurrent
                            ? "border border-aqua-400/40 bg-aqua-500/20 text-aqua-100"
                            : isUpcoming
                              ? "border border-aqua-300/40 bg-ocean-500/25 text-aqua-100"
                              : "border border-aqua-400/25 bg-aqua-500/15 text-aqua-300"
                        }`}
                      >
                        {isCurrent ? (
                          <span className="h-2 w-2 animate-pulse rounded-full bg-aqua-400" />
                        ) : isUpcoming ? (
                          <Sparkles className="h-3 w-3 text-aqua-300" />
                        ) : (
                          <Check className="h-3 w-3 text-aqua-300" />
                        )}
                        {milestone.year}
                      </span>

                      <span
                        className={`font-mono text-[11px] font-semibold tracking-[0.2em] uppercase ${
                          isCurrent
                            ? "text-aqua-300"
                            : isUpcoming
                              ? "text-aqua-200"
                              : "text-white/45"
                        }`}
                      >
                        {milestone.statusLabel}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h3
                      className={`relative mb-2.5 font-poppins text-xl leading-snug font-extrabold tracking-tight md:text-2xl ${
                        isUpcoming
                          ? "bg-gradient-to-r from-white via-aqua-100 to-aqua-300 bg-clip-text text-transparent"
                          : "text-white"
                      }`}
                    >
                      {milestone.title}
                    </h3>
                    <p
                      className={`relative text-sm leading-relaxed font-medium sm:text-[15px] ${
                        isCurrent || isUpcoming ? "text-white/80" : "text-white/70"
                      }`}
                    >
                      {milestone.description}
                    </p>
                  </article>
                </div>
              </motion.div>
            );
          })}

          {/* Bottom anchor dot */}
          <div
            aria-hidden="true"
            className="absolute -bottom-1 left-5 z-20 -translate-x-1/2 sm:left-6 md:left-1/2"
          >
            <div className="h-3.5 w-3.5 rounded-full border-[3px] border-ocean-950 bg-gradient-to-br from-aqua-300 to-ocean-500 shadow-lg shadow-aqua-400/40" />
          </div>
        </div>
      </div>
    </section>
  );
}
