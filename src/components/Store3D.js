"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Store3D() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1. Scene & Camera setup
    const scene = new THREE.Scene();
    
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 500;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    // Isometric camera position
    camera.position.set(18, 14, 22);
    camera.lookAt(0, 1.5, 0);

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    container.appendChild(renderer.domElement);

    // 2. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 1.8);
    mainLight.position.set(15, 25, 15);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.width = 2048;
    mainLight.shadow.mapSize.height = 2048;
    mainLight.shadow.bias = -0.0001;
    scene.add(mainLight);

    // Accent Rim Light (Sage Green Glow)
    const rimLight = new THREE.PointLight(0x84a98c, 3, 30);
    rimLight.position.set(-10, 8, -10);
    scene.add(rimLight);

    // Interior Store Glow
    const interiorLight = new THREE.PointLight(0x52796f, 4, 15);
    interiorLight.position.set(0, 3, 0);
    scene.add(interiorLight);

    // 3. Store Group Container
    const storeGroup = new THREE.Group();
    scene.add(storeGroup);

    // Base Podium / Floor
    const floorGeo = new THREE.BoxGeometry(16, 0.6, 14);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x2f3e46,
      roughness: 0.3,
      metalness: 0.2,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.position.y = -0.3;
    floor.receiveShadow = true;
    storeGroup.add(floor);

    // Floor Grid Ring Accent
    const gridGeo = new THREE.RingGeometry(8.5, 8.6, 64);
    const gridMat = new THREE.MeshBasicMaterial({ color: 0x84a98c, side: THREE.DoubleSide });
    const gridRing = new THREE.Mesh(gridGeo, gridMat);
    gridRing.rotation.x = Math.PI / 2;
    gridRing.position.y = 0.02;
    storeGroup.add(gridRing);

    // Store Main Building Walls (Glass & Matte Panels)
    const buildingGeo = new THREE.BoxGeometry(10, 6, 8);
    const buildingMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.35,
      roughness: 0.1,
      transmission: 0.6,
      thickness: 1.2,
      ior: 1.5,
    });
    const building = new THREE.Mesh(buildingGeo, buildingMat);
    building.position.set(0, 3, 0);
    storeGroup.add(building);

    // Solid Roof Structural Frame
    const roofGeo = new THREE.BoxGeometry(11, 0.4, 9);
    const roofMat = new THREE.MeshStandardMaterial({
      color: 0x354f52,
      roughness: 0.4,
    });
    const roof = new THREE.Mesh(roofGeo, roofMat);
    roof.position.set(0, 6.2, 0);
    roof.castShadow = true;
    roof.receiveShadow = true;
    storeGroup.add(roof);

    // Roof Neon Brand Strip
    const stripGeo = new THREE.BoxGeometry(11.2, 0.15, 9.2);
    const stripMat = new THREE.MeshBasicMaterial({ color: 0x84a98c });
    const strip = new THREE.Mesh(stripGeo, stripMat);
    strip.position.set(0, 6.4, 0);
    storeGroup.add(strip);

    // Front Store Entrance Pillar Frames
    const pillarGeo = new THREE.BoxGeometry(0.5, 6, 0.5);
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x2f3e46, roughness: 0.2 });
    
    const p1 = new THREE.Mesh(pillarGeo, pillarMat);
    p1.position.set(-4.8, 3, 3.8);
    storeGroup.add(p1);

    const p2 = new THREE.Mesh(pillarGeo, pillarMat);
    p2.position.set(4.8, 3, 3.8);
    storeGroup.add(p2);

    // Interior Retail Display Shelves
    const shelfGeo = new THREE.BoxGeometry(7, 0.15, 1.5);
    const shelfMat = new THREE.MeshStandardMaterial({ color: 0xcad2c5, roughness: 0.5 });

    const s1 = new THREE.Mesh(shelfGeo, shelfMat);
    s1.position.set(0, 1.5, -2.2);
    storeGroup.add(s1);

    const s2 = new THREE.Mesh(shelfGeo, shelfMat);
    s2.position.set(0, 3.2, -2.2);
    storeGroup.add(s2);

    // Packages on Shelves with QR Tag details
    const boxGeo = new THREE.BoxGeometry(1.2, 0.9, 1);
    const boxMat = new THREE.MeshStandardMaterial({ color: 0xe0a96d, roughness: 0.8 });

    const qrTagGeo = new THREE.PlaneGeometry(0.4, 0.4);
    const qrTagMat = new THREE.MeshBasicMaterial({ color: 0x2f3e46 });

    for (let i = 0; i < 4; i++) {
      const box = new THREE.Mesh(boxGeo, boxMat);
      box.position.set(-2.5 + i * 1.7, 2.0, -2.2);
      box.castShadow = true;
      storeGroup.add(box);

      // Micro QR tag sticker on front of box
      const tag = new THREE.Mesh(qrTagGeo, qrTagMat);
      tag.position.set(0, 0, 0.51);
      box.add(tag);
    }

    for (let i = 0; i < 3; i++) {
      const box = new THREE.Mesh(boxGeo, boxMat);
      box.position.set(-1.7 + i * 1.7, 3.7, -2.2);
      box.castShadow = true;
      storeGroup.add(box);

      const tag = new THREE.Mesh(qrTagGeo, qrTagMat);
      tag.position.set(0, 0, 0.51);
      box.add(tag);
    }

    // Checkout / Scanning Kiosk Pedestal
    const kioskGeo = new THREE.CylinderGeometry(0.8, 1, 1.8, 32);
    const kioskMat = new THREE.MeshStandardMaterial({ color: 0x354f52, roughness: 0.3 });
    const kiosk = new THREE.Mesh(kioskGeo, kioskMat);
    kiosk.position.set(2, 0.9, 1.5);
    kiosk.castShadow = true;
    storeGroup.add(kiosk);

    // Glowing Laser Scanner on Kiosk
    const laserGeo = new THREE.CylinderGeometry(0.05, 0.05, 1.2, 16);
    const laserMat = new THREE.MeshBasicMaterial({ color: 0x84a98c, transparent: true, opacity: 0.8 });
    const laser = new THREE.Mesh(laserGeo, laserMat);
    laser.rotation.z = Math.PI / 3;
    laser.position.set(2, 2.0, 1.5);
    storeGroup.add(laser);

    // Floating Animated Hero Package (Dispatched from Store)
    const heroBoxGeo = new THREE.BoxGeometry(1.6, 1.2, 1.4);
    const heroBoxMat = new THREE.MeshStandardMaterial({
      color: 0x84a98c,
      roughness: 0.3,
      metalness: 0.1,
    });
    const heroParcel = new THREE.Mesh(heroBoxGeo, heroBoxMat);
    heroParcel.position.set(-2, 4.5, 2.5);
    heroParcel.rotation.y = Math.PI / 6;
    heroParcel.castShadow = true;
    storeGroup.add(heroParcel);

    // Large Scannable QR Tag on Hero Parcel
    const heroTagGeo = new THREE.PlaneGeometry(0.8, 0.8);
    const heroTagMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const heroTag = new THREE.Mesh(heroTagGeo, heroTagMat);
    heroTag.position.set(0, 0, 0.71);
    heroParcel.add(heroTag);

    // Floating Delivery Drone Ring above Store
    const droneGeo = new THREE.TorusGeometry(1.8, 0.1, 16, 32);
    const droneMat = new THREE.MeshStandardMaterial({ color: 0x52796f, metalness: 0.8, roughness: 0.2 });
    const drone = new THREE.Mesh(droneGeo, droneMat);
    drone.rotation.x = Math.PI / 2;
    drone.position.set(0, 8.5, 0);
    storeGroup.add(drone);

    // 4. Mouse Interactivity Variables
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;

    const handleMouseMove = (event) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      mouseX = (x / rect.width - 0.5) * 2;
      mouseY = (y / rect.height - 0.5) * 2;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // 5. Animation Loop
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Continuous gentle store rotation
      storeGroup.rotation.y += 0.003;

      // Mouse tilt interaction
      targetRotationY = mouseX * 0.25;
      targetRotationX = mouseY * 0.15;
      storeGroup.rotation.y += (targetRotationY - storeGroup.rotation.y) * 0.05;
      storeGroup.rotation.x += (targetRotationX - storeGroup.rotation.x) * 0.05;

      // Floating parcel bobbing and subtle rotation
      heroParcel.position.y = 4.5 + Math.sin(elapsedTime * 2.5) * 0.25;
      heroParcel.rotation.y += 0.01;

      // Hovering Drone rotation
      drone.position.y = 8.5 + Math.cos(elapsedTime * 2) * 0.2;
      drone.rotation.z += 0.02;

      // Pulsing Laser beam
      laserMat.opacity = 0.5 + Math.sin(elapsedTime * 8) * 0.4;

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-full min-h-[480px] flex items-center justify-center">
      {/* Three.js Canvas Container */}
      <div ref={containerRef} className="w-full h-full min-h-[480px] cursor-grab active:cursor-grabbing" />

      {/* Floating HUD Badges & Labels Overlay */}
      <div className="absolute top-6 left-6 pointer-events-none flex flex-col space-y-1">
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#84a98c] font-display bg-[#2f3e46]/90 backdrop-blur-md px-3 py-1 rounded-md border border-[#84a98c]/30 shadow-sm inline-block">
          Autonomous Store Hub 3D
        </span>
        <span className="text-[9px] font-mono text-[#2f3e46]/70 uppercase tracking-wider pl-1">
          Scan-to-Dispatch Live Canvas
        </span>
      </div>

      <div className="absolute bottom-6 right-6 pointer-events-none hidden sm:flex items-center space-x-3">
        <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-md border border-[#2f3e46]/10 px-3.5 py-1.5 rounded-full shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#84a98c] animate-ping" />
          <span className="text-xs font-semibold text-[#2f3e46] font-display">Interactive 3D Canvas</span>
        </div>
      </div>
    </div>
  );
}
