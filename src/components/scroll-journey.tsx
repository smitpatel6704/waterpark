import { useEffect, useRef } from "react";
import type { GeoJSONSource, Map as MapTilerMap } from "@maptiler/sdk";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import aerial from "@/assets/aqua_town_canal_layout.png.asset.json";
import parkOverlayUrl from "@/assets/aqua_town_park_overlay.png";
import { SectionBadge } from "./section-badge";
import {
  JOURNEY_DESTINATION,
  JOURNEY_GEO_ROUTE,
  JOURNEY_PARK_BOUNDS,
  JOURNEY_START,
  journeyFocus,
  journeyGeoPoint,
  journeyGeoTangent,
  journeyMapFocus,
  journeyMapZoom,
  journeyParkOpacity,
  journeyRevealOpacity,
  journeyScrollDirection,
  journeyWalkerScale,
  journeyZoom,
} from "./journey-motion";
import {
  WALKER_CANVAS_SIZE,
  WALKER_FOOT_Y,
  WalkerR3FCanvas,
  type Walker3DRefState,
} from "./walker-r3f";

const VIEW_WIDTH = 1554;
const VIEW_HEIGHT = 768;
// Fallback traced coordinates in the static aerial image.
const JOURNEY_PATH =
  "M 1374 380 C 1325 367 1277 362 1230 368 C 1150 373 1060 402 976 434 L 958 441 L 949 454 Q 944 461 932 462 L 912 462 L 870 478 L 800 503 L 756 520 L 710 543 L 672 560";

const MAPTILER_KEY = (import.meta.env["VITE_MAPTILER_API_KEY"] as string | undefined)?.trim() ?? "";

function buildLineFeature(coordinates: ReadonlyArray<readonly [number, number]>) {
  return {
    type: "Feature" as const,
    properties: {},
    geometry: {
      type: "LineString" as const,
      coordinates: coordinates.map(([lng, lat]) => [lng, lat]),
    },
  };
}

