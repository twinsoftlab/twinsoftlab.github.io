import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import {
  FLOATING_CUBE_SPECS,
  computeClusterOffsetY,
  computeFloatingCubePose,
  computeMonolithOffsetY,
  type CubePose,
} from "../../lib/heroCubeMotion";

interface HeroCubeSculptureProps {
  paused: boolean;
  className?: string;
}

const _pose: CubePose = { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0 };

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement("canvas");
    const gl = probe.getContext("webgl2") ?? probe.getContext("webgl");
    if (!gl) return true;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const rendererStr = String(gl.getParameter(param) ?? "");
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererStr);
  } catch {
    return true;
  }
}

/**
 * Generates a fine procedural CNC brushed/bead-blasted metal bump map so faces
 * catch authentic satin studio sheen instead of looking like flat digital plastic.
 */
function createMicroMetalBumpTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#808080";
    ctx.fillRect(0, 0, size, size);

    // Deterministic seeded PRNG for consistent organic anodized aluminum grain
    let seed = 42197;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    // Subtle horizontal brushed-aluminum hairline streaks
    for (let y = 0; y < size; y++) {
      const v = Math.round(118 + rand() * 20);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(0, y, size, 1);
    }

    // Ultra-fine bead-blast micro-stipple (eliminates synthetic smooth CG look)
    const img = ctx.getImageData(0, 0, size, size);
    const data = img.data;
    for (let i = 0; i < data.length; i += 4) {
      const n = (rand() - 0.5) * 18;
      const val = Math.max(0, Math.min(255, data[i] + n));
      data[i] = val;
      data[i + 1] = val;
      data[i + 2] = val;
    }
    ctx.putImageData(img, 0, 0);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a paired roughness variation map around satin anodized aluminum
 * so studio specular reflections roll off organically across every face.
 */
function createMicroRoughnessTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    let seed = 91823;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    const img = ctx.createImageData(size, size);
    const data = img.data;
    for (let y = 0; y < size; y++) {
      const streak = (rand() - 0.5) * 16;
      for (let x = 0; x < size; x++) {
        const i = (y * size + x) * 4;
        const grain = (rand() - 0.5) * 20;
        // Center around ~0.72 so multiplied by material roughness yields natural satin variance
        const val = Math.max(145, Math.min(230, Math.round(188 + streak + grain)));
        data[i] = val;
        data[i + 1] = val;
        data[i + 2] = val;
        data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates crisp laser-etched white letter decal (transparent background) for
 * each anodized TwinSoft Lab Left-Navy (#133558) cube face. Zero flat borders
 * or sticker outlines — real chamfered geometry provides the rim highlights.
 */
function createLetterDecalTexture(letter: string): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.clearRect(0, 0, size, size);

    // Subtle micro-debossed ambient edge beneath laser-etched enamel letter
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '700 296px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
    ctx.fillStyle = "rgba(4, 16, 30, 0.28)";
    ctx.fillText(letter, size / 2, size / 2 + 12);
    ctx.fillStyle = "#F7FBFF";
    ctx.fillText(letter, size / 2, size / 2 + 4);
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates clean brushed TwinSoft Lab Right-Cyan (#33A6CC) anodized face plates
 * with razor-sharp pure white #FFFFFF "LAB" typography (no fake painted rims).
 */
function createLabFaceTexture(
  variant: "top" | "frontLeft" | "frontRight",
): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // True studio value separation across faces: bright satin top, lit right, deep cool left
    if (variant === "top") {
      const grad = ctx.createLinearGradient(0, 0, size, size);
      grad.addColorStop(0.0, "#2C9CC2");
      grad.addColorStop(0.55, "#2183A6");
      grad.addColorStop(1.0, "#176787");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
    } else if (variant === "frontRight") {
      const grad = ctx.createLinearGradient(0, 0, size, size);
      grad.addColorStop(0.0, "#33A6CC");
      grad.addColorStop(0.55, "#258BB0");
      grad.addColorStop(1.0, "#176787");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
    } else {
      // Cool shadow side for realistic 3D mass & solid volume
      const grad = ctx.createLinearGradient(0, 0, size, size);
      grad.addColorStop(0.0, "#2489AC");
      grad.addColorStop(0.55, "#196B8C");
      grad.addColorStop(1.0, "#104B66");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
    }

    // Ultra-subtle corner vignette mimicking soft physical occlusion inside the machined bezel
    const occ = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.24,
      size / 2,
      size / 2,
      size * 0.72,
    );
    occ.addColorStop(0.0, "rgba(0, 0, 0, 0)");
    occ.addColorStop(1.0, "rgba(6, 28, 44, 0.2)");
    ctx.fillStyle = occ;
    ctx.fillRect(0, 0, size, size);

    // Subtle hairline anodized machining groove (1.5% opacity feel, never a bright cartoon outline)
    ctx.beginPath();
    ctx.roundRect(54, 54, size - 108, size - 108, 48);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Pure white #FFFFFF "LAB" typography cleanly aligned on left, right, and top
    ctx.save();
    if (variant === "top") {
      ctx.translate(size / 2, size / 2);
      ctx.rotate(Math.PI / 4);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = '700 256px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
      ctx.fillStyle = "rgba(6, 30, 48, 0.24)";
      ctx.fillText("LAB", 0, 8);
      ctx.fillStyle = "#FFFFFF";
      ctx.fillText("LAB", 0, 0);
      ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
      ctx.fillRect(-96, 138, 192, 8);
    } else {
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = '700 284px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
      ctx.fillStyle = "rgba(6, 30, 48, 0.28)";
      ctx.fillText("LAB", size / 2, size * 0.42 + 8);
      ctx.fillStyle = "#FFFFFF";
      ctx.fillText("LAB", size / 2, size * 0.42);
      ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
      ctx.fillRect(size / 2 - 102, size * 0.57, 204, 8);
    }
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates subtle navy face color texture with delicate machined inner bevel shade
 * so each small cube reads as a precision-milled block rather than a flat toy box.
 */
function createNavyPlateTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0.0, "#1D4F80");
    grad.addColorStop(0.55, "#133558");
    grad.addColorStop(1.0, "#0C233B");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Gentle machined rim occlusion
    const occ = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.24,
      size / 2,
      size / 2,
      size * 0.72,
    );
    occ.addColorStop(0.0, "rgba(0, 0, 0, 0)");
    occ.addColorStop(1.0, "rgba(2, 10, 22, 0.26)");
    ctx.fillStyle = occ;
    ctx.fillRect(0, 0, size, size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createSoftHaloTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      6,
      size / 2,
      size / 2,
      size / 2,
    );
    grad.addColorStop(0.0, "rgba(86, 198, 232, 0.26)");
    grad.addColorStop(0.45, "rgba(51, 166, 204, 0.14)");
    grad.addColorStop(1.0, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      10,
      size / 2,
      size / 2,
      size / 2,
    );
    grad.addColorStop(0.0, "rgba(2, 10, 20, 0.62)");
    grad.addColorStop(0.48, "rgba(3, 14, 28, 0.28)");
    grad.addColorStop(1.0, "rgba(3, 14, 28, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function HeroCubeSculpture({
  paused,
  className = "",
}: HeroCubeSculptureProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2),
    );
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = false;

    const initWidth = Math.max(container.clientWidth, 320);
    const initHeight = Math.max(container.clientHeight, 260);
    renderer.setSize(initWidth, initHeight, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Framed cleanly for laptop (1366x590), desktop (1440x900), and mobile
    const camera = new THREE.PerspectiveCamera(
      31,
      initWidth / initHeight,
      0.1,
      50,
    );
    camera.position.set(0.0, 1.55, 13.0);
    camera.lookAt(0.0, 0.15, 0.0);

    // Physical studio reflection map so rounded metallic chamfers catch authentic highlights
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.045);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmrem.dispose();

    // Balanced studio photography lighting rig: warm key, cool fill, crisp edge rim, physical cyan bounce
    const hemi = new THREE.HemisphereLight(0xeef7fc, 0x071828, 0.52);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff7ec, 1.85);
    keyLight.position.set(7.0, 8.8, 6.2);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x9bd7f0, 0.5);
    fillLight.position.set(-7.5, 2.2, 4.0);
    scene.add(fillLight);

    const rimBack = new THREE.DirectionalLight(0x7fd8f5, 1.15);
    rimBack.position.set(-2.5, 5.8, -6.5);
    scene.add(rimBack);

    const maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy(), 4);
    const disposables: Array<{ dispose: () => void }> = [envRT];

    // Shared procedural anodized aluminum PBR micro-maps
    const bumpTex = createMicroMetalBumpTexture();
    const roughTex = createMicroRoughnessTexture();
    bumpTex.anisotropy = maxAniso;
    roughTex.anisotropy = maxAniso;
    disposables.push(bumpTex, roughTex);

    const heroAssembly = new THREE.Group();
    heroAssembly.position.set(0.0, 0.18, 0.0);
    scene.add(heroAssembly);

    // Subtle atmospheric studio backlight halo
    const haloTex = createSoftHaloTexture();
    const haloMat = new THREE.SpriteMaterial({
      map: haloTex,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const haloSprite = new THREE.Sprite(haloMat);
    haloSprite.position.set(0.0, 0.72, -3.2);
    haloSprite.scale.set(11.2, 9.6, 1);
    heroAssembly.add(haloSprite);
    disposables.push(haloTex, haloMat);

    // Grounded soft contact shadow underneath the monolith for physical weight
    const shadowTex = createContactShadowTexture();
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });
    const shadowGeo = new THREE.PlaneGeometry(5.6, 5.6);
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.set(0.0, -3.02, 0.0);
    heroAssembly.add(shadowMesh);
    disposables.push(shadowTex, shadowMat, shadowGeo);

    // --- 1. MULTI-PART MACHINED "LAB" BASE MONOLITH (TwinSoft Lab Right Cyan #33A6CC) ---
    const monolithGroup = new THREE.Group();
    monolithGroup.position.set(0.0, -1.25, 0.0);
    monolithGroup.rotation.set(0.36, Math.PI * 0.25, 0.0);
    heroAssembly.add(monolithGroup);

    const monoSize = 2.66;
    const monoHalf = monoSize / 2;

    // Physical cyan upward bounce light positioned cleanly above the monolith to kiss the undersides of "SOFT"
    const bounceLight = new THREE.PointLight(0x33a6cc, 2.4, 7.2, 1.9);
    bounceLight.position.set(0.0, monoHalf + 1.1, 0.0);
    monolithGroup.add(bounceLight);

    // Primary chamfered CNC chassis in deep brushed cyan-teal anodized metal
    const monoChassisGeo = new RoundedBoxGeometry(
      monoSize,
      monoSize,
      monoSize,
      5,
      0.16,
    );
    const monoChassisMat = new THREE.MeshPhysicalMaterial({
      color: 0x166483,
      metalness: 0.72,
      roughness: 0.34,
      roughnessMap: roughTex,
      bumpMap: bumpTex,
      bumpScale: 0.008,
      clearcoat: 0.45,
      clearcoatRoughness: 0.22,
      envMapIntensity: 0.72,
    });
    const monoChassis = new THREE.Mesh(monoChassisGeo, monoChassisMat);
    monolithGroup.add(monoChassis);
    disposables.push(monoChassisGeo, monoChassisMat);

    // Precision inset anodized face plates (recessed seam + rounded physical bevel + crisp white LAB)
    const plateSize = 2.34;
    const plateThick = 0.06;
    const plateGeo = new RoundedBoxGeometry(
      plateSize,
      plateSize,
      plateThick,
      3,
      0.025,
    );
    const decalGeo = new THREE.PlaneGeometry(plateSize * 0.96, plateSize * 0.96);

    const monoTopTex = createLabFaceTexture("top");
    const monoFrontLeftTex = createLabFaceTexture("frontLeft");
    const monoFrontRightTex = createLabFaceTexture("frontRight");
    monoTopTex.anisotropy = maxAniso;
    monoFrontLeftTex.anisotropy = maxAniso;
    monoFrontRightTex.anisotropy = maxAniso;

    const rimGrooveMat = new THREE.MeshStandardMaterial({
      color: 0x0b3a4f,
      metalness: 0.65,
      roughness: 0.48,
    });
    const grooveGeo = new RoundedBoxGeometry(
      plateSize + 0.08,
      plateSize + 0.08,
      0.028,
      2,
      0.02,
    );

    const makePlateMat = (colorHex: number, envIntensity: number, rough: number) =>
      new THREE.MeshPhysicalMaterial({
        color: colorHex,
        metalness: 0.32,
        roughness: rough,
        roughnessMap: roughTex,
        bumpMap: bumpTex,
        bumpScale: 0.006,
        clearcoat: 0.32,
        clearcoatRoughness: 0.24,
        envMapIntensity: envIntensity,
      });

    const mountMonolithFace = (
      position: [number, number, number],
      rotation: [number, number, number],
      tex: THREE.CanvasTexture,
      plateColor: number,
      envIntensity: number,
      rough: number,
    ) => {
      const faceGroup = new THREE.Group();
      faceGroup.position.set(position[0], position[1], position[2]);
      faceGroup.rotation.set(rotation[0], rotation[1], rotation[2]);

      const groove = new THREE.Mesh(grooveGeo, rimGrooveMat);
      groove.position.z = -0.006;
      faceGroup.add(groove);

      const plateMat = makePlateMat(plateColor, envIntensity, rough);
      const plate = new THREE.Mesh(plateGeo, plateMat);
      plate.position.z = plateThick / 2 - 0.004;
      faceGroup.add(plate);

      const decalMat = new THREE.MeshPhysicalMaterial({
        map: tex,
        color: 0xffffff,
        metalness: 0.16,
        roughness: rough,
        roughnessMap: roughTex,
        bumpMap: bumpTex,
        bumpScale: 0.004,
        clearcoat: 0.26,
        clearcoatRoughness: 0.26,
        envMapIntensity: envIntensity * 0.72,
      });
      const decal = new THREE.Mesh(decalGeo, decalMat);
      decal.position.z = plateThick - 0.002;
      faceGroup.add(decal);

      monolithGroup.add(faceGroup);
      disposables.push(plateMat, decalMat);
    };

    // With rotation.y = +PI/4: -x faces front-left, +z faces front-right, +y faces top
    mountMonolithFace(
      [-monoHalf - 0.004, 0, 0],
      [0, -Math.PI / 2, 0],
      monoFrontLeftTex,
      0x186c8d,
      0.34,
      0.38,
    );
    mountMonolithFace(
      [0, 0, monoHalf + 0.004],
      [0, 0, 0],
      monoFrontRightTex,
      0x2793b8,
      0.42,
      0.32,
    );
    mountMonolithFace(
      [0, monoHalf + 0.004, 0],
      [-Math.PI / 2, 0, 0],
      monoTopTex,
      0x2489ad,
      0.16,
      0.44,
    );

    disposables.push(
      plateGeo,
      decalGeo,
      grooveGeo,
      rimGrooveMat,
      monoTopTex,
      monoFrontLeftTex,
      monoFrontRightTex,
    );

    // --- 2. EIGHT MULTI-PART MACHINED "T-W-I-N / S-O-F-T" NAVY CUBES (#133558) ---
    const clusterGroup = new THREE.Group();
    clusterGroup.position.set(0.0, 0.1, 0.25);
    heroAssembly.add(clusterGroup);

    const navyPlateTex = createNavyPlateTexture();
    navyPlateTex.anisotropy = maxAniso;
    disposables.push(navyPlateTex);

    const smallCollarMat = new THREE.MeshPhysicalMaterial({
      color: 0x267aa0,
      metalness: 0.78,
      roughness: 0.24,
      envMapIntensity: 0.85,
    });
    const smallBodyMat = new THREE.MeshPhysicalMaterial({
      color: 0x102e4d,
      metalness: 0.68,
      roughness: 0.34,
      roughnessMap: roughTex,
      bumpMap: bumpTex,
      bumpScale: 0.007,
      clearcoat: 0.42,
      clearcoatRoughness: 0.2,
      envMapIntensity: 0.75,
    });
    const smallPlateMat = new THREE.MeshPhysicalMaterial({
      map: navyPlateTex,
      color: 0xffffff,
      metalness: 0.24,
      roughness: 0.38,
      roughnessMap: roughTex,
      bumpMap: bumpTex,
      bumpScale: 0.005,
      clearcoat: 0.22,
      clearcoatRoughness: 0.28,
      envMapIntensity: 0.34,
    });
    disposables.push(smallCollarMat, smallBodyMat, smallPlateMat);

    const floatingGroups: THREE.Group[] = [];
    for (const spec of FLOATING_CUBE_SPECS) {
      const cubeGroup = new THREE.Group();
      const s = spec.size;
      const half = s / 2;

      // Primary chamfered anodized CNC aluminum block
      const bodyGeo = new RoundedBoxGeometry(s, s, s, 4, s * 0.125);
      const bodyMesh = new THREE.Mesh(bodyGeo, smallBodyMat);
      cubeGroup.add(bodyMesh);

      // Subtle machined metallic collar rim on front face (accent scale catching real specular glints)
      const collarGeo = new RoundedBoxGeometry(
        s * 0.84,
        s * 0.84,
        0.026,
        3,
        s * 0.06,
      );
      const collarMesh = new THREE.Mesh(collarGeo, smallCollarMat);
      collarMesh.position.z = half - 0.004;
      cubeGroup.add(collarMesh);

      // Inset anodized deep-navy front face plate
      const fPlateGeo = new RoundedBoxGeometry(
        s * 0.79,
        s * 0.79,
        0.028,
        3,
        s * 0.05,
      );
      const fPlateMesh = new THREE.Mesh(fPlateGeo, smallPlateMat);
      fPlateMesh.position.z = half + 0.004;
      cubeGroup.add(fPlateMesh);

      // Crisp laser-etched pure white letter decal seated flush on the front face
      const letterTex = createLetterDecalTexture(spec.letter);
      letterTex.anisotropy = maxAniso;
      const letterGeo = new THREE.PlaneGeometry(s * 0.74, s * 0.74);
      const letterMat = new THREE.MeshBasicMaterial({
        map: letterTex,
        transparent: true,
        depthWrite: false,
      });
      const letterMesh = new THREE.Mesh(letterGeo, letterMat);
      letterMesh.position.z = half + 0.02;
      cubeGroup.add(letterMesh);

      computeFloatingCubePose(spec, 0, _pose);
      cubeGroup.position.set(_pose.x, _pose.y, _pose.z);
      cubeGroup.rotation.set(_pose.rx, _pose.ry, _pose.rz);

      clusterGroup.add(cubeGroup);
      floatingGroups.push(cubeGroup);
      disposables.push(bodyGeo, collarGeo, fPlateGeo, letterGeo, letterTex, letterMat);
    }

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Subtle damped mouse parallax
    let targetPtrX = 0;
    let targetPtrY = 0;
    let currentPtrX = 0;
    let currentPtrY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetPtrX = THREE.MathUtils.clamp(
        ((e.clientX - rect.left) / rect.width - 0.5) * 2,
        -1,
        1,
      );
      targetPtrY = THREE.MathUtils.clamp(
        ((e.clientY - rect.top) / rect.height - 0.5) * 2,
        -1,
        1,
      );
    };
    const handlePointerLeave = () => {
      targetPtrX = 0;
      targetPtrY = 0;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave, { passive: true });

    let frameId = 0;
    let resizeRafId = 0;
    let disposed = false;
    let lastWidth = initWidth;
    let lastHeight = initHeight;
    let pendingWidth = initWidth;
    let pendingHeight = initHeight;
    let elapsedSim = 0.0;
    let lastTimestamp = performance.now();

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[entries.length - 1];
      if (!entry || disposed) return;
      const w = Math.max(Math.round(entry.contentRect.width), 240);
      const h = Math.max(Math.round(entry.contentRect.height), 220);
      if (w === lastWidth && h === lastHeight) return;
      pendingWidth = w;
      pendingHeight = h;
      if (resizeRafId !== 0) {
        window.cancelAnimationFrame(resizeRafId);
      }
      resizeRafId = window.requestAnimationFrame(() => {
        resizeRafId = 0;
        if (disposed) return;
        if (pendingWidth === lastWidth && pendingHeight === lastHeight) return;
        lastWidth = pendingWidth;
        lastHeight = pendingHeight;
        camera.aspect = lastWidth / lastHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(lastWidth, lastHeight, false);
        renderer.render(scene, camera);
      });
    });
    resizeObserver.observe(container);

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync =
        typeof gl.fenceSync === "function"
          ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
          : null;
      if (typeof gl.flush === "function") gl.flush();
      const poll = () => {
        if (disposed) return;
        const state =
          sync && typeof gl.getSyncParameter === "function"
            ? gl.getSyncParameter(sync, gl.SYNC_STATUS)
            : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync && typeof gl.deleteSync === "function") gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const updatePose = (t: number, dt: number) => {
      currentPtrX = THREE.MathUtils.damp(currentPtrX, targetPtrX, 3.0, dt);
      currentPtrY = THREE.MathUtils.damp(currentPtrY, targetPtrY, 3.0, dt);

      heroAssembly.rotation.y = currentPtrX * 0.12;
      heroAssembly.rotation.x = currentPtrY * 0.04;

      // Smooth breathing float on LAB monolith + responsive contact shadow scaling
      const monoBob = computeMonolithOffsetY(t);
      monolithGroup.position.y = -1.25 + monoBob;
      monolithGroup.rotation.y = Math.PI * 0.25 + Math.sin(t * 0.34) * 0.045;
      const shadowScale = 1.0 - monoBob * 0.45;
      shadowMesh.scale.set(shadowScale, shadowScale, 1);
      shadowMat.opacity = THREE.MathUtils.clamp(0.72 - monoBob * 0.85, 0.45, 0.85);

      // Gentle shared wave on TWINSOFT letter cubes
      clusterGroup.position.y = 0.1 + computeClusterOffsetY(t);
      clusterGroup.rotation.y = Math.sin(t * 0.3) * 0.055;

      // Individual sequential up-and-down float wave across T-W-I-N-S-O-F-T
      for (let i = 0; i < FLOATING_CUBE_SPECS.length; i++) {
        const spec = FLOATING_CUBE_SPECS[i];
        const grp = floatingGroups[i];
        computeFloatingCubePose(spec, t, _pose);
        grp.position.set(_pose.x, _pose.y, _pose.z);
        grp.rotation.set(_pose.rx, _pose.ry, _pose.rz);
      }
    };

    const tick = (now?: number) => {
      if (disposed) return;
      const currentNow = typeof now === "number" ? now : performance.now();
      const maxDt = isSoftwareGl ? 0.45 : 0.06;
      const rawDt = Math.min((currentNow - lastTimestamp) / 1000, maxDt);
      lastTimestamp = currentNow;

      if (!pausedRef.current && !reducedMotion && !document.hidden) {
        elapsedSim += rawDt;
      }

      updatePose(elapsedSim, rawDt || 0.016);
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(() => tick());
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    updatePose(0, 0.016);
    renderer.render(scene, camera);
    if (!reducedMotion) {
      if (isSoftwareGl) {
        afterDraw(() => tick());
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.cancelAnimationFrame(resizeRafId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      for (const item of disposables) {
        item.dispose();
      }
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      data-testid="hero-cube-canvas"
      data-paused={paused ? "true" : "false"}
      aria-label="Animated 3D TwinSoft Lab machined cubes with TWINSOFT floating in deep navy above the cyan LAB monolith"
      className={`relative h-full w-full overflow-hidden select-none ${className}`}
    />
  );
}
