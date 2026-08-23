"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const BELT_WIDTH = 8.0;
const BELT_HEIGHT = 0.25;

// Left arm: curves from top-left down to the merge point at center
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
  if (index === 0) {
    return points[1].clone().sub(points[0]).normalize();
  } else if (index === points.length - 1) {
    return points[index].clone().sub(points[index - 1]).normalize();
  } else {
    return points[index + 1].clone().sub(points[index - 1]).normalize();
  }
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

    indices.push(cTA, nTA, cTB);
    indices.push(nTA, nTB, cTB);
    indices.push(cBA, cBB, nBA);
    indices.push(nBA, cBB, nBB);
    indices.push(cTA, cBA, nTA);
    indices.push(nTA, cBA, nBA);
    indices.push(cTB, nTB, cBB);
    indices.push(nTB, nBB, cBB);
  }
  
  indices.push(0, 1, 2);
  indices.push(1, 3, 2);
  const l = (numPoints - 1) * 4;
  indices.push(l, l + 2, l + 1);
  indices.push(l + 1, l + 2, l + 3);

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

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

  // Icon 1: Glass
  drawIconBox(300, 20);
  ctx.beginPath();
  ctx.moveTo(320, 35); ctx.lineTo(344, 35);
  ctx.lineTo(332, 55); ctx.lineTo(332, 70);
  ctx.moveTo(320, 70); ctx.lineTo(344, 70);
  ctx.stroke();

  // Icon 2: Umbrella
  drawIconBox(374, 20);
  ctx.beginPath();
  ctx.arc(406, 50, 18, Math.PI, 0);
  ctx.moveTo(406, 50); ctx.lineTo(406, 70);
  ctx.stroke();

  // Icon 3: Arrows Up
  drawIconBox(448, 20);
  ctx.beginPath();
  ctx.moveTo(464, 70); ctx.lineTo(464, 35);
  ctx.lineTo(456, 45); ctx.moveTo(464, 35); ctx.lineTo(472, 45);
  ctx.moveTo(476, 70); ctx.lineTo(476, 35);
  ctx.lineTo(468, 45); ctx.moveTo(476, 35); ctx.lineTo(484, 45);
  ctx.stroke();

  return new THREE.CanvasTexture(canvas);
}

function createPackage(materials, decalTexture) {
  const group = new THREE.Group();

  const w = 2.8, h = 1.8, d = 2.4;
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), materials.box);
  body.castShadow = true;
  body.receiveShadow = true;

  const seam = new THREE.Mesh(new THREE.PlaneGeometry(0.04, d), materials.seam);
  seam.rotation.x = -Math.PI / 2;
  seam.position.y = h / 2 + 0.001;
  group.add(seam);

  const decal = new THREE.Mesh(new THREE.PlaneGeometry(d * 0.8, 0.5), new THREE.MeshBasicMaterial({
    map: decalTexture,
    transparent: true,
    opacity: 0.85
  }));
  decal.position.set(w / 2 + 0.01, -0.3, 0);
  decal.rotation.y = Math.PI / 2;
  group.add(decal);

  const decalLeft = decal.clone();
  decalLeft.position.set(-w / 2 - 0.01, -0.3, 0);
  decalLeft.rotation.y = -Math.PI / 2;
  group.add(decalLeft);

  group.add(body);
  group.position.y = h / 2 + BELT_HEIGHT / 2;
  return group;
}

