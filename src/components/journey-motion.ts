import * as THREE from "three";

// Distance-driven poses have no clock: holding scroll still holds the legs still.
export function journeyLegAngle(
  walk: number,
  routeLength: number,
  reducedMotion = false,
) {
  return reducedMotion ? 0 : Math.sin((walk * routeLength * Math.PI) / 26) * 19;
}

const TURN_HYSTERESIS = 0.004;

export function journeyScrollDirection(
  anchorWalk: number,
  nextWalk: number,
  currentDir: 1 | -1 = 1,
): { direction: 1 | -1; anchorWalk: number } {
  if (nextWalk <= 0) return { direction: 1, anchorWalk: 0 };

  if (currentDir === 1) {
    if (nextWalk >= anchorWalk) return { direction: 1, anchorWalk: nextWalk };
    if (nextWalk <= anchorWalk - TURN_HYSTERESIS) {
      return { direction: -1, anchorWalk: nextWalk };
    }
    return { direction: 1, anchorWalk };
  }

  if (nextWalk <= anchorWalk) return { direction: -1, anchorWalk: nextWalk };
  if (nextWalk >= anchorWalk + TURN_HYSTERESIS) {
    return { direction: 1, anchorWalk: nextWalk };
  }
  return { direction: -1, anchorWalk };
}

export function journeyZoom(progress: number) {
  const approach = Math.min(1, Math.max(0, (progress - 0.68) / 0.28));
  const eased = approach * approach * (3 - 2 * approach);
  return 1 + progress * 0.15 + eased * 1.4;
}

export function journeyFocus(
  progress: number,
  point: { x: number; y: number },
) {
  const approach = Math.min(1, Math.max(0, (progress - 0.68) / 0.28));
  const blend = approach * approach * (3 - 2 * approach);
  return {
    x: point.x + (680 - point.x) * blend,
    y: point.y + (665 - point.y) * blend,
  };
}

export function journeyWalkerScale(
  cameraHeight: number,
  viewportHeight: number,
  walk: number,
) {
  return Math.min(
    0.65 + walk * 0.08,
    (70 * cameraHeight) / (100 * viewportHeight),
  );
}

export type LngLatTuple = readonly [number, number];

export const JOURNEY_START: LngLatTuple = [72.385062, 23.260869];
export const JOURNEY_DESTINATION: LngLatTuple = [72.373174, 23.25781];
export const JOURNEY_PARK_CENTER: LngLatTuple = [72.373776, 23.2575];
export const JOURNEY_PARK_BOUNDS: readonly [
  LngLatTuple,
  LngLatTuple,
  LngLatTuple,
  LngLatTuple,
] = [
  [72.372703, 23.258568],
  [72.37485, 23.258568],
  [72.37485, 23.256183],
  [72.372703, 23.256183],
];

// Real canal-bank road path from 23.260869, 72.385062 to 23.258161, 72.373408.
export const JOURNEY_GEO_ROUTE: readonly LngLatTuple[] = [
  JOURNEY_START,
  [72.38491, 23.260877],
  [72.384564, 23.260945],
  [72.384069, 23.261036],
  [72.38345, 23.261082],
  [72.382831, 23.261082],
  [72.382213, 23.261059],
  [72.381594, 23.261002],
  [72.380975, 23.260877],
  [72.380357, 23.260707],
  [72.379738, 23.260502],
  [72.37905, 23.26018],
  [72.378426, 23.259752],
  [72.377932, 23.259672],
  [72.377635, 23.259672],
  [72.377263, 23.259604],
  [72.376768, 23.259422],
  [72.37615, 23.259206],
  [72.375531, 23.258979],
  [72.374912, 23.258751],
  [72.374294, 23.258535],
  [72.373725, 23.258319],
  [72.373408, 23.258161],
  [72.373078, 23.25808],
  [72.373121, 23.257948],
  JOURNEY_DESTINATION,
];

const METERS_PER_LAT_DEG = 111_320;
const METERS_PER_LNG_DEG =
  METERS_PER_LAT_DEG * Math.cos((23.26 * Math.PI) / 180);

function segmentMeters(a: LngLatTuple, b: LngLatTuple): number {
  const dx = (b[0] - a[0]) * METERS_PER_LNG_DEG;
  const dy = (b[1] - a[1]) * METERS_PER_LAT_DEG;
  return Math.hypot(dx, dy);
}

