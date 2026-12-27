export interface WaveRibbonSpec {
  id: number;
  depth: number; // 0 (deep back) -> 1 (front crest)
  baseYRatio: number;
  slope: number;
  amplitudeRatio: number;
  freqPrimary: number;
  freqSecondary: number;
  speedPrimary: number;
  speedSecondary: number;
  phaseOffset: number;
  lineWidth: number;
  alpha: number;
  colorStart: string;
  colorMid: string;
  colorEnd: string;
}

export interface LightBeamSpec {
  baseXRatio: number;
  widthRatio: number;
  angleOffset: number;
  driftAmp: number;
  speed: number;
  phase: number;
  alpha: number;
  color: string;
}

export interface TiltedOrbitSpec {
  cxRatio: number;
  cyRatio: number;
  rxRatio: number;
  ryRatio: number;
  tiltRad: number;
  speed: number;
  startAngle: number;
  sweepAngle: number;
  alpha: number;
  color: string;
}

export interface RibbonPulseSpec {
  ribbonIndex: number;
  speed: number;
  offset: number;
  tailSegments: number;
  alpha: number;
  color: string;
}

export interface Point2D {
  x: number;
  y: number;
}

export const HERO_WAVE_RIBBONS: readonly WaveRibbonSpec[] = Array.from(
  { length: 20 },
  (_, index) => {
    const depth = index / 19; // 0 back -> 1 front
    const spread = depth - 0.5;
    // Deep sapphire back waves evolve into crisp electric azure & ice-cyan foreground crests
    const colorStart =
      depth < 0.45
        ? "rgba(28, 86, 152, 0.25)"
        : depth < 0.78
          ? "rgba(32, 128, 190, 0.42)"
          : "rgba(56, 188, 232, 0.55)";
    const colorMid =
      depth < 0.45
        ? "rgba(42, 132, 196, 0.42)"
        : depth < 0.78
          ? "rgba(62, 186, 228, 0.68)"
          : "rgba(130, 228, 250, 0.85)";
    const colorEnd =
      depth < 0.45
        ? "rgba(36, 118, 184, 0.20)"
        : depth < 0.78
          ? "rgba(56, 168, 222, 0.45)"
          : "rgba(164, 240, 255, 0.78)";

    return {
      id: index,
      depth,
      baseYRatio: 0.72 + spread * 0.34,
      slope: -0.26 - depth * 0.08,
      amplitudeRatio: 0.055 + Math.sin(depth * Math.PI) * 0.065 + depth * 0.025,
      freqPrimary: 1.55 + depth * 0.55,
      freqSecondary: 3.15 + depth * 0.9,
      speedPrimary: 0.34 + depth * 0.14,
      speedSecondary: -0.22 - depth * 0.08,
      phaseOffset: index * 0.28,
      lineWidth: 0.75 + depth * 1.15,
      alpha: 0.14 + Math.pow(depth, 1.35) * 0.56,
      colorStart,
      colorMid,
      colorEnd,
    };
  }
);

export const HERO_LIGHT_BEAMS: readonly LightBeamSpec[] = [
  {
    baseXRatio: 0.68,
    widthRatio: 0.22,
    angleOffset: 0.44,
    driftAmp: 0.045,
    speed: 0.22,
    phase: 0.2,
    alpha: 0.16,
    color: "rgba(74, 200, 242, 1)",
  },
  {
    baseXRatio: 0.86,
    widthRatio: 0.16,
    angleOffset: 0.5,
    driftAmp: 0.035,
    speed: 0.18,
    phase: 2.1,
    alpha: 0.13,
    color: "rgba(44, 142, 218, 1)",
  },
  {
    baseXRatio: 0.36,
    widthRatio: 0.18,
    angleOffset: 0.38,
    driftAmp: 0.04,
    speed: 0.15,
    phase: 4.0,
    alpha: 0.09,
    color: "rgba(86, 178, 246, 1)",
  },
];

export const HERO_TILTED_ORBITS: readonly TiltedOrbitSpec[] = [
  {
    cxRatio: 0.72,
    cyRatio: 0.48,
    rxRatio: 0.34,
    ryRatio: 0.14,
    tiltRad: -0.34,
    speed: 0.24,
    startAngle: -0.8,
    sweepAngle: 4.2,
    alpha: 0.34,
    color: "#67D2F2",
  },
  {
    cxRatio: 0.72,
    cyRatio: 0.48,
    rxRatio: 0.44,
    ryRatio: 0.19,
    tiltRad: 0.26,
    speed: -0.17,
    startAngle: 1.4,
    sweepAngle: 3.4,
    alpha: 0.22,
    color: "#3F96D6",
  },
];

