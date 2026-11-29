"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Expand, X } from "lucide-react";

interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  tall?: boolean;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: "/gokart-water-background.png",
    alt: "High-speed water karting on open water",
    caption: "High-Speed Water Runs",
    tall: true,
  },
  {
    src: "/water-go-kart-with-driver.png",
    alt: "Water karting action on shimmering waves",
    caption: "Precision Water Carving",
  },
  {
    src: "/water-go-kart.png",
    alt: "AquaTown custom water craft",
    caption: "Next-Gen Water Craft",
  },
  {
    src: "/aquakart-black.png",
    alt: "Sleek matte black water sport vehicle",
    caption: "Engineered for Thrills",
    tall: true,
  },
  {
    src: "/hero-bg.png",
    alt: "Sunlit turquoise water horizon",
    caption: "Narmada Canal Atmosphere",
  },
  {
    src: "/aquakart-black-right.png",
    alt: "Water adventure craft profile view",
    caption: "Sunset Canal Sessions",
  },
];

export default function GallerySection() {
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  return (
    <section
      id="gallery"
      className="relative bg-[#03121F] py-20 sm:py-28 border-t border-white/10"
    >
      <div className="container section-shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 sm:mb-16">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#4FD1FF] mb-3">
              Visual Preview
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              A glimpse into{" "}
              <span className="text-[#4FD1FF]">AquaTown.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-300 max-w-md">
            Click any frame to inspect in full screen.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              key={item.src}
              type="button"
              onClick={() => setSelected(item)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="group relative block w-full overflow-hidden rounded-3xl border border-white/10 bg-[#061E30] text-left break-inside-avoid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4FD1FF]"
            >
              <div
                className={`relative w-full ${
                  item.tall ? "h-80 sm:h-96" : "h-56 sm:h-64"
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#03121F]/90 via-transparent to-transparent opacity-80" />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-5 flex items-center justify-between">
                <span className="text-sm font-bold text-white">
                  {item.caption}
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 backdrop-blur-md text-[#4FD1FF] opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="h-4 w-4" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-[#03121F]/90 backdrop-blur-xl p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-[#061E30] shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#03121F]/80 text-white hover:text-[#4FD1FF] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative h-[60vh] w-full">
                <Image
                  src={selected.src}
                  alt={selected.alt}
                  fill
                  className="object-contain bg-[#03121F]"
                />
              </div>

              <div className="border-t border-white/10 px-6 py-4 flex items-center justify-between">
                <p className="font-bold text-white">{selected.caption}</p>
                <span className="text-xs uppercase tracking-widest text-[#4FD1FF]">
                  AquaTown Preview
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
