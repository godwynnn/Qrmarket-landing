"use client";

import { useEffect } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP ScrollTrigger
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// ---- DESIGN SYSTEM PALETTE ----
const COLORS = {
  bgLight: 0xf7f9fb,
  emerald: 0x10b981,
  emeraldGlow: 0x34d399,
  deepBlack: 0x050505,
  graphite: 0x1c1c1e,
  chrome: 0xcccccc,
  silver: 0xe5e7eb,
  brown: 0xdca87c,
  seamBrown: 0xba8c5f,
};

// ---- CONVEYOR CURVE HELPERS (V-SHAPE MATCHING REFERENCE IMAGE) ----
const BELT_WIDTH = 8.0;
const BELT_HEIGHT = 0.25;

// Left arm: curves from top-left down to the merge point at center-bottom
function makeLeftArm() {
  return new THREE.CubicBezierCurve3(
    new THREE.Vector3(-48.0, 0, 8.0),
    new THREE.Vector3(-26.0, 0, 10.0),
    new THREE.Vector3(-8.0, 0, 28.0),
    new THREE.Vector3(0, 0, 38.0)
  );
}

// Right arm: curves from top-right down to the same merge point
function makeRightArm() {
  return new THREE.CubicBezierCurve3(
    new THREE.Vector3(48.0, 0, 8.0),
    new THREE.Vector3(26.0, 0, 10.0),
    new THREE.Vector3(8.0, 0, 28.0),
    new THREE.Vector3(0, 0, 38.0)
  );
}

// Single merged track going straight down from the merge point
function makeMergedTrack() {
  return new THREE.LineCurve3(
    new THREE.Vector3(0, 0, 38.0),
    new THREE.Vector3(0, 0, 62.0)
  );
}

function getTangentFromPoints(points, index) {
  if (index === 0) return points[1].clone().sub(points[0]).normalize();
  else if (index === points.length - 1) return points[index].clone().sub(points[index - 1]).normalize();
  else return points[index + 1].clone().sub(points[index - 1]).normalize();
}

function makeOffsetCurve(curve, offset) {
  const points = curve.getSpacedPoints(100);
  const offsetPoints = points.map((point, index) => {
    const tangent = getTangentFromPoints(points, index);
    const normal = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
    return point.clone().addScaledVector(normal, offset);
  });
  return new THREE.CatmullRomCurve3(offsetPoints);
}

function routeFrames(curve, segments = 100) {
  const points = curve.getSpacedPoints(segments);
  const left = [];
  const right = [];
  for (let i = 0; i < points.length; i++) {
    const tangent = getTangentFromPoints(points, i);
    const normal = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
    left.push(points[i].clone().addScaledVector(normal, BELT_WIDTH / 2));
    right.push(points[i].clone().addScaledVector(normal, -BELT_WIDTH / 2));
  }
  return { points, left, right };
}

function makeThickRibbonGeometry(edgeA, edgeB, yTop, thickness) {
  const yBottom = yTop - thickness;
  const vertices = [];
  const indices = [];
  const numPoints = edgeA.length;

  for (let i = 0; i < numPoints; i++) {
    vertices.push(edgeA[i].x, yTop, edgeA[i].z);
    vertices.push(edgeB[i].x, yTop, edgeB[i].z);
    vertices.push(edgeA[i].x, yBottom, edgeA[i].z);
    vertices.push(edgeB[i].x, yBottom, edgeB[i].z);
  }

  for (let i = 0; i < numPoints - 1; i++) {
    const cTA = i * 4, cTB = i * 4 + 1, cBA = i * 4 + 2, cBB = i * 4 + 3;
    const nTA = (i + 1) * 4, nTB = (i + 1) * 4 + 1, nBA = (i + 1) * 4 + 2, nBB = (i + 1) * 4 + 3;
    indices.push(cTA, nTA, cTB); indices.push(nTA, nTB, cTB);
    indices.push(cBA, cBB, nBA); indices.push(nBA, cBB, nBB);
    indices.push(cTA, cBA, nTA); indices.push(nTA, cBA, nBA);
    indices.push(cTB, nTB, cBB); indices.push(nTB, nBB, cBB);
  }
  indices.push(0, 1, 2); indices.push(1, 3, 2);
  const l = (numPoints - 1) * 4;
  indices.push(l, l + 2, l + 1); indices.push(l + 1, l + 2, l + 3);

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

// ---- SHIPPING DECAL TEXTURE (label + icons on brown box sides) ----
function createDecalCanvas() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, 512, 128);

  ctx.fillStyle = "#111";
  for (let i = 0; i < 20; i++) {
    const w = Math.random() * 4 + 2;
    ctx.fillRect(20 + i * 8, 20, w, 60);
  }
  ctx.font = "bold 18px sans-serif";
  ctx.fillText("SN: 8492011", 20, 105);

  ctx.strokeStyle = "#111";
  ctx.lineWidth = 4;
  const drawIconBox = (x, y) => ctx.strokeRect(x, y, 64, 64);

  // Glass icon
  drawIconBox(300, 20);
  ctx.beginPath();
  ctx.moveTo(320, 35); ctx.lineTo(344, 35);
  ctx.lineTo(332, 55); ctx.lineTo(332, 70);
  ctx.moveTo(320, 70); ctx.lineTo(344, 70);
  ctx.stroke();

  // Umbrella icon
  drawIconBox(374, 20);
  ctx.beginPath();
  ctx.arc(406, 50, 18, Math.PI, 0);
  ctx.moveTo(406, 50); ctx.lineTo(406, 70);
  ctx.stroke();

  // Arrows icon
  drawIconBox(448, 20);
  ctx.beginPath();
  ctx.moveTo(464, 70); ctx.lineTo(464, 35);
  ctx.lineTo(456, 45); ctx.moveTo(464, 35); ctx.lineTo(472, 45);
  ctx.moveTo(476, 70); ctx.lineTo(476, 35);
  ctx.lineTo(468, 45); ctx.moveTo(476, 35); ctx.lineTo(484, 45);
  ctx.stroke();

  return new THREE.CanvasTexture(canvas);
}

