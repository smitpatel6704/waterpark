import * as THREE from "three";
import { describe, expect, it } from "vitest";
import {
  JOURNEY_DESTINATION,
  JOURNEY_PARK_CENTER,
  JOURNEY_START,
  groundWalkerToTargetFootY,
  journeyCurvePoint,
  journeyFocus,
  journeyGeoPoint,
  journeyLegAngle,
  journeyMapFocus,
  journeyMapZoom,
  journeyParkOpacity,
  journeyRevealOpacity,
  journeyScrollDirection,
  journeyWalkerScale,
  journeyZoom,
} from "../components/journey-motion";

describe("Scroll journey motion", () => {
  it("focuses arrival zoom on the park rather than the man", () => {
    expect(journeyFocus(0.96, { x: 672, y: 560 })).toEqual({ x: 680, y: 665 });
    expect(journeyFocus(0.5, { x: 1000, y: 430 })).toEqual({ x: 1000, y: 430 });
  });

  it("keeps the man from growing when the location zooms in", () => {
    const before = (journeyWalkerScale(600, 719, 0.8) * 100 * 719) / 600;
    const after = (journeyWalkerScale(300, 719, 1) * 100 * 719) / 300;
    expect(after).toBeCloseTo(before);
    expect(after).toBeLessThanOrEqual(70);
  });
  it("increases zoom as the walker approaches the destination", () => {
    expect(journeyZoom(0.9)).toBeGreaterThan(journeyZoom(0.68) * 2);
    expect(journeyZoom(0.96)).toBeGreaterThan(journeyZoom(0.9));
  });

  it("moves legs with scroll distance and holds their pose when distance is unchanged", () => {
    expect(journeyLegAngle(0.3, 730)).not.toBe(journeyLegAngle(0.31, 730));
    const idlePose = journeyLegAngle(0.3, 730);
    expect(journeyLegAngle(0.3, 730)).toBe(idlePose);
    expect(journeyLegAngle(0.3, 730, true)).toBe(0);
  });

  it("maps geographic route from the canal start point to the destination", () => {
    const start = journeyGeoPoint(0);
    const canalWalk = journeyGeoPoint(0.5);
    const end = journeyGeoPoint(1);
    expect(start.lng).toBeCloseTo(JOURNEY_START[0], 6);
    expect(start.lat).toBeCloseTo(JOURNEY_START[1], 6);
    expect(canalWalk.direction).toBe(-1);
    expect(end.lng).toBeCloseTo(JOURNEY_DESTINATION[0], 6);
    expect(end.lat).toBeCloseTo(JOURNEY_DESTINATION[1], 6);
    expect(end.direction).toBe(1);
    expect(end.coordinates.at(-1)).toEqual(JOURNEY_DESTINATION);
  });

  it("zooms and shifts MapTiler camera focus to the park on arrival", () => {
    expect(journeyMapZoom(0.96, 1280)).toBeGreaterThan(
      journeyMapZoom(0.5, 1280) + 1.4,
    );
    expect(journeyMapFocus(0.5, { lng: 72.378, lat: 23.259 })).toEqual({
      lng: 72.378,
      lat: 23.259,
    });
    const arrival = journeyMapFocus(0.96, {
      lng: JOURNEY_DESTINATION[0],
      lat: JOURNEY_DESTINATION[1],
    });
    expect(arrival.lng).toBeCloseTo(JOURNEY_PARK_CENTER[0], 6);
    expect(arrival.lat).toBeCloseTo(JOURNEY_PARK_CENTER[1], 6);
  });

  it("reveals the park overlay image only upon reaching the destination", () => {
    expect(journeyParkOpacity(0.5)).toBe(0);
    expect(journeyParkOpacity(0.79)).toBeGreaterThan(0);
    expect(journeyParkOpacity(0.79)).toBeLessThan(1);
    expect(journeyParkOpacity(0.9)).toBe(1);
    expect(journeyParkOpacity(0.1, true)).toBe(1);
  });

  it("hides the path and walker at initial load and reveals them once scrolling begins", () => {
    expect(journeyRevealOpacity(0)).toBe(0);
    expect(journeyRevealOpacity(0.002)).toBe(0);
    expect(journeyRevealOpacity(0.02)).toBeGreaterThan(0);
    expect(journeyRevealOpacity(0.02)).toBeLessThan(1);
    expect(journeyRevealOpacity(0.04)).toBe(1);
    expect(journeyRevealOpacity(0, true)).toBe(1);
  });

  it("flips walker scroll direction on real reversal while ignoring sub-pixel bounce", () => {
    expect(journeyScrollDirection(0.2, 0.35, 1)).toEqual({
      direction: 1,
      anchorWalk: 0.35,
    });
    expect(journeyScrollDirection(0.35, 0.349, 1)).toEqual({
      direction: 1,
      anchorWalk: 0.35,
    });
    expect(journeyScrollDirection(0.35, 0.2, 1)).toEqual({
      direction: -1,
      anchorWalk: 0.2,
    });
    expect(journeyScrollDirection(0.2, 0.201, -1)).toEqual({
      direction: -1,
      anchorWalk: 0.2,
    });
    expect(journeyScrollDirection(0.2, 0.25, -1)).toEqual({
      direction: 1,
      anchorWalk: 0.25,
    });
    expect(journeyScrollDirection(0.05, 0, -1)).toEqual({
      direction: 1,
      anchorWalk: 0,
    });
  });

  it("samples smooth CatmullRomCurve3 points and tangents from start to destination", () => {
    const start = journeyCurvePoint(0);
    const mid = journeyCurvePoint(0.5);
    const end = journeyCurvePoint(1);
    expect(start.lng).toBeCloseTo(JOURNEY_START[0], 6);
    expect(start.lat).toBeCloseTo(JOURNEY_START[1], 6);
    expect(mid.direction).toBe(-1);
    expect(end.lng).toBeCloseTo(JOURNEY_DESTINATION[0], 6);
    expect(end.lat).toBeCloseTo(JOURNEY_DESTINATION[1], 6);
  });

  it("grounds the lowest foot sole onto the target pixel Y regardless of stride or camera pitch", () => {
    const cam = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
    cam.position.set(0, 1.32, 3.35);
    cam.lookAt(0, 0.82, 0);
    cam.updateProjectionMatrix();

    const group = new THREE.Group();
    const plantedBone = new THREE.Object3D();
    plantedBone.position.set(-0.15, 0.14, 0.1);
    const liftedBone = new THREE.Object3D();
    liftedBone.position.set(0.15, 0.28, -0.1);
    group.add(plantedBone, liftedBone);

    const targetFootPixelY = 110;
    groundWalkerToTargetFootY(
      group,
      cam,
      [plantedBone, liftedBone],
      120,
      targetFootPixelY,
      0.024,
    );

    const soleWorld = plantedBone.getWorldPosition(new THREE.Vector3());
    soleWorld.y -= 0.024;
    const projectedY = (1 - soleWorld.project(cam).y) * 0.5 * 120;
    expect(projectedY).toBeCloseTo(targetFootPixelY, 1);
  });
});