const CUMULATIVE_METERS: readonly number[] = (() => {
  const acc: number[] = [0];
  for (let i = 1; i < JOURNEY_GEO_ROUTE.length; i++) {
    const prev = JOURNEY_GEO_ROUTE[i - 1]!;
    const curr = JOURNEY_GEO_ROUTE[i]!;
    acc.push(acc[i - 1]! + segmentMeters(prev, curr));
  }
  return acc;
})();

export const JOURNEY_TOTAL_METERS =
  CUMULATIVE_METERS[CUMULATIVE_METERS.length - 1] ?? 0;

export function journeyGeoPoint(walk: number): {
  lng: number;
  lat: number;
  direction: 1 | -1;
  traveledMeters: number;
  totalMeters: number;
  coordinates: LngLatTuple[];
} {
  const clamped = Math.min(1, Math.max(0, walk));
  const targetMeters = clamped * JOURNEY_TOTAL_METERS;
  const coordinates: LngLatTuple[] = [JOURNEY_GEO_ROUTE[0]!];

  for (let i = 1; i < JOURNEY_GEO_ROUTE.length; i++) {
    const d0 = CUMULATIVE_METERS[i - 1]!;
    const d1 = CUMULATIVE_METERS[i]!;
    const p0 = JOURNEY_GEO_ROUTE[i - 1]!;
    const p1 = JOURNEY_GEO_ROUTE[i]!;

    if (targetMeters <= d1 || i === JOURNEY_GEO_ROUTE.length - 1) {
      const span = Math.max(1e-9, d1 - d0);
      const t = Math.min(1, Math.max(0, (targetMeters - d0) / span));
      const lng = p0[0] + (p1[0] - p0[0]) * t;
      const lat = p0[1] + (p1[1] - p0[1]) * t;
      if (t > 0) coordinates.push([lng, lat]);
      const direction: 1 | -1 = p1[0] - p0[0] < 0 ? -1 : 1;
      return {
        lng,
        lat,
        direction,
        traveledMeters: targetMeters,
        totalMeters: JOURNEY_TOTAL_METERS,
        coordinates,
      };
    }
    coordinates.push(p1);
  }

  return {
    lng: JOURNEY_START[0],
    lat: JOURNEY_START[1],
    direction: -1,
    traveledMeters: 0,
    totalMeters: JOURNEY_TOTAL_METERS,
    coordinates,
  };
}

export function journeyGeoTangent(walk: number): {
  tangentLng: number;
  tangentLat: number;
} {
  const span = 0.012;
  const a = journeyGeoPoint(Math.max(0, walk - span));
  const b = journeyGeoPoint(Math.min(1, walk + span));
  const dx = (b.lng - a.lng) * METERS_PER_LNG_DEG;
  const dy = (b.lat - a.lat) * METERS_PER_LAT_DEG;
  const len = Math.hypot(dx, dy) || 1;
  return { tangentLng: dx / len, tangentLat: dy / len };
}

export const JOURNEY_PATH_CURVE = new THREE.CatmullRomCurve3(
  JOURNEY_GEO_ROUTE.map(
    ([lng, lat]) =>
      new THREE.Vector3(
        (lng - JOURNEY_START[0]) * METERS_PER_LNG_DEG,
        0,
        (lat - JOURNEY_START[1]) * METERS_PER_LAT_DEG,
      ),
  ),
  false,
  "catmullrom",
  0.35,
);

function curvePointToLngLat(pt: THREE.Vector3): LngLatTuple {
  return [
    JOURNEY_START[0] + pt.x / METERS_PER_LNG_DEG,
    JOURNEY_START[1] + pt.z / METERS_PER_LAT_DEG,
  ];
}

export const JOURNEY_CURVE_ROUTE: readonly LngLatTuple[] = Array.from(
  { length: 121 },
  (_, i) => curvePointToLngLat(JOURNEY_PATH_CURVE.getPointAt(i / 120)),
);

export function journeyCurvePoint(walk: number): {
  lng: number;
  lat: number;
  tangentLng: number;
  tangentLat: number;
  direction: 1 | -1;
  coordinates: LngLatTuple[];
} {
  const u = Math.min(1, Math.max(0, walk));
  const pt = JOURNEY_PATH_CURVE.getPointAt(u);
  const tan = JOURNEY_PATH_CURVE.getTangentAt(u);
  const [lng, lat] = curvePointToLngLat(pt);
  const steps = Math.max(1, Math.ceil(u * 120));
  const coordinates: LngLatTuple[] = [];
  if (u > 0) {
    for (let i = 0; i < steps; i++) {
      const s = (i / steps) * u;
      coordinates.push(curvePointToLngLat(JOURNEY_PATH_CURVE.getPointAt(s)));
    }
    coordinates.push([lng, lat]);
  }
  return {
    lng,
    lat,
    tangentLng: tan.x,
    tangentLat: tan.z,
    direction: tan.x < 0 ? -1 : 1,
    coordinates,
  };
}

