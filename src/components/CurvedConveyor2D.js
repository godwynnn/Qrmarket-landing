"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import * as THREE from "three";

// ─── STEP CAPTIONS DATA ───
const STEP_CAPTIONS = [
  {
    step: "01",
    title: "Order Ingestion",
    description: "Freshly prepared items enter the spiral conveyor, tagged with custom QR code telemetry for instant tracking.",
    side: "left",
  },
  {
    step: "02",
    title: "Telemetry Scan",
    description: "High-speed optical scanners read QR codes at 12m/s, decoding kitchen & delivery payloads in under 45ms.",
    side: "right",
  },
  {
    step: "03",
    title: "Automated Routing",
    description: "Smart diverters actuate automatically, guiding fresh orders to their designated pickup or packing station.",
    side: "left",
  },
  {
    step: "04",
    title: "Dispatch Ready",
    description: "Orders complete the spiral descent and are queued for final customer pickup or instant courier dispatch.",
    side: "right",
  },
];

// ─── CONVEYOR DIMENSIONS (sleek transparent pipe spiral) ───
const PIPE_RADIUS = 3.6;      // Transparent tube radius enclosing the packages
const TRACK_WIDTH = 3.2;      // Inner floor slide track width

// ─── 3D HELICAL SPIRAL PATH ───
function makeSpiralPath() {
  const pts = [];

  const radius = 6.0;        // Uniform radius for cylindrical spring profile
  const totalTurns = 4.0;    // 4 full turns
  const numSteps = 40;       // Control points for smooth Catmull-Rom interpolation
  const startY = 65;         // Top of spiral
  const endY = -75;          // Bottom of spiral

  // Clean spiral starting directly at the top helix apex (no blank entrance arch/extension)
  for (let i = 0; i <= numSteps; i++) {
    const t = i / numSteps;
    const y = startY + t * (endY - startY);
    const angle = t * totalTurns * Math.PI * 2;

    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius * 0.85;

    pts.push(new THREE.Vector3(x, y, z));
  }

  return new THREE.CatmullRomCurve3(pts, false, "centripetal");
}

// ─── HELPERS ───
function getNormal(tan) {
  const up = new THREE.Vector3(0, 1, 0);
  const normal = new THREE.Vector3().crossVectors(tan, up).normalize();
  if (normal.lengthSq() < 0.0001) {
    normal.set(1, 0, 0);
  }
  return normal;
}

function sampleOffsetCurve(curve, offset, segments = 800) {
  const pts = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const pt = curve.getPointAt(t);
    const tan = curve.getTangentAt(t);
    const normal = getNormal(tan);
    pts.push(pt.clone().addScaledVector(normal, offset));
  }
  return pts;
}

