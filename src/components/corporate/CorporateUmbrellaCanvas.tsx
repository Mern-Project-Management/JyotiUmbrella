"use client";

import { useEffect, useRef, useCallback } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

export interface ProjectedCoordinates {
  tip: { x: number; y: number; visible: boolean };
  canopyEdge: { x: number; y: number; visible: boolean };
  shaftMid: { x: number; y: number; visible: boolean };
  handle: { x: number; y: number; visible: boolean };
}

interface CorporateUmbrellaCanvasProps {
  activeSection: "hero" | "customization" | "segments" | "production" | "cta";
  customizationStage: number; // 0 to 4
  selectedColorHex: string;
  selectedFabricId: string;
  selectedBrandingId: string;
  selectedComponentId: string;
  selectedPackagingId: string;
  activeSegmentIndex: number; // 0 to 5
  activeProductionStep: number; // 0 to 4
  ctaFormActive: boolean;
  onUpdateCoordinates?: (coords: ProjectedCoordinates) => void;
  className?: string;
}

export default function CorporateUmbrellaCanvas({
  activeSection,
  customizationStage,
  selectedColorHex,
  selectedFabricId,
  selectedBrandingId,
  selectedComponentId,
  selectedPackagingId,
  activeSegmentIndex,
  activeProductionStep,
  ctaFormActive,
  onUpdateCoordinates,
  className = "",
}: CorporateUmbrellaCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  // References for Three.js instances
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const umbrellaGroupRef = useRef<THREE.Group | null>(null);
  const mixerRef = useRef<THREE.AnimationMixer | null>(null);
  const openActionRef = useRef<THREE.AnimationAction | null>(null);
  const openClipDurationRef = useRef<number>(1.0);

  // Material collections for live updates
  const canopyMatsRef = useRef<THREE.MeshPhysicalMaterial[]>([]);
  const alternateMatsRef = useRef<THREE.MeshPhysicalMaterial[]>([]);
  const edgeMatsRef = useRef<(THREE.MeshPhysicalMaterial | THREE.LineBasicMaterial)[]>([]);
  const metalMatsRef = useRef<THREE.MeshPhysicalMaterial[]>([]);
  const gripMatsRef = useRef<THREE.MeshPhysicalMaterial[]>([]);

  // Lighting references for dark vs light transitions
  const keyLightRef = useRef<THREE.DirectionalLight | null>(null);
  const fillLightRef = useRef<THREE.DirectionalLight | null>(null);
  const rimLightRef = useRef<THREE.DirectionalLight | null>(null);
  const ambientLightRef = useRef<THREE.AmbientLight | null>(null);

  // Dynamic branding canvas texture cache
  const brandTextureRef = useRef<THREE.CanvasTexture | null>(null);

  // Target values for smooth lerp
  const targetsRef = useRef({
    posX: 0,
    posY: 0,
    posZ: 0,
    rotX: 0.28,
    rotY: 0,
    rotZ: 0.05,
    scale: 0.88,
    camX: 0,
    camY: 0,
    camZ: 2.7,
    openRatio: 1.0,
    color: new THREE.Color("#121214"),
    roughness: 0.35,
    metalness: 0.15,
    clearcoat: 0.1,
    lightIntensity: 1.8,
  });

  // Current values for lerp
  const currentRef = useRef({
    posX: 0,
    posY: 0,
    posZ: 0,
    rotX: 0.28,
    rotY: 0,
    rotZ: 0.05,
    scale: 0.88,
    camX: 0,
    camY: 0,
    camZ: 2.7,
    openRatio: 1.0,
    color: new THREE.Color("#121214"),
    roughness: 0.35,
    metalness: 0.15,
    clearcoat: 0.1,
  });

  // Mouse parallax
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  // Generate dynamic crisp brand logo canvas texture
  const generateBrandTexture = useCallback(
    (baseHex: string, mode: string = "dual-2") => {
      if (typeof window === "undefined") return null;

      const size = 1024;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (!ctx) return null;

      // Solid background
      ctx.fillStyle = baseHex;
      ctx.fillRect(0, 0, size, size);

      // Gold/White corporate crest badge
      const drawBadge = (cx: number, cy: number, scale: number = 1.0) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(scale, scale);

        // Gold subtle accent circle
        ctx.strokeStyle = "#e2b868";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, 85, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = "rgba(226, 184, 104, 0.4)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(0, 0, 94, 0, Math.PI * 2);
        ctx.stroke();

        // Umbrella Crest Icon
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(0, -10, 48, Math.PI, Math.PI * 2, false);
        ctx.lineTo(0, -10);
        ctx.fill();

        // Tip & Handle
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(0, -58);
        ctx.lineTo(0, -66);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, -10);
        ctx.lineTo(0, 36);
        ctx.arc(-8, 36, 8, 0, Math.PI);
        ctx.stroke();

        // Typography
        ctx.font = "bold 20px 'Geist', 'Segoe UI', sans-serif";
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.letterSpacing = "4px";
        ctx.fillText("JYOTI", 0, 60);

        ctx.font = "600 10px 'Geist', 'Segoe UI', monospace";
        ctx.fillStyle = "#e2b868";
        ctx.fillText("CORPORATE • 1968", 0, 78);

        ctx.restore();
      };

      if (mode === "minimal-1") {
        drawBadge(size * 0.5, size * 0.35, 1.1);
      } else if (mode === "allover") {
        for (let x = 120; x < size; x += 220) {
          for (let y = 120; y < size; y += 220) {
            drawBadge(x, y, 0.45);
          }
        }
      } else {
        // Dual opposite / standard
        drawBadge(size * 0.5, size * 0.35, 1.0);
        drawBadge(size * 0.5, size * 0.78, 1.0);
      }

      const texture = new THREE.CanvasTexture(canvas);
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.RepeatWrapping;
      texture.needsUpdate = true;
      return texture;
    },
    []
  );

  // Initialize Three.js scene
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth || window.innerWidth;
    const height = mount.clientHeight || window.innerHeight;

    // 1. Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.05, 50);
    camera.position.set(0, 0, 2.7);
    cameraRef.current = camera;

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    mount.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 4. Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);
    ambientLightRef.current = ambientLight;

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x18181b, 1.2);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffaf0, 2.8);
    keyLight.position.set(4, 5, 5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 15;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);
    keyLightRef.current = keyLight;

    const fillLight = new THREE.DirectionalLight(0x94a3b8, 1.6);
    fillLight.position.set(-4, 2, 3);
    scene.add(fillLight);
    fillLightRef.current = fillLight;

    const rimLight = new THREE.DirectionalLight(0xffffff, 2.2);
    rimLight.position.set(0, -3, -4);
    scene.add(rimLight);
    rimLightRef.current = rimLight;

    // Soft ground contact shadow plane
    const shadowGeo = new THREE.PlaneGeometry(8, 8);
    const shadowMat = new THREE.ShadowMaterial({ opacity: 0.22 });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.1;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    // 5. Root Umbrella Group
    const umbrellaGroup = new THREE.Group();
    scene.add(umbrellaGroup);
    umbrellaGroupRef.current = umbrellaGroup;

    // Helper: Build procedural backup umbrella while GLB loads
    const fallbackGroup = new THREE.Group();
    fallbackGroup.name = "fallbackGroup";

    // Canopy dome
    const canopyGeo = new THREE.ConeGeometry(1.2, 0.5, 16, 1, true);
    canopyGeo.rotateX(Math.PI);
    const canopyMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#121214"),
      roughness: 0.35,
      metalness: 0.15,
      clearcoat: 0.1,
      side: THREE.DoubleSide,
    });
    const canopyMesh = new THREE.Mesh(canopyGeo, canopyMat);
    canopyMesh.position.y = 0.25;
    canopyMesh.castShadow = true;
    fallbackGroup.add(canopyMesh);

    // Shaft
    const shaftGeo = new THREE.CylinderGeometry(0.015, 0.015, 1.4, 16);
    const shaftMat = new THREE.MeshPhysicalMaterial({
      color: 0x1f242d,
      metalness: 0.9,
      roughness: 0.2,
    });
    const shaftMesh = new THREE.Mesh(shaftGeo, shaftMat);
    shaftMesh.position.y = -0.4;
    fallbackGroup.add(shaftMesh);

    // Handle
    const handleGeo = new THREE.CylinderGeometry(0.024, 0.022, 0.25, 16);
    const handleMat = new THREE.MeshPhysicalMaterial({
      color: 0x09090b,
      roughness: 0.5,
      metalness: 0.1,
    });
    const handleMesh = new THREE.Mesh(handleGeo, handleMat);
    handleMesh.position.y = -1.1;
    fallbackGroup.add(handleMesh);

    umbrellaGroup.add(fallbackGroup);
    canopyMatsRef.current.push(canopyMat);
    metalMatsRef.current.push(shaftMat);
    gripMatsRef.current.push(handleMat);

    // 6. Load high-fidelity GLTF Model
    let isDisposed = false;
    const loader = new GLTFLoader();

    loader.load(
      "/models/aether-umbrella.glb",
      (gltf) => {
        if (isDisposed) return;

        // Remove fallback model
        umbrellaGroup.remove(fallbackGroup);
        canopyMatsRef.current = [];
        alternateMatsRef.current = [];
        edgeMatsRef.current = [];
        metalMatsRef.current = [];
        gripMatsRef.current = [];

        const model = gltf.scene;
        model.position.set(0, -0.54, 0);

        // Process materials
        model.traverse((child) => {
          const anyChild = child as any;
          if (anyChild.isMesh || anyChild.isLineSegments || anyChild.isLine) {
            anyChild.castShadow = true;
            anyChild.receiveShadow = true;
            anyChild.frustumCulled = false;

            if (anyChild.material) {
              const origMats = Array.isArray(anyChild.material)
                ? anyChild.material
                : [anyChild.material];

              const newMats = origMats.map((m: THREE.Material) => {
                const name = (m.name || "").toLowerCase();

                if (anyChild.isLineSegments || anyChild.isLine) {
                  const lineMat = new THREE.LineBasicMaterial({
                    name: m.name,
                    color: (m as any).color ? (m as any).color.clone() : new THREE.Color(0xffffff),
                    transparent: (m as any).transparent ?? false,
                    opacity: (m as any).opacity ?? 1.0,
                  });
                  if (name === "edge") edgeMatsRef.current.push(lineMat);
                  return lineMat;
                }

                const physMat = new THREE.MeshPhysicalMaterial({
                  name: m.name,
                  color: (m as any).color ? (m as any).color.clone() : new THREE.Color(0x121214),
                  roughness: (m as any).roughness ?? 0.35,
                  metalness: (m as any).metalness ?? 0.15,
                  clearcoat: 0.1,
                  side: THREE.DoubleSide,
                });

                if (name === "canopy" || name.includes("canopypanel")) {
                  canopyMatsRef.current.push(physMat);
                } else if (name === "alternate") {
                  alternateMatsRef.current.push(physMat);
                } else if (name === "edge") {
                  edgeMatsRef.current.push(physMat);
                } else if (name === "metal" || name === "runner" || name === "ferrule") {
                  metalMatsRef.current.push(physMat);
                } else if (name === "grip" || name === "softtouchgrip") {
                  gripMatsRef.current.push(physMat);
                }
                return physMat;
              });

              anyChild.material = Array.isArray(anyChild.material) ? newMats : newMats[0];
            }
          }
        });

        umbrellaGroup.add(model);

        // Setup AnimationMixer for open/close poses
        if (gltf.animations && gltf.animations.length > 0) {
          const mixer = new THREE.AnimationMixer(model);
          mixerRef.current = mixer;

          const openClip =
            gltf.animations.find((a) => a.name === "Open") || gltf.animations[0];
          openClipDurationRef.current = openClip.duration || 1.0;

          const action = mixer.clipAction(openClip);
          action.setLoop(THREE.LoopOnce, 1);
          action.clampWhenFinished = true;
          action.play();
          action.paused = true;
          action.time = openClip.duration * targetsRef.current.openRatio;
          mixer.update(0);
          openActionRef.current = action;
        }

        // Apply initial color & finish
        canopyMatsRef.current.forEach((m) => {
          m.color.copy(targetsRef.current.color);
        });
      },
      undefined,
      (err) => {
        console.warn("Could not load aether-umbrella.glb, using procedural model", err);
      }
    );

    // Mouse movement listener for subtle parallax
    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      mouseRef.current.targetX = nx * 0.12;
      mouseRef.current.targetY = ny * 0.08;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Window resize handler
    const handleResize = () => {
      if (!mount || !renderer || !camera) return;
      const w = mount.clientWidth || window.innerWidth;
      const h = mount.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // 7. Render Loop
    let animFrameId: number;
    let clock = new THREE.Clock();

    const tipVec = new THREE.Vector3(0, 0.42, 0);
    const edgeVec = new THREE.Vector3(0.72, 0.15, 0.2);
    const shaftVec = new THREE.Vector3(0, -0.3, 0);
    const handleVec = new THREE.Vector3(0, -0.85, 0);
    const tempProj = new THREE.Vector3();

    const render = () => {
      animFrameId = requestAnimationFrame(render);
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Mouse parallax smooth lerp
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      const t = targetsRef.current;
      const c = currentRef.current;
      const lerpFactor = Math.min(1, delta * 3.5);

      // Lerp Transforms
      c.posX += (t.posX - c.posX) * lerpFactor;
      c.posY += (t.posY - c.posY) * lerpFactor;
      c.posZ += (t.posZ - c.posZ) * lerpFactor;
      c.rotX += (t.rotX - c.rotX) * lerpFactor;
      c.rotY += (t.rotY - c.rotY) * lerpFactor;
      c.rotZ += (t.rotZ - c.rotZ) * lerpFactor;
      c.scale += (t.scale - c.scale) * lerpFactor;
      c.camX += (t.camX - c.camX) * lerpFactor;
      c.camY += (t.camY - c.camY) * lerpFactor;
      c.camZ += (t.camZ - c.camZ) * lerpFactor;
      c.openRatio += (t.openRatio - c.openRatio) * lerpFactor;

      c.roughness += (t.roughness - c.roughness) * lerpFactor;
      c.metalness += (t.metalness - c.metalness) * lerpFactor;
      c.clearcoat += (t.clearcoat - c.clearcoat) * lerpFactor;
      c.color.lerp(t.color, lerpFactor);

      // Idle float & subtle continuous rotation
      const idleFloat = Math.sin(elapsed * 1.5) * 0.025;
      const idleRot = Math.cos(elapsed * 0.8) * 0.02;

      if (umbrellaGroupRef.current) {
        umbrellaGroupRef.current.position.set(
          c.posX + mouseRef.current.x * 0.4,
          c.posY + idleFloat + mouseRef.current.y * 0.3,
          c.posZ
        );
        umbrellaGroupRef.current.rotation.set(
          c.rotX + mouseRef.current.y * 0.25,
          c.rotY + idleRot + mouseRef.current.x * 0.3,
          c.rotZ
        );
        umbrellaGroupRef.current.scale.setScalar(c.scale);
      }

      if (cameraRef.current) {
        cameraRef.current.position.set(c.camX, c.camY, c.camZ);
        cameraRef.current.lookAt(c.posX * 0.3, c.posY * 0.3, 0);
      }

      // Update Open/Close Animation Pose
      if (openActionRef.current && mixerRef.current) {
        openActionRef.current.time = openClipDurationRef.current * Math.max(0, Math.min(1, c.openRatio));
        mixerRef.current.update(0);
      }

      // Update Canopy Material dynamically
      canopyMatsRef.current.forEach((m) => {
        m.color.copy(c.color);
        m.roughness = c.roughness;
        m.metalness = c.metalness;
        m.clearcoat = c.clearcoat;
      });
      alternateMatsRef.current.forEach((m) => {
        m.color.copy(c.color);
        m.roughness = c.roughness;
        m.metalness = c.metalness;
      });

      // Project 3D points for technical SVG leader lines
      if (onUpdateCoordinates && cameraRef.current && umbrellaGroupRef.current) {
        const toScreen = (v: THREE.Vector3) => {
          tempProj.copy(v);
          umbrellaGroupRef.current?.localToWorld(tempProj);
          tempProj.project(cameraRef.current!);
          return {
            x: ((tempProj.x + 1) / 2) * window.innerWidth,
            y: ((-tempProj.y + 1) / 2) * window.innerHeight,
            visible: tempProj.z < 1,
          };
        };

        onUpdateCoordinates({
          tip: toScreen(tipVec),
          canopyEdge: toScreen(edgeVec),
          shaftMid: toScreen(shaftVec),
          handle: toScreen(handleVec),
        });
      }

      renderer.render(scene, camera);
    };

    animFrameId = requestAnimationFrame(render);

    return () => {
      isDisposed = true;
      cancelAnimationFrame(animFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);

      if (mount && renderer.domElement) {
        mount.removeChild(renderer.domElement);
      }
      renderer.dispose();
      scene.clear();
    };
  }, [onUpdateCoordinates]);

  // Handle stage and section-driven transform updates
  useEffect(() => {
    const t = targetsRef.current;
    const isMobile = typeof window !== "undefined" && window.innerWidth < 1024;
    const mobileScaleFactor = isMobile ? 0.72 : 1.0;

    // Apply color target
    t.color.set(selectedColorHex);

    // Section 1: Hero
    if (activeSection === "hero") {
      t.posX = 0;
      t.posY = isMobile ? 0.08 : 0.02;
      t.posZ = 0;
      t.rotX = 0.28;
      t.rotY = -0.22;
      t.rotZ = 0.04;
      t.scale = 0.86 * mobileScaleFactor;
      t.camX = 0;
      t.camY = 0;
      t.camZ = isMobile ? 3.0 : 2.65;
      t.openRatio = 1.0;
      t.roughness = 0.35;
      t.metalness = 0.15;
      t.clearcoat = 0.1;

      // Reset brand texture in hero
      canopyMatsRef.current.forEach((m) => {
        m.map = null;
        m.needsUpdate = true;
      });
    }

    // Section 2: Customization (Stages 0 to 4)
    else if (activeSection === "customization") {
      t.openRatio = 1.0;

      if (customizationStage === 0) {
        // STAGE 01: FABRIC - close zoom to canopy
        t.posX = isMobile ? 0 : 0.22;
        t.posY = isMobile ? 0.05 : 0.05;
        t.posZ = 0.25;
        t.rotX = 0.48; // Tilt up to show canopy weave
        t.rotY = -0.4;
        t.rotZ = 0.08;
        t.scale = 0.95 * mobileScaleFactor;
        t.camX = 0;
        t.camY = 0.1;
        t.camZ = isMobile ? 2.4 : 2.05;
        t.roughness = selectedFabricId === "teflon" ? 0.18 : 0.42;
        t.clearcoat = selectedFabricId === "silver" ? 0.85 : 0.25;

        canopyMatsRef.current.forEach((m) => {
          m.map = null;
          m.needsUpdate = true;
        });
      } else if (customizationStage === 1) {
        // STAGE 02: COLOR - show full umbrella with rich color
        t.posX = isMobile ? 0 : 0.25;
        t.posY = 0;
        t.posZ = 0;
        t.rotX = 0.32;
        t.rotY = -0.7;
        t.rotZ = 0.04;
        t.scale = 0.88 * mobileScaleFactor;
        t.camX = 0;
        t.camY = 0;
        t.camZ = isMobile ? 2.8 : 2.45;
        t.roughness = 0.3;
        t.metalness = 0.15;

        canopyMatsRef.current.forEach((m) => {
          m.map = null;
          m.needsUpdate = true;
        });
      } else if (customizationStage === 2) {
        // STAGE 03: BRANDING - dynamic logo projection on canopy
        t.posX = isMobile ? 0 : 0.22;
        t.posY = 0.04;
        t.posZ = 0.15;
        t.rotX = 0.42;
        t.rotY = -0.15;
        t.rotZ = 0.02;
        t.scale = 0.92 * mobileScaleFactor;
        t.camX = 0;
        t.camY = 0.05;
        t.camZ = isMobile ? 2.6 : 2.15;

        // Apply generated brand texture
        const tex = generateBrandTexture(selectedColorHex, selectedBrandingId);
        brandTextureRef.current = tex;
        canopyMatsRef.current.forEach((m) => {
          m.map = tex;
          m.needsUpdate = true;
        });
      } else if (customizationStage === 3) {
        // STAGE 04: COMPONENTS - camera focuses down to shaft & handle
        t.posX = isMobile ? 0 : 0.22;
        t.posY = 0.38; // Shift up to bring handle into center
        t.posZ = 0.1;
        t.rotX = 0.12;
        t.rotY = -0.3;
        t.rotZ = -0.05;
        t.scale = 0.98 * mobileScaleFactor;
        t.camX = 0;
        t.camY = -0.15;
        t.camZ = isMobile ? 2.5 : 2.0;

        // Update grip material
        gripMatsRef.current.forEach((m) => {
          if (selectedComponentId === "walnut") {
            m.color.set("#5c341b");
            m.roughness = 0.4;
            m.metalness = 0.05;
            m.clearcoat = 0.6;
          } else if (selectedComponentId === "brushed-metal") {
            m.color.set("#94a3b8");
            m.roughness = 0.2;
            m.metalness = 0.9;
          } else {
            m.color.set("#111114");
            m.roughness = 0.65;
            m.metalness = 0.08;
          }
          m.needsUpdate = true;
        });
      } else {
        // STAGE 05: PACKAGING - Presentation pose
        t.posX = isMobile ? 0 : 0.2;
        t.posY = -0.05;
        t.posZ = -0.1;
        t.rotX = 0.15;
        t.rotY = -1.2;
        t.rotZ = -0.12;
        t.scale = 0.82 * mobileScaleFactor;
        t.camX = 0;
        t.camY = 0;
        t.camZ = isMobile ? 2.9 : 2.5;
        t.openRatio = 0.88; // Slightly folded ready for box
      }
    }

    // Section 3: Business Segments Orbit
    else if (activeSection === "segments") {
      t.openRatio = 1.0;
      t.posX = 0;
      t.posY = isMobile ? 0.12 : 0;
      t.posZ = 0;
      t.scale = 0.82 * mobileScaleFactor;
      t.camX = 0;
      t.camY = 0;
      t.camZ = isMobile ? 3.2 : 2.85;

      // Rotate umbrella matching the active segment
      const segmentRotations = [
        { rotX: 0.32, rotY: 0.25, rotZ: 0.05 }, // Hospitality
        { rotX: 0.18, rotY: -0.45, rotZ: -0.04 }, // Corporate
        { rotX: 0.38, rotY: 0.95, rotZ: 0.1 }, // Events
        { rotX: 0.24, rotY: -1.2, rotZ: -0.08 }, // Retail
        { rotX: 0.45, rotY: 1.8, rotZ: 0.15 }, // Outdoor
        { rotX: 0.25, rotY: 0.0, rotZ: 0.0 }, // Promotional
      ];
      const targetRot = segmentRotations[activeSegmentIndex] || segmentRotations[0];
      t.rotX = targetRot.rotX;
      t.rotY = targetRot.rotY;
      t.rotZ = targetRot.rotZ;

      // Keep clean solid color for segment orbit
      canopyMatsRef.current.forEach((m) => {
        m.map = null;
        m.needsUpdate = true;
      });
    }

    // Section 4: Idea to Production
    else if (activeSection === "production") {
      t.posX = isMobile ? 0 : -0.25;
      t.posY = 0;
      t.posZ = 0;
      t.camX = 0;
      t.camY = 0;
      t.camZ = isMobile ? 2.9 : 2.5;
      t.scale = 0.84 * mobileScaleFactor;

      if (activeProductionStep === 0) {
        // Step 01: Discover - Minimalist/Blueprint
        t.openRatio = 0.95;
        t.rotX = 0.25;
        t.rotY = -0.3;
        t.rotZ = 0.05;
        t.roughness = 0.7;
        t.metalness = 0.05;
        t.color.set("#64748b");
      } else if (activeProductionStep === 1) {
        // Step 02: Customize - Colors saturate & logo applies
        t.openRatio = 1.0;
        t.rotX = 0.35;
        t.rotY = -0.65;
        t.rotZ = 0.08;
        t.roughness = 0.3;
        t.color.set(selectedColorHex);
      } else if (activeProductionStep === 2) {
        // Step 03: Prototype - Dynamic open/close mechanism
        t.openRatio = 0.45; // Partial deployment
        t.rotX = 0.4;
        t.rotY = -1.1;
        t.rotZ = 0.12;
      } else if (activeProductionStep === 3) {
        // Step 04: Manufacture - Fully locked and taut
        t.openRatio = 1.0;
        t.rotX = 0.28;
        t.rotY = -1.75;
        t.rotZ = 0.05;
        t.roughness = 0.25;
        t.clearcoat = 0.4;
      } else {
        // Step 05: Deliver - Packaged & certified
        t.openRatio = 0.9;
        t.rotX = 0.2;
        t.rotY = -2.4;
        t.rotZ = -0.06;
      }
    }

    // Section 5: CTA Section
    else if (activeSection === "cta") {
      t.openRatio = 1.0;
      t.color.set(selectedColorHex);

      if (ctaFormActive || !isMobile) {
        // Glides gracefully to the left side
        t.posX = isMobile ? 0 : -0.72;
        t.posY = isMobile ? 0.3 : 0.02;
        t.posZ = 0;
        t.rotX = 0.25;
        t.rotY = -0.45;
        t.rotZ = 0.06;
        t.scale = 0.8 * mobileScaleFactor;
        t.camX = isMobile ? 0 : -0.25;
        t.camY = 0;
        t.camZ = isMobile ? 3.0 : 2.55;
      } else {
        // Centered
        t.posX = 0;
        t.posY = 0;
        t.posZ = 0;
        t.rotX = 0.28;
        t.rotY = -0.2;
        t.rotZ = 0.04;
        t.scale = 0.86 * mobileScaleFactor;
        t.camX = 0;
        t.camY = 0;
        t.camZ = 2.65;
      }
    }
  }, [
    activeSection,
    customizationStage,
    selectedColorHex,
    selectedFabricId,
    selectedBrandingId,
    selectedComponentId,
    selectedPackagingId,
    activeSegmentIndex,
    activeProductionStep,
    ctaFormActive,
    generateBrandTexture,
  ]);

  return (
    <div
      ref={mountRef}
      className={`fixed inset-0 pointer-events-none z-20 overflow-hidden ${className}`}
      aria-hidden="true"
    />
  );
}
