import Image from "next/image";

export default function Footer() {
  return (
    <footer className="relative bg-[#032230] text-white pt-16 pb-10 overflow-hidden">
      {/* Wave Top Edge blending from Location (#eef5f7) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-full overflow-hidden leading-[0]"
      >
        <svg
          className="relative block w-[calc(100%+1.3px)] h-[44px] sm:h-[64px]"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1200 120"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            fill="#eef5f7"
          />
        </svg>
      </div>

      <div className="container section-shell relative z-10 pt-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-white/15">
          <div>
            <a href="#top" className="relative block h-10 w-44 mb-3">
              <Image
                src="/Aquatown Delivery File-03.png"
                alt="AquaTown Logo"
                fill
                className="object-contain object-left origin-left scale-[2.2]"
              />
            </a>
            <p className="text-sm text-white/70">
              Y Junction, Karan Nagar, Kadi, Gujarat 382725 · Launching 15 March 2027
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-bold uppercase tracking-wider text-white/75">
            <a href="#top" className="hover:text-[#5eead4] transition-colors">
              Home
            </a>
            <a href="#countdown" className="hover:text-[#5eead4] transition-colors">
              Countdown
            </a>
            <a href="#contact" className="hover:text-[#5eead4] transition-colors">
              Contact
            </a>
            <a href="#location" className="hover:text-[#5eead4] transition-colors">
              Location
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© 2026 AquaTown. All Rights Reserved.</p>
          <a
            href="https://www.instagram.com/aquatownindia"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#5eead4] transition-colors"
          >
            Instagram @aquatownindia
          </a>
        </div>
      </div>
    </footer>
  );
}