function buildConveyorSection(curve, materials, decalTexture, groupNodes, packagePositions) {
  const group = new THREE.Group();

  const { points, left, right } = routeFrames(curve, 100);

  // Main Belt surface
  const belt = new THREE.Mesh(makeThickRibbonGeometry(left, right, BELT_HEIGHT / 2, 0.5), materials.belt);
  belt.receiveShadow = true;
  group.add(belt);

  // White dashed center line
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
  group.add(dashGroup);

  // Rails (outer edges)
  const leftCurve = makeOffsetCurve(curve, BELT_WIDTH / 2 + 0.3);
  const rightCurve = makeOffsetCurve(curve, -BELT_WIDTH / 2 - 0.3);

  const railGeoL = new THREE.TubeGeometry(leftCurve, 100, 0.35, 8, false);
  const railGeoR = new THREE.TubeGeometry(rightCurve, 100, 0.35, 8, false);

  const leftRail = new THREE.Mesh(railGeoL, materials.rail);
  const rightRail = new THREE.Mesh(railGeoR, materials.rail);
  leftRail.castShadow = true;
  rightRail.castShadow = true;
  group.add(leftRail, rightRail);

  // Support legs
  for (let i = 12; i < 95; i += 12) {
    const ptL = leftCurve.getPointAt(i / 100);
    const ptR = rightCurve.getPointAt(i / 100);

    const makeLeg = (pt) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 4.0, 8), materials.leg);
      leg.position.set(pt.x, -2.0, pt.z);
      leg.castShadow = true;

      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.2, 8), materials.leg);
      base.position.set(pt.x, -3.9, pt.z);
      base.castShadow = true;

      group.add(leg, base);
    };
    makeLeg(ptL);
    makeLeg(ptR);
  }

  // Packages
  packagePositions.forEach(t => {
    const box = createPackage(materials, decalTexture);
    const pt = curve.getPointAt(t);
    const pts = curve.getSpacedPoints(100);
    const idx = Math.round(t * 100);
    const tan = getTangentFromPoints(pts, idx);
    box.position.set(pt.x, box.position.y, pt.z);
    box.rotation.y = Math.atan2(tan.x, tan.z);
    group.add(box);
  });

  groupNodes.add(group);
}

export default function ConveyorHero3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // 1. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0xffffff, 1);
    mount.appendChild(renderer.domElement);

    // 2. Scene
    const scene = new THREE.Scene();

    // 3. Camera — tilted isometric angle matching the reference image
    const frustum = 42;
    const camera = new THREE.OrthographicCamera(
      -frustum / 2, frustum / 2,
      frustum / 2, -frustum / 2,
      0.1, 200
    );
    // Tilted view: raised Y for height, pushed back Z for depth, gives the 3D perspective tilt
    camera.position.set(0, 32, 55);
    camera.lookAt(0, 0, 28);

    // 4. Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambient);

    const dirLight = new THREE.DirectionalLight(0xffffff, 2.2);
    dirLight.position.set(-15, 30, 10);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.set(2048, 2048);
    dirLight.shadow.camera.left = -30;
    dirLight.shadow.camera.right = 30;
    dirLight.shadow.camera.top = 30;
    dirLight.shadow.camera.bottom = -30;
    scene.add(dirLight);

    const fillLight = new THREE.DirectionalLight(0xffffff, 0.4);
    fillLight.position.set(20, 15, -10);
    scene.add(fillLight);

    // 5. Materials
    const materials = {
      belt: new THREE.MeshStandardMaterial({ color: 0x181818, roughness: 0.6, metalness: 0.3 }),
      rail: new THREE.MeshStandardMaterial({ color: 0xfafafa, roughness: 0.3, metalness: 0.1 }),
      leg: new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.8 }),
      box: new THREE.MeshStandardMaterial({ color: 0xdca87c, roughness: 0.9 }),
      seam: new THREE.MeshBasicMaterial({ color: 0xba8c5f }),
    };

    const decalTexture = createDecalCanvas();
    const groupNodes = new THREE.Group();
    scene.add(groupNodes);

    // 6. Build three sections: left arm, right arm, single merged track
    const leftArm = makeLeftArm();
    const rightArm = makeRightArm();
    const mergedTrack = makeMergedTrack();

    // Left arm with 3 packages
    buildConveyorSection(leftArm, materials, decalTexture, groupNodes, [0.08, 0.28, 0.50]);

    // Right arm with 3 packages
    buildConveyorSection(rightArm, materials, decalTexture, groupNodes, [0.08, 0.28, 0.50]);

    // Single merged bottom track (no packages on this short segment)
    buildConveyorSection(mergedTrack, materials, decalTexture, groupNodes, []);

    // Render loop
    let frameId;
    const renderLoop = () => {
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(renderLoop);
    };
    renderLoop();

    // Resize
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: w, height: h } = entry.contentRect;
        if (w === 0 || h === 0) continue;
        const aspect = w / h;
        camera.left = -frustum * aspect / 2;
        camera.right = frustum * aspect / 2;
        camera.top = frustum / 2;
        camera.bottom = -frustum / 2;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(mount);

    return () => {
      resizeObserver.disconnect();
      cancelAnimationFrame(frameId);
      renderer.dispose();
      Object.values(materials).forEach(m => m.dispose());
      decalTexture.dispose();
      try { mount.removeChild(renderer.domElement); } catch (e) { }
    };
  }, []);

  return (
    <div className="relative w-full h-full bg-white flex items-center justify-center">
      <div ref={mountRef} className="h-full w-full" aria-hidden="true" />
    </div>
  );
}