// ---- HELPER: HIGH-RESOLUTION QR TEXTURE ----
function createQRCanvas() {
  const canvas = document.createElement("canvas");
  canvas.width = 512; canvas.height = 512;
  const ctx = canvas.getContext("2d");

  // Backing panel
  ctx.fillStyle = "#0c0c0e";
  ctx.fillRect(0, 0, 512, 512);

  // Sleek cyber grid lines in background
  ctx.strokeStyle = "rgba(16, 185, 129, 0.08)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 512; i += 32) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(512, i); ctx.stroke();
  }

  // Emerald QR Blocks
  ctx.fillStyle = "#10b981";
  for (let i = 0; i < 24; i++) {
    for (let j = 0; j < 24; j++) {
      // Random matrix blocks excluding position squares
      if ((i > 6 || j > 6) && (i < 17 || j > 6) && (i > 6 || j < 17)) {
        if (Math.random() > 0.4) {
          ctx.fillRect(32 + i * 19, 32 + j * 19, 14, 14);
        }
      }
    }
  }

  // Position squares (Top-Left, Top-Right, Bottom-Left)
  const drawPositionSquare = (x, y) => {
    ctx.fillStyle = "#10b981";
    ctx.fillRect(x, y, 100, 100);
    ctx.fillStyle = "#0c0c0e";
    ctx.fillRect(x + 18, y + 18, 64, 64);
    ctx.fillStyle = "#10b981";
    ctx.fillRect(x + 36, y + 36, 28, 28);
  };

  drawPositionSquare(32, 32);          // Top Left
  drawPositionSquare(512 - 132, 32);   // Top Right
  drawPositionSquare(32, 512 - 132);   // Bottom Left

  // Brand Logo outline in the center
  ctx.fillStyle = "#10b981";
  ctx.beginPath();
  ctx.arc(256, 256, 36, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#0c0c0e";
  ctx.beginPath();
  ctx.arc(256, 256, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#10b981";
  ctx.fillRect(244, 244, 24, 24);

  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 4;
  return texture;
}

// ---- HELPER: PREMIUM PHONE SCREEN TEXTURE ----
function createPhoneScreen() {
  const canvas = document.createElement("canvas");
  canvas.width = 512; canvas.height = 1024;
  const ctx = canvas.getContext("2d");

  // Gradient background
  const gradient = ctx.createLinearGradient(0, 0, 0, 1024);
  gradient.addColorStop(0, "#08080a");
  gradient.addColorStop(0.5, "#121216");
  gradient.addColorStop(1, "#050507");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 512, 1024);

  // Top Status Bar
  ctx.fillStyle = "rgba(16, 185, 129, 0.8)";
  ctx.font = "bold 20px sans-serif";
  ctx.fillText("9:41", 50, 60);
  ctx.fillText("5G", 400, 60);

  // Elegant app header container
  ctx.fillStyle = "rgba(28, 28, 30, 0.6)";
  ctx.roundRect(32, 110, 448, 160, 24); ctx.fill();
  ctx.strokeStyle = "rgba(16, 185, 129, 0.15)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#10b981";
  ctx.font = "bold 28px sans-serif";
  ctx.fillText("VAULT PROTOCOL", 60, 165);
  ctx.fillStyle = "rgba(16, 185, 129, 0.6)";
  ctx.font = "18px sans-serif";
  ctx.fillText("SECURE BLOCKCHAIN GATEWAY", 60, 205);

  // Scanning viewfinder lines
  ctx.strokeStyle = "#10b981";
  ctx.lineWidth = 4;
  const rx = 80, ry = 340, rw = 352, rh = 352, radius = 25;
  ctx.beginPath();
  // Top-left corner
  ctx.moveTo(rx + radius, ry); ctx.arcTo(rx, ry, rx, ry + radius, radius); ctx.lineTo(rx, ry + 60);
  // Bottom-left corner
  ctx.moveTo(rx, ry + rh - 60); ctx.lineTo(rx, ry + rh); ctx.arcTo(rx, ry + rh, rx + radius, ry + rh, radius);
  // Bottom-right corner
  ctx.moveTo(rx + rw - radius, ry + rh); ctx.arcTo(rx + rw, ry + rh, rx + rw, ry + rh - radius, radius); ctx.lineTo(rx + rw, ry + rh - 60);
  // Top-right corner
  ctx.moveTo(rx + rw, ry + 60); ctx.lineTo(rx + rw, ry); ctx.arcTo(rx + rw, ry, rx + rw - radius, ry, radius);
  ctx.stroke();

  // Floating Decal Text
  ctx.fillStyle = "rgba(16, 185, 129, 0.4)";
  ctx.font = "bold 16px monospace";
  ctx.fillText("ALIGN QR EMBLEM WITHIN FRAME", 130, 315);

  // Footer Button
  ctx.fillStyle = "rgba(16, 185, 129, 0.1)";
  ctx.roundRect(32, 850, 448, 80, 40); ctx.fill();
  ctx.strokeStyle = "#10b981";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#10b981";
  ctx.font = "bold 24px sans-serif";
  ctx.fillText("DECRYPTING...", 180, 898);

  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 4;
  return texture;
}

