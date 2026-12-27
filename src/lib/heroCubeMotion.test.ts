import test from "node:test";
import assert from "node:assert/strict";
import {
  CLUSTER_WAVE_AMP,
  FLOATING_CUBE_SPECS,
  LOGO_LEFT_NAVY_HEX,
  LOGO_RIGHT_CYAN_HEX,
  MONOLITH_BOB_AMP,
  computeClusterOffsetY,
  computeFloatingCubePose,
  computeMonolithOffsetY,
} from "./heroCubeMotion";

test("hero cube cluster spells TWINSOFT across 8 unique cubes above monolith", () => {
  assert.equal(FLOATING_CUBE_SPECS.length, 8);
  const ids = new Set(FLOATING_CUBE_SPECS.map((cube) => cube.id));
  assert.equal(ids.size, 8);
  assert.equal(FLOATING_CUBE_SPECS.map((cube) => cube.letter).join(""), "TWINSOFT");
  assert.equal(LOGO_LEFT_NAVY_HEX, "#133558");
  assert.equal(LOGO_RIGHT_CYAN_HEX, "#33A6CC");
  for (const cube of FLOATING_CUBE_SPECS) {
    assert.ok(cube.size >= 0.65 && cube.size <= 0.85);
    assert.ok(cube.basePos[1] > 1.2, `${cube.id} should float above LAB monolith`);
    assert.ok(cube.bobAmp > 0 && cube.bobSpeed > 0);
  }
});

test("monolith and cluster vertical waves remain strictly bounded and finite", () => {
  for (let i = 0; i <= 120; i++) {
    const t = i * 0.25;
    const monoY = computeMonolithOffsetY(t);
    const clusterY = computeClusterOffsetY(t);
    assert.ok(Number.isFinite(monoY) && Math.abs(monoY) <= MONOLITH_BOB_AMP + 1e-6);
    assert.ok(Number.isFinite(clusterY) && Math.abs(clusterY) <= CLUSTER_WAVE_AMP + 1e-6);
  }
});

test("floating cube pose smoothly oscillates up and down within safe amplitude bounds", () => {
  const spec = FLOATING_CUBE_SPECS[0];
  let minY = Infinity;
  let maxY = -Infinity;
  const maxTheoreticalDelta = spec.bobAmp * 1.22;

  for (let i = 0; i <= 200; i++) {
    const t = i * 0.1;
    const pose = computeFloatingCubePose(spec, t);
    assert.ok(Number.isFinite(pose.x) && Number.isFinite(pose.y) && Number.isFinite(pose.z));
    assert.ok(Number.isFinite(pose.rx) && Number.isFinite(pose.ry) && Number.isFinite(pose.rz));
    assert.ok(Math.abs(pose.y - spec.basePos[1]) <= maxTheoreticalDelta + 1e-6);
    if (pose.y < minY) minY = pose.y;
    if (pose.y > maxY) maxY = pose.y;
  }

  assert.ok(maxY - minY > spec.bobAmp * 1.4, "cube should have clearly visible vertical travel");
});

test("computeFloatingCubePose reuses output object with zero drift", () => {
  const spec = FLOATING_CUBE_SPECS[3];
  const reusable = { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0 };
  const ref = computeFloatingCubePose(spec, 2.5, reusable);
  assert.equal(ref, reusable);
  assert.equal(reusable.y, computeFloatingCubePose(spec, 2.5).y);
});