export const HERO_RIBBON_PULSES: readonly RibbonPulseSpec[] = [
  { ribbonIndex: 18, speed: 0.12, offset: 0.1, tailSegments: 8, alpha: 0.92, color: "#E6FAFF" },
  { ribbonIndex: 15, speed: 0.095, offset: 0.54, tailSegments: 9, alpha: 0.84, color: "#8BE6FF" },
  { ribbonIndex: 12, speed: 0.082, offset: 0.28, tailSegments: 7, alpha: 0.72, color: "#60CCFA" },
  { ribbonIndex: 8, speed: 0.068, offset: 0.76, tailSegments: 6, alpha: 0.56, color: "#4BA8F0" },
];

export function clampDelta(dtSeconds: number): number {
  if (!Number.isFinite(dtSeconds) || dtSeconds <= 0) {
    return 0;
  }
  return Math.min(dtSeconds, 0.05);
}

export function clampParallax(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }
  return Math.max(-1, Math.min(1, value));
}

export function lerpValue(current: number, target: number, factor: number): number {
  const clampedFactor = Math.max(0, Math.min(1, factor));
  return current + (target - current) * clampedFactor;
}

export function computeWaveRibbonPoint(
  spec: WaveRibbonSpec,
  u: number,
  width: number,
  height: number,
  timeSeconds: number,
  pointerX: number,
  pointerY: number
): Point2D {
  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);
  const safeU = Number.isFinite(u) ? u : 0;
  const px = clampParallax(pointerX);
  const py = clampParallax(pointerY);

  const x = safeU * safeW + px * (spec.depth - 0.3) * 18;
  const diagonalBase = spec.baseYRatio * safeH + (safeU - 0.2) * spec.slope * safeH;
  const envelope = 0.55 + Math.sin(Math.min(1, Math.max(0, safeU)) * Math.PI) * 0.45;
  const amp = spec.amplitudeRatio * safeH * envelope;

  const wave1 = Math.sin(
    safeU * Math.PI * 2 * spec.freqPrimary - timeSeconds * spec.speedPrimary + spec.phaseOffset
  );
  const wave2 = Math.cos(
    safeU * Math.PI * 2 * spec.freqSecondary +
      timeSeconds * spec.speedSecondary +
      spec.phaseOffset * 1.4
  );
  const swell = Math.sin(safeU * Math.PI * 1.4 + timeSeconds * 0.28 + spec.depth * 2.1) * 0.28;

  const y = diagonalBase + (wave1 * 0.62 + wave2 * 0.28 + swell) * amp + py * spec.depth * 20;

  return { x, y };
}

export function computeWaveRibbonPoints(
  spec: WaveRibbonSpec,
  segments: number,
  width: number,
  height: number,
  timeSeconds: number,
  pointerX: number,
  pointerY: number
): Point2D[] {
  const count = Math.max(2, Math.round(segments));
  const points: Point2D[] = [];
  for (let i = 0; i <= count; i += 1) {
    const u = -0.04 + (i / count) * 1.08;
    points.push(computeWaveRibbonPoint(spec, u, width, height, timeSeconds, pointerX, pointerY));
  }
  return points;
}

export function computeTiltedOrbitPoint(
  spec: TiltedOrbitSpec,
  angle: number,
  width: number,
  height: number,
  pointerX: number,
  pointerY: number
): Point2D {
  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);
  const px = clampParallax(pointerX);
  const py = clampParallax(pointerY);

  const scaleRef = Math.min(safeW, safeH * 1.65);
  const rx = spec.rxRatio * scaleRef;
  const ry = spec.ryRatio * scaleRef;

  const localX = Math.cos(angle) * rx;
  const localY = Math.sin(angle) * ry;
  const cosT = Math.cos(spec.tiltRad);
  const sinT = Math.sin(spec.tiltRad);

  return {
    x: spec.cxRatio * safeW + px * 16 + localX * cosT - localY * sinT,
    y: spec.cyRatio * safeH + py * 12 + localX * sinT + localY * cosT,
  };
}

export function computeRibbonPulseProgress(
  spec: RibbonPulseSpec,
  timeSeconds: number
): number {
  const safeTime = Number.isFinite(timeSeconds) ? timeSeconds : 0;
  return ((spec.offset + safeTime * spec.speed) % 1 + 1) % 1;
}

export function computeLightBeamPosition(
  spec: LightBeamSpec,
  width: number,
  timeSeconds: number,
  pointerX: number
): { centerX: number; beamWidth: number } {
  const safeW = Math.max(1, width);
  const safeTime = Number.isFinite(timeSeconds) ? timeSeconds : 0;
  const px = clampParallax(pointerX);

  const drift = Math.sin(safeTime * spec.speed + spec.phase) * spec.driftAmp * safeW;
  return {
    centerX: spec.baseXRatio * safeW + drift + px * 22,
    beamWidth: spec.widthRatio * safeW,
  };
}
