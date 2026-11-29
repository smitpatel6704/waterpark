"use client";

import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";

const AQUATOWN_COORDS: [number, number] = [23.257472, 72.373778];

type MapMode = "map" | "satellite";

export default function LocationMap() {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const leafletModuleRef = useRef<any>(null);
  const tileLayerRef = useRef<any>(null);
  const markerRef = useRef<any>(null);

  const [mapMode, setMapMode] = useState<MapMode>("map");
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Helper to build the animated pin DivIcon based on mode
  const createPinIcon = (L: any, mode: MapMode) => {
    if (mode === "satellite") {
      // High-visibility luminous Electric Cyan / Aqua for dark satellite terrain
      return L.divIcon({
        className: "aquatown-cyan-pin",
        html: `
          <div style="position: relative; display: flex; flex-direction: column; align-items: center; transform: translate(-50%, -50%); pointer-events: auto;">
            <!-- Outer Pulsing In-Out Cyan Wave Ring 1 -->
            <div style="position: absolute; top: 12px; left: 50%; width: 78px; height: 78px; border-radius: 50%; border: 2.5px solid #00f0ff; opacity: 0.95; transform: translate(-50%, -50%); animation: cyanRipple 2.2s cubic-bezier(0.2, 0.8, 0.2, 1) infinite; box-shadow: 0 0 16px rgba(0, 240, 255, 0.9);"></div>
            
            <!-- Outer Pulsing In-Out Cyan Wave Ring 2 (Staggered) -->
            <div style="position: absolute; top: 12px; left: 50%; width: 78px; height: 78px; border-radius: 50%; border: 1.5px solid #00f0ff; opacity: 0.6; transform: translate(-50%, -50%); animation: cyanRipple 2.2s cubic-bezier(0.2, 0.8, 0.2, 1) 1.1s infinite; box-shadow: 0 0 12px rgba(0, 240, 255, 0.7);"></div>
            
            <!-- Glowing Cyan Ambient Halo (Breathing) -->
            <div style="position: absolute; top: 12px; left: 50%; width: 44px; height: 44px; border-radius: 50%; background: rgba(0, 240, 255, 0.35); transform: translate(-50%, -50%); animation: cyanBreathe 2.4s ease-in-out infinite;"></div>
            
            <!-- Solid Center Pin: Brilliant Cyan with Pure White Core -->
            <div style="position: relative; z-index: 10; width: 22px; height: 22px; border-radius: 50%; background: #00f0ff; border: 3px solid #ffffff; box-shadow: 0 0 20px #00f0ff, 0 0 36px rgba(0, 240, 255, 0.85); display: flex; align-items: center; justify-content: center;">
              <div style="width: 6px; height: 6px; border-radius: 50%; background: #ffffff;"></div>
            </div>

            <!-- Aqua Town Badge with Cyan Glow -->
            <div style="margin-top: 8px; background: rgba(6, 20, 33, 0.96); border: 1.5px solid #00f0ff; border-radius: 9999px; padding: 4px 12px; font-family: monospace; font-size: 10px; font-weight: bold; color: #ffffff; letter-spacing: 0.16em; white-space: nowrap; box-shadow: 0 4px 20px rgba(0, 240, 255, 0.45); backdrop-filter: blur(8px);">
              <span style="color: #00f0ff; margin-right: 4px; text-shadow: 0 0 10px #00f0ff;">●</span> AQUATOWN
            </div>
          </div>
        `,
        iconSize: [0, 0],
      });
    }

    // Classic high-contrast Red for light street map
    return L.divIcon({
      className: "aquatown-red-pin",
      html: `
        <div style="position: relative; display: flex; flex-direction: column; align-items: center; transform: translate(-50%, -50%); pointer-events: auto;">
          <!-- Outer Pulsing In-Out Red Wave Ring 1 -->
          <div style="position: absolute; top: 12px; left: 50%; width: 78px; height: 78px; border-radius: 50%; border: 2.5px solid #ef4444; opacity: 0.85; transform: translate(-50%, -50%); animation: redRipple 2.2s cubic-bezier(0.2, 0.8, 0.2, 1) infinite; box-shadow: 0 0 14px rgba(239, 68, 68, 0.65);"></div>
          
          <!-- Outer Pulsing In-Out Red Wave Ring 2 (Staggered) -->
          <div style="position: absolute; top: 12px; left: 50%; width: 78px; height: 78px; border-radius: 50%; border: 1.5px solid #ef4444; opacity: 0.55; transform: translate(-50%, -50%); animation: redRipple 2.2s cubic-bezier(0.2, 0.8, 0.2, 1) 1.1s infinite; box-shadow: 0 0 10px rgba(239, 68, 68, 0.45);"></div>
          
          <!-- Glowing Red Ambient Halo (Breathing) -->
          <div style="position: absolute; top: 12px; left: 50%; width: 44px; height: 44px; border-radius: 50%; background: rgba(239, 68, 68, 0.3); transform: translate(-50%, -50%); animation: redBreathe 2.4s ease-in-out infinite;"></div>
          
          <!-- Solid Center Red Marker with White Core -->
          <div style="position: relative; z-index: 10; width: 22px; height: 22px; border-radius: 50%; background: #ef4444; border: 3px solid #ffffff; box-shadow: 0 0 18px rgba(239, 68, 68, 0.9); display: flex; align-items: center; justify-content: center;">
            <div style="width: 6px; height: 6px; border-radius: 50%; background: #ffffff;"></div>
          </div>

          <!-- Aqua Town Badge with Red Accent -->
          <div style="margin-top: 8px; background: rgba(9, 34, 51, 0.94); border: 1.5px solid #ef4444; border-radius: 9999px; padding: 4px 12px; font-family: monospace; font-size: 10px; font-weight: bold; color: #ffffff; letter-spacing: 0.16em; white-space: nowrap; box-shadow: 0 4px 16px rgba(0,0,0,0.35); backdrop-filter: blur(8px);">
            <span style="color: #ef4444; margin-right: 4px;">●</span> AQUATOWN
          </div>
        </div>
      `,
      iconSize: [0, 0],
    });
  };

  // 1. Initial Leaflet Map Setup
  useEffect(() => {
    if (!isMounted || !mapContainerRef.current) return;

    let isCancelled = false;

    import("leaflet").then((L) => {
      if (isCancelled || !mapContainerRef.current) return;
      leafletModuleRef.current = L;

      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }

      // Initialize map centered directly on Aquatown
      const map = L.map(mapContainerRef.current, {
        center: AQUATOWN_COORDS,
        zoom: 15,
        zoomControl: false,
        attributionControl: false,
        scrollWheelZoom: false,
      });

      // Zoom control in bottom-right with spacing
      L.control.zoom({ position: "bottomright" }).addTo(map);

      // Create initial marker
      const marker = L.marker(AQUATOWN_COORDS, {
        icon: createPinIcon(L, mapMode),
        interactive: true,
      })
        .addTo(map)
        .bindPopup(
          "<b>Aquatown</b><br/>Narmada Canal, Karan Nagar, Kadi<br/>23.257472, 72.373778"
        );

      markerRef.current = marker;
      mapInstanceRef.current = map;

      // Apply initial tile layer
      applyTileLayer(L, map, mapMode);
    });

    return () => {
      isCancelled = true;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [isMounted]);

  // Helper to switch tile layers cleanly
  const applyTileLayer = (L: any, map: any, mode: MapMode) => {
    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
      tileLayerRef.current = null;
    }

    const MAPTILER_KEY =
      process.env.NEXT_PUBLIC_MAPTILER_API_KEY || "F9G2b6X2TRg0JdYEJwJk";

    // Primary: Google Maps tile server matching user's reference screenshot
    // Fallback: MapTiler Streets/Hybrid with user's MapTiler API Key
    const primaryUrl =
      mode === "map"
        ? "https://mt{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}"
        : "https://mt{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}";

    const fallbackUrl =
      mode === "map"
        ? `https://api.maptiler.com/maps/streets-v2/{z}/{x}/{y}.png?key=${MAPTILER_KEY}`
        : `https://api.maptiler.com/maps/hybrid/{z}/{x}/{y}.jpg?key=${MAPTILER_KEY}`;

    const layer = L.tileLayer(primaryUrl, {
      subdomains: ["0", "1", "2", "3"],
      maxZoom: 20,
      crossOrigin: true,
    });

    // If Google tile has an issue, fallback immediately to authorized MapTiler
    layer.on("tileerror", () => {
      if (tileLayerRef.current === layer) {
        map.removeLayer(layer);
        const fallbackLayer = L.tileLayer(fallbackUrl, {
          tileSize: 512,
          zoomOffset: -1,
          maxZoom: 20,
          crossOrigin: true,
        });
        fallbackLayer.addTo(map);
        tileLayerRef.current = fallbackLayer;
      }
    });

    layer.addTo(map);
    tileLayerRef.current = layer;
  };

  // 2. React to mode change (MAP <-> SATELLITE)
  useEffect(() => {
    if (!mapInstanceRef.current || !leafletModuleRef.current) return;
    const L = leafletModuleRef.current;
    const map = mapInstanceRef.current;

    // Switch tiles
    applyTileLayer(L, map, mapMode);

    // Switch pin & ripple animation color theme
    if (markerRef.current) {
      markerRef.current.setIcon(createPinIcon(L, mapMode));
    }
  }, [mapMode]);

  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-[2.5rem] bg-[#f8fafc] shadow-2xl border border-navy/10 select-none">
      {/* Real Interactive Map Canvas */}
      <div ref={mapContainerRef} className="size-full z-10" />

      {/* Floating Top Controls Header */}
      <div className="absolute top-5 left-5 right-5 z-20 flex items-center justify-between pointer-events-none">
        {/* Map / Satellite Mode Switcher */}
        <div className="flex items-center rounded-full bg-white/95 p-1 border border-black/10 backdrop-blur-md shadow-lg pointer-events-auto">
          <button
            type="button"
            onClick={() => setMapMode("map")}
            className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[10px] font-bold tracking-widest transition-all cursor-pointer ${mapMode === "map"
              ? "bg-[#092233] text-white shadow-sm"
              : "text-[#092233]/70 hover:text-[#092233] hover:bg-black/5"
              }`}
          >
            <span
              className={`size-2 rounded-full transition-all ${mapMode === "map"
                ? "bg-red-500 animate-pulse ring-2 ring-red-400/50"
                : "bg-red-500/40"
                }`}
            />
            <span>MAP</span>
          </button>

          <button
            type="button"
            onClick={() => setMapMode("satellite")}
            className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[10px] font-bold tracking-widest transition-all cursor-pointer ${mapMode === "satellite"
              ? "bg-[#092233] text-[#00f0ff] shadow-sm"
              : "text-[#092233]/70 hover:text-[#092233] hover:bg-black/5"
              }`}
          >
            <span
              className={`size-2 rounded-full transition-all ${mapMode === "satellite"
                ? "bg-[#00f0ff] animate-pulse ring-2 ring-[#00f0ff]/50"
                : "bg-[#00f0ff]/40"
                }`}
            />
            <span>SATELLITE</span>
          </button>
        </div>

        {/* External Link to Google Maps */}
        <a
          href="https://www.google.com/maps?q=23%C2%B015%2726.9%22N+72%C2%B022%2725.6%22E"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-white/95 px-4 py-2 font-mono text-[10px] font-bold tracking-widest text-[#008DDA] border border-[#008DDA]/30 backdrop-blur-md hover:bg-[#008DDA] hover:text-white transition-all shadow-md pointer-events-auto cursor-pointer"
        >
          OPEN MAPS ↗
        </a>
      </div>

      {/* Floating Bottom Status Bar */}
      <div
        className={`absolute bottom-5 left-5 right-5 z-20 flex items-center justify-between rounded-2xl px-5 py-3 font-mono text-[10px] tracking-wider border backdrop-blur-md shadow-lg pointer-events-none transition-colors duration-300 ${mapMode === "satellite"
          ? "bg-[#061421]/90 text-white border-[#00f0ff]/30"
          : "bg-white/95 text-[#092233] border-black/10"
          }`}
      >
        <div className="flex items-center gap-2">
          <span
            className={`size-2 rounded-full ${mapMode === "satellite" ? "bg-[#00f0ff] shadow-[0_0_8px_#00f0ff]" : "bg-red-500"
              }`}
          />
          <span className="font-bold">AQUATOWN · NARMADA CANAL</span>
        </div>
        <div
          className={`font-semibold ${mapMode === "satellite" ? "text-[#00f0ff]" : "text-[#008DDA]"
            }`}
        >
          {mapMode === "satellite" ? "SATELLITE VIEW" : "KADI, GUJARAT"}
        </div>
      </div>

      {/* Animations for Red (Map mode) and Electric Cyan (Satellite mode) */}
      <style jsx global>{`
        /* Red Ripple & Breathe (Street / Light Map Mode) */
        @keyframes redRipple {
          0% {
            transform: translate(-50%, -50%) scale(0.25);
            opacity: 0.95;
          }
          100% {
            transform: translate(-50%, -50%) scale(1.75);
            opacity: 0;
          }
        }
        @keyframes redBreathe {
          0%,
          100% {
            transform: translate(-50%, -50%) scale(0.85);
            opacity: 0.3;
          }
          50% {
            transform: translate(-50%, -50%) scale(1.35);
            opacity: 0.6;
          }
        }

        /* Electric Cyan Ripple & Breathe (Satellite / Dark Terrain Mode) */
        @keyframes cyanRipple {
          0% {
            transform: translate(-50%, -50%) scale(0.25);
            opacity: 1;
            box-shadow: 0 0 10px #00f0ff;
          }
          100% {
            transform: translate(-50%, -50%) scale(1.85);
            opacity: 0;
            box-shadow: 0 0 25px rgba(0, 240, 255, 0);
          }
        }
        @keyframes cyanBreathe {
          0%,
          100% {
            transform: translate(-50%, -50%) scale(0.85);
            opacity: 0.35;
            filter: drop-shadow(0 0 8px #00f0ff);
          }
          50% {
            transform: translate(-50%, -50%) scale(1.4);
            opacity: 0.75;
            filter: drop-shadow(0 0 20px #00f0ff);
          }
        }

        .leaflet-container {
          width: 100%;
          height: 100%;
          background: #e5e7eb !important;
        }

        .leaflet-bottom.leaflet-right {
          margin-bottom: 60px;
          margin-right: 12px;
        }
      `}</style>
    </div>
  );
}
