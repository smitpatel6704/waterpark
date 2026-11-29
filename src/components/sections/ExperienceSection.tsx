"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Anchor,
  Coffee,
  Compass,
  Droplets,
  Flame,
  Moon,
  Ship,
  Sparkles,
  Waves,
  Wind,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface Activity {
  num: string;
  title: string;
  category: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const ACTIVITIES: Activity[] = [
  {
    num: "01",
    title: "Jet Ski",
    category: "High Speed",
    description:
      "Carve across the open canal at thrilling speeds on high-performance personal watercraft.",
    icon: Wind,
  },
  {
    num: "02",
    title: "Speed Boating",
    category: "Thrill Ride",
    description:
      "Feel the rush of twin-hull powerboats tearing through crisp water turns with your crew.",
    icon: Ship,
  },
  {
    num: "03",
    title: "Kayaking",
    category: "Explore",
    description:
      "Paddle at your own rhythm along calm stretches of the Narmada Canal surrounded by open skies.",
    icon: Compass,
  },
  {
    num: "04",
    title: "Banana Boat",
    category: "Group Fun",
    description:
      "Hold tight with friends and family as high-energy tow runs whip across playful wakes.",
    icon: Waves,
  },
  {
    num: "05",
    title: "Wake Boarding",
    category: "Pro Sport",
    description:
      "Ride the wake, catch air, and master clean carves with dedicated tow lines and coaching.",
    icon: Flame,
  },
  {
    num: "06",
    title: "Flyboard",
    category: "Hydro Flight",
    description:
      "Soar above the water surface on hydro-propelled jets for an unforgettable aerial rush.",
    icon: Sparkles,
  },
  {
    num: "07",
    title: "Water Zorbing",
    category: "Play",
    description:
      "Walk, tumble, and sprint across the water inside crystal-clear giant hydro spheres.",
    icon: Droplets,
  },
  {
    num: "08",
    title: "Floating Cafe",
    category: "Lounge",
    description:
      "Refuel right on the water with chilled drinks, fresh bites, and panoramic sunset seating.",
    icon: Coffee,
  },
  {
    num: "09",
    title: "Night Canal Cruise",
    category: "Evening",
    description:
      "Glide under ambient cyan lights and evening breezes for a serene after-dusk voyage.",
    icon: Moon,
  },
  {
    num: "10",
    title: "Kids Splash Zone",
    category: "Family",
    description:
      "A shallow, lifeguard-monitored aquatic playground engineered for safe, nonstop smiles.",
    icon: Anchor,
  },
];

function TiltActivityCard({
  activity,
  reducedMotion,
}: {
  activity: Activity;
  reducedMotion: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const Icon = activity.icon;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 12, ry: x * 12 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: "transform 0.22s ease-out",
      }}
      className="group relative flex-shrink-0 w-[82vw] sm:w-[330px] md:w-[350px] h-[360px] rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-7 flex flex-col justify-between shadow-[0_20px_60px_rgba(3,18,31,0.55)] hover:border-[#4FD1FF]/45 hover:shadow-[0_24px_70px_rgba(79,209,255,0.16)]"
    >
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#4FD1FF]">
          {activity.num} · {activity.category}
        </span>
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#4FD1FF]/10 border border-[#4FD1FF]/25 text-[#4FD1FF] transition-transform duration-300 group-hover:scale-110">
          <Icon className="h-5 w-5" />
        </div>
      </div>

      <div>
        <h3 className="text-2xl font-extrabold text-white tracking-tight mb-3 group-hover:text-[#4FD1FF] transition-colors">
          {activity.title}
        </h3>
        <p className="text-sm text-slate-300 leading-relaxed">
          {activity.description}
        </p>
      </div>

      <div className="h-px w-full bg-gradient-to-r from-[#4FD1FF]/40 via-white/10 to-transparent" />
    </div>
  );
}

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());

  useEffect(() => {
    if (prefersReducedMotion) return;
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 96);

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getScrollAmount()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative bg-[#03121F] py-20 md:py-0 md:min-h-screen flex flex-col justify-center overflow-hidden"
    >
      <div className="container section-shell mb-10 md:mb-12">
        <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#4FD1FF] mb-3">
          10 Signature Experiences
        </p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.06]">
            More than an escape.
            <br />
            <span className="text-[#4FD1FF]">It&rsquo;s an experience.</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-md">
            Scroll to glide through ten purpose-built water activities along the
            Narmada Canal.
          </p>
        </div>
      </div>

      {/* Horizontal Pinned Track (scrollable on mobile) */}
      <div
        ref={trackRef}
        className="flex gap-6 px-4 sm:px-8 md:px-16 overflow-x-auto md:overflow-visible pb-4 md:pb-0 no-scrollbar"
      >
        {ACTIVITIES.map((activity) => (
          <TiltActivityCard
            key={activity.num}
            activity={activity}
            reducedMotion={prefersReducedMotion}
          />
        ))}
      </div>
    </section>
  );
}
