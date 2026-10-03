"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { clone as cloneModel } from "three/examples/jsm/utils/SkeletonUtils.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Sparkles, X, Shield, Wind, Droplets, Layers } from "lucide-react";
import InquireButton from "@/components/ui/InquireButton";

gsap.registerPlugin(ScrollTrigger);

// ── Featured Products Data (Delassus Style) ──────────────────────────────────
export interface FeaturedProduct {
  id: string;
  indexStr: string;
  name: string;
  slug: string;
  category: string;
  headline: string;
  description: string;
  badge: string;
  bgColor: string; // Signature Delassus background hue
  pillColor: string; // "Discover" button background
  pillTextColor: string;
  theme: {
    canopyColor: string;
    metalColor: string;
    gripColor: string;
    roughness: number;
    metalness: number;
    openScale: number;
    closedScale: number;
  };
  specs: string[];
  link: string;
}

const FEATURED_PRODUCTS: FeaturedProduct[] = [
  {
    id: "UMB-001",
    indexStr: "01",
    name: "Aether Black",
    slug: "aether-black",
    category: "Luxury Umbrellas",
    headline: "Signature Aerodynamic Luxury",
    description: "Crafted with 210T obsidian hydrophobic pongee and aerospace titanium alloy ribs. Tested to withstand 120 km/h squalls with effortless poise.",
    badge: "120 KM/H TESTED",
    bgColor: "#ea580c", // Delassus Citrus Orange
    pillColor: "#facc15", // Sun Gold Pill
    pillTextColor: "#000000",
    theme: {
      canopyColor: "#111215",
      metalColor: "#18181b",
      gripColor: "#09090b",
      roughness: 0.35,
      metalness: 0.45,
      openScale: 1.05,
      closedScale: 0.95,
    },
    specs: ["Wind-Resistant Titanium", "210T Nano-Barrier", "Ergonomic Matte Grip", "Kinetic 0.3s Open"],
    link: "/products/aether-black",
  },
  {
    id: "UMB-002",
    indexStr: "02",
    name: "Monsoon Pro",
    slug: "monsoon-pro",
    category: "Storm Defense",
    headline: "Heavy Monsoon Architecture",
    description: "Built for torrential downpours. Features an extended 125cm dual-vent canopy that deflects gale-force turbulence without canopy inversion.",
    badge: "DOUBLE CANOPY",
    bgColor: "#0284c7", // Monsoon Azure Blue
    pillColor: "#ffffff",
    pillTextColor: "#0369a1",
    theme: {
      canopyColor: "#0284c7",
      metalColor: "#27272a",
      gripColor: "#18181b",
      roughness: 0.4,
      metalness: 0.25,
      openScale: 1.1,
      closedScale: 1.0,
    },
    specs: ["125cm Storm Radius", "Dual-Vent Anti-Inversion", "Reinforced Shaft", "Hydrophobic Coating"],
    link: "/products/monsoon-pro",
  },
  {
    id: "UMB-003",
    indexStr: "03",
    name: "Urban Fold",
    slug: "urban-fold",
    category: "Travel Essentials",
    headline: "Ultra-Lightweight Daily Mobility",
    description: "Designed for the fast-paced commuter. Folds down to a slender 24cm profile and weighs only 210g, slipping seamlessly into tailored bags.",
    badge: "FEATHERWEIGHT 210G",
    bgColor: "#d97706", // Warm Saffron Gold
    pillColor: "#fef08a",
    pillTextColor: "#78350f",
    theme: {
      canopyColor: "#f59e0b",
      metalColor: "#52525b",
      gripColor: "#27272a",
      roughness: 0.38,
      metalness: 0.3,
      openScale: 0.98,
      closedScale: 0.88,
    },
    specs: ["24cm Pocket Profile", "Aircraft Aluminum Core", "Rapid Automatic Fold", "Quick-Dry Sheath"],
    link: "/products/urban-fold",
  },

  {
    id: "UMB-005",
    indexStr: "05",
    name: "Nimbus Eco",
    slug: "nimbus-eco",
    category: "Sustainable Prestige",
    headline: "Woven From Ocean Plastics",
    description: "A statement in sustainability. The canopy is spun from 100% upcycled marine plastics, paired with a natural bamboo shaft for an ultra-low carbon footprint.",
    badge: "100% UPCYCLED",
    bgColor: "#14532d", // Deep Emerald Green
    pillColor: "#d9f99d",
    pillTextColor: "#14532d",
    theme: {
      canopyColor: "#059669",
      metalColor: "#a3e635",
      gripColor: "#78350f",
      roughness: 0.6,
      metalness: 0.15,
      openScale: 1.05,
      closedScale: 0.95,
    },
    specs: ["Bamboo Core Shaft", "Ocean-Bound Plastics", "Wind-Vented Design", "Carbon Neutral"],
    link: "/products/nimbus-eco",
  },
];

