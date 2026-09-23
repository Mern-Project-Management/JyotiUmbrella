"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { clone as cloneModel } from "three/examples/jsm/utils/SkeletonUtils.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PRODUCT_CATEGORIES, ProductCategory } from "@/data/productCategoriesData";

gsap.registerPlugin(ScrollTrigger);

export default function ProductCategoriesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinContainerRef = useRef<HTMLDivElement>(null);
  const canvasMountRef = useRef<HTMLDivElement>(null);
  const cardContainerRef = useRef<HTMLDivElement>(null);

  // Active category index (0 to 7) — strictly one card visible at a time
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activeIndexRef = useRef<number>(0);
  activeIndexRef.current = activeIndex;

  // Track which of the two 3D umbrella groups is active ('A' or 'B')
  const activeUmbrellaSlotRef = useRef<"A" | "B">("A");
  const isTransitioningRef = useRef<boolean>(false);
  const pendingIndexRef = useRef<number | null>(null);
  // Whether the Category 01 entrance animation (scroll-in from Who We Are) has completed
  const hasEnteredRef = useRef<boolean>(false);

  // Material registries for Umbrella A and Umbrella B
  const materialsARef = useRef<{
    canopy: (THREE.MeshPhysicalMaterial | THREE.MeshStandardMaterial)[];
    hardware: {
      metal?: THREE.MeshPhysicalMaterial | THREE.MeshStandardMaterial;
      shaft?: THREE.MeshPhysicalMaterial | THREE.MeshStandardMaterial;
      grip?: THREE.MeshPhysicalMaterial | THREE.MeshStandardMaterial;
    };
  }>({ canopy: [], hardware: {} });

  const materialsBRef = useRef<{
    canopy: (THREE.MeshPhysicalMaterial | THREE.MeshStandardMaterial)[];
    hardware: {
      metal?: THREE.MeshPhysicalMaterial | THREE.MeshStandardMaterial;
      shaft?: THREE.MeshPhysicalMaterial | THREE.MeshStandardMaterial;
      grip?: THREE.MeshPhysicalMaterial | THREE.MeshStandardMaterial;
    };
  }>({ canopy: [], hardware: {} });

  // Three.js animation & transform state
  const threeStateRef = useRef<{
    renderer?: THREE.WebGLRenderer;
    scene?: THREE.Scene;
    camera?: THREE.PerspectiveCamera;
    groupA?: THREE.Group;
    groupB?: THREE.Group;
    baseX: number;
    baseY: number; // Vertically centered
    mouseOffset: { x: number; y: number };
  }>({
    baseX: 0.32,
    baseY: 0.0, // Exactly vertically centered at Y=0
    mouseOffset: { x: 0, y: 0 },
  });

  // Helper to apply single solid color across a given umbrella instance
  const applyThemeToGroup = useCallback(
    (slot: "A" | "B", catIndex: number) => {
      const cat = PRODUCT_CATEGORIES[catIndex];
      if (!cat) return;

      const theme = cat.theme;
      const mats = slot === "A" ? materialsARef.current : materialsBRef.current;
      const singleColor = new THREE.Color(theme.color);

      // Whole canopy (all panels + alternate + edge + thread) in single solid color
      mats.canopy.forEach((mat) => {
        mat.color.copy(singleColor);
        mat.roughness = theme.roughness;
        mat.metalness = theme.metalness;

        if (theme.transmission !== undefined && "transmission" in mat) {
          // Transparent Umbrella Mode (Category 08)
          (mat as THREE.MeshPhysicalMaterial).transmission = theme.transmission;
          mat.transparent = true;
          mat.opacity = theme.opacity ?? 0.55;
          (mat as THREE.MeshPhysicalMaterial).clearcoat = theme.clearcoat ?? 1.0;
          (mat as THREE.MeshPhysicalMaterial).ior = 1.45;
        } else {
          // Pure Solid Opaque Umbrella Mode
          if ("transmission" in mat) {
            (mat as THREE.MeshPhysicalMaterial).transmission = 0;
          }
          mat.transparent = false;
          mat.opacity = 1.0;
          if ("clearcoat" in mat) {
            (mat as THREE.MeshPhysicalMaterial).clearcoat = theme.clearcoat ?? 0.08;
          }
        }
        mat.needsUpdate = true;
      });

      // Hardware metals, shaft, grip
      const hw = mats.hardware;
      if (hw.metal) {
        hw.metal.color.set(theme.metalColor || "#18181b");
        hw.metal.metalness = 0.85;
        hw.metal.roughness = 0.25;
        hw.metal.needsUpdate = true;
      }
      if (hw.shaft) {
        hw.shaft.color.set(theme.metalColor || "#18181b");
        hw.shaft.needsUpdate = true;
      }
      if (hw.grip) {
        hw.grip.color.set(theme.gripColor || "#0a0a0a");
        hw.grip.roughness = theme.gripColor ? 0.4 : 0.8;
        hw.grip.needsUpdate = true;
      }
    },
    []
  );

  // Direction-aware slider transition:
  // Forward  (nextIdx > current): current exits LEFT,  incoming enters from RIGHT
  // Backward (nextIdx < current): current exits RIGHT, incoming enters from LEFT
  const selectCategory = useCallback(
    (nextIdx: number) => {
      if (nextIdx === activeIndexRef.current) return;
      // Block category switching until Category 01 entrance animation has completed
      if (!hasEnteredRef.current && nextIdx !== 0) return;
      if (isTransitioningRef.current) {
        pendingIndexRef.current = nextIdx;
        return;
      }

      isTransitioningRef.current = true;
      const state = threeStateRef.current;
      const currentSlot = activeUmbrellaSlotRef.current;
      const nextSlot = currentSlot === "A" ? "B" : "A";

      const currentGroup = currentSlot === "A" ? state.groupA : state.groupB;
      const nextGroup = nextSlot === "A" ? state.groupA : state.groupB;

      // Determine slide direction based on index movement
      // forward = true  → standard right-to-left (umbrella comes from right)
      // forward = false → inverted left-to-right  (umbrella comes from left, going back)
      const isForward = nextIdx > activeIndexRef.current;
      const offscreenX = isForward ? state.baseX + 3.5 : state.baseX - 3.5;
      const exitX      = isForward ? state.baseX - 3.5 : state.baseX + 3.5;
      const entryRotY  = isForward ?  0.45 : -0.45;
      const exitRotY   = isForward ? -0.35 :  0.35;
      const cardExitX  = isForward ? -80 : 80;
      const cardEnterX = isForward ?  90 : -90;

      // 1. Prepare next umbrella: apply theme, position offscreen in the correct direction
      applyThemeToGroup(nextSlot, nextIdx);
      if (nextGroup) {
        const cat = PRODUCT_CATEGORIES[nextIdx];
        const isMobile = window.innerWidth < 1024;
        const targetScale = (cat?.theme.scale ?? 1.0) * (isMobile ? 0.78 : 0.98);

        nextGroup.scale.setScalar(targetScale);
        nextGroup.position.set(offscreenX, state.baseY, 0);
        nextGroup.rotation.set(0, entryRotY, 0);
        nextGroup.visible = true;
      }

      // 2. Animate content card in the correct direction
      const cardEl = cardContainerRef.current;
      const tl = gsap.timeline({
        onComplete: () => {
          // Guarantee previous umbrella is completely hidden and reset off-screen
          if (currentGroup) {
            currentGroup.visible = false;
            currentGroup.position.set(offscreenX, state.baseY, 0);
          }
          activeUmbrellaSlotRef.current = nextSlot;
          isTransitioningRef.current = false;

          // Process any queued index requested during transition
          if (
            pendingIndexRef.current !== null &&
            pendingIndexRef.current !== nextIdx
          ) {
            const queued = pendingIndexRef.current;
            pendingIndexRef.current = null;
            selectCategory(queued);
          }
        },
      });

      // Card: exit in the correct direction, new card enters from opposite side
      if (cardEl) {
        tl.to(cardEl, {
          x: cardExitX,
          opacity: 0,
          duration: 0.22,
          ease: "power2.in",
          onComplete: () => {
            setActiveIndex(nextIdx);
            gsap.fromTo(
              cardEl,
              { x: cardEnterX, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.42, ease: "power3.out" }
            );
          },
        });
      } else {
        setActiveIndex(nextIdx);
      }

      // 3D Umbrella: current exits in the correct direction
      if (currentGroup) {
        tl.to(
          currentGroup.position,
          { x: exitX, duration: 0.65, ease: "power2.inOut" },
          0
        );
        tl.to(
          currentGroup.rotation,
          { y: exitRotY, duration: 0.65, ease: "power2.inOut" },
          0
        );
      }

      // 3D Umbrella: incoming enters from the correct side to center
      if (nextGroup) {
        tl.to(
          nextGroup.position,
          { x: state.baseX, duration: 0.68, ease: "power3.out" },
          0.05
        );
        tl.to(
          nextGroup.rotation,
          { y: 0, duration: 0.68, ease: "power2.out" },
          0.05
        );
      }
    },
    [applyThemeToGroup]
  );


  // 1. Three.js Scene Setup matching glb-preview.html specifications
  useEffect(() => {
    const container = canvasMountRef.current;
    if (!container) return;

    let isDisposed = false;
    let animId: number;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "default",
        failIfMajorPerformanceCaveat: false,
      });
    } catch (err) {
      console.warn("Could not create WebGL context in ProductCategoriesSection:", err);
      return;
    }
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.01, 30);
    // Camera at Y=0 looking directly at center origin (vertically centered)
    camera.position.set(0, 0, 2.75);
    camera.lookAt(0, 0, 0);

    // Studio Lighting setup matching glb-preview.html
    const hemiLight = new THREE.HemisphereLight(0xd1dbe1, 0x22242a, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf8f6f0, 4.5);
    keyLight.position.set(-1.2, 3.2, 2.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 0.1;
    keyLight.shadow.camera.far = 8;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xb4c5d2, 1.4);
    fillLight.position.set(3, 1, 2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 4.2);
    rimLight.position.set(0, 2.2, -3);
    scene.add(rimLight);

    // Floor shadow plate (soft contact shadow on light floor)
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(8, 8),
      new THREE.ShadowMaterial({ opacity: 0.14 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.85;
    floor.receiveShadow = true;
    scene.add(floor);

    // Studio Reflection Environment via PMREM - Pristine light luxury studio
    const studio = new THREE.Scene();
    studio.background = new THREE.Color(0xf1f5f9);
    const cardGeom = new THREE.PlaneGeometry(2, 3);
    const card1 = new THREE.Mesh(
      cardGeom,
      new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })
    );
    card1.position.set(-2, 1, 2);
    card1.lookAt(0, 0.5, 0);
    studio.add(card1);

    const card2 = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 3),
      new THREE.MeshBasicMaterial({ color: 0xe2e8f0, side: THREE.DoubleSide })
    );
    card2.position.set(2, 2, 0);
    card2.lookAt(0, 0.5, 0);
    studio.add(card2);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = pmrem.fromScene(studio, 0.02);
    scene.environment = env.texture;
    scene.environmentIntensity = 0.75;
    pmrem.dispose();

    // Two independent groups for seamless right-to-left slider transitions
    const groupA = new THREE.Group();
    const groupB = new THREE.Group();
    scene.add(groupA);
    scene.add(groupB);

    groupB.visible = false;

    threeStateRef.current.renderer = renderer;
    threeStateRef.current.scene = scene;
    threeStateRef.current.camera = camera;
    threeStateRef.current.groupA = groupA;
    threeStateRef.current.groupB = groupB;

    // Helper to map cloned materials
    const setupMaterialsForModel = (model: THREE.Object3D, isSlotA: boolean) => {
      const reg = isSlotA ? materialsARef.current : materialsBRef.current;
      reg.canopy = [];

      model.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.castShadow = true;
          child.receiveShadow = true;
          child.frustumCulled = false;

          if (child.material) {
            if (Array.isArray(child.material)) {
              child.material = child.material.map((m) => m.clone());
            } else {
              child.material = child.material.clone();
            }

            const mats = Array.isArray(child.material) ? child.material : [child.material];
            mats.forEach((m) => {
              if (
                m.name === "canopy" ||
                m.name === "alternate" ||
                m.name === "edge" ||
                m.name === "thread" ||
                m.name.includes("canopy")
              ) {
                reg.canopy.push(m as THREE.MeshPhysicalMaterial);
              } else if (m.name === "metal") {
                reg.hardware.metal = m as THREE.MeshPhysicalMaterial;
              } else if (m.name === "shaft") {
                reg.hardware.shaft = m as THREE.MeshPhysicalMaterial;
              } else if (m.name === "grip" || m.name === "softTouchGrip") {
                reg.hardware.grip = m as THREE.MeshPhysicalMaterial;
              }
            });
          }
        }
      });
    };

    // Load persistent GLB model
    const loader = new GLTFLoader();
    loader.load(
      "/models/aether-umbrella.glb",
      (gltf) => {
        if (isDisposed) return;
        const modelA = gltf.scene;
        // Vertically center model geometry at origin: handle base to canopy tip centered at Y=0
        modelA.position.set(0, -0.54, 0);
        setupMaterialsForModel(modelA, true);
        groupA.add(modelA);

        // Clone for incoming slider umbrella B
        const modelB = cloneModel(modelA);
        modelB.position.set(0, -0.54, 0);
        setupMaterialsForModel(modelB, false);
        groupB.add(modelB);

        // Initial setup for Category 01: Default Classic Black Umbrella
        const isMobile = window.innerWidth < 1024;
        threeStateRef.current.baseX = isMobile ? 0 : 0.32;
        threeStateRef.current.baseY = isMobile ? -0.15 : 0.0;

        // START offscreen to the right — entrance animation will bring it in
        groupA.position.set(threeStateRef.current.baseX + 3.5, threeStateRef.current.baseY, 0);
        groupA.rotation.set(0, 0.45, 0); // slight entry spin matching the right-to-left slide
        groupA.scale.setScalar((PRODUCT_CATEGORIES[0].theme.scale ?? 1.0) * (isMobile ? 0.78 : 0.98));
        groupA.visible = true;

        groupB.position.set(threeStateRef.current.baseX + 3.5, threeStateRef.current.baseY, 0);
        groupB.visible = false;

        // Apply Category 01: Default Black Umbrella
        applyThemeToGroup("A", 0);

        // If page loads with product-categories already at top (mid-page refresh),
        // snap the umbrella and card to center immediately (skip entrance animation)
        if (typeof window !== "undefined") {
          const sectionEl = document.getElementById("product-categories");
          if (sectionEl) {
            const sectionRect = sectionEl.getBoundingClientRect();
            if (sectionRect.top <= 10) {
              hasEnteredRef.current = true;
              groupA.position.set(threeStateRef.current.baseX, threeStateRef.current.baseY, 0);
              groupA.rotation.set(0, 0, 0);
            }
          }
        }
      },
      undefined,
      (err) => console.error("Error loading umbrella model in ProductCategories:", err)
    );

    // Desktop Pointer Parallax
    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 1024) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      threeStateRef.current.mouseOffset.x = nx * 0.12;
      threeStateRef.current.mouseOffset.y = ny * 0.06;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Resize handling
    const handleResize = () => {
      if (!container || !camera || !renderer) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);

      const isMobile = window.innerWidth < 1024;
      threeStateRef.current.baseX = isMobile ? 0 : 0.32;
      threeStateRef.current.baseY = isMobile ? -0.15 : 0.0;
    };
    window.addEventListener("resize", handleResize);

    // Continuous Animation Loop (Floating, Breathing, Subtle Ambient Parallax)
    let startTime = Date.now();
    const renderLoop = () => {
      if (isDisposed) return;
      animId = requestAnimationFrame(renderLoop);

      const elapsed = (Date.now() - startTime) * 0.001; // Convert to seconds
      const state = threeStateRef.current;

      // Micro-animation: Gentle floating breathing wave
      const floatY = Math.sin(elapsed * 1.5) * 0.02;

      // Apply subtle breathing to active group without overriding slide position
      const activeGroup = activeUmbrellaSlotRef.current === "A" ? state.groupA : state.groupB;
      if (activeGroup && !isTransitioningRef.current) {
        activeGroup.position.y = state.baseY + floatY;
        activeGroup.rotation.y = state.mouseOffset.x;
        activeGroup.rotation.x = -state.mouseOffset.y;
      }

      // Self-healing render: Three.js r186 crashes internally when morphTargetInfluences
      // is undefined on a cloned mesh (tries to read .length → TypeError).
      // Catch it, normalise all broken meshes, and the next frame renders correctly.
      try {
        renderer.render(scene, camera);
      } catch {
        scene.traverse((o) => {
          if (o instanceof THREE.Mesh && o.morphTargetInfluences === undefined) {
            o.updateMorphTargets();
          }
        });
      }
    };

    renderLoop();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      if (renderer) {
        try {
          renderer.dispose();
          if (renderer.domElement && renderer.domElement.parentNode) {
            renderer.domElement.parentNode.removeChild(renderer.domElement);
          }
        } catch (err) {
          console.warn("Error cleaning up WebGL in ProductCategoriesSection:", err);
        }
      }
    };
  }, [applyThemeToGroup]);

  // 2. GSAP ScrollTrigger: TWO-PHASE choreography
  //    Phase A — Scroll-driven ENTRANCE: as section scrolls up from Who We Are into pin position,
  //              scrub Category 01 umbrella + card from right → center (no prefill, pure scroll motion)
  //    Phase B — PINNED SLIDER: once pinned at top, scroll through all 8 categories
  useEffect(() => {
    const section = sectionRef.current;
    const pinContainer = pinContainerRef.current;
    const cardEl = cardContainerRef.current;
    if (!section || !pinContainer) return;

    const ctx = gsap.context(() => {

      // ── PHASE A: ENTRANCE (section scrolls from below up into pin) ──
      // This mirrors the Who We Are → Categories transition scroll.
      // The umbrella starts at x = baseX + 3.5 (off-screen right) and the card starts x=90.
      // As the section hits the top of the viewport the 3D groupA is driven to center.
      ScrollTrigger.create({
        trigger: section,
        start: "top bottom",   // when section's top crosses viewport bottom
        end: "top top",        // when section's top hits viewport top (pinned)
        scrub: 0.5,
        onUpdate: (self) => {
          const state = threeStateRef.current;
          const groupA = state.groupA;
          if (!groupA) return;

          // progress: 0 = section just entered from below, 1 = section fully at top (pinned)
          const p = self.progress;
          const startX = state.baseX + 3.5;
          const targetX = state.baseX;

          // Smooth right-to-left positional interpolation (umbrella)
          groupA.position.x = startX + (targetX - startX) * p;
          groupA.position.y = state.baseY;
          groupA.rotation.y = 0.45 * (1 - p); // spin settles to upright

          // Also scrub the card in sync with the umbrella (card travels from right, fades in)
          // Only animate the card once the section is 40% scrolled in (so it's clearly visible)
          const cardP = Math.max(0, (p - 0.4) / 0.6);
          if (cardEl) {
            gsap.set(cardEl, {
              x: 90 * (1 - cardP),
              opacity: cardP,
            });
          }
        },
        onLeave: () => {
          // Entrance complete — mark as entered and snap to exact center
          hasEnteredRef.current = true;
          const state = threeStateRef.current;
          if (state.groupA) {
            state.groupA.position.x = state.baseX;
            state.groupA.rotation.y = 0;
          }
          // Animate card in from right (only once, on entrance)
          if (cardEl) {
            gsap.fromTo(
              cardEl,
              { x: 90, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.55, ease: "power3.out" }
            );
          }
        },
        onEnterBack: () => {
          // When user scrolls back up from categories into Who We Are, reset entrance state
          hasEnteredRef.current = false;
          const state = threeStateRef.current;
          if (state.groupA) {
            state.groupA.position.x = state.baseX + 3.5;
            state.groupA.rotation.y = 0.45;
          }
          if (cardEl) {
            gsap.set(cardEl, { x: 90, opacity: 0 });
          }
        },
      });

      // ── PHASE B: PINNED SLIDER (categories 01 → 08 on scroll) ──
      gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=220%",
          pin: pinContainer,
          scrub: 0.6,
          onUpdate: (self) => {
            if (!hasEnteredRef.current) return; // wait for entrance to finish
            const progress = self.progress; // 0.0 to 1.0
            const count = PRODUCT_CATEGORIES.length;
            const targetIdx = Math.min(count - 1, Math.floor(progress * count));

            if (targetIdx !== activeIndexRef.current) {
              selectCategory(targetIdx);
            }
          },
        },
      });

      // ── PHASE C: EXIT FADE (Smooth handover to OurBrandsSection during unpin) ──
      gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "bottom-=100vh top",
          end: "bottom top",
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress; // 0 = start of unpin/scroll, 1 = section fully scrolled off
            if (canvasMountRef.current) {
              canvasMountRef.current.style.opacity = Math.max(0, 1 - p * 1.5).toFixed(3);
            }
          },
        },
      });

    }, sectionRef);

    return () => ctx.revert();
  }, [selectCategory]);

  const activeCategory: ProductCategory = PRODUCT_CATEGORIES[activeIndex] || PRODUCT_CATEGORIES[0];

  return (
    <section
      ref={sectionRef}
      id="product-categories"
      className="relative w-full bg-[#f8fafc] text-zinc-900 selection:bg-[#ed2690] selection:text-white"
      style={{ height: "320vh" }}
    >
      {/* ── PINNED 3D SHOWCASE VIEWPORT ── */}
      <div
        ref={pinContainerRef}
        className="relative w-full h-screen overflow-hidden flex flex-col justify-between bg-[#f8fafc]"
      >
        {/* Soft Ambient Background Lighting */}
        <div
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 65% at 55% 50%, rgba(255,255,255,0.95) 0%, rgba(241,245,249,0.85) 75%, #f8fafc 100%)",
          }}
        />

        {/* Faint Oversized Architectural Watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden">
          <span className="text-[18vw] font-black text-zinc-900/[0.035] tracking-[0.24em] uppercase whitespace-nowrap">
            COLLECTION
          </span>
        </div>

        {/* Precision Architectural Gridlines */}
        <div
          className="absolute inset-0 pointer-events-none z-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.035) 1px, transparent 1px)," +
              "linear-gradient(90deg, rgba(0,0,0,0.035) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        {/* ── TOP SECTION HEADER ── */}
        <header className="relative z-20 w-full max-w-7xl mx-auto px-6 pt-6 sm:pt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span
                className="w-2.5 h-2.5 rounded-full animate-pulse transition-colors duration-500 shadow-xs"
                style={{ backgroundColor: activeCategory.theme.color }}
              />
              <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-zinc-500 font-bold">
                02 — Product Categories
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light tracking-tight text-zinc-950 leading-none">
              Made for <strong className="font-black text-black">every forecast.</strong>
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <p className="hidden md:block text-[11.5px] font-mono uppercase tracking-widest text-zinc-500 max-w-xs text-right leading-relaxed">
              Precision engineered architecture
              <br />
              curated for modern mobility.
            </p>
            {/* Active Category Number Indicator */}
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-200 bg-white/90 backdrop-blur-md shadow-xs">
              <span className="text-xs font-mono font-bold text-zinc-900">
                {activeCategory.id}
              </span>
              <span className="text-[10px] font-mono text-zinc-400">/ 08</span>
            </div>
          </div>
        </header>

        {/* ── MAIN STAGE: UMBRELLA CENTERED VERTICALLY + SLIDER CARD (RIGHT TO LEFT) ── */}
        <div className="relative flex-1 w-full max-w-7xl mx-auto px-6 sm:px-10 flex items-center z-10 overflow-hidden">
          {/* Dedicated Three.js WebGL Canvas (Vertically centered at Y=0) */}
          <div
            ref={canvasMountRef}
            className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center"
          />

          {/* 2-Column Responsive Layout: Left Active Card, Center/Right Umbrella Stage */}
          <div className="relative z-20 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pointer-events-none">
            {/* ── LEFT COLUMN: STRICTLY ONE CARD VISIBLE AT A TIME ── */}
            <div className="lg:col-span-5 pointer-events-auto">
              <div
                ref={cardContainerRef}
                className="relative flex flex-col p-6 sm:p-8 rounded-2xl bg-white/95 border border-zinc-200/90 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.08)] backdrop-blur-2xl transition-none max-w-md"
                style={{ transform: "translateX(90px)", opacity: 0 }}
              >
                {/* Meta Top Line */}
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-flex items-center justify-center w-6 h-6 rounded-md font-mono text-xs font-black text-white transition-colors duration-500 shadow-xs"
                      style={{ backgroundColor: activeCategory.theme.color }}
                    >
                      {activeCategory.id}
                    </span>
                    <span className="text-[9.5px] font-mono tracking-[0.24em] uppercase font-bold text-zinc-500">
                      {activeCategory.slug.replace(/-/g, " ")}
                    </span>
                  </div>
                  <span className="text-[9px] font-mono tracking-widest uppercase px-2.5 py-0.5 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-800 font-bold">
                    {activeCategory.tag}
                  </span>
                </div>

                {/* Category Name */}
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 mb-2 font-mono uppercase leading-tight">
                  {activeCategory.name}
                </h3>

                {/* Headline */}
                <p className="text-xs font-mono uppercase tracking-wider text-[#ed2690] mb-3 font-semibold">
                  {activeCategory.headline}
                </p>

                {/* Description */}
                <p className="text-[13px] text-zinc-600 leading-relaxed mb-6 font-normal">
                  {activeCategory.description}
                </p>

                {/* Key Technical Specs */}
                <div className="flex flex-wrap gap-2 mb-7">
                  {activeCategory.specs.map((spec) => (
                    <span
                      key={spec}
                      className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-md bg-zinc-50 border border-zinc-200 text-zinc-700"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                {/* High-Contrast CTA Button */}
                <a
                  href={activeCategory.link}
                  className="group flex items-center justify-between w-full rounded-xl px-5 py-3.5 bg-zinc-900 text-white font-mono text-[11px] uppercase tracking-widest font-bold hover:bg-[#ed2690] hover:text-white active:scale-[0.98] transition-all duration-300 shadow-md"
                >
                  <span>Explore Collection</span>
                  <span className="transform group-hover:translate-x-1 transition-transform duration-200">
                    →
                  </span>
                </a>
              </div>
            </div>

            {/* ── RIGHT COLUMN: Breathing Room for the Centered 3D Umbrella ── */}
            <div className="hidden lg:block lg:col-span-7 h-[480px]" />
          </div>
        </div>

        {/* ── BOTTOM CONTROLS & CATEGORY STRIP ── */}
        <footer className="relative z-20 w-full max-w-7xl mx-auto px-6 pb-[25px] pt-3 flex flex-col gap-2 border-t border-zinc-200/80">
          {/* Category Quick Pills — all fit gracefully */}
          <div className="flex items-center justify-between gap-1 overflow-x-auto scrollbar-none py-1">
            {PRODUCT_CATEGORIES.map((cat, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={cat.id}
                  onClick={() => selectCategory(idx)}
                  className={`px-2.5 py-1 rounded-full font-mono text-[9px] tracking-wide uppercase transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? "bg-zinc-900 text-white font-bold shadow-sm scale-105 border border-zinc-800"
                      : "bg-white text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100 border border-zinc-200 shadow-2xs"
                  }`}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: cat.theme.color }}
                  />
                  <span className="whitespace-nowrap">{cat.name.replace(" Umbrellas", "")}</span>
                </button>
              );
            })}
          </div>
        </footer>
      </div>
    </section>
  );
}