// ─── BUILD TRANSPARENT PIPE SPIRAL WITH SMOOTH EDGES ───
function buildPipeSpiral(curve, stepGroups) {
  const segmentsPerStep = 200;
  const totalSegments = 800;

  // Materials for the futuristic transparent pipe spiral (Option 1: Luminous Sage Glass)
  // Ultra-transparent crystalline sage glass with soft green edge refractions
  const tubeMatBase = new THREE.MeshPhysicalMaterial({
    color: 0xcad2c5,
    attenuationColor: new THREE.Color(0x84a98c),
    attenuationDistance: 2.0,
    transparent: true,
    opacity: 0,
    roughness: 0.04,
    metalness: 0.03,
    transmission: 0.94,
    thickness: 0.45,
    ior: 1.48,
    side: THREE.DoubleSide,
    depthWrite: false,
  });


  const neonRailMatBase = new THREE.MeshBasicMaterial({
    color: 0x84a98c,
    transparent: true,
    opacity: 0,
  });

  const innerTrackMatBase = new THREE.MeshStandardMaterial({
    color: 0xd8e2dc,
    roughness: 0.22,
    metalness: 0.35,
    transparent: true,
    opacity: 0,
  });

  for (let s = 0; s < 4; s++) {
    const tStart = s * 0.25;
    const tEnd = (s + 1) * 0.25;

    // Extract sub-curve points for this step
    const subPts = [];
    const numSubPts = 30;
    for (let i = 0; i <= numSubPts; i++) {
      const t = tStart + (i / numSubPts) * (tEnd - tStart);
      subPts.push(curve.getPointAt(t));
    }
    const subCurve = new THREE.CatmullRomCurve3(subPts, false, "centripetal");

    // 1. Transparent Glass Pipe Tube (Ultra-smooth TubeGeometry)
    const tubeGeo = new THREE.TubeGeometry(subCurve, 60, PIPE_RADIUS, 36, false);
    const tubeMat = tubeMatBase.clone();
    const tubeMesh = new THREE.Mesh(tubeGeo, tubeMat);
    tubeMesh.renderOrder = -1; // Render pipe first so package shows through
    tubeMesh.receiveShadow = true;
    tubeMesh.castShadow = false;
    tubeMesh.userData = { maxOpacity: 0.28 };
    stepGroups[s].add(tubeMesh);

    // 1b. Smooth rounded end caps (hemisphere at each open end of the tube segment)
    const capMatStart = tubeMatBase.clone();
    const capMatEnd = tubeMatBase.clone();

    const capGeo = new THREE.SphereGeometry(PIPE_RADIUS, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2);

    // Start cap
    const startPt = subCurve.getPointAt(0);
    const startTan = subCurve.getTangentAt(0);
    const startCap = new THREE.Mesh(capGeo, capMatStart);
    startCap.position.copy(startPt);
    // Orient hemisphere to face inward (close the open end)
    const startQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), startTan.clone().negate());
    startCap.quaternion.copy(startQuat);
    startCap.renderOrder = -1;
    startCap.userData = { maxOpacity: 0.28 };
    stepGroups[s].add(startCap);

    // End cap
    const endPt = subCurve.getPointAt(1);
    const endTan = subCurve.getTangentAt(1);
    const endCap = new THREE.Mesh(capGeo.clone(), capMatEnd);
    endCap.position.copy(endPt);
    const endQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), endTan.clone());
    endCap.quaternion.copy(endQuat);
    endCap.renderOrder = -1;
    endCap.userData = { maxOpacity: 0.28 };
    stepGroups[s].add(endCap);



    // 3. Neon Glowing Guide Rails running along top and bottom of the pipe
    [-1, 1].forEach(verticalDir => {
      const railPts = [];
      for (let i = 0; i <= numSubPts; i++) {
        const t = tStart + (i / numSubPts) * (tEnd - tStart);
        const pt = curve.getPointAt(t);
        railPts.push(new THREE.Vector3(pt.x, pt.y + verticalDir * (PIPE_RADIUS + 0.05), pt.z));
      }
      const railCurve = new THREE.CatmullRomCurve3(railPts, false, "centripetal");
      const railGeo = new THREE.TubeGeometry(railCurve, 50, 0.08, 12, false);
      const railMat = neonRailMatBase.clone();
      const railMesh = new THREE.Mesh(railGeo, railMat);
      railMesh.userData = { maxOpacity: 0.85 };
      stepGroups[s].add(railMesh);
    });

    // 4. Inner Slide Track (Bottom floor inside the transparent tube)
    const startIdx = s * (totalSegments / 4);
    const endIdx = (s + 1) * (totalSegments / 4);
    const nLocal = endIdx - startIdx + 1;

    const leftTrackEdge = sampleOffsetCurve(curve, TRACK_WIDTH / 2, totalSegments);
    const rightTrackEdge = sampleOffsetCurve(curve, -TRACK_WIDTH / 2, totalSegments);

    const trackVerts = [];
    const trackIdx = [];

    for (let i = startIdx; i <= endIdx; i++) {
      const baseY = leftTrackEdge[i].y - PIPE_RADIUS + 0.4;
      trackVerts.push(leftTrackEdge[i].x, baseY, leftTrackEdge[i].z);
      trackVerts.push(rightTrackEdge[i].x, baseY, rightTrackEdge[i].z);
    }
    for (let i = 0; i < nLocal - 1; i++) {
      const a = i * 2;
      const b = (i + 1) * 2;
      trackIdx.push(a, a + 1, b);
      trackIdx.push(b, a + 1, b + 1);
    }

    const trackGeo = new THREE.BufferGeometry();
    trackGeo.setAttribute("position", new THREE.Float32BufferAttribute(trackVerts, 3));
    trackGeo.setIndex(trackIdx);
    trackGeo.computeVertexNormals();

    const trackMat = innerTrackMatBase.clone();
    const trackMesh = new THREE.Mesh(trackGeo, trackMat);
    trackMesh.receiveShadow = true;
    trackMesh.userData = { maxOpacity: 0.7 };
    stepGroups[s].add(trackMesh);
  }
}
function createDecalCanvas() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, 512, 128);

  ctx.fillStyle = "#222";
  for (let i = 0; i < 22; i++) {
    const w = Math.random() * 4 + 2;
    ctx.fillRect(18 + i * 8, 18, w, 55);
  }
  ctx.font = "bold 14px monospace";
  ctx.fillStyle = "#222";
  ctx.fillText("SN: 7401892", 18, 100);

  // Shipping icons
  ctx.strokeStyle = "#222";
  ctx.lineWidth = 3;
  const drawBox = (x, y) => ctx.strokeRect(x, y, 55, 55);
  drawBox(300, 18);
  ctx.beginPath();
  ctx.moveTo(316, 30); ctx.lineTo(336, 30); ctx.lineTo(326, 48); ctx.lineTo(326, 60);
  ctx.moveTo(316, 60); ctx.lineTo(336, 60);
  ctx.stroke();
  drawBox(365, 18);
  ctx.beginPath();
  ctx.arc(392, 44, 14, Math.PI, 0);
  ctx.moveTo(392, 44); ctx.lineTo(392, 60);
  ctx.stroke();

  return new THREE.CanvasTexture(canvas);
}

