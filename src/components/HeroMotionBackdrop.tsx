import { useEffect, useRef } from "react";
import {
  HERO_RIBBON_PULSES,
  HERO_TILTED_ORBITS,
  HERO_WAVE_RIBBONS,
  clampDelta,
  clampParallax,
  computeRibbonPulseProgress,
  computeTiltedOrbitPoint,
  computeWaveRibbonPoint,
  computeWaveRibbonPoints,
  lerpValue,
} from "../lib/heroMotion";

interface HeroMotionBackdropProps {
  paused: boolean;
}

export function HeroMotionBackdrop({ paused }: HeroMotionBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) {
      return;
    }

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 1;
    let height = 1;
    let dpr = 1;
    let rafId = 0;
    let lastTs = 0;
    let elapsed = 4.6;
    let targetPtrX = 0;
    let targetPtrY = 0;
    let smoothPtrX = 0;
    let smoothPtrY = 0;

    // Cache ribbon gradients on resize so drawFrame does zero heavy allocations
    let ribbonGradients: CanvasGradient[] = [];
    let skirtGradient: CanvasGradient | null = null;

    const rebuildCaches = () => {
      ribbonGradients = HERO_WAVE_RIBBONS.map((spec) => {
        const grad = ctx.createLinearGradient(0, height * 0.92, width, height * 0.14);
        grad.addColorStop(0, spec.colorStart);
        grad.addColorStop(0.52, spec.colorMid);
        grad.addColorStop(1, spec.colorEnd);
        return grad;
      });

      skirtGradient = ctx.createLinearGradient(0, height * 0.25, 0, height);
      skirtGradient.addColorStop(0, "rgba(64, 196, 242, 0.14)");
      skirtGradient.addColorStop(0.58, "rgba(22, 86, 162, 0.06)");
      skirtGradient.addColorStop(1, "rgba(4, 13, 30, 0)");
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) {
        return;
      }
      const rect = parent.getBoundingClientRect();
      const nextWidth = Math.max(1, Math.round(rect.width));
      const nextHeight = Math.max(1, Math.round(rect.height));
      const nextDpr = Math.min(window.devicePixelRatio || 1, 1.5);
      if (nextWidth === width && nextHeight === height && nextDpr === dpr) {
        return;
      }
      width = nextWidth;
      height = nextHeight;
      dpr = nextDpr;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rebuildCaches();
    };

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      const waveSegments = width < 768 ? 30 : 48;
      const ribbonPaths: { x: number; y: number }[][] = [];

      // 1. Undulating 3D-feel silk wave ribbon mesh sweeping diagonally across the hero stage
      for (let r = 0; r < HERO_WAVE_RIBBONS.length; r += 1) {
        const spec = HERO_WAVE_RIBBONS[r];
        const pts = computeWaveRibbonPoints(
          spec,
          waveSegments,
          width,
          height,
          t,
          smoothPtrX,
          smoothPtrY
        );
        ribbonPaths.push(pts);

        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i += 1) {
          ctx.lineTo(pts[i].x, pts[i].y);
        }

        ctx.strokeStyle = ribbonGradients[r] || spec.colorMid;
        ctx.globalAlpha = spec.alpha;
        ctx.lineWidth = spec.lineWidth;
        ctx.stroke();

        // Translucent satin horizon fill beneath the foreground crest for rich spatial depth
        if (skirtGradient && spec.id === HERO_WAVE_RIBBONS.length - 1) {
          ctx.lineTo(width + 20, height + 20);
          ctx.lineTo(-20, height + 20);
          ctx.closePath();
          ctx.fillStyle = skirtGradient;
          ctx.globalAlpha = 1;
          ctx.fill();
        }
      }

      // 2. Crisp transverse contour meridians tying waves into a luxury 3D architectural surface
      if (width >= 640 && ribbonPaths.length >= 16) {
        ctx.strokeStyle = "rgba(136, 224, 255, 0.13)";
        ctx.lineWidth = 0.85;
        ctx.globalAlpha = 1;
        const step = Math.max(4, Math.floor(waveSegments / 10));
        ctx.beginPath();
        for (let col = step; col < waveSegments; col += step) {
          const first = ribbonPaths[3][col];
          ctx.moveTo(first.x, first.y);
          for (let r = 5; r < ribbonPaths.length; r += 2) {
            const p = ribbonPaths[r][col];
            ctx.lineTo(p.x, p.y);
          }
        }
        ctx.stroke();
      }

      // 3. Fiber-optic comet pulses gliding cleanly along key wave ribbons
      for (const pulse of HERO_RIBBON_PULSES) {
        const spec = HERO_WAVE_RIBBONS[pulse.ribbonIndex];
        if (!spec) {
          continue;
        }
        const headU = computeRibbonPulseProgress(pulse, t);
        const span = 0.12;
        const tailU = Math.max(-0.04, headU - span);

        ctx.beginPath();
        for (let s = 0; s <= pulse.tailSegments; s += 1) {
          const frac = s / pulse.tailSegments;
          const u = tailU + (headU - tailU) * frac;
          const pt = computeWaveRibbonPoint(spec, u, width, height, t, smoothPtrX, smoothPtrY);
          if (s === 0) {
            ctx.moveTo(pt.x, pt.y);
          } else {
            ctx.lineTo(pt.x, pt.y);
          }
        }
        ctx.strokeStyle = pulse.color;
        ctx.globalAlpha = pulse.alpha * 0.55;
        ctx.lineWidth = 2.0;
        ctx.stroke();

        // Crisp luminous pulse head dot + soft outer ring
        const headPt = computeWaveRibbonPoint(spec, headU, width, height, t, smoothPtrX, smoothPtrY);
        ctx.fillStyle = pulse.color;
        ctx.globalAlpha = pulse.alpha * 0.25;
        ctx.beginPath();
        ctx.arc(headPt.x, headPt.y, 7.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#FFFFFF";
        ctx.globalAlpha = pulse.alpha;
        ctx.beginPath();
        ctx.arc(headPt.x, headPt.y, 2.6, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Precision tilted 3D orbital rings framing the TwinSoft Lab crystal showcase card
      if (width >= 768) {
        for (const orbit of HERO_TILTED_ORBITS) {
          const steps = 52;
          const startA = orbit.startAngle + t * orbit.speed;
          ctx.strokeStyle = orbit.color;
          ctx.globalAlpha = orbit.alpha;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          for (let i = 0; i <= steps; i += 1) {
            const a = startA + (i / steps) * orbit.sweepAngle;
            const p = computeTiltedOrbitPoint(orbit, a, width, height, smoothPtrX, smoothPtrY);
            if (i === 0) {
              ctx.moveTo(p.x, p.y);
            } else {
              ctx.lineTo(p.x, p.y);
            }
          }
          ctx.stroke();

          const endP = computeTiltedOrbitPoint(
            orbit,
            startA + orbit.sweepAngle,
            width,
            height,
            smoothPtrX,
            smoothPtrY
          );
          ctx.fillStyle = "#7ADFF8";
          ctx.globalAlpha = 0.3;
          ctx.beginPath();
          ctx.arc(endP.x, endP.y, 6, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#FFFFFF";
          ctx.globalAlpha = 0.92;
          ctx.beginPath();
          ctx.arc(endP.x, endP.y, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
    };

    const handlePointerMove = (event: PointerEvent) => {
      const parent = canvas.parentElement;
      if (!parent) {
        return;
      }
      const rect = parent.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) {
        return;
      }
      targetPtrX = clampParallax(((event.clientX - rect.left) / rect.width) * 2 - 1);
      targetPtrY = clampParallax(((event.clientY - rect.top) / rect.height) * 2 - 1);
    };

    const handlePointerLeave = () => {
      targetPtrX = 0;
      targetPtrY = 0;
    };

    let isActive = true;
    const shouldRun = () =>
      isActive && !document.hidden && !pausedRef.current && !reducedMotionQuery.matches;

    const tick = (ts: number) => {
      if (!shouldRun()) {
        rafId = 0;
        lastTs = 0;
        return;
      }
      if (lastTs === 0) {
        lastTs = ts;
      }
      const dt = clampDelta((ts - lastTs) / 1000);
      lastTs = ts;

      elapsed += dt;
      smoothPtrX = lerpValue(smoothPtrX, targetPtrX, Math.min(1, dt * 3));
      smoothPtrY = lerpValue(smoothPtrY, targetPtrY, Math.min(1, dt * 3));
      drawFrame(elapsed);

      rafId = window.requestAnimationFrame(tick);
    };

    const ensureRunning = () => {
      if (shouldRun() && rafId === 0) {
        lastTs = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden && rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
        lastTs = 0;
      } else {
        ensureRunning();
      }
    };

    const handleMotionPreferenceChange = () => {
      if (reducedMotionQuery.matches && rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
        drawFrame(elapsed);
      } else {
        ensureRunning();
      }
    };

    const controlEvent = "twinsoft:motion-toggle";
    const handleMotionToggle = () => {
      if (pausedRef.current && rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
        lastTs = 0;
        drawFrame(elapsed);
      } else {
        ensureRunning();
      }
    };

    resize();
    drawFrame(elapsed);

    let resizeRafId = 0;
    const resizeObserver = new ResizeObserver(() => {
      if (!isActive) return;
      if (resizeRafId !== 0) {
        window.cancelAnimationFrame(resizeRafId);
      }
      resizeRafId = window.requestAnimationFrame(() => {
        resizeRafId = 0;
        if (!isActive) return;
        resize();
        drawFrame(elapsed);
      });
    });
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
      canvas.parentElement.addEventListener("pointermove", handlePointerMove, { passive: true });
      canvas.parentElement.addEventListener("pointerleave", handlePointerLeave);
    }
    document.addEventListener("visibilitychange", handleVisibilityChange);
    reducedMotionQuery.addEventListener("change", handleMotionPreferenceChange);
    window.addEventListener(controlEvent, handleMotionToggle);

    ensureRunning();

    return () => {
      isActive = false;
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      if (resizeRafId !== 0) {
        window.cancelAnimationFrame(resizeRafId);
      }
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      reducedMotionQuery.removeEventListener("change", handleMotionPreferenceChange);
      window.removeEventListener(controlEvent, handleMotionToggle);
      if (canvas.parentElement) {
        canvas.parentElement.removeEventListener("pointermove", handlePointerMove);
        canvas.parentElement.removeEventListener("pointerleave", handlePointerLeave);
      }
    };
  }, []);

  useEffect(() => {
    window.dispatchEvent(new Event("twinsoft:motion-toggle"));
  }, [paused]);

  const playState = paused ? "paused" : "running";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[linear-gradient(128deg,#040D1F_0%,#071F42_42%,#0D3568_74%,#05162E_100%)]"
    >
      {/* Layer 1: GPU-composited electric-cyan aurora blooming behind the showcase card */}
      <div
        className="hero-aurora-primary absolute top-[-22%] right-[-10%] h-[82%] w-[64%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,196,242,0.44)_0%,rgba(28,122,202,0.28)_36%,rgba(8,36,78,0)_72%)]"
        style={{ animationPlayState: playState }}
      />

      {/* Layer 2: Royal cobalt-azure horizon bloom energizing lower center & waves */}
      <div
        className="hero-aurora-secondary absolute bottom-[-30%] left-[12%] h-[80%] w-[68%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(44,148,232,0.36)_0%,rgba(22,74,158,0.22)_42%,rgba(4,13,30,0)_74%)]"
        style={{ animationPlayState: playState }}
      />

      {/* Layer 3: Subtle cool teal rim balancing upper-left studio corner */}
      <div className="absolute top-[-18%] left-[-12%] h-[58%] w-[44%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(46,158,214,0.24)_0%,rgba(4,13,30,0)_70%)]" />

      {/* Layer 4: Diagonal volumetric studio light rays sweeping softly across the stage */}
      <div
        className="hero-beam-sweep absolute top-[-40%] left-[42%] h-[180%] w-[20%] bg-[linear-gradient(90deg,rgba(78,208,248,0)_0%,rgba(78,208,248,0.16)_50%,rgba(78,208,248,0)_100%)]"
        style={{ animationPlayState: playState }}
      />
      <div
        className="hero-beam-sweep absolute top-[-45%] left-[64%] h-[190%] w-[14%] bg-[linear-gradient(90deg,rgba(128,224,255,0)_0%,rgba(128,224,255,0.12)_50%,rgba(128,224,255,0)_100%)]"
        style={{ animationPlayState: playState, animationDelay: "-8s" }}
      />

      {/* Layer 5: Architectural micro-dot matrix fading cleanly toward outer edges */}
      <div className="hero-dot-matrix absolute inset-0" />

      {/* Layer 6: Ultra-fast Canvas 2D silk wave ribbon mesh, comet pulses & tilted 3D orbits */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Layer 7: Feathered directional readability scrim protecting left white/cyan typography */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,10,24,0.68)_0%,rgba(4,13,30,0.40)_52%,rgba(4,13,30,0.14)_100%)] md:bg-[linear-gradient(90deg,rgba(3,10,24,0.74)_0%,rgba(4,13,30,0.34)_40%,rgba(4,13,30,0)_64%)]" />

      {/* Layer 8: Soft top edge seam blending cleanly beneath the dark obsidian header */}
      <div className="absolute inset-x-0 top-0 h-16 bg-[linear-gradient(180deg,rgba(4,11,22,0.52)_0%,rgba(4,11,22,0)_100%)]" />
    </div>
  );
}
