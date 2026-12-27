import test from "node:test";
import assert from "node:assert/strict";
import {
  HERO_LIGHT_BEAMS,
  HERO_RIBBON_PULSES,
  HERO_TILTED_ORBITS,
  HERO_WAVE_RIBBONS,
  clampDelta,
  clampParallax,
  computeLightBeamPosition,
  computeRibbonPulseProgress,
  computeTiltedOrbitPoint,
  computeWaveRibbonPoint,
  computeWaveRibbonPoints,
  lerpValue,
} from "./heroMotion";

test("clampDelta bounds delta safely for smooth 60fps animation", () => {
  assert.equal(clampDelta(-0.2), 0);
  assert.equal(clampDelta(Number.NaN), 0);
  assert.equal(clampDelta(0.016), 0.016);
  assert.equal(clampDelta(2.5), 0.05);
});

test("clampParallax and lerpValue produce bounded smooth motion values", () => {
  assert.equal(clampParallax(4), 1);
  assert.equal(clampParallax(-3), -1);
  assert.equal(clampParallax(0.4), 0.4);
  assert.equal(clampParallax(Number.POSITIVE_INFINITY), 0);
  assert.equal(lerpValue(0, 10, 0.25), 2.5);
  assert.equal(lerpValue(5, 10, 2), 10);
});

test("computeWaveRibbonPoints produces smooth undulating finite points across viewports", () => {
  assert.equal(HERO_WAVE_RIBBONS.length, 20);
  const ribbon = HERO_WAVE_RIBBONS[HERO_WAVE_RIBBONS.length - 1];
  const ptsA = computeWaveRibbonPoints(ribbon, 48, 1920, 1080, 0, 0, 0);
  const ptsB = computeWaveRibbonPoints(ribbon, 48, 1920, 1080, 3.2, 0.5, -0.4);

  assert.equal(ptsA.length, 49);
  assert.ok(ptsA.every((p) => Number.isFinite(p.x) && Number.isFinite(p.y)));
  assert.notEqual(ptsA[20].y, ptsB[20].y);
  assert.ok(ptsA[0].x < 0 && ptsA[ptsA.length - 1].x > 1920);
});

test("computeWaveRibbonPoint responds smoothly to pointer parallax", () => {
  const ribbon = HERO_WAVE_RIBBONS[15];
  const neutral = computeWaveRibbonPoint(ribbon, 0.5, 1366, 660, 1.5, 0, 0);
  const shifted = computeWaveRibbonPoint(ribbon, 0.5, 1366, 660, 1.5, 1, 1);

  assert.ok(shifted.x > neutral.x);
  assert.ok(shifted.y > neutral.y);
});

test("computeTiltedOrbitPoint traces finite rotated ellipse coordinates", () => {
  assert.ok(HERO_TILTED_ORBITS.length >= 2);
  const orbit = HERO_TILTED_ORBITS[0];
  const p0 = computeTiltedOrbitPoint(orbit, 0, 1920, 1080, 0, 0);
  const pHalf = computeTiltedOrbitPoint(orbit, Math.PI, 1920, 1080, 0, 0);
  const pShifted = computeTiltedOrbitPoint(orbit, 0, 1920, 1080, 0.8, -0.6);

  assert.ok(Number.isFinite(p0.x) && Number.isFinite(p0.y));
  assert.notEqual(p0.x, pHalf.x);
  assert.ok(pShifted.x > p0.x && pShifted.y < p0.y);
});

test("computeRibbonPulseProgress and computeLightBeamPosition wrap and drift smoothly", () => {
  const pulse = HERO_RIBBON_PULSES[0];
  const progress0 = computeRibbonPulseProgress(pulse, 0);
  const progressWrap = computeRibbonPulseProgress(pulse, 120);
  assert.ok(progress0 >= 0 && progress0 < 1);
  assert.ok(progressWrap >= 0 && progressWrap < 1);

  const beam = HERO_LIGHT_BEAMS[0];
  const b0 = computeLightBeamPosition(beam, 1920, 0, 0);
  const b1 = computeLightBeamPosition(beam, 1920, 6.4, 0.5);
  assert.ok(b0.beamWidth > 0);
  assert.notEqual(b0.centerX, b1.centerX);
});