export function journeyMapZoom(
  progress: number,
  viewportWidth: number,
  reducedMotion = false,
): number {
  const baseZoom = viewportWidth < 768 ? 14.35 : 15.15;
  if (reducedMotion) return baseZoom + 1.4;
  return baseZoom + Math.log2(journeyZoom(progress)) * 1.2;
}

export function journeyParkOpacity(
  progress: number,
  reducedMotion = false,
): number {
  if (reducedMotion) return 1;
  const t = Math.min(1, Math.max(0, (progress - 0.68) / 0.22));
  return t * t * (3 - 2 * t);
}

export function journeyRevealOpacity(
  progress: number,
  reducedMotion = false,
): number {
  if (reducedMotion) return 1;
  const t = Math.min(1, Math.max(0, (progress - 0.002) / 0.038));
  return t * t * (3 - 2 * t);
}

const GROUND_SCRATCH_PT = new THREE.Vector3();
const GROUND_SCRATCH_BEST = new THREE.Vector3();
const GROUND_SCRATCH_FORWARD = new THREE.Vector3();
const GROUND_SCRATCH_DEPTH = new THREE.Vector3();

/**
 * Adjusts `group.position.y` deterministically from the current skeleton pose so the
 * lowest planted shoe sole projects directly onto `targetFootPixelY` in the walker canvas.
 */
export function groundWalkerToTargetFootY(
  group: THREE.Object3D,
  camera: THREE.PerspectiveCamera,
  footBones: ReadonlyArray<THREE.Object3D>,
  canvasSize: number,
  targetFootPixelY: number,
  soleOffsetMeters = 0.024,
): number {
  if (footBones.length === 0 || canvasSize <= 0) return group.position.y;

  group.position.y = 0;
  group.updateMatrixWorld(true);
  camera.updateMatrixWorld();

  camera.getWorldDirection(GROUND_SCRATCH_FORWARD);
  let lowestNdcY = Infinity;

  for (const bone of footBones) {
    bone.getWorldPosition(GROUND_SCRATCH_PT);
    GROUND_SCRATCH_PT.y -= soleOffsetMeters;
    GROUND_SCRATCH_PT.project(camera);
    if (GROUND_SCRATCH_PT.y < lowestNdcY) {
      lowestNdcY = GROUND_SCRATCH_PT.y;
      bone.getWorldPosition(GROUND_SCRATCH_BEST);
      GROUND_SCRATCH_BEST.y -= soleOffsetMeters;
    }
  }

  if (!Number.isFinite(lowestNdcY)) return group.position.y;

  const targetNdcY = 1 - (2 * targetFootPixelY) / canvasSize;
  const halfTan = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5));
  const cosPitch = Math.max(
    0.25,
    Math.sqrt(
      Math.max(0, 1 - GROUND_SCRATCH_FORWARD.y * GROUND_SCRATCH_FORWARD.y),
    ),
  );
  let deltaY = 0;
  for (let pass = 0; pass < 2; pass++) {
    GROUND_SCRATCH_PT.copy(GROUND_SCRATCH_BEST);
    GROUND_SCRATCH_PT.y += deltaY;
    const depth = GROUND_SCRATCH_DEPTH.subVectors(
      GROUND_SCRATCH_PT,
      camera.position,
    ).dot(GROUND_SCRATCH_FORWARD);
    const currentNdcY = GROUND_SCRATCH_PT.project(camera).y;
    deltaY += ((targetNdcY - currentNdcY) * depth * halfTan) / cosPitch;
  }
  group.position.y = deltaY;
  group.updateMatrixWorld(true);
  return deltaY;
}

export function journeyMapFocus(
  progress: number,
  point: { lng: number; lat: number },
): { lng: number; lat: number } {
  const approach = Math.min(1, Math.max(0, (progress - 0.68) / 0.28));
  const blend = approach * approach * (3 - 2 * approach);
  return {
    lng: point.lng + (JOURNEY_PARK_CENTER[0] - point.lng) * blend,
    lat: point.lat + (JOURNEY_PARK_CENTER[1] - point.lat) * blend,
  };
}