export default function FeatureProductsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinViewportRef = useRef<HTMLDivElement>(null);
  const backMountRef = useRef<HTMLDivElement>(null);
  const frontMountRef = useRef<HTMLDivElement>(null);
  const textTrackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const passProgressRef = useRef<number>(0);

  // Active integer product index (0 to 3)
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activeIndexRef = useRef<number>(0);
  activeIndexRef.current = activeIndex;

  // Continuous scrub progress (0.0 to 3.0)
  const virtualPosRef = useRef<number>(0);

  // Specs modal
  const [specsModalOpen, setSpecsModalOpen] = useState<boolean>(false);

  // Mouse parallax state
  const mousePosRef = useRef<{ targetX: number; targetY: number; currentX: number; currentY: number }>({
    targetX: 0,
    targetY: 0,
    currentX: 0,
    currentY: 0,
  });

  // Three.js instances ref with dual slots for continuous right-to-left carousel scrubbing
  const threeRef = useRef<{
    rendererBack?: THREE.WebGLRenderer;
    sceneBack?: THREE.Scene;
    cameraBack?: THREE.PerspectiveCamera;
    closedGroupA?: THREE.Group;
    closedGroupB?: THREE.Group;
    closedMatsA: (THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial)[];
    closedMatsB: (THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial)[];

    rendererFront?: THREE.WebGLRenderer;
    sceneFront?: THREE.Scene;
    cameraFront?: THREE.PerspectiveCamera;
    openGroupA?: THREE.Group;
    openGroupB?: THREE.Group;
    openMatsA: (THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial)[];
    openMatsB: (THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial)[];

    isLoaded: boolean;
    slotAProductIdx: number;
    slotBProductIdx: number;
  }>({
    closedMatsA: [],
    closedMatsB: [],
    openMatsA: [],
    openMatsB: [],
    isLoaded: false,
    slotAProductIdx: -1,
    slotBProductIdx: -1,
  });

  // Helper to apply umbrella theme colors to slot A or slot B
  const applyThemeToSlot = useCallback((slot: "A" | "B", prodIdx: number) => {
    const prod = FEATURED_PRODUCTS[prodIdx];
    if (!prod) return;

    const theme = prod.theme;
    const singleColor = new THREE.Color(theme.canopyColor);

    if (slot === "A") {
      threeRef.current.slotAProductIdx = prodIdx;
      threeRef.current.closedMatsA.forEach((mat) => {
        mat.color.copy(singleColor);
        mat.roughness = theme.roughness;
        mat.metalness = theme.metalness;
        mat.needsUpdate = true;
      });
      threeRef.current.openMatsA.forEach((mat) => {
        mat.color.copy(singleColor);
        mat.roughness = theme.roughness;
        mat.metalness = theme.metalness;
        mat.needsUpdate = true;
      });
    } else {
      threeRef.current.slotBProductIdx = prodIdx;
      threeRef.current.closedMatsB.forEach((mat) => {
        mat.color.copy(singleColor);
        mat.roughness = theme.roughness;
        mat.metalness = theme.metalness;
        mat.needsUpdate = true;
      });
      threeRef.current.openMatsB.forEach((mat) => {
        mat.color.copy(singleColor);
        mat.roughness = theme.roughness;
        mat.metalness = theme.metalness;
        mat.needsUpdate = true;
      });
    }
  }, []);

  // 1. Initialize Three.js Dual WebGL Scenes with Slot A and Slot B
  useEffect(() => {
    const backContainer = backMountRef.current;
    const frontContainer = frontMountRef.current;
    const viewport = pinViewportRef.current;
    if (!backContainer || !frontContainer || !viewport) return;

    let isDisposed = false;
    let animId: number;

    const width = viewport.clientWidth || window.innerWidth;
    const height = viewport.clientHeight || window.innerHeight;

    // ── BACK WEBGL CANVAS (Closed Umbrella Behind Text on Left Side) ──
    let rendererBack: THREE.WebGLRenderer;
    try {
      rendererBack = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "default",
      });
    } catch (e) {
      console.warn("Back WebGL error:", e);
      return;
    }
    rendererBack.setSize(width, height);
    rendererBack.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    rendererBack.outputColorSpace = THREE.SRGBColorSpace;
    rendererBack.toneMapping = THREE.ACESFilmicToneMapping;
    rendererBack.toneMappingExposure = 1.25;
    rendererBack.shadowMap.enabled = true;
    rendererBack.shadowMap.type = THREE.PCFShadowMap;
    backContainer.appendChild(rendererBack.domElement);

    const sceneBack = new THREE.Scene();
    const cameraBack = new THREE.PerspectiveCamera(34, width / height, 0.01, 30);
    cameraBack.position.set(0, 0, 3.2);
    cameraBack.lookAt(0, 0, 0);

    const hemiBack = new THREE.HemisphereLight(0xffffff, 0x444444, 1.3);
    sceneBack.add(hemiBack);

    const keyBack = new THREE.DirectionalLight(0xffffff, 4.0);
    keyBack.position.set(-2, 3.5, 2.5);
    keyBack.castShadow = true;
    keyBack.shadow.mapSize.set(1024, 1024);
    keyBack.shadow.bias = -0.0005;
    sceneBack.add(keyBack);

    const fillBack = new THREE.DirectionalLight(0xffffff, 1.2);
    fillBack.position.set(3, 1, 2);
    sceneBack.add(fillBack);

    const shadowFloorBack = new THREE.Mesh(
      new THREE.PlaneGeometry(10, 10),
      new THREE.ShadowMaterial({ opacity: 0.22 })
    );
    shadowFloorBack.rotation.x = -Math.PI / 2;
    shadowFloorBack.position.y = -0.85;
    shadowFloorBack.receiveShadow = true;
    sceneBack.add(shadowFloorBack);

    const closedGroupA = new THREE.Group();
    const closedGroupB = new THREE.Group();
    sceneBack.add(closedGroupA);
    sceneBack.add(closedGroupB);

    // ── FRONT WEBGL CANVAS (Open Umbrella In Front of Text on Right Side) ──
    let rendererFront: THREE.WebGLRenderer;
    try {
      rendererFront = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "default",
      });
    } catch (e) {
      console.warn("Front WebGL error:", e);
      return;
    }
    rendererFront.setSize(width, height);
    rendererFront.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    rendererFront.outputColorSpace = THREE.SRGBColorSpace;
    rendererFront.toneMapping = THREE.ACESFilmicToneMapping;
    rendererFront.toneMappingExposure = 1.35;
    rendererFront.shadowMap.enabled = true;
    rendererFront.shadowMap.type = THREE.PCFShadowMap;
    frontContainer.appendChild(rendererFront.domElement);

    const sceneFront = new THREE.Scene();
    const cameraFront = new THREE.PerspectiveCamera(34, width / height, 0.01, 30);
    cameraFront.position.set(0, 0, 3.2);
    cameraFront.lookAt(0, 0, 0);

    const hemiFront = new THREE.HemisphereLight(0xffffff, 0x333333, 1.4);
    sceneFront.add(hemiFront);

    const keyFront = new THREE.DirectionalLight(0xffffff, 4.5);
    keyFront.position.set(-1.2, 3.6, 2.8);
    keyFront.castShadow = true;
    keyFront.shadow.mapSize.set(1024, 1024);
    keyFront.shadow.bias = -0.0005;
    sceneFront.add(keyFront);

    const rimFront = new THREE.DirectionalLight(0xffffff, 3.8);
    rimFront.position.set(0, 2, -2.8);
    sceneFront.add(rimFront);

    const shadowFloorFront = new THREE.Mesh(
      new THREE.PlaneGeometry(10, 10),
      new THREE.ShadowMaterial({ opacity: 0.28 })
    );
    shadowFloorFront.rotation.x = -Math.PI / 2;
    shadowFloorFront.position.y = -0.85;
    shadowFloorFront.receiveShadow = true;
    sceneFront.add(shadowFloorFront);

    const openGroupA = new THREE.Group();
    const openGroupB = new THREE.Group();
    sceneFront.add(openGroupA);
    sceneFront.add(openGroupB);

    threeRef.current.rendererBack = rendererBack;
    threeRef.current.sceneBack = sceneBack;
    threeRef.current.cameraBack = cameraBack;
    threeRef.current.closedGroupA = closedGroupA;
    threeRef.current.closedGroupB = closedGroupB;

    threeRef.current.rendererFront = rendererFront;
    threeRef.current.sceneFront = sceneFront;
    threeRef.current.cameraFront = cameraFront;
    threeRef.current.openGroupA = openGroupA;
    threeRef.current.openGroupB = openGroupB;

    // Load /models/aether-umbrella.glb and initialize both Slot A and Slot B
    const loader = new GLTFLoader();
    loader.load(
      "/models/aether-umbrella.glb",
      (gltf) => {
        if (isDisposed) return;
        const clip = gltf.animations.find((a) => a.name === "Open") || gltf.animations[0];

        // Crash-proof model preparation: ensure morphTargetInfluences is allocated & clone materials & evaluate mixer
        const prepareModel = (isOpen: boolean) => {
          const model = cloneModel(gltf.scene);
          model.position.set(0, -0.54, 0); // Center umbrella pivot vertically
          const canopyMats: (THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial)[] = [];

          model.traverse((child: any) => {
            // Ensure morphTargetInfluences array is safely allocated on all geometry with morphs
            if (child.geometry?.morphAttributes?.position) {
              if (!child.morphTargetInfluences) {
                child.morphTargetInfluences = new Array(child.geometry.morphAttributes.position.length).fill(0);
              }
            }

            if (child instanceof THREE.Mesh) {
              child.castShadow = true;
              child.receiveShadow = true;
              child.frustumCulled = false;

              if (child.material) {
                const m = Array.isArray(child.material) ? child.material[0].clone() : child.material.clone();
                child.material = m;
                const name = (m.name || "").toLowerCase();
                if (
                  name.includes("canopy") ||
                  name.includes("alternate") ||
                  name.includes("edge") ||
                  name.includes("thread") ||
                  name.includes("fabric")
                ) {
                  canopyMats.push(m);
                }
              }
            }
          });

          // Pose the umbrella mechanism using Three.js AnimationMixer:
          // Evaluating the "Open" clip at clip.duration expands all 8 ribs, moves runner up, and opens canopy!
          // Evaluating at time=0 folds runner, ribs, and canopy tightly around shaft!
          if (clip) {
            const mixer = new THREE.AnimationMixer(model);
            const action = mixer.clipAction(clip);
            action.setLoop(THREE.LoopOnce, 1);
            action.clampWhenFinished = true;
            action.play();
            action.paused = true;
            action.time = isOpen ? clip.duration : 0;
            mixer.update(0);
          }

          return { model, canopyMats };
        };

        // 1. Closed Umbrella A (Back Canvas, Left Side)
        const closedDataA = prepareModel(false);
        threeRef.current.closedMatsA = closedDataA.canopyMats;
        closedGroupA.add(closedDataA.model);

        // 2. Closed Umbrella B (Back Canvas, Left Side incoming)
        const closedDataB = prepareModel(false);
        threeRef.current.closedMatsB = closedDataB.canopyMats;
        closedGroupB.add(closedDataB.model);

        // 3. Open Umbrella A (Front Canvas, Right Side)
        const openDataA = prepareModel(true);
        threeRef.current.openMatsA = openDataA.canopyMats;
        openGroupA.add(openDataA.model);

        // 4. Open Umbrella B (Front Canvas, Right Side incoming)
        const openDataB = prepareModel(true);
        threeRef.current.openMatsB = openDataB.canopyMats;
        openGroupB.add(openDataB.model);

        threeRef.current.isLoaded = true;

        // Initial setup for Product 0
        applyThemeToSlot("A", 0);
        applyThemeToSlot("B", 1);
      },
      undefined,
      (err) => console.error("Error loading /models/aether-umbrella.glb:", err)
    );

    // ── Mouse Move Parallax Handler ──
    const handleMouseMove = (e: MouseEvent) => {
      const rect = viewport.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mousePosRef.current.targetX = Math.max(-1, Math.min(1, nx));
      mousePosRef.current.targetY = Math.max(-1, Math.min(1, ny));
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // ── Resize Handler for full screen height container ──
    const handleResize = () => {
      if (!viewport) return;
      const w = viewport.clientWidth || window.innerWidth;
      const h = viewport.clientHeight || window.innerHeight;
      if (rendererBack && cameraBack) {
        cameraBack.aspect = w / h;
        cameraBack.updateProjectionMatrix();
        rendererBack.setSize(w, h);
      }
      if (rendererFront && cameraFront) {
        cameraFront.aspect = w / h;
        cameraFront.updateProjectionMatrix();
        rendererFront.setSize(w, h);
      }
    };
    window.addEventListener("resize", handleResize);

    // ── Continuous Scroll Scrub Render Loop with Dual-Slot Conveyor ──
    let startTime = Date.now();

    const render = () => {
      if (isDisposed) return;
      animId = requestAnimationFrame(render);

      const elapsed = (Date.now() - startTime) * 0.001;
      const m = mousePosRef.current;
      m.currentX += (m.targetX - m.currentX) * 0.08;
      m.currentY += (m.targetY - m.currentY) * 0.08;

      const isMobile = window.innerWidth < 1024;
      const aspect = window.innerWidth / window.innerHeight;
      
      // Calculate dynamic horizontal bounds to prevent the umbrellas from getting cropped
      // on narrower aspect ratios (like devtools open or tablets).
      // The camera frustum half-width at z=0.45 is roughly (aspect * 0.84)
      const frustumHalfWidth = aspect * 0.84;
      // Adjusted radius to allow it to shift slightly more to the right without clipping
      const umbrellaRadius = isMobile ? 0.6 : 0.8;
      
      let dynamicOpenX = frustumHalfWidth - umbrellaRadius;
      if (!isMobile && dynamicOpenX > 0.72) dynamicOpenX = 0.72; // Increased clamp to allow shifting right
      if (isMobile && dynamicOpenX > 0.35) dynamicOpenX = 0.35;
      if (dynamicOpenX < 0) dynamicOpenX = 0; // Don't push past center
      
      let dynamicClosedX = -frustumHalfWidth + umbrellaRadius;
      if (!isMobile && dynamicClosedX < -0.72) dynamicClosedX = -0.72;
      if (isMobile && dynamicClosedX < -0.35) dynamicClosedX = -0.35;
      if (dynamicClosedX > 0) dynamicClosedX = 0;

      // Open umbrella positioned on the RIGHT BOTTOM SIDE so product name is 100% readable
      const openBaseX = dynamicOpenX;
      // Shifted umbrella up slightly (was -0.26)
      const openBaseY = isMobile ? -0.15 : -0.12;
      // Closed umbrella positioned on the LEFT SIDE behind text with increased size
      const closedBaseX = dynamicClosedX;
      const closedBaseY = 0.04;

      const travelDist = isMobile ? 3.0 : 4.0;

      const total = FEATURED_PRODUCTS.length;
      const pos = Math.max(0, Math.min(total - 1, virtualPosRef.current));
      const idxA = Math.floor(pos);
      const fraction = pos - idxA;
      const idxB = Math.min(total - 1, idxA + 1);

      // Dynamically apply theme color to slots as you scrub
      if (threeRef.current.isLoaded) {
        if (threeRef.current.slotAProductIdx !== idxA) {
          applyThemeToSlot("A", idxA);
        }
        if (threeRef.current.slotBProductIdx !== idxB) {
          applyThemeToSlot("B", idxB);
        }

        // ── 1. FRONT OPEN UMBRELLAS (Right Bottom Side, In Front of Text) ──
        // Slot A (Current product): moves right-to-left as fraction increases
        if (openGroupA) {
          const xA = openBaseX - fraction * travelDist + m.currentX * 0.18;
          const yA = openBaseY + m.currentY * 0.12;
          openGroupA.position.set(xA, yA, 0.45);
          openGroupA.rotation.set(
            0.32 - m.currentY * 0.15,
            -0.42 + m.currentX * 0.22 + Math.sin(elapsed * 0.8) * 0.03,
            0.10
          );
          const scA = FEATURED_PRODUCTS[idxA]?.theme.openScale ?? 1.05;
          openGroupA.scale.setScalar(scA * (isMobile ? 0.48 : 0.58));
          openGroupA.visible = fraction < 0.999;
        }

        // Slot B (Incoming product): smoothly glides in from the right side
        if (openGroupB) {
          const xB = openBaseX + (1 - fraction) * travelDist + m.currentX * 0.18;
          const yB = openBaseY + m.currentY * 0.12;
          openGroupB.position.set(xB, yB, 0.45);
          openGroupB.rotation.set(
            0.32 - m.currentY * 0.15,
            -0.42 + m.currentX * 0.22 + Math.cos(elapsed * 0.8) * 0.03,
            0.10
          );
          const scB = FEATURED_PRODUCTS[idxB]?.theme.openScale ?? 1.05;
          openGroupB.scale.setScalar(scB * (isMobile ? 0.48 : 0.58));
          openGroupB.visible = fraction > 0.001;
        }

        // ── 2. BACK CLOSED UMBRELLAS (Left Side, Behind Text - Increased Size) ──
        // Slot A (Current product): moves right-to-left
        if (closedGroupA) {
          const cxA = closedBaseX - fraction * travelDist - m.currentX * 0.14;
          const cyA = closedBaseY - m.currentY * 0.1;
          closedGroupA.position.set(cxA, cyA, -0.45);
          closedGroupA.rotation.set(
            0.18 - m.currentY * 0.12,
            0.40 + m.currentX * 0.20 + Math.sin(elapsed * 0.6) * 0.03,
            -0.32
          );
          const cscA = FEATURED_PRODUCTS[idxA]?.theme.closedScale ?? 0.95;
          closedGroupA.scale.setScalar(cscA * (isMobile ? 0.65 : 0.78));
          closedGroupA.visible = fraction < 0.999;
        }

        // Slot B (Incoming product): enters from right side
        if (closedGroupB) {
          const cxB = closedBaseX + (1 - fraction) * travelDist - m.currentX * 0.14;
          const cyB = closedBaseY - m.currentY * 0.1;
          closedGroupB.position.set(cxB, cyB, -0.45);
          closedGroupB.rotation.set(
            0.18 - m.currentY * 0.12,
            0.40 + m.currentX * 0.20 + Math.cos(elapsed * 0.6) * 0.03,
            -0.32
          );
          const cscB = FEATURED_PRODUCTS[idxB]?.theme.closedScale ?? 0.95;
          closedGroupB.scale.setScalar(cscB * (isMobile ? 0.65 : 0.78));
          closedGroupB.visible = fraction > 0.001;
        }
      }

      // Smooth background color interpolation between current and next product
      if (viewport) {
        const colA = new THREE.Color(FEATURED_PRODUCTS[idxA].bgColor);
        const colB = new THREE.Color(FEATURED_PRODUCTS[idxB].bgColor);
        colA.lerp(colB, fraction);
        viewport.style.backgroundColor = colA.getStyle();
      }

      // Smooth right-to-left translation of the middle text slider track
      if (textTrackRef.current) {
        // Continuous horizontal scroll translation: moves by exactly 100vw per slide
        textTrackRef.current.style.transform = `translate3d(${-pos * 100}vw, 0, 0)`;
      }

      // Crash-proof self-healing render passes
      try {
        rendererBack.render(sceneBack, cameraBack);
      } catch (e) {
        sceneBack.traverse((o: any) => {
          if (o.geometry?.morphAttributes?.position && !o.morphTargetInfluences) {
            o.morphTargetInfluences = new Array(o.geometry.morphAttributes.position.length).fill(0);
          }
        });
      }

      try {
        rendererFront.render(sceneFront, cameraFront);
      } catch (e) {
        sceneFront.traverse((o: any) => {
          if (o.geometry?.morphAttributes?.position && !o.morphTargetInfluences) {
            o.morphTargetInfluences = new Array(o.geometry.morphAttributes.position.length).fill(0);
          }
        });
      }
    };

    render();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);

      if (rendererBack) {
        rendererBack.dispose();
        if (rendererBack.domElement.parentNode) {
          rendererBack.domElement.parentNode.removeChild(rendererBack.domElement);
        }
      }
      if (rendererFront) {
        rendererFront.dispose();
        if (rendererFront.domElement.parentNode) {
          rendererFront.domElement.parentNode.removeChild(rendererFront.domElement);
        }
      }
    };
  }, [applyThemeToSlot]);

  // 2. GSAP ScrollTrigger Scrubbing: moves right-to-left continuously as user scrolls
  useEffect(() => {
    const section = sectionRef.current;
    const pinViewport = pinViewportRef.current;
    if (!section || !pinViewport) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        id: "featured-products-pin",
        trigger: section,
        start: "top top",
        end: "+=460%",
        pin: pinViewport,
        pinSpacing: true,
        scrub: 0.5, // Ultra-smooth scrubbed interaction
        onUpdate: (self) => {
          const progress = self.progress; // 0.0 to 1.0
          const total = FEATURED_PRODUCTS.length;

          // Horizontal entry completes early at 74% scroll so the last product (Executive Shield)
          // fully arrives and rests in the center before any upward movement begins!
          const targetPos = Math.min(total - 1, (progress / 0.74) * (total - 1));
          virtualPosRef.current = targetPos;

          // Pass time: only after the last product has rested and user scrolls to pass it (after 88% scroll),
          // move upper side smoothly
          const pass = progress > 0.88 ? (progress - 0.88) / 0.12 : 0;
          passProgressRef.current = pass;

          if (stageRef.current) {
            stageRef.current.style.transform = `translate3d(0, ${-pass * 90}px, 0)`;
            stageRef.current.style.opacity = `${1 - pass * 0.25}`;
          }

          const currentIntegerIdx = Math.min(total - 1, Math.round(targetPos));
          if (currentIntegerIdx !== activeIndexRef.current) {
            setActiveIndex(currentIntegerIdx);
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Smooth click navigation to any product
  const navigateToProduct = (targetIdx: number) => {
    const section = sectionRef.current;
    if (!section) return;

    const total = FEATURED_PRODUCTS.length;
    const st = ScrollTrigger.getById("featured-products-pin");

    if (st) {
      // Map index so last product sits directly at its resting progress (0.74)
      const targetProgress = (targetIdx / (total - 1)) * 0.74;
      const scrollY = st.start + targetProgress * (st.end - st.start);
      window.scrollTo({ top: scrollY, behavior: "smooth" });
    } else {
      setActiveIndex(targetIdx);
      virtualPosRef.current = targetIdx;
    }
  };

  const activeProduct = FEATURED_PRODUCTS[activeIndex] || FEATURED_PRODUCTS[0];

  return (
    <section
      ref={sectionRef}
      id="feature-products"
      className="relative w-full"
      style={{ height: "420vh" }}
    >
      {/* ── PINNED 100VH FULL-HEIGHT DELASSUS SHOWCASE VIEWPORT ── */}
      <div
        ref={pinViewportRef}
        className="relative w-full h-screen min-h-screen overflow-hidden flex flex-col justify-between select-none transition-colors duration-200"
        style={{ backgroundColor: activeProduct.bgColor }}
      >
        {/* Soft Radial Ambient Lighting on Floor */}
        <div
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 65% at 50% 50%, rgba(255,255,255,0.18) 0%, rgba(0,0,0,0.12) 75%, rgba(0,0,0,0.3) 100%)",
          }}
        />

        {/* Faint Architectural Delassus-Style Watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden">
          <span className="text-[17vw] font-black text-white/[0.045] tracking-[0.2em] uppercase whitespace-nowrap">
            PRESTIGE
          </span>
        </div>

        {/* ── TOP HEADER (Delassus Aesthetic - Padded for Fixed Navbar) ── */}
        <header className="relative z-40 w-full max-w-7xl mx-auto px-6 sm:px-10 pt-20 sm:pt-24 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-6 h-px bg-white/60" />
            <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.3em] uppercase text-white font-bold">
              05 — FEATURED SHOWCASE
            </span>
          </div>

          <div className="flex items-center gap-4">
         
            {/* Active Index Pill */}
            <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white font-mono text-xs font-bold">
              <span>{activeProduct.indexStr}</span>
              <span className="text-white/60">/ 0{FEATURED_PRODUCTS.length}</span>
            </div>
          </div>
        </header>

        {/* ── MAIN 3D SANDWICH STAGE (100vh Framed) ── */}
        <div
          ref={stageRef}
          className="relative flex-1 w-full h-full flex items-center justify-center overflow-hidden will-change-transform transition-opacity duration-75"
        >
          {/* 1. BACK THREE.JS CANVAS (Closed Umbrella Behind Product Name on Left Side) */}
          <div
            ref={backMountRef}
            className="absolute inset-0 z-10 pointer-events-none w-full h-full flex items-center justify-center"
            aria-hidden="true"
          />

          {/* 2. MIDDLE DOM TYPOGRAPHY SLIDER (Continuous Right-to-Left Scroll Track - 1 Product at a time) */}
          <div className="absolute inset-0 z-20 w-full h-full overflow-hidden pointer-events-none">
            <div
              ref={textTrackRef}
              className="h-full flex will-change-transform"
              style={{
                width: `${FEATURED_PRODUCTS.length * 100}vw`,
                transform: `translate3d(0, 0, 0)`,
              }}
            >
              {FEATURED_PRODUCTS.map((prod) => (
                <div
                  key={prod.id}
                  className="h-full flex-shrink-0 flex flex-col items-center justify-center text-center px-6 sm:px-16 select-none"
                  style={{ width: "100vw", flex: "0 0 100vw" }}
                >
                  {/* Category / Badge Line */}
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/20 backdrop-blur-md border border-white/20 text-white text-[11px] font-mono tracking-[0.25em] uppercase font-bold mb-4 shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                    <span>{prod.badge}</span>
                  </div>

                  {/* GIANT PRODUCT NAME (Delassus Citrus Style - Pristine single product focus) */}
                  <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.8rem] font-black uppercase tracking-tight text-white leading-none drop-shadow-[0_15px_30px_rgba(0,0,0,0.35)] select-none max-w-5xl px-4">
                    {prod.name}
                  </h2>

                  {/* Headline Subtitle */}
                  <p className="mt-4 text-xs sm:text-sm lg:text-base font-mono uppercase tracking-[0.2em] text-white/90 font-bold max-w-xl px-4 drop-shadow">
                    {prod.headline}
                  </p>

                  {/* Floating Specs Pill Row */}
                  <div className="hidden sm:flex items-center justify-center gap-2.5 mt-5">
                    {prod.specs.map((spec) => (
                      <span
                        key={spec}
                        className="px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-[14px] font-mono uppercase tracking-wider font-semibold shadow-xs"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3. FRONT THREE.JS CANVAS (Open Umbrella In Front of Product Name on RIGHT SIDE) */}
          <div
            ref={frontMountRef}
            className="absolute inset-0 z-30 pointer-events-none w-full h-full flex items-center justify-center"
            aria-hidden="true"
          />
        </div>

        {/* ── BOTTOM CONTROLS & DISCOVER BUTTON (Exact Delassus Match) ── */}
        <footer className="relative z-40 w-full max-w-7xl mx-auto px-6 sm:px-10 pb-2 sm:pb-3 pt-3 flex flex-col md:flex-row md:items-end justify-between gap-4 border-t border-white/20">
          {/* Left: Product Names Horizontal List */}
          <div className="flex items-center gap-4 sm:gap-8 overflow-x-auto scrollbar-none py-1">
            {FEATURED_PRODUCTS.map((prod, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={prod.id}
                  onClick={() => navigateToProduct(idx)}
                  className={`relative text-[16px] font-semibold tracking-wider transition-all duration-300 whitespace-nowrap cursor-pointer pb-2 ${isActive ? "text-white font-bold scale-105" : "text-white/60 hover:text-white"
                    }`}
                >
                  <span>{prod.name}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-white rounded-full animate-in fade-in zoom-in duration-300" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right: Specs Drawer & Delassus-Style Rounded Pill CTA Button */}
          <div className="flex items-center gap-3">
            {/* <button
              onClick={() => setSpecsModalOpen(true)}
              className="px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-mono tracking-wider font-bold transition-all border border-white/25 cursor-pointer"
            >
              Specs Info
            </button> */}
            <InquireButton
              href="/products"
              text="Discover"
              size="sm"
              variant="pink"
            />
          </div>
        </footer>
      </div>

      {/* ── SPECS MODAL ── */}
      {specsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/75 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="relative w-full max-w-2xl rounded-3xl bg-white text-zinc-900 p-6 sm:p-8 shadow-2xl overflow-hidden border border-zinc-200">
            {/* Close Button */}
            <button
              onClick={() => setSpecsModalOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-700 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Content */}
            <div className="flex items-center gap-2 mb-2">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: activeProduct.bgColor }}
              />
              <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 font-bold">
                {activeProduct.category}
              </span>
            </div>

            <h3 className="text-3xl sm:text-4xl font-black uppercase text-zinc-950 mb-3 tracking-tight">
              {activeProduct.name}
            </h3>

            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mb-6 font-normal">
              {activeProduct.description}
            </p>

            {/* Specs Grid */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {activeProduct.specs.map((spec) => (
                <div
                  key={spec}
                  className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200 text-left flex items-center gap-2.5"
                >
                  <Shield className="w-4 h-4 text-zinc-700 flex-shrink-0" />
                  <span className="text-xs font-mono uppercase tracking-wider text-zinc-800 font-bold">
                    {spec}
                  </span>
                </div>
              ))}
            </div>

            {/* Action Bar */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-100">
              <button
                onClick={() => setSpecsModalOpen(false)}
                className="px-5 py-2.5 rounded-full border border-zinc-300 text-zinc-700 text-xs font-mono uppercase tracking-wider font-bold hover:bg-zinc-100 transition-colors cursor-pointer"
              >
                Close
              </button>
              <InquireButton
                href={activeProduct.link}
                text="Full Product Page"
                size="sm"
                variant="pink"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