export function ScrollJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const aerialImageRef = useRef<SVGImageElement>(null);
  const staticPathsRef = useRef<SVGGElement>(null);
  const routeRef = useRef<SVGPathElement>(null);
  const startMarkerRef = useRef<SVGGElement>(null);
  const destMarkerRef = useRef<SVGGElement>(null);
  const walker3dWrapRef = useRef<HTMLDivElement>(null);
  const walkerStateRef = useRef<Walker3DRefState>({
    walk: 0,
    stepProgress: 0,
    walkDistance: 0,
    targetYaw: -1.28,
    isMoving: false,
    reduceMotion: false,
    lastScrollAt: 0,
  });
  const portraitBackdropRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const arrivalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const svg = svgRef.current;
    const walkerWrap = walker3dWrapRef.current;
    if (!section || !svg || !walkerWrap) return;

    gsap.registerPlugin(ScrollTrigger);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let disposed = false;
    let map: MapTilerMap | null = null;
    let mapReady = false;
    let usingFallback = !MAPTILER_KEY;
    let triggerProgress: number | null = null;

    if (!MAPTILER_KEY && import.meta.env.DEV) {
      console.warn(
        "VITE_MAPTILER_API_KEY is not set; falling back to the static aerial image. Add VITE_MAPTILER_API_KEY to enable live MapTiler satellite tiles.",
      );
    }

    const setFallbackVisibility = (visible: boolean) => {
      const display = visible ? "" : "none";
      if (aerialImageRef.current) aerialImageRef.current.style.display = display;
      if (staticPathsRef.current) staticPathsRef.current.style.display = display;
    };

    const route = routeRef.current;
    const staticLength = route ? route.getTotalLength() : 0;
    if (route) {
      route.style.strokeDasharray = `${staticLength}`;
    }

    const computeScrollState = () => {
      const distance = Math.max(1, section.offsetHeight - window.innerHeight);
      const fallbackProgress = Math.min(
        1,
        Math.max(0, -section.getBoundingClientRect().top / distance),
      );
      const progress = reduceMotion ? 1 : (triggerProgress ?? fallbackProgress);
      const walk = reduceMotion ? 1 : Math.min(1, Math.max(0, (progress - 0.08) / 0.78));
      const arrivalApproach = Math.min(1, Math.max(0, (progress - 0.68) / 0.28));
      const arrivalBlend = arrivalApproach * arrivalApproach * (3 - 2 * arrivalApproach);
      const landscape = window.innerWidth >= window.innerHeight;
      return { progress, walk, arrivalBlend, landscape };
    };

    let latestWalk = computeScrollState().walk;
    let stepProgress = latestWalk;
    let anchorWalk = latestWalk;
    let scrollDir: 1 | -1 = 1;
    let latestReveal = 0;
    let latestGeo = journeyGeoPoint(latestWalk);
    let latestTangent = journeyGeoTangent(latestWalk);

    const positionWalkerWrapper = (x: number, y: number, scale: number) => {
      const half = WALKER_CANVAS_SIZE / 2;
      walkerWrap.style.transform = `translate3d(${x - half * scale}px, ${y - WALKER_FOOT_Y * scale}px, 0) scale(${scale})`;
      walkerWrap.style.opacity = "1";
    };

    const syncMapOverlay = () => {
      if (!map || usingFallback) return;
      const vw = mapContainerRef.current?.clientWidth || window.innerWidth;
      const vh = mapContainerRef.current?.clientHeight || window.innerHeight;
      svg.style.height = `${vh}px`;
      svg.setAttribute("viewBox", `0 0 ${vw} ${vh}`);
      svg.setAttribute("preserveAspectRatio", "none");

      if (startMarkerRef.current) {
        const p = map.project([JOURNEY_START[0], JOURNEY_START[1]]);
        startMarkerRef.current.setAttribute("transform", `translate(${p.x} ${p.y})`);
        startMarkerRef.current.style.opacity = `${latestReveal}`;
      }
      if (destMarkerRef.current) {
        const p = map.project([JOURNEY_DESTINATION[0], JOURNEY_DESTINATION[1]]);
        destMarkerRef.current.setAttribute("transform", `translate(${p.x} ${p.y})`);
        destMarkerRef.current.style.opacity = `${latestReveal}`;
      }

      const walkerPx = map.project([latestGeo.lng, latestGeo.lat]);
      const isMobile = window.innerWidth < 768;
      const baseSize = isMobile ? 0.56 : 0.84;
      const screenScale = baseSize + latestWalk * (isMobile ? 0.06 : 0.08);
      positionWalkerWrapper(walkerPx.x, walkerPx.y, screenScale);
      walkerStateRef.current.targetYaw = Math.atan2(
        latestTangent.tangentLng * scrollDir,
        Math.max(0.32, -latestTangent.tangentLat * scrollDir * 0.45),
      );
    };

    const updateCopyOverlays = (progress: number, arrivalBlend: number, landscape: boolean) => {
      if (portraitBackdropRef.current) {
        portraitBackdropRef.current.style.opacity = landscape ? "0" : `${arrivalBlend}`;
      }
      if (introRef.current) {
        const introOpacity = Math.min(1, Math.max(0, 1 - progress * 4.5));
        introRef.current.style.opacity = `${introOpacity}`;
        introRef.current.style.transform = `translateY(${-progress * 50}px)`;
        introRef.current.style.pointerEvents = introOpacity < 0.1 ? "none" : "auto";
      }
      if (arrivalRef.current) {
        const arrivalOpacity = Math.min(1, Math.max(0, (progress - 0.8) / 0.13));
        arrivalRef.current.style.opacity = `${arrivalOpacity}`;
        arrivalRef.current.style.transform = `translateY(${(1 - arrivalOpacity) * 24}px)`;
      }
    };

    const updateFallbackSvg = (
      progress: number,
      walk: number,
      arrivalBlend: number,
      landscape: boolean,
    ) => {
      if (!route) return;
      const point = route.getPointAtLength(staticLength * walk);
      const ahead = route.getPointAtLength(Math.min(staticLength, staticLength * walk + 2));
      const behind = route.getPointAtLength(Math.max(0, staticLength * walk - 2));
      const direction = ahead.x - behind.x < 0 ? -1 : 1;
      const imageHeight = window.innerHeight * (landscape ? 1 : 1 - arrivalBlend * 0.32);
      svg.style.height = `${imageHeight}px`;
      svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
      const aspect = window.innerWidth / imageHeight;
      const cameraHeight =
        (window.innerWidth < 768 ? 680 : VIEW_HEIGHT) /
        (reduceMotion ? 1.15 : journeyZoom(progress));
      const cameraWidth = Math.min(VIEW_WIDTH, cameraHeight * aspect);
      const height = cameraWidth / aspect;
      const focus = journeyFocus(progress, point);
      const horizontalAnchor = 0.55 + (landscape ? 0.21 * arrivalBlend : 0);
      const left = Math.max(
        0,
        Math.min(VIEW_WIDTH - cameraWidth, focus.x - cameraWidth * horizontalAnchor),
      );
      const top = Math.max(0, Math.min(VIEW_HEIGHT - height, focus.y - height * 0.55));
      svg.setAttribute("viewBox", `${left} ${top} ${cameraWidth} ${height}`);
      route.style.strokeDashoffset = `${staticLength * (1 - walk)}`;
      if (staticPathsRef.current) {
        staticPathsRef.current.style.opacity = `${latestReveal}`;
      }
      if (startMarkerRef.current) {
        startMarkerRef.current.setAttribute("transform", "translate(1374 380)");
        startMarkerRef.current.style.opacity = `${latestReveal}`;
      }
      if (destMarkerRef.current) {
        destMarkerRef.current.setAttribute("transform", "translate(672 560)");
        destMarkerRef.current.style.opacity = `${latestReveal}`;
      }
      const scaleToScreen = window.innerWidth / cameraWidth;
      const walkerX = (point.x - left) * scaleToScreen;
      const walkerY = (point.y - top) * scaleToScreen;
      const isMobile = window.innerWidth < 768;
      const walkerScreenScale = Math.min(
        isMobile ? 0.64 : 0.96,
        Math.max(
          isMobile ? 0.56 : 0.68,
          journeyWalkerScale(height, imageHeight, walk) * scaleToScreen * 1.3,
        ),
      );
      positionWalkerWrapper(walkerX, walkerY, walkerScreenScale);
      walkerStateRef.current.targetYaw = Math.atan2(direction * scrollDir, 0.55);
    };

    const update = () => {
      frame = 0;
      const { progress, walk, arrivalBlend, landscape } = computeScrollState();
      const deltaWalk = walk - latestWalk;
      const moved = Math.abs(deltaWalk) > 1e-5;
      const nextTurn = journeyScrollDirection(anchorWalk, walk, scrollDir);
      scrollDir = nextTurn.direction;
      anchorWalk = nextTurn.anchorWalk;
      latestWalk = walk;
      stepProgress += deltaWalk * scrollDir;
      latestReveal = journeyRevealOpacity(progress, reduceMotion);
      latestGeo = journeyGeoPoint(walk);
      latestTangent = journeyGeoTangent(walk);

      walkerStateRef.current.walk = walk;
      walkerStateRef.current.stepProgress = stepProgress;
      walkerStateRef.current.walkDistance =
        walk * (usingFallback || !map ? staticLength : latestGeo.totalMeters);
      walkerStateRef.current.reduceMotion = reduceMotion;
      walkerStateRef.current.isMoving = moved;
      if (moved) {
        walkerStateRef.current.lastScrollAt = performance.now();
      }

      updateCopyOverlays(progress, arrivalBlend, landscape);

      if (usingFallback || !map) {
        setFallbackVisibility(true);
        updateFallbackSvg(progress, walk, arrivalBlend, landscape);
        return;
      }

      setFallbackVisibility(false);
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const focus = journeyMapFocus(progress, latestGeo);
      const zoom = journeyMapZoom(progress, vw, reduceMotion);

      map.jumpTo({
        center: [focus.lng, focus.lat],
        zoom,
        padding: landscape
          ? { left: vw * (0.1 + 0.42 * arrivalBlend), top: 0, right: 0, bottom: 0 }
          : { left: vw * 0.1, top: 0, right: 0, bottom: vh * 0.32 * arrivalBlend },
      });

      if (mapReady) {
        if (map.getLayer("journey-park-overlay")) {
          map.setPaintProperty(
            "journey-park-overlay",
            "raster-opacity",
            journeyParkOpacity(progress, reduceMotion),
          );
        }
        const routeOpacities: ReadonlyArray<readonly [string, number]> = [
          ["journey-route-casing", 0.85 * latestReveal],
          ["journey-route-border", 0.9 * latestReveal],
          ["journey-route-preview", 0.7 * latestReveal],
          ["journey-route-glow", 0.38 * latestReveal],
          ["journey-route-active", latestReveal],
        ];
        for (const [layerId, opacity] of routeOpacities) {
          if (map.getLayer(layerId)) {
            map.setPaintProperty(layerId, "line-opacity", opacity);
          }
        }
        const activeSource = map.getSource("journey-route-active") as GeoJSONSource | undefined;
        if (activeSource) {
          activeSource.setData(
            latestGeo.coordinates.length >= 2
              ? buildLineFeature(latestGeo.coordinates)
              : { type: "FeatureCollection", features: [] },
          );
        }
      }

      syncMapOverlay();
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const scrollTrigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        triggerProgress = self.progress;
        requestUpdate();
      },
    });

    const handleResize = () => {
      ScrollTrigger.refresh();
      requestUpdate();
    };

    setFallbackVisibility(usingFallback);
    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", handleResize);

    if (MAPTILER_KEY && mapContainerRef.current) {
      const container = mapContainerRef.current;
      void (async () => {
        try {
          const maptilersdk = await import("@maptiler/sdk");
          if (disposed) return;

          maptilersdk.config.apiKey = MAPTILER_KEY;
          const { progress, walk } = computeScrollState();
          const startPoint = journeyGeoPoint(walk);
          const startFocus = journeyMapFocus(progress, startPoint);
          const startZoom = journeyMapZoom(progress, window.innerWidth, reduceMotion);

          map = new maptilersdk.Map({
            container,
            style: {
              version: 8,
              sources: {
                satellite: {
                  type: "raster",
                  url: `https://api.maptiler.com/tiles/satellite-v2/tiles.json?key=${encodeURIComponent(MAPTILER_KEY)}`,
                  tileSize: 256,
                },
              },
              layers: [
                {
                  id: "satellite",
                  type: "raster",
                  source: "satellite",
                  paint: {
                    "raster-resampling": "linear",
                    "raster-contrast": 0.08,
                    "raster-saturation": 0.1,
                  },
                },
              ],
            },
            apiKey: MAPTILER_KEY,
            center: [startFocus.lng, startFocus.lat],
            zoom: startZoom,
            interactive: false,
            navigationControl: false,
            geolocateControl: false,
            attributionControl: { compact: true },
            projection: "mercator",
            logSDKVersion: false,
          });

          map.on("load", () => {
            if (!map || disposed) return;
            mapReady = true;

            map.addSource("journey-park-source", {
              type: "image",
              url: parkOverlayUrl,
              coordinates: JOURNEY_PARK_BOUNDS.map(([lng, lat]) => [lng, lat]) as [
                [number, number],
                [number, number],
                [number, number],
                [number, number],
              ],
            });
            map.addLayer({
              id: "journey-park-overlay",
              type: "raster",
              source: "journey-park-source",
              paint: {
                "raster-opacity": 0,
                "raster-fade-duration": 0,
                "raster-resampling": "linear",
              },
            });

            map.addSource("journey-route-base", {
              type: "geojson",
              data: buildLineFeature(JOURNEY_GEO_ROUTE),
            });
            map.addLayer({
              id: "journey-route-casing",
              type: "line",
              source: "journey-route-base",
              layout: { "line-cap": "round", "line-join": "round" },
              paint: { "line-color": "#152c44", "line-opacity": 0, "line-width": 15 },
            });
            map.addLayer({
              id: "journey-route-border",
              type: "line",
              source: "journey-route-base",
              layout: { "line-cap": "round", "line-join": "round" },
              paint: { "line-color": "#f8fcff", "line-opacity": 0, "line-width": 11 },
            });
            map.addLayer({
              id: "journey-route-preview",
              type: "line",
              source: "journey-route-base",
              layout: { "line-cap": "round", "line-join": "round" },
              paint: { "line-color": "#3b6cf6", "line-opacity": 0, "line-width": 7 },
            });

            map.addSource("journey-route-active", {
              type: "geojson",
              data: { type: "FeatureCollection", features: [] },
            });
            map.addLayer({
              id: "journey-route-glow",
              type: "line",
              source: "journey-route-active",
              layout: { "line-cap": "round", "line-join": "round" },
              paint: {
                "line-color": "#3b6cf6",
                "line-opacity": 0,
                "line-width": 15,
                "line-blur": 6,
              },
            });
            map.addLayer({
              id: "journey-route-active",
              type: "line",
              source: "journey-route-active",
              layout: { "line-cap": "round", "line-join": "round" },
              paint: { "line-color": "#3b6cf6", "line-opacity": 0, "line-width": 7 },
            });

            update();
          });

          map.on("render", syncMapOverlay);
          map.on("error", () => {
            if (disposed || mapReady) return;
            usingFallback = true;
            setFallbackVisibility(true);
            update();
          });

          update();
        } catch {
          if (disposed) return;
          usingFallback = true;
          setFallbackVisibility(true);
          update();
        }
      })();
    }

    return () => {
      disposed = true;
      scrollTrigger.kill();
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", handleResize);
      if (frame) window.cancelAnimationFrame(frame);
      if (map) {
        map.remove();
        map = null;
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="journey-section maptiler-hero relative h-[420vh]"
      aria-label="Scroll to follow the walking journey to Aqua Town"
    >
      <div className="sticky top-0 h-screen overflow-hidden bg-deep">
        <span className="sr-only">Satellite map showing the canal road leading to Aqua Town</span>
        <div className="aerial-world absolute inset-0">
          <div
            ref={mapContainerRef}
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
          />
          <svg
            ref={svgRef}
            className="pointer-events-none absolute inset-0 z-20 h-full w-full"
            viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <image
              ref={aerialImageRef}
              href={aerial.url}
              x="0"
              y="0"
              width={VIEW_WIDTH}
              height={VIEW_HEIGHT}
              preserveAspectRatio="xMidYMid slice"
            />

            <g ref={staticPathsRef} className="opacity-0">
              <path
                d={JOURNEY_PATH}
                fill="none"
                stroke="var(--deep)"
                strokeOpacity="0.85"
                strokeWidth="15"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={JOURNEY_PATH}
                fill="none"
                stroke="var(--primary-foreground)"
                strokeOpacity="0.9"
                strokeWidth="11"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={JOURNEY_PATH}
                fill="none"
                stroke="var(--journey-path)"
                strokeOpacity="0.7"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
              <path
                ref={routeRef}
                d={JOURNEY_PATH}
                fill="none"
                stroke="var(--journey-path)"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
                className="route-active"
              />
            </g>

            <g
              ref={startMarkerRef}
              transform="translate(1374 380)"
              className="start-marker opacity-0"
            >
              <circle
                r="14"
                fill="var(--deep)"
                fillOpacity="0.78"
                stroke="var(--primary-foreground)"
                strokeWidth="2.5"
              />
              <circle r="4.5" fill="var(--sun)" />
            </g>
            <g ref={destMarkerRef} transform="translate(672 560)" className="opacity-0">
              <circle
                r="22"
                fill="none"
                stroke="var(--primary-foreground)"
                strokeWidth="2.5"
                className="destination-ring"
              />
              <circle r="8" fill="var(--sun)" stroke="var(--deep)" strokeWidth="2.5" />
            </g>
          </svg>
          <div
            ref={walker3dWrapRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 z-20 opacity-0 will-change-transform"
            style={{
              width: `${WALKER_CANVAS_SIZE}px`,
              height: `${WALKER_CANVAS_SIZE}px`,
              transformOrigin: "0 0",
            }}
          >
            <div className="pointer-events-none absolute bottom-[10px] left-1/2 h-2.5 w-8 -translate-x-1/2 rounded-full bg-ocean-950/55 blur-[2px]" />
            <WalkerR3FCanvas stateRef={walkerStateRef} />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 z-10 bg-linear-to-t from-deep/85 via-transparent to-deep/20" />
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28 bg-linear-to-b from-deep/55 to-transparent" />
        <div
          ref={portraitBackdropRef}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[36%] bg-linear-to-t from-deep via-deep/95 to-transparent opacity-0 [@media(min-aspect-ratio:1/1)]:hidden"
        />

        <div
          ref={introRef}
          className="relative z-20 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-24 will-change-transform md:pb-20"
        >
          <SectionBadge>India&apos;s First</SectionBadge>
          <h1 className="mt-5 max-w-4xl font-display text-5xl leading-[0.95] text-primary-foreground md:text-8xl">
            Follow the path to <span className="text-sun">something big.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-primary-foreground/85">
            Trace the Narmada Canal to Aquatown — India&apos;s ultimate water adventure park built
            for thrills, splashes, and unforgettable family fun.
          </p>
        </div>

        <div
          ref={arrivalRef}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 opacity-0 will-change-transform"
        >
          <div className="mx-auto max-w-7xl px-6 pb-8 md:pb-12">
            <div className="[@media(min-aspect-ratio:1/1)]:max-w-[44%]">
              <SectionBadge>You&apos;ve arrived</SectionBadge>
              <h2 className="mt-3 font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-tight text-primary-foreground">
                Welcome to <span className="text-sun">Aquatown.</span>
              </h2>
              <p className="mt-4 max-w-lg text-primary-foreground/80">
                Right beside the Narmada Canal in Gujarat. Keep scrolling to explore our journey and
                the countdown to opening day.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
