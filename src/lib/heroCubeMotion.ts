export const LOGO_LEFT_NAVY_HEX = "#133558";
export const LOGO_MID_STEEL_HEX = "#205F92";
export const LOGO_RIGHT_CYAN_HEX = "#33A6CC";

export interface FloatingCubeSpec {
  id: string;
  letter: string;
  size: number;
  basePos: readonly [number, number, number];
  baseRot: readonly [number, number, number];
  /** Vertical bob amplitude in world units (smooth up-and-down wave motion) */
  bobAmp: number;
  /** Vertical bob frequency in rad/s */
  bobSpeed: number;
  /** Phase offset in radians so neighboring cubes ripple sequentially */
  phase: number;
  /** Subtle horizontal/depth sway amplitude */
  driftAmp: number;
  /** Gentle rotation sway amplitude (kept small so letters stay crisp & readable) */
  tiltAmp: number;
  /** Metallic logo-left navy tint variation */
  colorHex: number;
  roughness: number;
  metalness: number;
}

export interface CubePose {
  x: number;
  y: number;
  z: number;
  rx: number;
  ry: number;
  rz: number;
}

/**
 * Eight beveled anodized-navy cubes spelling T-W-I-N (upper row) and
 * S-O-F-T (lower row) floating smoothly above the cyan LAB monolith.
 * Exact color match to the TwinSoft Lab logo:
 * - Small cubes: left-side deep navy (#133558)
 * - Base monolith: right-side cyan (#33A6CC)
 */
export const FLOATING_CUBE_SPECS: readonly FloatingCubeSpec[] = [
  // Upper row: T - W - I - N
  {
    id: "cube-t1",
    letter: "T",
    size: 0.72,
    basePos: [-1.44, 2.34, 0.08],
    baseRot: [0.16, 0.24, -0.06],
    bobAmp: 0.16,
    bobSpeed: 1.05,
    phase: 0.0,
    driftAmp: 0.025,
    tiltAmp: 0.055,
    colorHex: 0x133558,
    roughness: 0.26,
    metalness: 0.35,
  },
  {
    id: "cube-w",
    letter: "W",
    size: 0.74,
    basePos: [-0.48, 2.58, 0.18],
    baseRot: [0.14, 0.12, 0.05],
    bobAmp: 0.18,
    bobSpeed: 1.05,
    phase: 0.55,
    driftAmp: 0.025,
    tiltAmp: 0.05,
    colorHex: 0x173f68,
    roughness: 0.24,
    metalness: 0.36,
  },
  {
    id: "cube-i",
    letter: "I",
    size: 0.72,
    basePos: [0.48, 2.46, 0.06],
    baseRot: [0.16, -0.1, -0.04],
    bobAmp: 0.17,
    bobSpeed: 1.05,
    phase: 1.1,
    driftAmp: 0.025,
    tiltAmp: 0.055,
    colorHex: 0x133558,
    roughness: 0.26,
    metalness: 0.35,
  },
  {
    id: "cube-n",
    letter: "N",
    size: 0.74,
    basePos: [1.44, 2.68, -0.04],
    baseRot: [0.14, -0.22, 0.06],
    bobAmp: 0.19,
    bobSpeed: 1.05,
    phase: 1.65,
    driftAmp: 0.025,
    tiltAmp: 0.05,
    colorHex: 0x194673,
    roughness: 0.23,
    metalness: 0.38,
  },
  // Lower row: S - O - F - T
  {
    id: "cube-s",
    letter: "S",
    size: 0.74,
    basePos: [-1.42, 1.32, 0.26],
    baseRot: [0.12, 0.2, 0.05],
    bobAmp: 0.17,
    bobSpeed: 1.02,
    phase: 0.4,
    driftAmp: 0.025,
    tiltAmp: 0.05,
    colorHex: 0x163d64,
    roughness: 0.25,
    metalness: 0.35,
  },
  {
    id: "cube-o",
    letter: "O",
    size: 0.74,
    basePos: [-0.46, 1.54, 0.34],
    baseRot: [0.1, 0.08, -0.04],
    bobAmp: 0.18,
    bobSpeed: 1.02,
    phase: 0.95,
    driftAmp: 0.025,
    tiltAmp: 0.048,
    colorHex: 0x133558,
    roughness: 0.26,
    metalness: 0.36,
  },
  {
    id: "cube-f",
    letter: "F",
    size: 0.74,
    basePos: [0.48, 1.4, 0.22],
    baseRot: [0.12, -0.1, 0.04],
    bobAmp: 0.16,
    bobSpeed: 1.02,
    phase: 1.5,
    driftAmp: 0.025,
    tiltAmp: 0.05,
    colorHex: 0x18436e,
    roughness: 0.24,
    metalness: 0.36,
  },
  {
    id: "cube-t2",
    letter: "T",
    size: 0.72,
    basePos: [1.42, 1.62, 0.12],
    baseRot: [0.12, -0.22, -0.05],
    bobAmp: 0.18,
    bobSpeed: 1.02,
    phase: 2.05,
    driftAmp: 0.025,
    tiltAmp: 0.052,
    colorHex: 0x133558,
    roughness: 0.26,
    metalness: 0.35,
  },
];

export const MONOLITH_BOB_AMP = 0.07;
export const MONOLITH_BOB_SPEED = 0.8;
export const CLUSTER_WAVE_AMP = 0.11;
export const CLUSTER_WAVE_SPEED = 0.78;

export function computeMonolithOffsetY(elapsedSec: number): number {
  return Math.sin(elapsedSec * MONOLITH_BOB_SPEED) * MONOLITH_BOB_AMP;
}

export function computeClusterOffsetY(elapsedSec: number): number {
  return Math.sin(elapsedSec * CLUSTER_WAVE_SPEED - 0.55) * CLUSTER_WAVE_AMP;
}

export function computeFloatingCubePose(
  spec: FloatingCubeSpec,
  elapsedSec: number,
  out: CubePose = { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0 },
): CubePose {
  const wave = Math.sin(elapsedSec * spec.bobSpeed + spec.phase);
  const harmonic = Math.cos(elapsedSec * spec.bobSpeed * 0.55 + spec.phase * 0.7);
  const drift = Math.sin(elapsedSec * spec.bobSpeed * 0.42 + spec.phase * 1.1);

  out.x = spec.basePos[0] + drift * spec.driftAmp;
  out.y = spec.basePos[1] + wave * spec.bobAmp + harmonic * spec.bobAmp * 0.2;
  out.z = spec.basePos[2] + Math.cos(elapsedSec * spec.bobSpeed * 0.38 + spec.phase) * spec.driftAmp * 0.55;

  out.rx = spec.baseRot[0] + harmonic * spec.tiltAmp;
  out.ry = spec.baseRot[1] + wave * spec.tiltAmp * 0.9;
  out.rz = spec.baseRot[2] + drift * spec.tiltAmp * 0.5;
  return out;
}