export default function CinematicExperience3D() {
  useEffect(() => {
    const container = document.getElementById("canvas-container");
    if (!container) return;

    // --- 1. RENDERER & SCENE SETUP ---
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;

    // Set transparent clear color so it overlays perfectly on HTML background `#f7f9fb`
    renderer.setClearColor(COLORS.bgLight, 1);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(COLORS.bgLight, 0.005);

    // --- 2. CAMERA SETUP ---
    const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 1.0, 1000);
    camera.position.set(0, 7, 36);
    camera.lookAt(0, 0, 0);

    // --- 3. HIGH-END MATERIALS SYSTEM ---
    const matGlossyBlackPath = new THREE.MeshPhysicalMaterial({
      color: 0x020202,
      metalness: 0.95,
      roughness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      reflectivity: 1.0,
    });

    const matChrome = new THREE.MeshPhysicalMaterial({
      color: 0xdddddd,
      metalness: 1.0,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    });

    const matGraphiteBody = new THREE.MeshPhysicalMaterial({
      color: 0x18181b,
      metalness: 0.5,
      roughness: 0.4,
    });

    const matEmeraldNeon = new THREE.MeshPhysicalMaterial({
      color: COLORS.emerald,
      emissive: COLORS.emerald,
      emissiveIntensity: 2.2,
      roughness: 0.1,
    });

    const matGlassTransmission = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.3,
      transmission: 0.95,
      roughness: 0.08,
      metalness: 0.1,
      ior: 1.5,
      thickness: 1.0,
    });

    // Brown cardboard box material (matching reference image)
    const matBrownBox = new THREE.MeshStandardMaterial({
      color: COLORS.brown,
      roughness: 0.9,
      metalness: 0.0,
    });
    const matSeam = new THREE.MeshBasicMaterial({ color: COLORS.seamBrown });

    // --- 4. ENVIRONMENT ELEMENTS ---
    // A beautiful fading structural grid at the bottom
    const gridHelper = new THREE.GridHelper(160, 40, COLORS.emerald, 0xe2e8f0);
    gridHelper.position.y = -12;
    gridHelper.material.opacity = 0.12;
    gridHelper.material.transparent = true;
    scene.add(gridHelper);

    // Global Ambient Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambientLight);

    // Volumetric Studio Key Light
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(30, 60, 40);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.camera.near = 10;
    keyLight.shadow.camera.far = 150;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    // Soft Emerald Rim Light
    const emeraldRim = new THREE.DirectionalLight(COLORS.emerald, 1.8);
    emeraldRim.position.set(-30, -10, -20);
    scene.add(emeraldRim);

    // --- 5. BUILD HIGH-FIDELITY SCENES ---

    // ---- HELPER: BUILD PREMIUM SINGLE CONVEYOR PATH ----
    function buildPremiumPath(width = 16, length = 120, thickness = 1.0) {
      const group = new THREE.Group();

      // 1. Glossy Black Main Surface (Thick slab)
      const slab = new THREE.Mesh(new THREE.BoxGeometry(width, thickness, length), matGlossyBlackPath);
      slab.receiveShadow = true;
      group.add(slab);

      // 2. Shiny Metallic Side Rails
      const railHeight = 0.5;
      const railThickness = 0.35;
      const railOffset = width / 2 + railThickness / 2;

      const leftRail = new THREE.Mesh(new THREE.BoxGeometry(railThickness, railHeight, length), matChrome);
      leftRail.position.set(railOffset, thickness / 2 + railHeight / 2, 0);
      leftRail.castShadow = true;
      group.add(leftRail);

      const rightRail = leftRail.clone();
      rightRail.position.x = -railOffset;
      group.add(rightRail);

      // 3. Central Neon Emerald Guide Strip
      const centerStrip = new THREE.Mesh(new THREE.PlaneGeometry(0.35, length), matEmeraldNeon);
      centerStrip.rotation.x = -Math.PI / 2;
      centerStrip.position.set(0, thickness / 2 + 0.015, 0);
      group.add(centerStrip);

      // 4. Structural support legs underneath
      const legSpacing = 24;
      for (let z = -length / 2 + 10; z <= length / 2 - 10; z += legSpacing) {
        const createLegPair = (xPos) => {
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 6, 12), matGraphiteBody);
          leg.position.set(xPos, -3.0, z);
          leg.castShadow = true;

          const base = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.3, 12), matChrome);
          base.position.set(xPos, -6.0, z);
          base.castShadow = true;

          group.add(leg, base);
        };
        createLegPair(width / 2.3);
        createLegPair(-width / 2.3);
      }

      return group;
    }

    // ---- HELPER: BUILD BROWN CARDBOARD PACKAGE (matching reference image) ----
    const qrLabelTex = createQRCanvas();
    const decalTexture = createDecalCanvas();
    function buildBrownPackage() {
      const group = new THREE.Group();
      const w = 2.8, h = 1.8, d = 2.4;

      // Main brown cardboard body
      const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), matBrownBox);
      body.castShadow = true;
      body.receiveShadow = true;
      group.add(body);

      // Top seam line (tape)
      const seam = new THREE.Mesh(new THREE.PlaneGeometry(0.04, d), matSeam);
      seam.rotation.x = -Math.PI / 2;
      seam.position.y = h / 2 + 0.001;
      group.add(seam);

      // Shipping decal labels on two sides
      const decal = new THREE.Mesh(
        new THREE.PlaneGeometry(d * 0.8, 0.5),
        new THREE.MeshBasicMaterial({ map: decalTexture, transparent: true, opacity: 0.85 })
      );
      decal.position.set(w / 2 + 0.01, -0.3, 0);
      decal.rotation.y = Math.PI / 2;
      group.add(decal);

      const decalLeft = decal.clone();
      decalLeft.position.set(-w / 2 - 0.01, -0.3, 0);
      decalLeft.rotation.y = -Math.PI / 2;
      group.add(decalLeft);

      group.position.y = h / 2 + BELT_HEIGHT / 2;
      return group;
    }

    // Keep original smart package builder for non-logistics scenes
    function buildSmartPackage() {
      const group = new THREE.Group();
      const w = 3.6, h = 2.4, d = 3.0;
      const core = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), matGraphiteBody);
      core.castShadow = true;
      core.receiveShadow = true;
      group.add(core);
      const borderW = new THREE.Mesh(new THREE.BoxGeometry(w + 0.06, 0.15, 0.15), matChrome);
      borderW.position.set(0, h / 2, d / 2);
      group.add(borderW);
      const borderW2 = borderW.clone();
      borderW2.position.z = -d / 2;
      group.add(borderW2);
      const topHolo = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.7, d * 0.7), new THREE.MeshBasicMaterial({
        map: qrLabelTex, transparent: true, opacity: 0.9,
      }));
      topHolo.rotation.x = -Math.PI / 2;
      topHolo.position.y = h / 2 + 0.01;
      group.add(topHolo);
      const glowLineL = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.8, 0.08), matEmeraldNeon);
      glowLineL.position.set(0, 0, d / 2 + 0.01);
      group.add(glowLineL);
      const glowLineR = glowLineL.clone();
      glowLineR.position.z = -d / 2 - 0.01;
      group.add(glowLineR);
      return group;
    }

    // ==========================================
    // SCENE 0: HERO (Tilted premium path and floating showcase package)
    // ==========================================
    const heroGroup = new THREE.Group();

    // 1. Tilted conveyor path at the very bottom
    // const heroPath = buildPremiumPath(12, 100, 1.2);
    // // Position beautifully tilted so it sweeps across the bottom of the viewport
    // heroPath.position.set(0, -6.5, 4);
    // heroPath.rotation.set(-Math.PI / 11, Math.PI / 8, -Math.PI / 40);
    // heroGroup.add(heroPath);

    // 2. Main centerpiece removed

    // 3. Floating particle dust around the package
    const heroDustGeo = new THREE.BufferGeometry();
    const dustPositions = [];
    for (let i = 0; i < 120; i++) {
      dustPositions.push((Math.random() - 0.5) * 35, (Math.random() - 0.5) * 20 + 2, (Math.random() - 0.5) * 30);
    }
    heroDustGeo.setAttribute("position", new THREE.Float32BufferAttribute(dustPositions, 3));
    const heroDust = new THREE.Points(heroDustGeo, new THREE.PointsMaterial({ color: COLORS.emerald, size: 0.25, transparent: true, opacity: 0.6 }));
    heroGroup.add(heroDust);

    scene.add(heroGroup);

    // ==========================================
    // SCENE 1: LOGISTICS - V-SHAPED DUAL-ARM CONVEYOR (Y = -100)
    // Matching the reference image: two curved arms merging at center bottom
    // ==========================================
    const logisticsGroup = new THREE.Group();
    logisticsGroup.position.set(0, -100, 0);

    // --- Build a full conveyor section (belt + rails + dashes + legs + packages) ---
    function buildConveyorSection(curve, packagePositions) {
      const sectionGroup = new THREE.Group();
      const { points, left, right } = routeFrames(curve, 100);

      // 1. Thick glossy black belt surface
      const belt = new THREE.Mesh(
        makeThickRibbonGeometry(left, right, BELT_HEIGHT / 2, 0.5),
        matGlossyBlackPath
      );
      belt.receiveShadow = true;
      sectionGroup.add(belt);

      // 2. White dashed center line
      const dashGroup = new THREE.Group();
      for (let i = 0; i < points.length - 1; i += 2) {
        if (i % 8 !== 0) continue;
        const p1 = points[i];
        const p2 = points[Math.min(i + 3, points.length - 1)];
        if (!p2) break;
        const dist = p1.distanceTo(p2);
        const dash = new THREE.Mesh(
          new THREE.PlaneGeometry(0.35, dist),
          new THREE.MeshBasicMaterial({ color: 0xffffff })
        );
        const mid = p1.clone().lerp(p2, 0.5);
        dash.position.set(mid.x, BELT_HEIGHT / 2 + 0.02, mid.z);
        dash.rotation.x = -Math.PI / 2;
        const tangent = p2.clone().sub(p1).normalize();
        dash.rotation.z = -Math.atan2(tangent.x, tangent.z);
        dashGroup.add(dash);
      }
      sectionGroup.add(dashGroup);

      // 3. Shiny chrome edge rails (tube geometry following offset curves)
      const leftCurve = makeOffsetCurve(curve, BELT_WIDTH / 2 + 0.3);
      const rightCurve = makeOffsetCurve(curve, -BELT_WIDTH / 2 - 0.3);
      const railGeoL = new THREE.TubeGeometry(leftCurve, 100, 0.35, 8, false);
      const railGeoR = new THREE.TubeGeometry(rightCurve, 100, 0.35, 8, false);
      const leftRail = new THREE.Mesh(railGeoL, matChrome);
      const rightRail = new THREE.Mesh(railGeoR, matChrome);
      leftRail.castShadow = true;
      rightRail.castShadow = true;
      sectionGroup.add(leftRail, rightRail);

      // 4. Dark support legs underneath
      for (let i = 12; i < 95; i += 12) {
        const ptL = leftCurve.getPointAt(i / 100);
        const ptR = rightCurve.getPointAt(i / 100);
        const makeLeg = (pt) => {
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 4.0, 8), matGraphiteBody);
          leg.position.set(pt.x, -2.0, pt.z);
          leg.castShadow = true;
          const base = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.2, 8), matGraphiteBody);
          base.position.set(pt.x, -3.9, pt.z);
          base.castShadow = true;
          sectionGroup.add(leg, base);
        };
        makeLeg(ptL);
        makeLeg(ptR);
      }

      // 5. Brown cardboard packages placed along the curve
      packagePositions.forEach(t => {
        const box = buildBrownPackage();
        const pt = curve.getPointAt(t);
        const pts = curve.getSpacedPoints(100);
        const idx = Math.round(t * 100);
        const tan = getTangentFromPoints(pts, idx);
        box.position.set(pt.x, box.position.y, pt.z);
        box.rotation.y = Math.atan2(tan.x, tan.z);
        sectionGroup.add(box);
      });

      return sectionGroup;
    }

    // Build the three conveyor sections: left arm, right arm, merged bottom track
    const leftArmCurve = makeLeftArm();
    const rightArmCurve = makeRightArm();
    const mergedTrackCurve = makeMergedTrack();

    const leftArmSection = buildConveyorSection(leftArmCurve, [0.08, 0.30, 0.55]);
    logisticsGroup.add(leftArmSection);

    const rightArmSection = buildConveyorSection(rightArmCurve, [0.08, 0.30, 0.55]);
    logisticsGroup.add(rightArmSection);

    const mergedSection = buildConveyorSection(mergedTrackCurve, []);
    logisticsGroup.add(mergedSection);

    scene.add(logisticsGroup);

    // ==========================================
    // SCENE 2: QR DISCOVERY (Y = -200)
    // ==========================================
    const qrGroup = new THREE.Group();
    qrGroup.position.set(0, -200, 0);

    // 1. Rebuild the QR Monolith (Glass casing with floating solid and glowing core pieces)
    const monolithCasing = new THREE.Mesh(new THREE.BoxGeometry(18, 18, 1.8), matGlassTransmission);
    monolithCasing.castShadow = true;
    qrGroup.add(monolithCasing);

    // 2. High-res textured internal plane to represent detailed codes
    const monolithTex = new THREE.Mesh(new THREE.PlaneGeometry(16.5, 16.5), new THREE.MeshPhysicalMaterial({
      map: qrLabelTex,
      emissiveMap: qrLabelTex,
      emissive: 0xffffff,
      emissiveIntensity: 0.15,
      roughness: 0.05,
      metalness: 0.9,
    }));
    monolithTex.position.z = 0.01;
    qrGroup.add(monolithTex);

    // 3. Orbiting digital design rings around the monolith
    const ringMat = new THREE.MeshPhysicalMaterial({ color: COLORS.emerald, metalness: 0.8, roughness: 0.2, emissive: COLORS.emerald, emissiveIntensity: 0.5 });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(12, 0.12, 8, 80), ringMat);
    ring1.rotation.set(Math.PI / 4, Math.PI / 6, 0);
    qrGroup.add(ring1);

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(13, 0.06, 8, 80), matChrome);
    ring2.rotation.set(-Math.PI / 5, -Math.PI / 4, Math.PI / 3);
    qrGroup.add(ring2);

    // 4. Heavy swirling field of data particles
    const cloudGeo = new THREE.BufferGeometry();
    const cloudPositions = [];
    for (let i = 0; i < 350; i++) {
      const theta = Math.random() * Math.PI * 2;
      const r = 10 + Math.random() * 12;
      cloudPositions.push(Math.cos(theta) * r, (Math.random() - 0.5) * 20, Math.sin(theta) * r);
    }
    cloudGeo.setAttribute("position", new THREE.Float32BufferAttribute(cloudPositions, 3));
    const cloudParticles = new THREE.Points(cloudGeo, new THREE.PointsMaterial({ color: COLORS.emerald, size: 0.35, transparent: true, opacity: 0.8 }));
    qrGroup.add(cloudParticles);

    scene.add(qrGroup);

    // ==========================================
    // SCENE 3: PHONE SCAN EXPERIENCE (Y = -300)
    // ==========================================
    const phoneGroup = new THREE.Group();
    phoneGroup.position.set(0, -300, 0);

    // 1. High-fidelity phone chassis
    const phoneChassis = new THREE.Group();

    // Outer metal frame with rounded aesthetics
    const bodyWidth = 11.2, bodyHeight = 22.4, bodyDepth = 0.8;
    const bodyOuter = new THREE.Mesh(new THREE.BoxGeometry(bodyWidth, bodyHeight, bodyDepth), matChrome);
    bodyOuter.castShadow = true;
    phoneChassis.add(bodyOuter);

    // Bezel frame inside
    const bezel = new THREE.Mesh(new THREE.BoxGeometry(10.6, 21.8, 0.82), matGraphiteBody);
    phoneChassis.add(bezel);

    // Premium Phone Screen with custom canvas UI texture
    const screenTex = createPhoneScreen();
    const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(10.2, 21.4), new THREE.MeshBasicMaterial({
      map: screenTex,
    }));
    screenMesh.position.z = 0.42;
    phoneChassis.add(screenMesh);

    // Ultra-reflective glass overlay on top of screen
    const screenGlass = new THREE.Mesh(new THREE.PlaneGeometry(10.2, 21.4), matGlassTransmission);
    screenGlass.position.z = 0.44;
    phoneChassis.add(screenGlass);

    phoneGroup.add(phoneChassis);

    // 2. Volumetric laser cone scanning effect (semi-transparent green cone)
    const scanConeGeo = new THREE.CylinderGeometry(0.1, 12, 28, 32, 1, true);
    const scanConeMat = new THREE.MeshBasicMaterial({
      color: COLORS.emerald,
      transparent: true,
      opacity: 0.15,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const scanCone = new THREE.Mesh(scanConeGeo, scanConeMat);
    // Point from phone down/forward
    scanCone.rotation.x = -Math.PI / 2;
    scanCone.position.set(0, 0, -14);
    phoneGroup.add(scanCone);

    // Linear scan sweep bar
    const sweepBar = new THREE.Mesh(new THREE.BoxGeometry(10.2, 0.25, 0.05), matEmeraldNeon);
    sweepBar.position.set(0, 4, 0.46);
    phoneGroup.add(sweepBar);

    scene.add(phoneGroup);

    // ==========================================
    // SCENE 4 & 5: VIRTUAL STORE SHOWROOM (Y = -400)
    // ==========================================
    const storeGroup = new THREE.Group();
    storeGroup.position.set(0, -400, 0);

    // 1. High-fidelity glossy black tiles reflective floor
    const storeFloor = new THREE.Mesh(new THREE.PlaneGeometry(300, 100), new THREE.MeshPhysicalMaterial({
      color: 0x040405,
      roughness: 0.08,
      metalness: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    }));
    storeFloor.rotation.x = -Math.PI / 2;
    storeFloor.position.y = -6;
    storeFloor.receiveShadow = true;
    storeGroup.add(storeFloor);

    // Elegant grid line indicators on the floor
    const floorGrid = new THREE.GridHelper(300, 30, COLORS.emerald, 0x1f2937);
    floorGrid.position.y = -5.98;
    floorGrid.material.opacity = 0.2;
    floorGrid.material.transparent = true;
    storeGroup.add(floorGrid);

    // 2. Floating glass showcase shelves and luxury gadgets
    const shelfCount = 6;
    const shelfWidth = 12;
    for (let i = 0; i < shelfCount; i++) {
      const xPos = -40 + i * 16;

      // Floating glass shelf panel
      const shelfMesh = new THREE.Mesh(new THREE.BoxGeometry(shelfWidth, 0.25, 5), matGlassTransmission);
      shelfMesh.position.set(xPos, -0.8, -12);
      shelfMesh.castShadow = true;
      storeGroup.add(shelfMesh);

      // Glowing green bottom line of the shelf
      const shelfGlow = new THREE.Mesh(new THREE.BoxGeometry(shelfWidth + 0.1, 0.08, 0.1), matEmeraldNeon);
      shelfGlow.position.set(xPos, -0.95, -9.4);
      storeGroup.add(shelfGlow);

      // A luxury product package on top of each shelf
      const prodGroup = new THREE.Group();

      // Re-use smart package with different scale
      const prodBox = buildSmartPackage();
      prodBox.position.set(xPos, 1.2, -12);
      prodBox.scale.set(0.9, 0.9, 0.9);
      prodGroup.add(prodBox);

      // Glowing showcase spotlight shining from shelf bottom upwards
      const shelfSpot = new THREE.SpotLight(COLORS.emerald, 3, 16, Math.PI / 6, 0.5, 1);
      shelfSpot.position.set(xPos, -0.6, -12);
      shelfSpot.target = prodBox;
      prodGroup.add(shelfSpot);

      storeGroup.add(prodGroup);
    }

    scene.add(storeGroup);

    // --- 6. GSAP SCROLLTRIGGERS AND STORYTELLING TIMELINE ---
    let ctx = gsap.context(() => {
      // Global Timeline Scrubbing
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.2, // Ultra smooth scroll lag
        }
      });

      // HTML Text Overlays Smooth Fade In/Out Coordinates
      gsap.utils.toArray('.story-text').forEach(text => {
        gsap.fromTo(text,
          { opacity: 0, y: 60, scale: 0.95 },
          {
            opacity: 1, y: 0, scale: 1,
            duration: 1,
            scrollTrigger: {
              trigger: text,
              start: "top 82%",
              end: "bottom 18%",
              toggleActions: "play reverse play reverse"
            }
          }
        );
      });

      // --- CAM DESIGN TIMELINE ANIMATIONS ---

      // Beat 1: From Hero Showcase to Logistics V-Highway (-100 y)
      // Elevated isometric view to see the full V-shape from above
      tl.to(camera.position, { x: 0, y: -68, z: 72, duration: 3.5 }, 0);
      tl.to(camera.rotation, { x: -Math.PI / 5, y: 0, duration: 3.5 }, 0);

      // Beat 2: Zoom in closer to the merge point of the V
      tl.to(camera.position, { x: 0, y: -80, z: 50, duration: 3 }, 3.5);
      tl.to(camera.rotation, { x: -Math.PI / 6, y: 0, duration: 3 }, 3.5);

      // Beat 3: Fly down to QR code Monolith (-200 y)
      // Facing the monolith directly
      tl.to(camera.position, { x: 0, y: -200, z: 28, duration: 3.5 }, 6.5);
      tl.to(camera.rotation, { x: 0, y: 0, z: 0, duration: 3.5 }, 6.5);

      // Beat 4: Slide down to scanning phone (-300 y)
      // Camera settles directly behind phone screen looking through scan cone
      tl.to(camera.position, { x: 0, y: -300, z: 24, duration: 3.5 }, 10.0);

      // Beat 5: Volumetric Breakthrough - Plunge *directly through* phone screen into Showroom
      tl.to(camera.position, { x: 0, y: -300, z: 2, duration: 2.5 }, 13.5);

      // Beat 6: Emerge into Virtual Store Floor (-400 y)
      // Pan camera sideways looking at the glossy display aisles
      tl.to(camera.position, { x: 12, y: -398, z: 12, duration: 3 }, 16.0);
      tl.to(camera.rotation, { x: 0.15, y: -Math.PI / 8, duration: 3 }, 16.0);

      // Slow showcase sweep
      tl.to(camera.position, { x: -20, duration: 4 }, 19.0);

    });

    // --- 7. REAL-TIME RENDERING AND ANIMATION LOOP ---
    const clock = new THREE.Clock();
    let frameId;

    const renderLoop = () => {
      const time = clock.getElapsedTime();

      // Scene 0: Idle floating rotations
      mainShowcasePackage.rotation.y = time * 0.45;
      mainShowcasePackage.rotation.x = Math.sin(time * 0.6) * 0.15;
      mainShowcasePackage.position.y = 1.8 + Math.sin(time * 1.5) * 0.25;
      heroDust.rotation.y = time * 0.05;

      // Scene 1: V-conveyor is static (packages placed along curves)
      // No animation needed - packages sit on the belt as in the reference image

      // Scene 2: QR Monolith floating & Rings rotating
      monolithCasing.position.y = Math.sin(time * 1.2) * 0.45;
      monolithTex.position.y = monolithCasing.position.y;
      ring1.rotation.y = time * 0.25;
      ring1.rotation.x = Math.sin(time * 0.3) * 0.5;
      ring2.rotation.y = -time * 0.35;
      cloudParticles.rotation.y = time * 0.08;

      // Scene 3: Scanning sweep laser motion
      sweepBar.position.y = Math.sin(time * 2.8) * 8.5;
      scanCone.material.opacity = 0.12 + Math.sin(time * 8) * 0.04; // subtle high-frequency flicker

      // Scene 4/5: Shelf hovering items
      storeGroup.children.forEach((c) => {
        if (c instanceof THREE.Group) {
          c.children.forEach(mesh => {
            if (mesh instanceof THREE.Group) {
              mesh.position.y = Math.sin(time * 1.4 + mesh.position.x) * 0.15;
              mesh.rotation.y = time * 0.2 + mesh.position.x;
            }
          });
        }
      });

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(renderLoop);
    };
    renderLoop();

    // Responsive Canvas Resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    // --- 8. CLEANUP MEMORY ON DISPOSE ---
    return () => {
      ctx.revert(); // clean up GSAP triggers
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();

      // Dispose Geometries/Textures/Materials to avoid WebGL memory leaks
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          if (obj.geometry) obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else if (obj.material) {
            obj.material.dispose();
          }
        }
      });
      qrLabelTex.dispose();
      screenTex.dispose();

      try { container.removeChild(renderer.domElement); } catch (e) { }
    };
  }, []);

  return <div id="canvas-container" className="w-full h-full" />;
}