// ─── BURGER PACKAGE FACTORY ───
function createBurgerPackage() {
  const group = new THREE.Group();

  // Load burger.png image texture
  const loader = new THREE.TextureLoader();
  const burgerTex = loader.load("/burger.png");

  // Create sprite material so burger faces camera cleanly in 3D
  const spriteMat = new THREE.SpriteMaterial({
    map: burgerTex,
    transparent: true,
  });

  const sprite = new THREE.Sprite(spriteMat);
  sprite.scale.set(6.5, 6.5, 1);
  sprite.position.y = 2.4;
  group.add(sprite);

  // Soft ground shadow disk under the burger
  const shadowGeo = new THREE.CircleGeometry(2.4, 32);
  const shadowMat = new THREE.MeshBasicMaterial({
    color: 0x2f3e46,
    transparent: true,
    opacity: 0.25,
  });
  const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
  shadowMesh.rotation.x = -Math.PI / 2;
  shadowMesh.position.y = 0.02;
  group.add(shadowMesh);

  return group;
}





// ═══════════════════════════════════════════════════════
// ─── MAIN COMPONENT ───
// ═══════════════════════════════════════════════════════
export default function CurvedConveyor2D({ progress = 0 }) {
  const mountRef = useRef(null);
  const stateRef = useRef({
    packages: [],
    curve: null,
    renderer: null,
    scene: null,
    camera: null,
    keyLight: null,
    fillLight: null,
    rimLight: null,
    stepGroups: null,
    frameId: null,
  });

  const progressRef = useRef(progress);
  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // ── RENDERER ──
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0xffffff, 1);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    mount.appendChild(renderer.domElement);

    // ── SCENE ──
    const scene = new THREE.Scene();

    // ── CAMERA — isometric view framing the sleek conical spiral ──
    const frustum = 46;
    const camera = new THREE.OrthographicCamera(
      -frustum * 0.55, frustum * 0.55,
      frustum * 0.85, -frustum * 0.85,
      0.1, 600
    );
    // Elevated isometric angle framing the slim tower
    camera.position.set(48, 28, 52);
    camera.lookAt(0, 8, 0);

    // ── LIGHTING ──
    // Bright ambient for the clean industrial look
    scene.add(new THREE.AmbientLight(0xffffff, 1.5));

    // Key light from upper-left
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(-25, 40, 30);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.left = -55;
    keyLight.shadow.camera.right = 55;
    keyLight.shadow.camera.top = 35;
    keyLight.shadow.camera.bottom = -35;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    // Fill from the right
    const fillLight = new THREE.DirectionalLight(0xf0f4ff, 0.7);
    fillLight.position.set(30, 20, -15);
    scene.add(fillLight);

    // Subtle rim light from below for depth
    const rimLight = new THREE.DirectionalLight(0xdde8f0, 0.4);
    rimLight.position.set(0, -10, 40);
    scene.add(rimLight);

    // ── MATERIALS (matching reference image colors) ──
    const materials = {
      // Belt: light silver-gray, like polished metal panels
      belt: new THREE.MeshStandardMaterial({
        color: 0xe8edf2,
        roughness: 0.35,
        metalness: 0.25,
      }),
      // Side walls: steel blue (matching the reference's blue edges)
      sideWall: new THREE.MeshStandardMaterial({
        color: 0x7090b8,
        roughness: 0.3,
        metalness: 0.35,
      }),
    };

    // Create 4 step groups for turn-by-turn fade in
    const stepGroups = [
      new THREE.Group(),
      new THREE.Group(),
      new THREE.Group(),
      new THREE.Group()
    ];
    stepGroups.forEach(g => scene.add(g));

    // ── BUILD TRANSPARENT PIPE SPIRAL ──
    const curve = makeSpiralPath();

    buildPipeSpiral(curve, stepGroups);

    // ── CREATE BURGER ITEM ──
    const burgerPkg = createBurgerPackage();
    burgerPkg.userData = { h: 2.5 };
    scene.add(burgerPkg);
    const packages = [burgerPkg];

    stateRef.current = { packages, curve, renderer, scene, camera, keyLight, fillLight, rimLight, stepGroups, frameId: null };

    // ── RENDER LOOP ──
    const renderLoop = () => {
      const prog = progressRef.current;
      const { keyLight, fillLight, rimLight, stepGroups } = stateRef.current;

      // Global fade out near the end of scroll
      const globalFadeOut = prog > 0.92 ? Math.max(0, 1 - (prog - 0.92) / 0.08) : 1.0;

      // Animate packages along the conveyor path
      const offsets = [0];
      let packageY = 0;

      packages.forEach((pkg, i) => {
        const rawT = (prog + offsets[i]) * 1.05;
        const t = Math.max(0, Math.min(0.999, rawT));
        const pt = curve.getPointAt(t);
        const tan = curve.getTangentAt(Math.min(t + 0.003, 0.999));

        const boxH = pkg.userData.h;
        // Position package cleanly on the inner floor track inside the transparent pipe
        const boxPos = new THREE.Vector3(pt.x, pt.y - PIPE_RADIUS + 0.4 + boxH / 2 + 0.05, pt.z);
        pkg.position.copy(boxPos);
        const lookTarget = boxPos.clone().add(tan);
        pkg.lookAt(lookTarget);

        if (i === 0) {
          packageY = boxPos.y;
        }

        // Package visibility
        const fadeT = prog + offsets[i];
        pkg.visible = true;
        pkg.traverse(child => {
          if (child.material && child.material !== undefined) {
            child.material.transparent = true;
            child.material.opacity = globalFadeOut;
          }
        });
      });

      // Camera follows the package vertically
      camera.position.y = packageY + 20;
      camera.lookAt(0, packageY, 0);

      // Move lights with the package to keep lighting and shadows consistent
      if (keyLight) {
        keyLight.position.y = packageY + 40;
        keyLight.target.position.set(0, packageY, 0);
        keyLight.target.updateMatrixWorld();
      }
      if (fillLight) {
        fillLight.position.y = packageY + 20;
      }
      if (rimLight) {
        rimLight.position.y = packageY - 10;
      }

      // Animate step groups opacity based on scroll progress
      // Turn 0 is visible from the start; subsequent turns fade in as package approaches
      // All steps fade out when progress > 0.92
      if (stepGroups) {
        stepGroups.forEach((group, j) => {
          let targetOpacity = 1.0;
          if (j > 0) {
            const startFade = j * 0.25 - 0.12;
            const endFade = j * 0.25;
            if (prog >= endFade) {
              targetOpacity = 1.0;
            } else if (prog <= startFade) {
              targetOpacity = 0.0;
            } else {
              targetOpacity = (prog - startFade) / (endFade - startFade);
            }
          }

          // Apply global exit multiplier
          targetOpacity *= globalFadeOut;

          group.traverse(child => {
            if (child.material) {
              const maxO = (child.userData && child.userData.maxOpacity !== undefined) ? child.userData.maxOpacity : 1.0;
              child.material.transparent = true;
              child.material.opacity = targetOpacity * maxO;
            }
          });
        });
      }

      // Also fade out the package itself at the end
      packages.forEach(pkg => {
        if (globalFadeOut < 1.0) {
          pkg.traverse(child => {
            if (child.material) {
              child.material.transparent = true;
              child.material.opacity = globalFadeOut;
            }
          });
        }
      });

      renderer.render(scene, camera);
      stateRef.current.frameId = requestAnimationFrame(renderLoop);
    };
    renderLoop();

    // ── RESIZE ──
    const resizeObserver = new ResizeObserver(entries => {
      for (const entry of entries) {
        const { width: w, height: h } = entry.contentRect;
        if (w === 0 || h === 0) continue;
        const aspect = w / h;
        // Scale frustum dynamically for narrow mobile viewports so pipe stays slim and completely in frame
        const mobileScale = aspect < 0.65 ? Math.max(1, 0.62 / aspect) : 1.0;
        const currentFrustum = frustum * mobileScale;
        camera.left = -currentFrustum * aspect * 0.45;
        camera.right = currentFrustum * aspect * 0.45;
        camera.top = currentFrustum * 0.85;
        camera.bottom = -currentFrustum * 0.85;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(mount);

    return () => {
      resizeObserver.disconnect();
      if (stateRef.current && stateRef.current.frameId) {
        cancelAnimationFrame(stateRef.current.frameId);
      }
      renderer.dispose();
      Object.values(materials).forEach(m => m.dispose());
      try { mount.removeChild(renderer.domElement); } catch (e) { }
    };
  }, []);

  // Derive which step is active for caption animation
  const activeStep = Math.min(3, Math.floor(progress * 4));

  return (
    <div className="relative w-full h-full flex items-center justify-center pointer-events-none">
      {/* Subtle Grid Background */}
      <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none -z-10">
        <defs>
          <pattern id="conveyorGrid3d" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#2f3e46" strokeWidth="0.5" opacity="0.12" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#conveyorGrid3d)" />
      </svg>

      {/* Main layout: Side captions + 3D canvas */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 flex items-center justify-center h-full relative">

        {/* Left-side step captions (steps 1 & 3) */}
        <div className="hidden lg:flex flex-col justify-center items-end absolute left-6 top-0 bottom-0 w-[260px] z-20 space-y-8 pointer-events-none">
          {STEP_CAPTIONS.filter(c => c.side === "left").map((caption, idx) => {
            const stepIdx = caption.step === "01" ? 0 : 2;
            const isActive = activeStep === stepIdx;
            return (
              <motion.div
                key={caption.step}
                initial={{ opacity: 0, x: -40 }}
                animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="text-right"
              >
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#bc6c25] font-display">
                  {caption.step} / {caption.title}
                </span>
                <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-[#bc6c25] font-display mt-1 leading-tight">
                  {caption.title}
                </h3>
                <div className="w-8 h-0.5 bg-[#bc6c25] ml-auto mt-2 rounded-full" />
                <p className="text-xs text-[#bc6c25]/80 mt-2 font-medium leading-relaxed">
                  {caption.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Center: 3D Conveyor Canvas (Responsive Width for Mobile & Small Screens) */}
        <div className="relative w-full max-w-[260px] sm:max-w-[340px] md:max-w-[420px] lg:max-w-[500px] aspect-[9/16] flex items-center justify-center mx-auto">
          {/* Telemetry HUD Badges */}
          <div className="absolute top-2 left-2 sm:left-4 flex items-center space-x-1.5 sm:space-x-2 bg-white/85 backdrop-blur-md px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full border border-[#bc6c25]/20 text-[9px] sm:text-[10px] font-mono text-[#bc6c25] shadow-sm z-20">
            <span className="w-1.5 h-1.5 rounded-full bg-[#bc6c25]" />
            <span>SPIRAL_3D</span>
          </div>
          <div className="absolute top-2 right-2 sm:right-4 flex items-center space-x-1.5 sm:space-x-2 bg-white/85 backdrop-blur-md px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full border border-[#bc6c25]/20 text-[9px] sm:text-[10px] font-mono text-[#bc6c25] shadow-sm z-20">
            <span>STEP: {String(activeStep + 1).padStart(2, "0")} / 04</span>
          </div>
          <div className="absolute bottom-2 left-2 sm:left-4 hidden sm:flex items-center space-x-2 bg-white/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#bc6c25]/20 text-[10px] font-mono text-[#bc6c25] shadow-sm z-20">
            <span>SCAN_FEED: ACTIVE</span>
          </div>

          {/* Three.js Mount */}
          <div ref={mountRef} className="w-full h-full" aria-hidden="true" />
        </div>

        {/* Right-side step captions (steps 2 & 4) */}
        <div className="hidden lg:flex flex-col justify-center items-start absolute right-6 top-0 bottom-0 w-[260px] z-20 space-y-8 pointer-events-none">
          {STEP_CAPTIONS.filter(c => c.side === "right").map((caption, idx) => {
            const stepIdx = caption.step === "02" ? 1 : 3;
            const isActive = activeStep === stepIdx;
            return (
              <motion.div
                key={caption.step}
                initial={{ opacity: 0, x: 40 }}
                animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="text-left"
              >
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#bc6c25] font-display">
                  {caption.step} / {caption.title}
                </span>
                <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-[#bc6c25] font-display mt-1 leading-tight">
                  {caption.title}
                </h3>
                <div className="w-8 h-0.5 bg-[#bc6c25] mt-2 rounded-full" />
                <p className="text-xs text-[#bc6c25]/80 mt-2 font-medium leading-relaxed">
                  {caption.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
