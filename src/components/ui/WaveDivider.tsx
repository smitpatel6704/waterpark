"use client";

import { motion } from "framer-motion";

interface WaveDividerProps {
  fill?: string;
  flip?: boolean;
  className?: string;
}

export default function WaveDivider({
  fill = "#03121F",
  flip = false,
  className = "",
}: WaveDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full overflow-hidden leading-[0] ${
        flip ? "rotate-180" : ""
      } ${className}`}
    >
      <motion.svg
        animate={{ x: ["-4%", "0%", "-4%"] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="relative block w-[110%] h-[44px] sm:h-[64px] md:h-[84px]"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        viewBox="0 0 1200 120"
      >
        <path
          d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
          fill={fill}
        />
      </motion.svg>
    </div>
  );
}
